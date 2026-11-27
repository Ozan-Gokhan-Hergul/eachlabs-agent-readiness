/**
 * Pattern extractors for docs text. Pure functions, no I/O.
 *
 * Input is a page split into lines, each tagged with whether it sits inside a fenced code block.
 * Each extractor returns matches with a 1-based line number, a context label and a one-line excerpt.
 */

export interface Line {
  n: number; // 1-based
  text: string;
  inCode: boolean;
  lang: string; // fence language, "" when unknown or outside code
}

export interface Match {
  pattern: "auth-scheme" | "auth-header-casing" | "status-literal" | "base-url";
  /** the variant found, e.g. "bearer", "X-API-KEY", "failed", "https://api.eachlabs.ai/v1" */
  variant: string;
  context: string;
  line: number;
  inCode: boolean;
  excerpt: string;
}

/* ------------------------------------------------------------------ lines */

const FENCE = /^\s*(`{3,}|~{3,})\s*([\w+#.-]*)/;

/** Split Markdown into lines and mark fenced code blocks. */
export function toLines(markdown: string): Line[] {
  const out: Line[] = [];
  let fence: string | null = null;
  let lang = "";
  markdown.split(/\r?\n/).forEach((text, i) => {
    const m = FENCE.exec(text);
    if (m) {
      const marker = m[1]!;
      if (fence === null) {
        fence = marker;
        lang = (m[2] ?? "").toLowerCase();
        out.push({ n: i + 1, text, inCode: false, lang: "" });
        return;
      }
      if (marker[0] === fence[0] && marker.length >= fence.length && text.trim() === marker) {
        fence = null;
        lang = "";
        out.push({ n: i + 1, text, inCode: false, lang: "" });
        return;
      }
    }
    out.push({ n: i + 1, text, inCode: fence !== null, lang: fence !== null ? lang : "" });
  });
  return out;
}

/** Very small HTML → text conversion. <pre> blocks become fenced code. Lower fidelity than .md. */
export function htmlToMarkdownish(html: string): string {
  let s = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "")
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, "")
    .replace(/<pre\b[^>]*>/gi, "\n```\n")
    .replace(/<\/pre>/gi, "\n```\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|tr|h[1-6]|section|article|table|ul|ol|blockquote)>/gi, "\n")
    .replace(/<[^>]+>/g, "");
  s = s
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&");
  return s
    .split("\n")
    .map((l) => l.replace(/\s+$/, ""))
    .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
    .join("\n");
}

/* ---------------------------------------------------------------- excerpt */

const SECRETISH = /\b(?=[A-Za-z0-9_-]{32,}\b)(?=[A-Za-z0-9_-]*\d)(?=[A-Za-z0-9_-]*[A-Za-z])[A-Za-z0-9_-]+\b/g;

/** One-line excerpt around a match, max ~140 chars. Long key-like tokens are redacted. */
export function excerpt(text: string, index = 0, max = 140): string {
  let t = text.replace(/\s+/g, " ").trim();
  const shift = text.length - text.trimStart().length;
  let at = Math.max(0, index - shift);
  if (t.length > max) {
    const start = Math.max(0, Math.min(at - Math.floor(max / 3), t.length - max));
    t = (start > 0 ? "…" : "") + t.slice(start, start + max) + (start + max < t.length ? "…" : "");
    at = 0;
  }
  return t.replace(SECRETISH, (tok) => (/^[A-Z0-9_]+$/.test(tok) ? tok : "[redacted]"));
}

/* ------------------------------------------------------------------- auth */

const X_API_KEY = /\bx-api-key\b/gi;
const AUTHORIZATION = /\bauthorization\b/gi;

function authContext(line: Line): string {
  const t = line.text;
  if (/(^|\s)(-H|--header)\s+["']/.test(t)) return "curl-header";
  if (/^\s*["']?name["']?\s*:\s*["']?(x-api-key|authorization)\b/i.test(t)) return "openapi-securityScheme";
  if (/^\s*["']?scheme["']?\s*:\s*["']?bearer/i.test(t)) return "openapi-securityScheme";
  if (/["'](x-api-key|authorization)["']\s*[:=,]/i.test(t)) return "header-dict";
  if (/^\s*(x-api-key|authorization)\s*:/i.test(t)) return "raw-header";
  return line.inCode ? "code-other" : "prose";
}

/**
 * Auth extractor. Reports two things separately:
 * - auth-scheme: "api-key-header" (an X-API-Key header) or "bearer" (Authorization: Bearer)
 * - auth-header-casing: the exact spelling of the header name (X-API-Key, X-API-KEY, x-api-key, Authorization, ...)
 */
export function extractAuth(lines: Line[]): Match[] {
  const out: Match[] = [];
  for (const line of lines) {
    const t = line.text;
    const ctx = authContext(line);

    for (const m of t.matchAll(X_API_KEY)) {
      const ex = excerpt(t, m.index);
      out.push({ pattern: "auth-header-casing", variant: m[0], context: ctx, line: line.n, inCode: line.inCode, excerpt: ex });
      out.push({ pattern: "auth-scheme", variant: "api-key-header", context: ctx, line: line.n, inCode: line.inCode, excerpt: ex });
    }

    const isOpenApiBearer = /^\s*["']?scheme["']?\s*:\s*["']?bearer/i.test(t);
    if (isOpenApiBearer) {
      out.push({ pattern: "auth-scheme", variant: "bearer", context: ctx, line: line.n, inCode: line.inCode, excerpt: excerpt(t) });
      continue;
    }
    if (/\bbearer\b/i.test(t)) {
      const auth = [...t.matchAll(AUTHORIZATION)];
      if (auth.length > 0) {
        const first = auth[0]!;
        out.push({ pattern: "auth-scheme", variant: "bearer", context: ctx, line: line.n, inCode: line.inCode, excerpt: excerpt(t, first.index) });
        for (const m of auth) {
          out.push({ pattern: "auth-header-casing", variant: m[0], context: ctx, line: line.n, inCode: line.inCode, excerpt: excerpt(t, m.index) });
        }
      }
    }
  }
  return out;
}

/* ----------------------------------------------------------------- status */

export const KNOWN_STATUSES = new Set([
  "success", "succeeded", "successful", "completed", "complete", "done", "finished",
  "failed", "failure", "error", "errored",
  "cancelled", "canceled", "cancel",
  "pending", "queued", "starting", "started", "processing", "running", "in_progress", "in_queue",
  "timeout", "timed_out", "expired", "rejected",
]);

export type StatusFamily = "success" | "failure" | "cancel" | "in-progress" | "other";

export function statusFamily(s: string): StatusFamily {
  const v = s.toLowerCase();
  if (["success", "succeeded", "successful", "completed", "complete", "done", "finished"].includes(v)) return "success";
  if (["failed", "failure", "error", "errored", "timeout", "timed_out", "expired", "rejected"].includes(v)) return "failure";
  if (["cancelled", "canceled", "cancel"].includes(v)) return "cancel";
  if (["pending", "queued", "starting", "started", "processing", "running", "in_progress", "in_queue"].includes(v)) return "in-progress";
  return "other";
}

const TYPE_NAMES = new Set(["string", "number", "integer", "boolean", "object", "array", "null", "status"]);
const QUOTED = /["']([A-Za-z_]+)["']/g;

const CMP_FWD = /status\b["'\])]*\s*(===|!==|==|!=)\s*["']([A-Za-z_]+)["']/gi;
const CMP_REV = /["']([A-Za-z_]+)["']\s*(===|!==|==|!=)\s*[\w.$[\]"'()]*status\b/gi;
const JSON_FIELD = /["']status["']\s*:\s*["']([A-Za-z_]+)["']/gi;
const YAML_FIELD = /^\s*-?\s*status\s*:\s*["']?([A-Za-z_]+)["']?\s*(#.*)?$/i;
/** JS: [ ...literals ].includes( <arg> ) or new Set([ ...literals ]).has( <arg> ); group 2 is the argument. */
const MEMBER_JS = /\[([^\]]*)\]\s*\)?\s*\.(?:includes|has)\s*\(([^)]*)\)/g;
/** Python: <...status...> in ( ...literals ) / [ ... ] / { ... } */
const MEMBER_PY = /status\b[^()[\]{}]*?(?:["']\]|\)|\])?\s*(?:not\s+)?in\s*[([{]([^)\]}]*)[)\]}]/gi;
const COLLECTION_DEF = /\b\w*(status|terminal|final|done|finished)\w*\s*[:=]\s*(new\s+Set\s*\(\s*)?(\(|\[|\{|frozenset\s*\(|set\s*\()/i;
const CASE_LIT = /\bcase\s+["']([A-Za-z_]+)["']\s*:/g;
const ENUM_INLINE = /\benum["']?\s*[:=]\s*\[([^\]]*)\]/i;
const ENUM_OPEN = /\benum["']?\s*:\s*(\[\s*)?$/i;
const STATUS_KEY = /(^|[\s{,])["']?status["']?\s*:/i;
const INLINE_CODE = /`([A-Za-z_]+)`/g;
const HEADING = /^\s{0,3}(#{1,6})\s+(.*)$/;

function literalsIn(text: string): Array<{ value: string; index: number }> {
  return [...text.matchAll(QUOTED)]
    .map((m) => ({ value: m[1]!, index: m.index ?? 0 }))
    .filter((v) => !TYPE_NAMES.has(v.value.toLowerCase()));
}

/**
 * Status-literal extractor. A literal counts only in a status-like context:
 * comparisons, membership checks, status collections, JSON/YAML "status" fields,
 * enums near a "status" key, switch cases, and prose/tables under a status heading.
 * Each (line, literal) pair is reported once, with the most specific context.
 */
export function extractStatuses(lines: Line[]): Match[] {
  const out: Match[] = [];
  const seen = new Set<string>();
  let lastStatusKeyLine = -1000;
  let statusSectionLevel = 0; // >0 while under a heading that mentions "status"

  const push = (line: Line, value: string, context: string, index = 0) => {
    const key = `${line.n}|${value}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ pattern: "status-literal", variant: value, context, line: line.n, inCode: line.inCode, excerpt: excerpt(line.text, index) });
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    const t = line.text;

    if (!line.inCode) {
      const h = HEADING.exec(t);
      if (h) {
        const level = h[1]!.length;
        if (/status/i.test(h[2]!)) statusSectionLevel = level;
        else if (statusSectionLevel && level <= statusSectionLevel) statusSectionLevel = 0;
      }
    }
    if (STATUS_KEY.test(t)) lastStatusKeyLine = i;

    // 1. comparisons
    for (const m of t.matchAll(CMP_FWD)) push(line, m[2]!, "comparison", m.index);
    for (const m of t.matchAll(CMP_REV)) push(line, m[1]!, "comparison", m.index);

    // 2. membership checks: ["success","error"].includes(x.status) / status in ("a","b") / new Set([...]).has(status)
    //    Only the literals inside the bracket next to the check count.
    for (const m of t.matchAll(MEMBER_JS)) {
      if (/status/i.test(m[2]!)) for (const v of literalsIn(m[1]!)) push(line, v.value, "membership", m.index);
    }
    for (const m of t.matchAll(MEMBER_PY)) {
      for (const v of literalsIn(m[1]!)) push(line, v.value, "membership", m.index);
    }

    // 3. collections of statuses: TERMINAL = {"success", "failed"}
    if (COLLECTION_DEF.test(t)) {
      for (const v of literalsIn(t)) push(line, v.value, "status-collection", v.index);
    }

    // 4. JSON / YAML status field
    for (const m of t.matchAll(JSON_FIELD)) {
      if (!TYPE_NAMES.has(m[1]!.toLowerCase())) push(line, m[1]!, "json-field", m.index);
    }
    const y = YAML_FIELD.exec(t);
    if (y && line.inCode && !TYPE_NAMES.has(y[1]!.toLowerCase())) push(line, y[1]!, "yaml-field", y.index);

    // 5. enums close to a status key (OpenAPI / JSON Schema)
    const nearStatus = i - lastStatusKeyLine <= 12;
    const inl = ENUM_INLINE.exec(t);
    if (inl && (nearStatus || /status/i.test(t))) {
      for (const v of [...inl[1]!.matchAll(/["']?([A-Za-z_]+)["']?/g)]) {
        if (!TYPE_NAMES.has(v[1]!.toLowerCase())) push(line, v[1]!, "enum", inl.index);
      }
    } else if (ENUM_OPEN.test(t) && nearStatus) {
      for (let j = i + 1; j < lines.length && j <= i + 30; j++) {
        const item = /^\s*(?:-\s*)?["']?([A-Za-z_]+)["']?\s*,?\s*$/.exec(lines[j]!.text);
        if (!item || /^\s*\]/.test(lines[j]!.text)) break;
        if (!TYPE_NAMES.has(item[1]!.toLowerCase())) push(lines[j]!, item[1]!, "enum");
      }
    }

    // 6. switch cases on a status
    if (line.inCode) {
      for (const m of t.matchAll(CASE_LIT)) {
        if (KNOWN_STATUSES.has(m[1]!.toLowerCase())) push(line, m[1]!, "switch-case", m.index);
      }
    }

    // 7. prose and tables: `failed` on a line about status, or under a status heading
    if (!line.inCode && (/status/i.test(t) || statusSectionLevel > 0)) {
      for (const m of t.matchAll(INLINE_CODE)) {
        if (KNOWN_STATUSES.has(m[1]!.toLowerCase())) push(line, m[1]!, "prose", m.index);
      }
    }
  }
  return out;
}

/* -------------------------------------------------------------- base URLs */

const EACHLABS_URL = /https?:\/\/[a-z0-9.-]*eachlabs[a-z0-9.-]*(?::\d+)?(?:\/v\d+[a-z0-9.]*)?(?=[/"'`\s)>,\]]|$)/gi;
const SITE_HOSTS = new Set(["docs.eachlabs.ai", "www.eachlabs.ai", "eachlabs.ai"]);

/**
 * Base-URL extractor: every each::labs origin used in a page, plus its version prefix
 * (e.g. "https://api.eachlabs.ai/v1"). Links to the docs site or marketing site are skipped.
 */
export function extractBaseUrls(lines: Line[]): Match[] {
  const out: Match[] = [];
  for (const line of lines) {
    for (const m of line.text.matchAll(EACHLABS_URL)) {
      const variant = m[0].toLowerCase();
      const host = variant.replace(/^https?:\/\//, "").split(/[/:]/)[0]!;
      if (SITE_HOSTS.has(host)) continue;
      out.push({
        pattern: "base-url",
        variant,
        context: line.inCode ? "code" : "prose",
        line: line.n,
        inCode: line.inCode,
        excerpt: excerpt(line.text, m.index),
      });
    }
  }
  return out;
}

export function extractAll(lines: Line[]): Match[] {
  return [...extractAuth(lines), ...extractStatuses(lines), ...extractBaseUrls(lines)];
}

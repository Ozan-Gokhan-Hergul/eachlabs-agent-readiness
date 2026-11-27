/**
 * Markdown rendering for the docs-consistency report.
 */
import { statusFamily } from "./extract";
import type { PageMatch, Report } from "./index";
import { docsPath } from "./urls";

const POLLING_CONTEXTS = new Set(["comparison", "membership", "status-collection", "switch-case"]);
const SCHEMA_CONTEXTS = new Set(["enum", "json-field", "yaml-field"]);

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\|/g, "&#124;");
}
const code = (s: string) => `<code>${esc(s)}</code>`;

function pageLabel(m: Pick<PageMatch, "page" | "readFrom" | "section">): string {
  if (m.page.endsWith("/llms.txt")) return "llms.txt";
  if (m.page.endsWith("/llms-full.txt")) return `llms-full.txt${m.section ? ` (§ ${docsPath(m.section)})` : ""}`;
  return docsPath(m.page);
}

function pageLink(m: PageMatch): string {
  return `[${esc(pageLabel(m))}](${m.readFrom})`;
}

function groupBy<T>(xs: T[], key: (x: T) => string): Map<string, T[]> {
  const out = new Map<string, T[]>();
  for (const x of xs) {
    const k = key(x);
    out.set(k, [...(out.get(k) ?? []), x]);
  }
  return out;
}

function distinctPages(ms: PageMatch[]): string[] {
  return [...new Set(ms.map((m) => (m.page.endsWith("/llms-full.txt") ? `${m.page}#${m.section ?? ""}` : m.page)))];
}

function matchTable(ms: PageMatch[]): string[] {
  const rows = ["| Page | Line | Context | Source | Excerpt |", "|---|---:|---|---|---|"];
  for (const m of [...ms].sort((a, b) => pageLabel(a).localeCompare(pageLabel(b)) || a.line - b.line)) {
    const src = m.readAs === "html" ? "HTML (low confidence)" : m.readAs;
    rows.push(`| ${pageLink(m)} | ${m.line} | ${m.context} | ${src} | ${code(m.excerpt)} |`);
  }
  return rows;
}

function variantSection(title: string, ms: PageMatch[], note?: string): string[] {
  const out = [`### ${title}`, ""];
  if (note) out.push(note, "");
  if (ms.length === 0) return [...out, "No matches.", ""];
  const byVariant = groupBy(ms, (m) => m.variant);
  out.push("| Variant | Pages | Matches | of which in code | of which from HTML |", "|---|---:|---:|---:|---:|");
  for (const [v, vs] of [...byVariant].sort((a, b) => b[1].length - a[1].length)) {
    out.push(`| ${code(v)} | ${distinctPages(vs).length} | ${vs.length} | ${vs.filter((m) => m.inCode).length} | ${vs.filter((m) => m.readAs === "html").length} |`);
  }
  out.push("");
  for (const [v, vs] of [...byVariant].sort((a, b) => b[1].length - a[1].length)) {
    out.push(`<details><summary>${esc(v)}: ${vs.length} matches on ${distinctPages(vs).length} pages</summary>`, "", ...matchTable(vs), "", "</details>", "");
  }
  return out;
}

function list(items: string[], fmt: (s: string) => string = (s) => `\`${docsPath(s)}\``): string[] {
  return items.length ? items.map((i) => `- ${fmt(i)}`) : ["- (none)"];
}

export function renderMarkdown(r: Report): string {
  const ms = r.matches;
  const auth = ms.filter((m) => m.pattern === "auth-scheme");
  const casing = ms.filter((m) => m.pattern === "auth-header-casing");
  const status = ms.filter((m) => m.pattern === "status-literal");
  const base = ms.filter((m) => m.pattern === "base-url");
  const pages = r.pages;
  const c = r.coverage;

  const out: string[] = [];
  out.push(
    "# Docs consistency report",
    "",
    `**Docs fetched (UTC):** ${r.fetchWindow.first ?? "?"} to ${r.fetchWindow.last ?? "?"}  `,
    `**Report generated (UTC):** ${r.generatedAt}  `,
    `**Tool:** \`npm run docs:check\` (\`src/docs-check/\`). Network requests this run: ${r.requests.network}; cache hits: ${r.requests.cacheHits}.`,
    "",
    "> This report describes **what the docs say**. It makes no claim about how the API behaves. Differences between pages are docs findings until a real API call confirms or rules them out.",
    "",
    "Scope: public pages on `docs.eachlabs.ai` only. Sources: [llms.txt](" + r.sources.llmsTxt + "), [sitemap.xml](" + r.sources.sitemap + "), [llms-full.txt](" + r.sources.llmsFull + "). Each page is read from its `.md` version when one exists, otherwise from HTML. HTML-derived matches are marked **low confidence** (the HTML-to-text conversion is approximate, and line numbers refer to the converted text). Line numbers for `.md` pages refer to the `.md` file that is linked.",
    "",
  );

  // ---------------------------------------------------------------- summary
  out.push("## Summary", "");
  const pagesBy = (pred: (m: PageMatch) => boolean, from: PageMatch[]) => distinctPages(from.filter(pred)).length;
  out.push("| Pattern | Variant | Pages (incl. llms.txt / llms-full sections) | Matches |", "|---|---|---:|---:|");
  for (const [label, set] of [["Auth scheme", auth], ["Auth header name (casing)", casing], ["Base URL", base]] as const) {
    for (const [v, vs] of [...groupBy(set, (m) => m.variant)].sort((a, b) => b[1].length - a[1].length)) {
      out.push(`| ${label} | ${code(v)} | ${pagesBy(() => true, vs)} | ${vs.length} |`);
    }
  }
  const failureLits = status.filter((m) => statusFamily(m.variant) === "failure" || statusFamily(m.variant) === "cancel");
  for (const [v, vs] of [...groupBy(failureLits, (m) => m.variant)].sort((a, b) => b[1].length - a[1].length)) {
    out.push(`| Failure / cancel status literal | ${code(v)} | ${pagesBy(() => true, vs)} | ${vs.length} |`);
  }
  out.push("");
  const md = pages.filter((p) => p.readAs === "md").length;
  const html = pages.filter((p) => p.readAs === "html").length;
  const na = pages.filter((p) => p.readAs === "unavailable").length;
  out.push(`Pages analysed: ${pages.length} (${md} from \`.md\`, ${html} from HTML, ${na} unavailable), plus llms.txt and llms-full.txt as whole documents.`, "");

  // ---------------------------------------------------------------- polling
  out.push("## Prediction status: what polling code waits for", "");
  out.push(
    "Status literals that appear in polling logic (comparisons, membership checks, status collections, switch cases), per page. A client that waits for a terminal status it never receives polls forever, so the failure literal matters most.",
    "",
    "| Page | Success | Failure | Cancel | Other | Lines |",
    "|---|---|---|---|---|---|",
  );
  const polling = status.filter((m) => POLLING_CONTEXTS.has(m.context));
  const keyOf = (m: PageMatch) => `${m.page}#${m.section ?? ""}`;
  for (const [, vs] of [...groupBy(polling, keyOf)].sort((a, b) => pageLabel(a[1][0]!).localeCompare(pageLabel(b[1][0]!)))) {
    const fam = (f: string) => [...new Set(vs.filter((m) => statusFamily(m.variant) === f).map((m) => m.variant))].map(code).join(", ") || "–";
    const other = [...new Set(vs.filter((m) => ["in-progress", "other"].includes(statusFamily(m.variant))).map((m) => m.variant))].map(code).join(", ") || "–";
    const lines = [...new Set(vs.map((m) => m.line))].sort((a, b) => a - b).join(", ");
    const conf = vs[0]!.readAs === "html" ? " (HTML, low confidence)" : "";
    out.push(`| ${pageLink(vs[0]!)}${conf} | ${fam("success")} | ${fam("failure")} | ${fam("cancel")} | ${other} | ${lines} |`);
  }
  out.push("");
  const schema = status.filter((m) => SCHEMA_CONTEXTS.has(m.context));
  out.push("Status values declared in schemas and examples (enums, JSON/YAML `status` fields):", "");
  out.push("| Page | Values | Lines |", "|---|---|---|");
  for (const [, vs] of [...groupBy(schema, keyOf)].sort((a, b) => pageLabel(a[1][0]!).localeCompare(pageLabel(b[1][0]!)))) {
    out.push(`| ${pageLink(vs[0]!)} | ${[...new Set(vs.map((m) => m.variant))].map(code).join(", ")} | ${[...new Set(vs.map((m) => m.line))].sort((a, b) => a - b).join(", ")} |`);
  }
  out.push("");

  // ---------------------------------------------------------------- coverage
  out.push("## Coverage: llms.txt, llms-full.txt and sitemap.xml", "");
  out.push(
    "URLs are compared twice. **Raw**: exactly as written (relative links resolved against llms.txt, nothing else changed). **Normalized**: lower-case host, no `#fragment`, no trailing `/`, no trailing `.md`.",
    "",
    "| | Raw | Normalized |",
    "|---|---:|---:|",
    `| Docs pages linked from llms.txt | ${c.raw.llmsDocsLinks} | ${c.normalized.llmsDocsLinks} |`,
    `| Pages in sitemap.xml | ${c.raw.sitemap} | ${c.normalized.sitemap} |`,
    `| In both | ${c.raw.inBoth} | ${c.normalized.inBoth} |`,
    `| In sitemap, not linked from llms.txt | ${c.raw.sitemapNotInLlms.count} | ${c.normalized.sitemapNotInLlms.count} |`,
    `| Linked from llms.txt, not in sitemap | ${c.raw.llmsNotInSitemap.count} | ${c.normalized.llmsNotInSitemap.count} |`,
    "",
    `<details><summary>In sitemap, not linked from llms.txt (normalized): ${c.normalized.sitemapNotInLlms.count}</summary>`,
    "",
    ...list(c.normalized.sitemapNotInLlms.items),
    "",
    "</details>",
    "",
    `Linked from llms.txt, not in sitemap (normalized): ${c.normalized.llmsNotInSitemap.count}`,
    "",
    ...list(c.normalized.llmsNotInSitemap.items),
    "",
    "### llms-full.txt",
    "",
    `llms-full.txt is split into page sections, each with a \`Source:\` line naming the page. It has ${c.llmsFull.sections} such sections; ${c.llmsFull.sectionsInSitemap} of them name a sitemap page. It includes ${c.llmsFull.sitemapIncluded} of ${c.normalized.sitemap} sitemap pages.`,
    "",
    `Sitemap pages with no section in llms-full.txt: ${c.llmsFull.sitemapOmitted.count}`,
    "",
    ...list(c.llmsFull.sitemapOmitted.items),
    "",
    `Sections in llms-full.txt whose source is not in the sitemap: ${c.llmsFull.notInSitemap.count}`,
    "",
    ...list(c.llmsFull.notInSitemap.items),
    "",
    `Pages linked from llms.txt with no section in llms-full.txt: ${c.llmsFull.llmsLinkedOmitted.count}`,
    "",
    ...list(c.llmsFull.llmsLinkedOmitted.items),
    "",
  );

  // ---------------------------------------------------------------- link checks
  out.push("## Link checks", "", "Each URL fetched exactly as written (no `.md` added), following up to 5 redirects on docs.eachlabs.ai.", "");
  out.push("| URL | Why checked | Result | Chain |", "|---|---|---|---|");
  for (const l of r.linkChecks) {
    const chain = l.chain.map((h) => `${h.status}${h.location ? ` → ${esc(h.location)}` : ""}`).join("; ");
    out.push(`| ${code(docsPath(l.url))} | ${esc(l.why)} | **${l.verdict}** (${l.finalStatus}) | ${chain || "–"} |`);
  }
  out.push("");

  // ---------------------------------------------------------------- not fetched
  out.push("## Listed in llms.txt, not fetched", "", "URLs in llms.txt on other hosts. Recorded only; never requested.", "");
  out.push("| Host | URL as written | llms.txt line |", "|---|---|---:|");
  for (const n of r.notFetched) out.push(`| ${n.host} | ${code(n.url)} | ${n.line} |`);
  out.push("");

  // ---------------------------------------------------------------- details
  out.push("## Details by pattern", "");
  out.push(...variantSection("Auth scheme", auth, "`api-key-header` = an `X-API-Key` header in any casing. `bearer` = `Authorization: Bearer …`, or an OpenAPI `scheme: bearer`."));
  out.push(...variantSection("Auth header name (exact casing)", casing, "HTTP header names are case-insensitive, so casing alone should not break a client; it is listed because it shows which pages were written from the same template."));
  out.push(...variantSection("Status literals (all contexts)", status, "Contexts: comparison, membership, status-collection, switch-case (polling logic); enum, json-field, yaml-field (schemas and examples); prose (text or tables about status)."));
  out.push(...variantSection("Base URLs", base));

  // ---------------------------------------------------------------- pages
  out.push("## Pages", "");
  out.push("| Page | Listed in | Read from | Result |", "|---|---|---|---|");
  for (const p of [...pages].sort((a, b) => a.url.localeCompare(b.url))) {
    const res = p.readAs === "unavailable"
      ? `unavailable (.md: ${p.mdChain.map((h) => h.status).join("→")}; HTML: ${p.htmlChain.map((h) => h.status).join("→")}${p.soft404 ? ", soft 404" : ""})`
      : `${p.lines} lines`;
    out.push(`| ${code(docsPath(p.url))} | ${p.sources.join(", ")} | ${p.readAs} | ${res} |`);
  }
  out.push("");
  return out.join("\n");
}

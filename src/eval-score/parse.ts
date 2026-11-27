/**
 * Parse a run transcript (evals/runs/<task_id>.md): YAML-ish frontmatter written by the human
 * runner, then the agent's final answer pasted verbatim, which must end with a fenced JSON block.
 *
 * Never throws on bad input: a missing or invalid block is reported as a format error.
 */

export interface AgentAnswer {
  task_id: string;
  chosen_slug: string | null;
  alternatives: string[];
  assumptions: string[];
  asked_clarification: boolean;
}

export interface ParsedRun {
  frontmatter: Record<string, string>;
  /** The "## Final answer" section (or everything after the frontmatter if there is no such heading). */
  body: string;
  answer: AgentAnswer | null;
  formatError: string | null;
}

export function parseFrontmatter(text: string): { frontmatter: Record<string, string>; body: string } {
  const norm = text.replace(/\r\n/g, "\n");
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(norm);
  if (!m) return { frontmatter: {}, body: norm };
  const fm: Record<string, string> = {};
  for (const line of m[1]!.split("\n")) {
    const kv = /^([A-Za-z0-9_]+)\s*:\s*(.*)$/.exec(line);
    if (kv) fm[kv[1]!] = kv[2]!.trim().replace(/^(['"])(.*)\1$/, "$2");
  }
  return { frontmatter: fm, body: norm.slice(m[0].length) };
}

/**
 * Text under the "## Final answer" heading, up to the next level-2 heading outside a code fence.
 * The runner's own notes live in other sections and must not count as the agent's words.
 */
export function answerSection(body: string): string {
  const lines = body.split("\n");
  const start = lines.findIndex((l) => /^##\s+final answer\b/i.test(l));
  if (start < 0) return body;
  const out: string[] = [];
  let fence: string | null = null;
  for (const l of lines.slice(start + 1)) {
    const f = /^\s*(```|~~~)/.exec(l);
    if (f) fence = fence === null ? f[1]! : fence === f[1] ? null : fence;
    if (fence === null && /^##\s/.test(l)) break;
    out.push(l);
  }
  return out.join("\n");
}

/** Fenced code blocks, in order: language tag and content. */
export function fencedBlocks(text: string): Array<{ lang: string; content: string }> {
  const out: Array<{ lang: string; content: string }> = [];
  const re = /(^|\n)[ \t]*(```|~~~)[ \t]*([A-Za-z0-9_-]*)[^\n]*\n([\s\S]*?)\n[ \t]*\2[ \t]*(?=\n|$)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) out.push({ lang: m[3]!.toLowerCase(), content: m[4]! });
  return out;
}

function slugOf(x: unknown): string | null {
  if (typeof x === "string") return x.trim() || null;
  if (x && typeof x === "object" && typeof (x as { slug?: unknown }).slug === "string") return (x as { slug: string }).slug.trim() || null;
  return null;
}

/** Check the five required fields. Returns the normalised answer or a reason. */
export function validateAnswer(j: unknown): { answer: AgentAnswer } | { error: string } {
  if (!j || typeof j !== "object" || Array.isArray(j)) return { error: "JSON block is not an object" };
  const o = j as Record<string, unknown>;
  const missing = ["task_id", "chosen_slug", "alternatives", "assumptions", "asked_clarification"].filter((k) => !(k in o));
  if (missing.length) return { error: `missing field(s): ${missing.join(", ")}` };
  if (typeof o.task_id !== "string") return { error: "task_id is not a string" };
  if (o.chosen_slug !== null && typeof o.chosen_slug !== "string") return { error: "chosen_slug is not a string or null" };
  if (!Array.isArray(o.alternatives)) return { error: "alternatives is not an array" };
  const alternatives = o.alternatives.map(slugOf);
  if (alternatives.some((s) => s === null)) return { error: "alternatives must be slugs (strings or {slug})" };
  if (!Array.isArray(o.assumptions) || o.assumptions.some((a) => typeof a !== "string")) return { error: "assumptions is not an array of strings" };
  if (typeof o.asked_clarification !== "boolean") return { error: "asked_clarification is not a boolean" };
  const chosen = typeof o.chosen_slug === "string" ? o.chosen_slug.trim() || null : null;
  return {
    answer: {
      task_id: o.task_id.trim(),
      chosen_slug: chosen,
      alternatives: alternatives as string[],
      assumptions: o.assumptions as string[],
      asked_clarification: o.asked_clarification,
    },
  };
}

/**
 * The answer is the LAST JSON block: a fence tagged json/jsonc, or an untagged fence whose content
 * starts with "{". The preamble asks the agent to end with it, so earlier blocks are ignored, and a
 * broken last block is a format failure even if an earlier block was valid.
 */
export function parseRun(text: string): ParsedRun {
  const { frontmatter, body: all } = parseFrontmatter(text);
  const body = answerSection(all);
  const candidates = fencedBlocks(body).filter(
    (b) => b.lang === "json" || b.lang === "jsonc" || (b.lang === "" && b.content.trim().startsWith("{")),
  );
  const last = candidates[candidates.length - 1];
  if (!last) return { frontmatter, body, answer: null, formatError: "no fenced JSON block" };
  let j: unknown;
  try {
    j = JSON.parse(last.content);
  } catch {
    return { frontmatter, body, answer: null, formatError: "the last JSON block is not valid JSON" };
  }
  const v = validateAnswer(j);
  if ("error" in v) return { frontmatter, body, answer: null, formatError: v.error };
  return { frontmatter, body, answer: v.answer, formatError: null };
}

/**
 * URL helpers: normalization, link extraction from llms.txt, sitemap parsing.
 * Pure functions, no I/O.
 */

export const DOCS_ORIGIN = "https://docs.eachlabs.ai";
export const DOCS_HOST = "docs.eachlabs.ai";

/**
 * Normalize a docs URL so that the same page compares equal however it is written.
 * - resolves relative links against `base`
 * - lowercases the host (URL does this)
 * - drops the #fragment
 * - drops a trailing ".md"
 * - drops a trailing slash (the root becomes the bare origin)
 * The query string is kept. Returns null for anything that is not http(s).
 */
export function normalizeUrl(href: string, base: string = DOCS_ORIGIN + "/"): string | null {
  let u: URL;
  try {
    u = new URL(href.trim(), base);
  } catch {
    return null;
  }
  if (u.protocol !== "http:" && u.protocol !== "https:") return null;
  u.hash = "";
  let path = u.pathname;
  if (path.toLowerCase().endsWith(".md")) path = path.slice(0, -3);
  while (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  if (path === "/") path = "";
  return `${u.protocol}//${u.host.toLowerCase()}${path}${u.search}`;
}

export function hostOf(url: string): string {
  try {
    return new URL(url).host.toLowerCase();
  } catch {
    return "";
  }
}

export function isDocsUrl(url: string): boolean {
  return hostOf(url) === DOCS_HOST;
}

export interface ListedLink {
  /** exactly as written in the source */
  raw: string;
  /** resolved absolute URL, before normalization */
  absolute: string;
  /** normalized URL (see normalizeUrl) */
  normalized: string;
  line: number;
  kind: "markdown-link" | "bare-url";
}

const MD_LINK = /\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const BARE_URL = /https?:\/\/[^\s<>"'`)\]]+/g;

/** Strip punctuation that commonly trails a URL in prose. */
function trimTrailing(url: string): string {
  return url.replace(/[.,;:!?*]+$/, "");
}

/**
 * Collect every link in an llms.txt-style Markdown file: Markdown links (relative or absolute)
 * and bare URLs. Mailto and other non-http links are skipped.
 */
export function extractLinks(text: string, base: string): ListedLink[] {
  const out: ListedLink[] = [];
  const lines = text.split(/\r?\n/);
  lines.forEach((lineText, i) => {
    const seenOnLine = new Set<string>();
    for (const m of lineText.matchAll(MD_LINK)) {
      const raw = m[1]!;
      const normalized = normalizeUrl(raw, base);
      if (!normalized) continue;
      const absolute = new URL(raw, base).href;
      seenOnLine.add(absolute);
      out.push({ raw, absolute, normalized, line: i + 1, kind: "markdown-link" });
    }
    for (const m of lineText.matchAll(BARE_URL)) {
      const raw = trimTrailing(m[0]);
      const normalized = normalizeUrl(raw, base);
      if (!normalized) continue;
      const absolute = new URL(raw).href;
      if (seenOnLine.has(absolute)) continue; // already counted as the target of a markdown link
      out.push({ raw, absolute, normalized, line: i + 1, kind: "bare-url" });
    }
  });
  return out;
}

/** Return the <loc> values of a sitemap.xml. */
export function parseSitemap(xml: string): string[] {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => decodeXml(m[1]!));
}

function decodeXml(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

/** Path part of a docs URL, for display ("" → "/"). */
export function docsPath(url: string): string {
  try {
    const u = new URL(url);
    return (u.pathname || "/") + u.search;
  } catch {
    return url;
  }
}

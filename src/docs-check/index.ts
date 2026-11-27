/**
 * docs-check: map auth headers, prediction status literals and base URLs across the public
 * each::labs docs, and measure how well llms.txt / llms-full.txt cover the sitemap.
 *
 * Usage:  npm run docs:check [-- --refresh]
 *
 * Only public GETs on docs.eachlabs.ai. No credentials, no API calls. Responses are cached in
 * data/cache/docs/, so a re-run without --refresh makes no network requests.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { extractAll, htmlToMarkdownish, toLines, type Match } from "./extract";
import { looksLikeMarkdown, PoliteFetcher, type CachedResponse } from "./fetch";
import { renderMarkdown } from "./report";
import { DOCS_ORIGIN, extractLinks, hostOf, isDocsUrl, normalizeUrl, parseSitemap, type ListedLink } from "./urls";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const CACHE_DIR = path.join(ROOT, "data", "cache", "docs");
const REPORT_DIR = path.join(ROOT, "reports");

const LLMS_URL = `${DOCS_ORIGIN}/llms.txt`;
const LLMS_FULL_URL = `${DOCS_ORIGIN}/llms-full.txt`;
const SITEMAP_URL = `${DOCS_ORIGIN}/sitemap.xml`;

/** URLs cited as evidence in docs/FINDINGS.md that must be link-checked explicitly. */
const EVIDENCE_URLS = [
  { url: `${DOCS_ORIGIN}/api-reference/models/get-prediction`, why: "F-012 evidence URL" },
  { url: `${DOCS_ORIGIN}/api/predictions/get-prediction`, why: "F-012 / F-013 evidence URL" },
  { url: `${DOCS_ORIGIN}/api/predictions/get-prediction.md`, why: "F-013 evidence URL" },
];

export type SourceTag = "llms.txt" | "sitemap";
export type ReadAs = "md" | "html" | "txt" | "unavailable";

export interface Hop { url: string; status: number; location: string | null }

export interface PageResult {
  url: string; // normalized
  sources: SourceTag[];
  readAs: ReadAs;
  readFrom: string | null; // exact URL whose body was analysed
  mdChain: Hop[];
  htmlChain: Hop[];
  soft404: boolean;
  lines: number;
  fetchedAt: string | null;
}

export interface PageMatch extends Match {
  page: string; // normalized page URL, or the llms.txt / llms-full.txt URL
  readFrom: string;
  readAs: ReadAs;
  confidence: "high" | "low";
  section?: string; // llms-full only: the "Source:" page this line belongs to
}

export interface LinkCheck {
  url: string;
  why: string;
  chain: Hop[];
  finalStatus: number;
  verdict: "ok" | "redirect" | "not-found" | "soft-404" | "error";
  finalUrl: string;
}

export interface CoverageSet { count: number; items: string[] }

export interface Report {
  generatedAt: string;
  fetchWindow: { first: string | null; last: string | null };
  requests: { network: number; cacheHits: number };
  sources: { llmsTxt: string; llmsFull: string; sitemap: string };
  coverage: {
    raw: { llmsDocsLinks: number; sitemap: number; inBoth: number; sitemapNotInLlms: CoverageSet; llmsNotInSitemap: CoverageSet };
    normalized: { llmsDocsLinks: number; sitemap: number; inBoth: number; sitemapNotInLlms: CoverageSet; llmsNotInSitemap: CoverageSet };
    llmsFull: { sections: number; sectionsInSitemap: number; sitemapIncluded: number; sitemapOmitted: CoverageSet; notInSitemap: CoverageSet; llmsLinkedOmitted: CoverageSet };
  };
  linkChecks: LinkCheck[];
  notFetched: Array<{ host: string; url: string; line: number }>;
  pages: PageResult[];
  matches: PageMatch[];
}

function hops(chain: CachedResponse[]): Hop[] {
  return chain.map((c) => ({ url: c.url, status: c.status, location: c.location }));
}

function isSoft404(res: CachedResponse): boolean {
  if (res.status !== 200) return false;
  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(res.body)?.[1] ?? "";
  return /not found|404/i.test(title);
}

function mdCandidate(url: string): string {
  const u = new URL(url);
  return u.pathname === "/" || u.pathname === "" ? `${u.origin}/index.md${u.search}` : `${u.origin}${u.pathname}.md${u.search}`;
}

async function readPage(f: PoliteFetcher, url: string, sources: SourceTag[]): Promise<{ page: PageResult; body: string | null }> {
  const mdChain = await f.getFollow(mdCandidate(url));
  const mdLast = mdChain.at(-1)!;
  if (looksLikeMarkdown(mdLast)) {
    return {
      page: { url, sources, readAs: "md", readFrom: mdLast.url, mdChain: hops(mdChain), htmlChain: [], soft404: false, lines: mdLast.body.split("\n").length, fetchedAt: mdLast.fetchedAt },
      body: mdLast.body,
    };
  }
  const htmlChain = await f.getFollow(url, "html");
  const last = htmlChain.at(-1)!;
  const soft = isSoft404(last);
  if (last.status === 200 && !soft) {
    const text = htmlToMarkdownish(last.body);
    return {
      page: { url, sources, readAs: "html", readFrom: last.url, mdChain: hops(mdChain), htmlChain: hops(htmlChain), soft404: false, lines: text.split("\n").length, fetchedAt: last.fetchedAt },
      body: text,
    };
  }
  return {
    page: { url, sources, readAs: "unavailable", readFrom: null, mdChain: hops(mdChain), htmlChain: hops(htmlChain), soft404: soft, lines: 0, fetchedAt: last.fetchedAt },
    body: null,
  };
}

async function linkCheck(f: PoliteFetcher, url: string, why: string): Promise<LinkCheck> {
  try {
    const chain = await f.getFollow(url, "html");
    const last = chain.at(-1)!;
    const redirected = chain.length > 1;
    const verdict: LinkCheck["verdict"] =
      last.status === 404 || last.status === 410 ? "not-found" : isSoft404(last) ? "soft-404" : last.status >= 400 ? "error" : redirected ? "redirect" : "ok";
    return { url, why, chain: hops(chain), finalStatus: last.status, verdict, finalUrl: last.url };
  } catch (e) {
    return { url, why, chain: [], finalStatus: 0, verdict: "error", finalUrl: String(e) };
  }
}

function setDiff(a: Iterable<string>, b: Set<string>): CoverageSet {
  const items = [...new Set(a)].filter((x) => !b.has(x)).sort();
  return { count: items.length, items };
}

/** Map each line of llms-full.txt to the page named by the closest preceding "Source:" line. */
function llmsFullSections(text: string): { sources: string[]; sectionAt: (line: number) => string | undefined } {
  const starts: Array<{ line: number; source: string }> = [];
  text.split(/\r?\n/).forEach((l, i) => {
    const m = /^Source:\s*(\S+)/.exec(l);
    if (m) {
      const n = normalizeUrl(m[1]!);
      if (n) starts.push({ line: i, source: n }); // i is the 0-based "Source:" line → the title is line i (1-based)
    }
  });
  return {
    sources: starts.map((s) => s.source),
    sectionAt: (line) => {
      let found: string | undefined;
      for (const s of starts) {
        if (s.line <= line) found = s.source; // 1-based `line` ≥ title line
        else break;
      }
      return found;
    },
  };
}

function tagMatches(ms: Match[], page: string, readFrom: string, readAs: ReadAs, section?: (line: number) => string | undefined): PageMatch[] {
  return ms.map((m) => ({
    ...m,
    page,
    readFrom,
    readAs,
    confidence: readAs === "html" ? "low" : "high",
    ...(section ? { section: section(m.line) } : {}),
  }));
}

async function main(): Promise<void> {
  const refresh = process.argv.includes("--refresh");
  const f = new PoliteFetcher({ cacheDir: CACHE_DIR, concurrency: 2, delayMs: 400, refresh });

  // 1. index documents
  const [llmsChain, sitemapChain, fullChain] = [await f.getFollow(LLMS_URL), await f.getFollow(SITEMAP_URL), await f.getFollow(LLMS_FULL_URL)];
  const llms = llmsChain.at(-1)!;
  const sitemap = sitemapChain.at(-1)!;
  const full = fullChain.at(-1)!;
  for (const r of [llms, sitemap, full]) {
    if (r.status !== 200) throw new Error(`${r.url} returned ${r.status}`);
  }

  // 2. page set
  const links = extractLinks(llms.body, LLMS_URL);
  const docsLinks = links.filter((l) => isDocsUrl(l.absolute));
  const otherLinks = links.filter((l) => !isDocsUrl(l.absolute));
  const isPage = (u: string) => !/\.(txt|xml)$/i.test(new URL(u).pathname);
  const llmsPageLinks = docsLinks.filter((l) => isPage(l.absolute));
  const sitemapLocs = parseSitemap(sitemap.body).filter(isDocsUrl);

  const rawLlms = new Set(llmsPageLinks.map((l) => l.absolute));
  const rawSitemap = new Set(sitemapLocs);
  const normLlms = new Set(llmsPageLinks.map((l) => l.normalized));
  const normSitemap = new Set(sitemapLocs.map((u) => normalizeUrl(u)!).filter(Boolean));

  const allPages = new Map<string, SourceTag[]>();
  for (const u of normLlms) allPages.set(u, ["llms.txt"]);
  for (const u of normSitemap) allPages.set(u, [...(allPages.get(u) ?? []), "sitemap"]);

  // 3. read every page (.md first, HTML fallback); the fetcher keeps ≤2 requests in flight
  const pageEntries = [...allPages.entries()].sort(([a], [b]) => a.localeCompare(b));
  let done = 0;
  const results = await Promise.all(
    pageEntries.map(async ([url, sources]) => {
      const r = await readPage(f, url, sources);
      done++;
      if (done % 10 === 0 || done === pageEntries.length) process.stdout.write(`  pages ${done}/${pageEntries.length}\n`);
      return r;
    }),
  );

  // 4. link checks: llms.txt links missing from the sitemap, plus evidence URLs from FINDINGS.md
  const llmsOnly = [...normLlms].filter((u) => !normSitemap.has(u));
  const toCheck = new Map<string, string>();
  for (const u of llmsOnly) {
    const asWritten = llmsPageLinks.find((l) => l.normalized === u)!;
    toCheck.set(asWritten.absolute.replace(/#.*$/, ""), `llms.txt link not in sitemap (llms.txt line ${asWritten.line})`);
  }
  for (const e of EVIDENCE_URLS) if (!toCheck.has(e.url)) toCheck.set(e.url, e.why);
  const linkChecks: LinkCheck[] = [];
  for (const [url, why] of toCheck) linkChecks.push(await linkCheck(f, url, why));

  // 5. extract patterns
  const matches: PageMatch[] = [];
  matches.push(...tagMatches(extractAll(toLines(llms.body)), LLMS_URL, LLMS_URL, "txt"));
  const sections = llmsFullSections(full.body);
  matches.push(...tagMatches(extractAll(toLines(full.body)), LLMS_FULL_URL, LLMS_FULL_URL, "txt", sections.sectionAt));
  for (const { page, body } of results) {
    if (body === null || page.readFrom === null) continue;
    matches.push(...tagMatches(extractAll(toLines(body)), page.url, page.readFrom, page.readAs));
  }

  // 6. coverage
  const fullSources = new Set(sections.sources);
  const inBoth = (a: Set<string>, b: Set<string>) => [...a].filter((x) => b.has(x)).length;

  const fetchedTimes = [llms, sitemap, full, ...results.map((r) => r.page)]
    .map((r) => r.fetchedAt)
    .filter((t): t is string => !!t)
    .sort();

  const report: Report = {
    generatedAt: new Date().toISOString(),
    fetchWindow: { first: fetchedTimes[0] ?? null, last: fetchedTimes.at(-1) ?? null },
    requests: { network: f.networkRequests, cacheHits: f.cacheHits },
    sources: { llmsTxt: LLMS_URL, llmsFull: LLMS_FULL_URL, sitemap: SITEMAP_URL },
    coverage: {
      raw: {
        llmsDocsLinks: rawLlms.size,
        sitemap: rawSitemap.size,
        inBoth: inBoth(rawLlms, rawSitemap),
        sitemapNotInLlms: setDiff(rawSitemap, rawLlms),
        llmsNotInSitemap: setDiff(rawLlms, rawSitemap),
      },
      normalized: {
        llmsDocsLinks: normLlms.size,
        sitemap: normSitemap.size,
        inBoth: inBoth(normLlms, normSitemap),
        sitemapNotInLlms: setDiff(normSitemap, normLlms),
        llmsNotInSitemap: setDiff(normLlms, normSitemap),
      },
      llmsFull: {
        sections: sections.sources.length,
        sectionsInSitemap: [...fullSources].filter((s) => normSitemap.has(s)).length,
        sitemapIncluded: [...normSitemap].filter((s) => fullSources.has(s)).length,
        sitemapOmitted: setDiff(normSitemap, fullSources),
        notInSitemap: setDiff(fullSources, normSitemap),
        llmsLinkedOmitted: setDiff(normLlms, fullSources),
      },
    },
    linkChecks,
    notFetched: otherLinks
      .map((l: ListedLink) => ({ host: hostOf(l.absolute), url: l.raw, line: l.line }))
      .sort((a, b) => a.host.localeCompare(b.host) || a.line - b.line),
    pages: results.map((r) => r.page),
    matches,
  };

  await mkdir(REPORT_DIR, { recursive: true });
  await writeFile(path.join(REPORT_DIR, "docs-consistency.json"), JSON.stringify(report, null, 2) + "\n", "utf8");
  await writeFile(path.join(REPORT_DIR, "docs-consistency.md"), renderMarkdown(report), "utf8");
  console.log(`pages: ${results.length} (md ${results.filter((r) => r.page.readAs === "md").length}, html ${results.filter((r) => r.page.readAs === "html").length}, unavailable ${results.filter((r) => r.page.readAs === "unavailable").length})`);
  console.log(`matches: ${matches.length}; network requests: ${f.networkRequests}; cache hits: ${f.cacheHits}`);
  console.log(`wrote reports/docs-consistency.md and reports/docs-consistency.json`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

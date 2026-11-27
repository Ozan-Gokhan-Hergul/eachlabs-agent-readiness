/**
 * Polite, cached HTTP GET for public, unauthenticated each::labs pages and endpoints.
 *
 * - Only hosts in `allowedHosts` (default: the docs host) may be requested; anything else throws.
 *   Used by docs-check (docs.eachlabs.ai) and catalog (api.eachlabs.ai, public GETs only).
 * - At most `concurrency` (default 2) requests in flight, with a delay before each request.
 * - Every response (body + metadata) is cached under the given cacheDir (data/cache/...). A cached response is
 *   reused unless `refresh` is set, so re-running the tool makes no requests.
 * - Redirects are not followed automatically: each hop is recorded so moved pages are visible.
 * - No credentials are ever sent. This module does not read .env.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export const DOCS_HOSTS: ReadonlySet<string> = new Set(["docs.eachlabs.ai"]);
const USER_AGENT = "eachlabs-agent-readiness/0.1";

/**
 * docs.eachlabs.ai negotiates on Accept: asking for text/markdown returns the Markdown source
 * even on the page URL. "markdown" is what an LLM client asks for; "html" is what a browser asks for.
 */
export type Want = "markdown" | "html" | "json";
const ACCEPT: Record<Want, string> = {
  json: "application/json",
  markdown: "text/markdown, text/plain;q=0.9, text/html;q=0.8, */*;q=0.5",
  html: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
};

export interface CachedResponse {
  url: string;
  want: Want;
  status: number;
  contentType: string;
  location: string | null;
  fetchedAt: string; // ISO 8601, UTC
  fromCache: boolean;
  body: string;
}

export interface FetchOptions {
  cacheDir: string;
  concurrency?: number;
  delayMs?: number;
  refresh?: boolean;
  allowedHosts?: ReadonlySet<string>;
  userAgent?: string;
}

export class PoliteFetcher {
  private readonly cacheDir: string;
  private readonly concurrency: number;
  private readonly delayMs: number;
  private readonly refresh: boolean;
  private readonly allowedHosts: ReadonlySet<string>;
  private readonly userAgent: string;
  private active = 0;
  private queue: Array<() => void> = [];
  private inflight = new Map<string, Promise<CachedResponse>>();
  networkRequests = 0;
  cacheHits = 0;

  constructor(opts: FetchOptions) {
    this.cacheDir = opts.cacheDir;
    this.concurrency = Math.min(opts.concurrency ?? 2, 2); // hard cap from CLAUDE.md
    this.delayMs = opts.delayMs ?? 400;
    this.refresh = opts.refresh ?? false;
    this.allowedHosts = opts.allowedHosts ?? DOCS_HOSTS;
    this.userAgent = opts.userAgent ?? USER_AGENT;
  }

  /** Single GET, no redirect following. Cached per (url, want). */
  get(url: string, want: Want = "markdown"): Promise<CachedResponse> {
    const key = `${want} ${url}`;
    const existing = this.inflight.get(key);
    if (existing) return existing;
    const p = this.getUncoalesced(url, want);
    this.inflight.set(key, p);
    return p;
  }

  /** GET and follow up to `maxHops` redirects (each hop is cached). Returns every hop. */
  async getFollow(url: string, want: Want = "markdown", maxHops = 5): Promise<CachedResponse[]> {
    const chain: CachedResponse[] = [];
    let current = url;
    for (let i = 0; i <= maxHops; i++) {
      const res = await this.get(current, want);
      chain.push(res);
      if (res.status >= 300 && res.status < 400 && res.location) {
        const next = new URL(res.location, current).href;
        if (!this.allowedHosts.has(new URL(next).host)) break; // record, but never leave the allowed hosts
        current = next;
        continue;
      }
      break;
    }
    return chain;
  }

  private cachePaths(url: string, want: Want): { body: string; meta: string } {
    const u = new URL(url);
    const slug = (u.host + u.pathname + u.search).replace(/[^a-zA-Z0-9._-]+/g, "_").slice(0, 120);
    const hash = createHash("sha256").update(url).digest("hex").slice(0, 10);
    const base = path.join(this.cacheDir, `${slug}__${hash}${want === "markdown" ? "" : `__${want}`}`);
    return { body: base + ".body", meta: base + ".meta.json" };
  }

  private async getUncoalesced(url: string, want: Want): Promise<CachedResponse> {
    const host = new URL(url).host.toLowerCase();
    if (!this.allowedHosts.has(host)) {
      throw new Error(`Refusing to fetch ${url}: host ${host} is not in the allowed list`);
    }
    const paths = this.cachePaths(url, want);
    if (!this.refresh) {
      try {
        const meta = JSON.parse(await readFile(paths.meta, "utf8")) as Omit<CachedResponse, "body" | "fromCache" | "want">;
        const body = await readFile(paths.body, "utf8");
        this.cacheHits++;
        return { ...meta, want, body, fromCache: true };
      } catch {
        // not cached yet
      }
    }
    await this.acquire();
    try {
      await sleep(this.delayMs);
      this.networkRequests++;
      const res = await fetch(url, {
        redirect: "manual",
        headers: { "User-Agent": this.userAgent, Accept: ACCEPT[want] },
      });
      const body = await res.text();
      const meta = {
        url,
        status: res.status,
        contentType: res.headers.get("content-type") ?? "",
        location: res.headers.get("location"),
        fetchedAt: new Date().toISOString(),
      };
      await mkdir(this.cacheDir, { recursive: true });
      await writeFile(paths.body, body, "utf8");
      await writeFile(paths.meta, JSON.stringify(meta, null, 2), "utf8");
      return { ...meta, want, body, fromCache: false };
    } finally {
      this.release();
    }
  }

  private acquire(): Promise<void> {
    if (this.active < this.concurrency) {
      this.active++;
      return Promise.resolve();
    }
    return new Promise((resolve) => this.queue.push(() => { this.active++; resolve(); }));
  }

  private release(): void {
    this.active--;
    const next = this.queue.shift();
    if (next) next();
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

/** True if a response body looks like Markdown/plain text rather than an HTML document. */
export function looksLikeMarkdown(res: CachedResponse): boolean {
  if (res.status !== 200) return false;
  const ct = res.contentType.toLowerCase();
  if (ct.includes("text/html")) return false;
  const head = res.body.trimStart().slice(0, 200).toLowerCase();
  return !(head.startsWith("<!doctype") || head.startsWith("<html"));
}

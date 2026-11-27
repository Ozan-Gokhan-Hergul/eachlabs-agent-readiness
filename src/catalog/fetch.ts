/**
 * Public, unauthenticated catalog fetches from api.eachlabs.ai. No API key is read or sent here.
 *   GET /v1/models?limit=&offset=   (paginated list)
 *   GET /v1/models/{slug}           (details incl. cost; public per the OpenAPI page, `security: []`)
 * Cached under data/cache/api/; 1 request at a time, 1 s delay; stops on any 429 or 5xx.
 */
import { PoliteFetcher, type CachedResponse } from "../lib/polite-fetch";

export const API = "https://api.eachlabs.ai";
export const PAGE_LIMIT = 500; // documented max (1–500)

/** Identifies this review to each::labs, as agreed with Ozan (Session 02). */
export const USER_AGENT =
  "eachlabs-agent-readiness/0.1 (+https://github.com/Ozan-Gokhan-Hergul/eachlabs-agent-readiness; ozan@ozanhergul.com.tr)";

/** One request at a time with a 1 s delay (Session 02 setting for the full detail fetch). */
export function makeFetcher(refresh: boolean): PoliteFetcher {
  return new PoliteFetcher({
    cacheDir: "data/cache/api",
    concurrency: 1,
    delayMs: 1000,
    refresh,
    allowedHosts: new Set(["api.eachlabs.ai"]),
    userAgent: USER_AGENT,
  });
}

/** 429 or 5xx: the tool stops at once instead of continuing. */
export function mustStop(status: number): boolean {
  return status === 429 || status >= 500;
}

export interface ListResult {
  pages: CachedResponse[];
  models: Record<string, unknown>[];
}

/**
 * Fetch list pages until a page adds no new model IDs. The step is the size of the first page,
 * not PAGE_LIMIT: the server may return fewer items than `limit` without saying so.
 */
export async function fetchModelList(f: PoliteFetcher, maxPages = 20): Promise<ListResult> {
  const pages: CachedResponse[] = [];
  const models: Record<string, unknown>[] = [];
  const seen = new Set<string>();
  let offset = 0;
  for (let i = 0; i < maxPages; i++) {
    const url = `${API}/v1/models?limit=${PAGE_LIMIT}&offset=${offset}`;
    const res = await f.get(url, "json");
    pages.push(res);
    if (res.status !== 200) throw new Error(`GET ${url} -> ${res.status}: ${res.body.slice(0, 200)}`);
    const parsed = JSON.parse(res.body) as unknown;
    const items = Array.isArray(parsed)
      ? parsed
      : Array.isArray((parsed as { data?: unknown }).data)
        ? (parsed as { data: unknown[] }).data
        : null;
    if (!items) throw new Error(`Unexpected list shape from ${url}: ${res.body.slice(0, 200)}`);
    let added = 0;
    for (const m of items as Record<string, unknown>[]) {
      const id = String(m.id ?? m.slug);
      if (seen.has(id)) continue;
      seen.add(id);
      models.push(m);
      added++;
    }
    if (items.length === 0 || added === 0) break;
    offset += items.length;
  }
  return { pages, models };
}

export function fetchModelDetail(f: PoliteFetcher, slug: string): Promise<CachedResponse> {
  return f.get(`${API}/v1/models/${encodeURIComponent(slug)}`, "json");
}

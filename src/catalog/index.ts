/**
 * catalog:snapshot — public model catalog of api.eachlabs.ai, as ground truth for the agent eval.
 *
 *   GET /v1/models            every page (no auth)
 *   GET /v1/models/{slug}     details incl. `cost`, for a sample (default) or all models (no auth)
 *
 * No API key is read or sent. Requests: one at a time, 1 s apart, cached in data/cache/api/.
 * The run stops at once on any 429 or 5xx (exit code 2) and writes no report.
 *
 * Usage:
 *   npm run catalog:snapshot                       # list + detail sample (≤20 slugs)
 *   npm run catalog:snapshot -- --details none     # list only
 *   npm run catalog:snapshot -- --details all      # list + every model's details (~676 requests)
 *   npm run catalog:snapshot -- --refresh          # ignore the cache
 */
import { mkdir, writeFile } from "node:fs/promises";
import type { CachedResponse } from "../lib/polite-fetch";
import { extractCapabilities, fmtMedia, fmtOptions, type Capabilities } from "./capabilities";
import { fetchModelDetail, fetchModelList, makeFetcher, mustStop, PAGE_LIMIT } from "./fetch";

type Json = Record<string, unknown>;

/** Fixed part of the detail sample: F-004 models, a model with p95, models seen on the dashboard. */
const SAMPLE_FIXED = [
  "minimax-h3-image-text-to-image",
  "minimax-h3-image-image-to-image",
  "minimax-h3-image-highspeed-text-to-image",
  "minimax-h3-image-highspeed-image-to-image",
  "bytedance-seedance-2-5-flash-text-to-video",
  "flux-3-klein-text-to-image",
  "magi-2-text-to-video",
];
const SAMPLE_MAX = 20;

/** Detail responses saved verbatim to evidence/catalog/ because findings cite them. */
const EVIDENCE_SLUGS = [
  "minimax-h3-image-text-to-image", // F-004, F-005
  "minimax-h3-image-image-to-image", // F-004, F-005
  "gemini-2-0-flash-lite", // float noise in cost
  "kling-v3-4k-text-to-video", // empty `required`
];

interface ModelRow {
  slug: string;
  title: string;
  provider: string | null;
  category: string | null;
  output_type: string;
  required: string[];
  p50: number | null;
  p95: number | null;
  capabilities: Capabilities;
  request_schema: unknown;
  detail?: DetailInfo;
}

interface DetailInfo {
  status: number;
  fetchedAt: string;
  topLevelKeys: string[];
  cost: unknown;
  /** Fields in the detail response that differ from the list entry (other than cost). */
  differsFromList: string[];
  error?: string;
}

function toRow(m: Json): ModelRow {
  const schema = (m.request_schema ?? {}) as Json;
  const cat = m.category as Json | null | undefined;
  return {
    slug: String(m.slug),
    title: String(m.title ?? m.name ?? ""),
    provider: (m.provider_name as string) ?? null,
    category: cat && typeof cat === "object" ? String(cat.Slug ?? cat.slug ?? "") : null,
    output_type: String(m.output_type ?? ""),
    required: Array.isArray(schema.required) ? (schema.required as string[]) : [],
    p50: typeof m.p50 === "number" ? m.p50 : null,
    p95: typeof m.p95 === "number" ? m.p95 : null,
    capabilities: extractCapabilities(schema, String(m.output_type ?? "")),
    request_schema: m.request_schema,
  };
}

function pickSample(rows: ModelRow[]): string[] {
  const have = new Set(rows.map((r) => r.slug));
  const out = SAMPLE_FIXED.filter((s) => have.has(s));
  const covered = new Set(rows.filter((r) => out.includes(r.slug)).map((r) => r.category));
  const byCat = new Map<string, string[]>();
  for (const r of rows) {
    const c = r.category ?? "";
    if (!byCat.has(c)) byCat.set(c, []);
    byCat.get(c)!.push(r.slug);
  }
  for (const [cat, slugs] of [...byCat].sort((a, b) => a[0].localeCompare(b[0]))) {
    if (out.length >= SAMPLE_MAX) break;
    if (covered.has(cat)) continue;
    out.push([...slugs].sort()[0]!);
    covered.add(cat);
  }
  return out.slice(0, SAMPLE_MAX);
}

function detailInfo(res: CachedResponse, listEntry: Json): DetailInfo {
  const info: DetailInfo = { status: res.status, fetchedAt: res.fetchedAt, topLevelKeys: [], cost: undefined, differsFromList: [] };
  let j: Json;
  try {
    j = JSON.parse(res.body) as Json;
  } catch {
    info.error = res.body.slice(0, 300);
    return info;
  }
  if (res.status !== 200) {
    info.error = res.body.slice(0, 300);
    return info;
  }
  info.topLevelKeys = Object.keys(j);
  info.cost = j.cost;
  for (const k of Object.keys(j)) {
    if (k === "cost") continue;
    if (k in listEntry && JSON.stringify(j[k]) !== JSON.stringify(listEntry[k])) info.differsFromList.push(k);
  }
  return info;
}

// ---------------------------------------------------------------- Markdown

const esc = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");
const count = <T,>(xs: T[], f: (x: T) => string) => {
  const m = new Map<string, number>();
  for (const x of xs) m.set(f(x), (m.get(f(x)) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]);
};

function fmtCost(c: unknown): string {
  if (c === undefined) return "–";
  if (c === null) return "`null`";
  const o = c as Json;
  const rows = Array.isArray(o.rows) ? o.rows.length : "–";
  const dep = Array.isArray(o.depends_on) ? (o.depends_on as string[]).join(", ") || "–" : "–";
  return `${o.type ?? "?"}; amount ${o.amount ?? "null"}; unit ${o.unit ?? "null"}; min ${o.min ?? "null"}; max ${o.max ?? "null"}; "${esc(String(o.estimate ?? ""))}"; depends_on: ${dep}; rows: ${rows}`;
}

function markdown(rows: ModelRow[], pages: CachedResponse[], listRaw: Json[], meta: { generatedAt: string; requests: number; cacheHits: number; detailsMode: string }): string {
  const L: string[] = [];
  const fetched = [...pages.map((p) => p.fetchedAt), ...rows.flatMap((r) => (r.detail ? [r.detail.fetchedAt] : []))].sort();
  L.push("# Model catalog snapshot", "");
  L.push(`**Fetched (UTC):** ${fetched[0]} to ${fetched[fetched.length - 1]}  `);
  L.push(`**Report generated (UTC):** ${meta.generatedAt}  `);
  L.push(`**Tool:** \`npm run catalog:snapshot\` (\`src/catalog/\`). Public endpoints only, no API key. Network requests this run: ${meta.requests}; cache hits: ${meta.cacheHits}. Details mode: \`${meta.detailsMode}\`.  `);
  L.push("**Data:** [`model-catalog-slim.json`](model-catalog-slim.json) (committed, dated: slug, category, output type, capabilities, cost summary per model). The full JSON with raw `request_schema` and detail responses is written to `data/catalog/model-catalog.json` (gitignored; regenerate from cache with `npm run catalog:snapshot -- --details all`, 0 requests).", "");
  L.push("Capabilities are extracted from each `request_schema` by field name and schema shape (`src/catalog/capabilities.ts`). They are a heuristic summary; the raw schema in the JSON is the source.", "");

  // List endpoint
  L.push("## List endpoint: `GET /v1/models`", "");
  L.push("| Request | Status | Items | Fetched (UTC) |", "|---|---|---|---|");
  for (const p of pages) {
    let n: string | number = "?";
    try {
      const a = JSON.parse(p.body);
      n = Array.isArray(a) ? a.length : "?";
    } catch {}
    L.push(`| \`${new URL(p.url).pathname}${new URL(p.url).search}\` | ${p.status} | ${n} | ${p.fetchedAt} |`);
  }
  L.push("");
  L.push(`- **Models:** ${rows.length} unique (by \`id\`). Requested \`limit=${PAGE_LIMIT}\` (documented range 1–500); the largest page returned ${Math.max(...pages.map((p) => { try { const a = JSON.parse(p.body); return Array.isArray(a) ? a.length : 0; } catch { return 0; } }))} items.`);
  const keyCounts = count(listRaw.flatMap((m) => Object.keys(m)), (k) => k);
  L.push(`- **Fields returned** (models carrying each): ${keyCounts.map(([k, n]) => `\`${k}\` ${n}`).join(", ")}.`);
  L.push(`- **\`output_type\` values:** ${count(rows, (r) => r.output_type).map(([k, n]) => `\`${k}\` ${n}`).join(", ")}.`);
  const mc = count(listRaw, (m) => String((m.category as Json | undefined)?.ModelCount));
  L.push(`- **\`category.ModelCount\` values:** ${mc.map(([k, n]) => `\`${k}\` on ${n} models`).join(", ")}.`);
  L.push(`- **\`version\` values:** ${count(listRaw, (m) => JSON.stringify(m.version)).map(([k, n]) => `\`${k}\` ${n}`).join(", ")}.`, "");

  // p50/p95
  const p50 = rows.filter((r) => r.p50 !== null).map((r) => r.p50!) ;
  const p95 = rows.filter((r) => r.p95 !== null);
  L.push("## `p50` / `p95`", "");
  L.push(`- Present on ${p50.length} of ${rows.length} models (\`p50\`) and ${p95.length} of ${rows.length} (\`p95\`). Absent means the key is missing, not \`null\`.`);
  if (p50.length) L.push(`- \`p50\` range: ${Math.min(...p50)} to ${Math.max(...p50)}; median of values ${[...p50].sort((a, b) => a - b)[Math.floor(p50.length / 2)]}. No unit is given in the response.`);
  L.push(`- Models with \`p95\`: ${p95.map((r) => `\`${r.slug}\` (p50 ${r.p50}, p95 ${r.p95})`).join(", ") || "none"}.`);
  L.push("- What they measure is covered in `docs/FINDINGS.md` (search of the docs, not a guess).", "");

  // Summary
  L.push("## Summary", "");
  L.push("| Category | Models | 9:16 yes | 9:16 unknown | Text-only possible | Has duration options | Has voice/language options |", "|---|---|---|---|---|---|---|");
  for (const [cat] of count(rows, (r) => r.category ?? "")) {
    const rs = rows.filter((r) => (r.category ?? "") === cat);
    L.push(`| ${cat} | ${rs.length} | ${rs.filter((r) => r.capabilities.supports9x16 === "yes").length} | ${rs.filter((r) => r.capabilities.supports9x16 === "unknown").length} | ${rs.filter((r) => r.capabilities.textOnlyPossible).length} | ${rs.filter((r) => r.capabilities.duration.length).length} | ${rs.filter((r) => r.capabilities.voiceLanguage.length).length} |`);
  }
  L.push("");

  // Details
  const withDetail = rows.filter((r) => r.detail);
  L.push("## Model details: `GET /v1/models/{slug}`", "");
  if (!withDetail.length) L.push("Not fetched in this run.", "");
  else {
    L.push(`${withDetail.length} models. Sent without an API key.`, "");
    L.push("| Slug | Status | Top-level keys | Differs from list entry | `cost` |", "|---|---|---|---|---|");
    for (const r of withDetail) {
      const d = r.detail!;
      L.push(`| \`${r.slug}\` | ${d.status} | ${d.topLevelKeys.map((k) => `\`${k}\``).join(", ") || "–"} | ${d.differsFromList.join(", ") || "–"} | ${d.error ? "error: `" + esc(d.error) + "`" : fmtCost(d.cost)} |`);
    }
    L.push("");
  }

  // F-004
  L.push("## F-004: MiniMax H3 Image request schemas", "");
  L.push("| Slug | Title | Category | Required | Media inputs |", "|---|---|---|---|---|");
  for (const r of rows.filter((r) => /^minimax-h3-image/.test(r.slug)))
    L.push(`| \`${r.slug}\` | ${esc(r.title)} | ${r.category} | ${r.required.map((x) => `\`${x}\``).join(", ")} | ${esc(fmtMedia(r.capabilities.mediaInputs)) || "–"} |`);
  L.push("");

  // Full table
  L.push("## Capabilities by model", "");
  L.push("Columns: required inputs; aspect/size options (9:16 support); duration; resolution/quality; voice/language; media inputs (`[]` = list, `≤n` = maxItems). `cond.` = the schema has `if`/`then`/`allOf`/`anyOf`/`oneOf`/`not`, so requirements may depend on other inputs.", "");
  for (const [cat] of [...count(rows, (r) => r.category ?? "")].sort((a, b) => a[0].localeCompare(b[0]))) {
    L.push(`### ${cat}`, "");
    L.push("| Slug | Output | Required | Aspect (9:16) | Duration | Resolution / quality | Voice / language | Media inputs | p50 | p95 |", "|---|---|---|---|---|---|---|---|---|---|");
    for (const r of rows.filter((x) => (x.category ?? "") === cat).sort((a, b) => a.slug.localeCompare(b.slug))) {
      const c = r.capabilities;
      L.push(
        `| \`${r.slug}\`${c.conditionalSchema ? " (cond.)" : ""} | ${r.output_type} | ${r.required.join(", ")} | ${esc(fmtOptions(c.aspect)) || "–"} (${c.supports9x16}) | ${esc(fmtOptions(c.duration)) || "–"} | ${esc(fmtOptions(c.resolution)) || "–"} | ${esc(fmtOptions(c.voiceLanguage, 5)) || "–"} | ${esc(fmtMedia(c.mediaInputs)) || "–"} | ${r.p50 ?? "–"} | ${r.p95 ?? "–"} |`,
      );
    }
    L.push("");
  }
  return L.join("\n");
}

// ---------------------------------------------------------------- evidence

/** List-page metadata (pagination cap) and a few raw detail responses, committed under evidence/. */
async function writeEvidence(f: ReturnType<typeof makeFetcher>, pages: CachedResponse[]) {
  await mkdir("evidence/catalog", { recursive: true });
  const listPages = pages.map((p) => {
    const a = JSON.parse(p.body) as Json[];
    return {
      request: `GET ${p.url}`,
      authHeader: "none",
      status: p.status,
      contentType: p.contentType,
      fetchedAt: p.fetchedAt,
      items: a.length,
      firstSlug: a[0]?.slug ?? null,
      lastSlug: a[a.length - 1]?.slug ?? null,
    };
  });
  await writeFile("evidence/catalog/list-pages.json", JSON.stringify(listPages, null, 2) + "\n", "utf8");
  // Raw list entries (verbatim) for the evidence slugs: shows the real list fields, output_type, category, p50/p95.
  const raw = pages.flatMap((p) => JSON.parse(p.body) as Json[]).filter((m) => EVIDENCE_SLUGS.includes(String(m.slug)));
  await writeFile("evidence/catalog/list-entries-sample.json", JSON.stringify(raw, null, 2) + "\n", "utf8");
  for (const slug of EVIDENCE_SLUGS) {
    const res = await fetchModelDetail(f, slug); // cached by now
    const out = {
      request: `GET ${res.url}`,
      authHeader: "none",
      status: res.status,
      contentType: res.contentType,
      fetchedAt: res.fetchedAt,
      body: JSON.parse(res.body) as unknown,
    };
    await writeFile(`evidence/catalog/detail-${slug}.json`, JSON.stringify(out, null, 2) + "\n", "utf8");
  }
}

// ---------------------------------------------------------------- slim snapshot

/** Full catalog (raw schemas, ~2.8 MB): gitignored, regenerable from cache. */
const FULL_JSON = "data/catalog/model-catalog.json";
/** Slim, dated snapshot (committed): ground truth for the agent eval (src/eval-truth/). */
export const SLIM_JSON = "reports/model-catalog-slim.json";

function slimSnapshot(rows: ModelRow[], pages: CachedResponse[], generatedAt: string, detailsMode: string) {
  const fetched = [...pages.map((p) => p.fetchedAt), ...rows.flatMap((r) => (r.detail ? [r.detail.fetchedAt] : []))].sort();
  return {
    snapshot: {
      fetchedFrom: fetched[0],
      fetchedTo: fetched[fetched.length - 1],
      generatedAt,
      detailsMode,
      source: "GET https://api.eachlabs.ai/v1/models and /v1/models/{slug} (public, no auth)",
      note: "Raw request_schema omitted; see data/catalog/model-catalog.json (regenerate with npm run catalog:snapshot -- --details all).",
    },
    models: rows.map((r) => {
      const c = (r.detail?.cost ?? null) as Json | null;
      return {
        slug: r.slug,
        title: r.title,
        provider: r.provider,
        category: r.category,
        output_type: r.output_type,
        required: r.required,
        p50: r.p50,
        p95: r.p95,
        capabilities: r.capabilities,
        cost: c
          ? { type: c.type ?? null, amount: c.amount ?? null, unit: c.unit ?? null, min: c.min ?? null, max: c.max ?? null, estimate: c.estimate ?? null, depends_on: c.depends_on ?? [], rows: c.rows ?? [] }
          : null,
      };
    }),
  };
}

/** One model per line: small, and a catalog refresh shows up as a readable per-model diff. */
function slimText(s: ReturnType<typeof slimSnapshot>): string {
  const models = s.models.map((m) => "  " + JSON.stringify(m)).join(",\n");
  return `{\n "snapshot": ${JSON.stringify(s.snapshot, null, 1).replace(/\n/g, "\n ")},\n "models": [\n${models}\n ]\n}\n`;
}

// ---------------------------------------------------------------- main

async function main() {
  const argv = process.argv.slice(2);
  const refresh = argv.includes("--refresh");
  const di = argv.indexOf("--details");
  const detailsMode = di >= 0 ? (argv[di + 1] ?? "sample") : "sample";
  if (!["sample", "all", "none"].includes(detailsMode)) throw new Error(`--details must be sample, all or none`);

  const f = makeFetcher(refresh);
  const { pages, models: listRaw } = await fetchModelList(f);
  const rows = listRaw.map(toRow);
  const bySlug = new Map(listRaw.map((m) => [String(m.slug), m]));
  console.log(`list: ${rows.length} models from ${pages.length} pages`);

  const slugs = detailsMode === "all" ? rows.map((r) => r.slug) : detailsMode === "sample" ? pickSample(rows) : [];
  if (slugs.length) {
    // Sequential. Stop on 401/403 (route needs auth) and at once on 429/5xx.
    let done = 0;
    for (const slug of slugs) {
      const res = await fetchModelDetail(f, slug);
      if (mustStop(res.status)) {
        console.error(`STOP: GET /v1/models/${slug} -> ${res.status} at ${res.fetchedAt} after ${done} details. Body: ${res.body.slice(0, 300)}`);
        process.exit(2);
      }
      rows.find((r) => r.slug === slug)!.detail = detailInfo(res, bySlug.get(slug)!);
      done++;
      if (res.status === 401 || res.status === 403) {
        console.log(`detail ${slug} -> ${res.status}; the detail route needs auth. Not fetching the rest.`);
        break;
      }
      if (done % 50 === 0) console.log(`details: ${done}/${slugs.length} (network ${f.networkRequests})`);
    }
    console.log(`details: ${slugs.length} slugs (${detailsMode})`);
  }

  const generatedAt = new Date().toISOString();
  await writeEvidence(f, pages);
  await mkdir("reports", { recursive: true });
  const json = {
    generatedAt,
    source: "https://api.eachlabs.ai/v1/models (public, no auth)",
    detailsMode,
    listPages: pages.map((p) => ({ url: p.url, status: p.status, fetchedAt: p.fetchedAt })),
    models: rows,
  };
  await mkdir("data/catalog", { recursive: true });
  await writeFile(FULL_JSON, JSON.stringify(json, null, 1) + "\n", "utf8");
  await writeFile(SLIM_JSON, slimText(slimSnapshot(rows, pages, generatedAt, detailsMode)), "utf8");
  await writeFile(
    "reports/model-catalog.md",
    markdown(rows, pages, listRaw, { generatedAt, requests: f.networkRequests, cacheHits: f.cacheHits, detailsMode }),
    "utf8",
  );
  console.log(`network requests: ${f.networkRequests}; cache hits: ${f.cacheHits}`);
  console.log(`wrote reports/model-catalog.md, ${SLIM_JSON} and ${FULL_JSON} (gitignored)`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

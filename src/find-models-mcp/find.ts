/**
 * find_models: filter, price, sort and page the catalog snapshot. Pure function, no I/O, so the
 * whole tool contract is unit-testable without starting a server.
 */
import { durationOptions, supportsDuration, supportsLanguage, type SlimModel } from "../eval-truth/rules";
import type { Catalog } from "./catalog";
import { closest, ToolInputError } from "./errors";
import { comparablePrice, priceInfo, type PriceInfo } from "./pricing";
import { formatEdge, maxShortEdge, MIN_RESOLUTION_VALUES } from "./resolution";

export const INPUT_KINDS = ["text", "image", "video", "audio"] as const;
export type InputKind = (typeof INPUT_KINDS)[number];
export const SORTS = ["price", "p50"] as const;
export const LIMIT_DEFAULT = 10;
export const LIMIT_MAX = 50;

export interface FindArgs {
  task?: string;
  output_type?: string;
  inputs?: string[];
  aspect_ratio?: string;
  duration_seconds?: number;
  min_resolution?: string;
  language?: string;
  max_price_usd?: number;
  sort?: string;
  limit?: number;
  offset?: number;
}

export interface Row {
  slug: string;
  title: string;
  /** Omitted when the task filter is set: every row then has that category (see FindResult.task). */
  category?: string | null;
  matched: string[];
  price: PriceInfo;
  /** Only with sort "p50". Median runtime from the catalog; its unit is not documented (F-023), see FindResult.p50_unit. */
  p50?: number | null;
}

export interface Miss {
  slug: string;
  category: string | null;
  failed: string[];
}

export interface FindResult {
  snapshot_date: string;
  total_scanned: number;
  total_matches: number;
  returned: number;
  offset: number;
  has_more: boolean;
  next_offset: number | null;
  /** The task filter, when set: the category of every row. */
  task?: string;
  sort: string;
  /** Only with sort "p50": always "undocumented". */
  p50_unit?: string;
  price_note: string;
  results: Row[];
  no_match?: string;
  nearest_misses?: Miss[];
}

/** Validated arguments, with defaults applied. */
export interface Filters {
  sort: string;
  limit: number;
  offset: number;
  task?: string;
  output_type?: string;
  inputs?: InputKind[];
  aspect_ratio?: string;
  duration_seconds?: number;
  min_resolution?: string;
  minResolutionPx?: number;
  language?: string[];
  max_price_usd?: number;
}

function list(xs: readonly string[]): string {
  return xs.join(", ");
}

/** Validate every argument up front; each error names the bad value and the valid ones. */
export function validate(cat: Catalog, a: FindArgs): Filters {
  const f: Filters = { sort: "price", limit: LIMIT_DEFAULT, offset: 0 };
  if (a.task !== undefined) {
    const t = a.task.trim().toLowerCase();
    if (!cat.categories.includes(t)) {
      const near = closest(t, cat.categories, 3);
      throw new ToolInputError(
        `Unknown task "${a.task}". Closest: ${list(near)}. Valid values: ${list(cat.categories)}. ` +
          `If none fits, the catalog has no model for that task.`,
      );
    }
    f.task = t;
  }
  if (a.output_type !== undefined) {
    const o = a.output_type.trim().toLowerCase();
    if (!cat.outputTypes.includes(o)) throw new ToolInputError(`Unknown output_type "${a.output_type}". Valid values: ${list(cat.outputTypes)}.`);
    f.output_type = o;
  }
  if (a.inputs !== undefined) {
    const bad = a.inputs.filter((i) => !(INPUT_KINDS as readonly string[]).includes(i.trim().toLowerCase()));
    if (bad.length) throw new ToolInputError(`Unknown input kind(s) ${bad.map((b) => `"${b}"`).join(", ")} in inputs. Valid values: ${list(INPUT_KINDS)}.`);
    if (!a.inputs.length) throw new ToolInputError(`inputs is empty. List what you can provide, e.g. ["text"] or ["text", "image"]. Valid values: ${list(INPUT_KINDS)}.`);
    f.inputs = [...new Set(a.inputs.map((i) => i.trim().toLowerCase() as InputKind))];
  }
  if (a.aspect_ratio !== undefined) {
    const r = a.aspect_ratio.trim();
    if (!/^\d+(\.\d+)?:\d+(\.\d+)?$/.test(r)) throw new ToolInputError(`Invalid aspect_ratio "${a.aspect_ratio}". Use width:height, e.g. "9:16", "16:9", "1:1", "4:5".`);
    f.aspect_ratio = r;
  }
  if (a.duration_seconds !== undefined) {
    if (!Number.isFinite(a.duration_seconds) || a.duration_seconds <= 0 || a.duration_seconds > 600)
      throw new ToolInputError(`Invalid duration_seconds ${a.duration_seconds}. Use a number of seconds between 1 and 600, e.g. 5 or 10.`);
    f.duration_seconds = a.duration_seconds;
  }
  if (a.min_resolution !== undefined) {
    const k = a.min_resolution.trim().toLowerCase();
    const px = MIN_RESOLUTION_VALUES[k];
    if (px === undefined) throw new ToolInputError(`Invalid min_resolution "${a.min_resolution}". Valid values: ${list(Object.keys(MIN_RESOLUTION_VALUES))}.`);
    f.min_resolution = k;
    f.minResolutionPx = px;
  }
  if (a.language !== undefined) {
    const l = a.language.trim();
    if (!l) throw new ToolInputError(`language is empty. Use an ISO 639-1 code ("tr") or an English name ("Turkish").`);
    f.language = languageForms(l);
  }
  if (a.max_price_usd !== undefined) {
    if (!Number.isFinite(a.max_price_usd) || a.max_price_usd < 0) throw new ToolInputError(`Invalid max_price_usd ${a.max_price_usd}. Use a dollar amount ≥ 0, e.g. 0.05.`);
    f.max_price_usd = a.max_price_usd;
  }
  if (a.sort !== undefined) {
    const s = a.sort.trim().toLowerCase();
    if (!(SORTS as readonly string[]).includes(s)) throw new ToolInputError(`Invalid sort "${a.sort}". Valid values: ${list(SORTS)}.`);
    f.sort = s;
  }
  if (a.limit !== undefined) {
    if (!Number.isInteger(a.limit) || a.limit < 1 || a.limit > LIMIT_MAX)
      throw new ToolInputError(`Invalid limit ${a.limit}. Use a whole number from 1 to ${LIMIT_MAX}; page with offset and next_offset for more.`);
    f.limit = a.limit;
  }
  if (a.offset !== undefined) {
    if (!Number.isInteger(a.offset) || a.offset < 0) throw new ToolInputError(`Invalid offset ${a.offset}. Use a whole number ≥ 0, normally the next_offset of the previous page.`);
    f.offset = a.offset;
  }
  return f;
}

/** "tr" → ["tr", "turkish"]; "Turkish" → ["turkish", "tr"]. */
export function languageForms(input: string): string[] {
  const x = input.toLowerCase();
  const names = new Intl.DisplayNames(["en"], { type: "language" });
  if (/^[a-z]{2,3}(-[a-z]{2})?$/i.test(x)) {
    const n = names.of(x.split("-")[0]!)?.toLowerCase();
    return n && n !== x ? [x, n] : [x];
  }
  for (const code of COMMON_CODES) if (names.of(code)?.toLowerCase() === x) return [x, code];
  return [x];
}

const COMMON_CODES = "ar bg bn cs da de el en es et fa fi fr he hi hr hu id it ja ko lt lv ms nl no pl pt ro ru sk sl sr sv sw ta th tl tr uk ur vi zh".split(" ");

const PROMPT_FIELD = /^(prompt|text|input_text|script|lyrics)$/i;

interface Evaluation {
  failed: string[];
  matched: string[];
  price: PriceInfo;
}

function short(vals: Array<string | number | boolean>, n = 4): string {
  const s = vals.slice(0, n).map(String).join(", ");
  return vals.length > n ? `${s}, …` : s;
}

export function evaluate(m: SlimModel, f: Filters): Evaluation {
  const failed: string[] = [];
  const matched: string[] = [];
  const c = m.capabilities;

  if (f.task) {
    if (m.category !== f.task) failed.push(`category is ${m.category ?? "none"}`);
  }
  if (f.output_type) {
    if (m.output_type === f.output_type) matched.push(`outputs ${f.output_type}`);
    else failed.push(`outputs ${m.output_type}`);
  }
  if (f.inputs) {
    const have = new Set<string>(f.inputs);
    const requiredMedia = [...new Set(c.mediaInputs.filter((i) => i.required).map((i) => i.kind))];
    const needsText = m.required.some((r) => PROMPT_FIELD.test(r));
    const missing = [...(needsText && !have.has("text") ? ["text"] : []), ...requiredMedia.filter((k) => !have.has(k))];
    if (missing.length) failed.push(`requires ${missing.join(" + ")} input`);
    else matched.push(`needs ${[...(needsText ? ["text"] : []), ...requiredMedia].join("+") || "nothing required"}`);
  }
  if (f.aspect_ratio) {
    const vals = c.aspect.flatMap((o) => o.values ?? []).map(String);
    const ok = vals.includes(f.aspect_ratio) || (f.aspect_ratio === "9:16" && c.supports9x16 === "yes");
    if (ok) matched.push(f.aspect_ratio);
    else failed.push(vals.length ? `no ${f.aspect_ratio} option (has ${short(vals)})` : `no aspect ratio option in schema`);
  }
  if (f.duration_seconds !== undefined) {
    if (supportsDuration(m, f.duration_seconds)) matched.push(`${f.duration_seconds} s`);
    else {
      const opts = durationOptions(m).map((d) => (typeof d === "number" ? String(d) : `${d.min}–${d.max}`));
      failed.push(opts.length ? `no ${f.duration_seconds} s option (has ${short(opts)} s)` : `no duration option in schema`);
    }
  }
  if (f.minResolutionPx !== undefined) {
    const max = maxShortEdge(m);
    if (max === null) failed.push(`resolution not stated in schema`);
    else if (max < f.minResolutionPx) failed.push(`max resolution ${formatEdge(max)}`);
    else matched.push(`max ${formatEdge(max)}`);
  }
  if (f.language) {
    if (supportsLanguage(m, f.language)) matched.push(`language ${f.language[0]}`);
    else failed.push(`no ${f.language[0]} voice/language option`);
  }
  const price = priceInfo(m, { durationSeconds: f.duration_seconds, minResolutionPx: f.minResolutionPx });
  if (f.max_price_usd !== undefined) {
    const p = comparablePrice(price);
    if (p === null) failed.push(price.status === "rate_only" ? `price needs duration_seconds` : `price can't be estimated ahead`);
    else if (p > f.max_price_usd) failed.push(`est. $${p} > max $${f.max_price_usd}`);

  }
  return { failed, matched, price };
}

/** One legend for all rows, so each row stays short. */
export function priceNote(f: Filters): string {
  const clip = f.duration_seconds !== undefined ? `a ${f.duration_seconds} s clip` : "1 run (per-second: rate only)";
  return (
    `USD per output (1 image or ${clip}). usd_from/usd_to: cheapest/priciest setting. ` +
    `basis "from": price at your settings unknown, may be higher. "at requested settings": requested_row's price.`
  );
}

function priceKey(p: PriceInfo): [number, number] {
  if (p.status === "estimate") return [0, p.usd_at_requested ?? p.usd_from];
  if (p.status === "rate_only") return [1, p.rate_from];
  return [2, 0];
}

export function findModels(cat: Catalog, args: FindArgs): FindResult {
  const f = validate(cat, args);
  const evaluated = cat.models.map((m) => ({ m, ...evaluate(m, f) }));
  const hits = evaluated.filter((e) => e.failed.length === 0);

  hits.sort((a, b) => {
    if (f.sort === "p50") {
      const pa = a.m.p50 ?? Number.POSITIVE_INFINITY;
      const pb = b.m.p50 ?? Number.POSITIVE_INFINITY;
      if (pa !== pb) return pa - pb;
    }
    const [ka, va] = priceKey(a.price);
    const [kb, vb] = priceKey(b.price);
    return ka - kb || va - vb || a.m.slug.localeCompare(b.m.slug);
  });

  const page = hits.slice(f.offset, f.offset + f.limit);
  const next = f.offset + page.length;
  const result: FindResult = {
    snapshot_date: cat.snapshotDate,
    total_scanned: cat.models.length,
    total_matches: hits.length,
    returned: page.length,
    offset: f.offset,
    has_more: next < hits.length,
    next_offset: next < hits.length ? next : null,
    ...(f.task ? { task: f.task } : {}),
    sort: f.sort === "p50" ? "p50 (unit undocumented), then price" : "price",
    ...(f.sort === "p50" ? { p50_unit: "undocumented: compare models with it, not wall-clock time" } : {}),
    price_note: priceNote(f),
    results: page.map((e) => {
      const row: Row = { slug: e.m.slug, title: e.m.title, ...(f.task ? {} : { category: e.m.category }), matched: e.matched, price: e.price };
      if (f.sort === "p50") row.p50 = e.m.p50;
      return row;
    }),
  };

  if (hits.length === 0) {
    result.no_match = `No model in the ${cat.snapshotDate} snapshot meets all filters (${cat.models.length} scanned). Do not substitute a near miss without telling the user what it lacks.`;
    result.nearest_misses = evaluated
      .filter((e) => e.failed.length > 0)
      .sort((a, b) => a.failed.length - b.failed.length || Number(b.m.category === f.task) - Number(a.m.category === f.task) || a.m.slug.localeCompare(b.m.slug))
      .slice(0, 3)
      .map((e) => ({ slug: e.m.slug, category: e.m.category, failed: e.failed }));
  } else if (f.offset >= hits.length) {
    result.no_match = `offset ${f.offset} is past the last match (${hits.length} matches). Use offset 0.`;
  }
  return result;
}

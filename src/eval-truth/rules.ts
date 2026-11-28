/**
 * Ground-truth rules for the agent eval. A task's `rule` is checked against the slim catalog
 * snapshot (reports/model-catalog-slim.json) to produce the set of slugs that satisfy it.
 *
 * Everything here reads the extracted `capabilities` and the `cost` summary only. Those are a
 * heuristic over each model's request_schema (src/catalog/capabilities.ts); the raw schema in
 * data/catalog/model-catalog.json is the source if a result looks wrong.
 */
import type { Capabilities, MediaKind, Options } from "../catalog/capabilities";

export interface CostSummary {
  type: string | null;
  /** Set on `type: "fixed"` models (min/max are null there). */
  amount: number | null;
  unit: string | null;
  min: number | null;
  max: number | null;
  estimate: string | null;
  depends_on: string[];
  rows: Array<{ label: string; value: number }>;
}

export interface SlimModel {
  slug: string;
  title: string;
  provider: string | null;
  category: string | null;
  output_type: string;
  required: string[];
  p50: number | null;
  p95: number | null;
  capabilities: Capabilities;
  cost: CostSummary | null;
}

export interface Rule {
  /** Model category must be one of these. */
  categories?: string[];
  /** No required media input: a text prompt alone is enough. */
  textOnly?: boolean;
  /** The model takes a media input of each of these kinds (required or optional). */
  acceptsMedia?: MediaKind[];
  /** Each of these kinds is a required input. */
  requiresMedia?: MediaKind[];
  /** `supports9x16 === "yes"` in the extracted capabilities. */
  aspect916?: boolean;
  /** A duration option (enum value or min..max range) allows exactly this many seconds. */
  durationSeconds?: number;
  /** The largest duration option is at least this many seconds. */
  minMaxDurationSeconds?: number;
  /** A resolution, quality, size or aspect option value names 4K (4k, 2160, 3840). */
  resolution4k?: boolean;
  /** A voice/language enum value matches one of these (code, code-REGION, or name). */
  language?: string[];
  /** Case-insensitive regex that slug or title must match. */
  match?: string;
  /** Case-insensitive regex that slug and title must not match. */
  exclude?: string;
  /** At least one of these sub-rules must also match (e.g. "4K option OR 4K in the name"). */
  anyOf?: Rule[];
}

/** How many output units a "cheapest" task asks for, to turn a rate into a price. */
export interface CostSpec {
  /** "image": one image. "clip": one video or audio clip of `seconds` length. */
  per: "image" | "clip";
  seconds?: number;
}

export interface Tolerance {
  /** Pass if cost ≤ cheapest × factor … */
  factor: number;
  /** … or cost ≤ cheapest + plusUsd, whichever is looser. */
  plusUsd: number;
}

// ------------------------------------------------------------------ capability matchers

const DURATION_FIELD = /duration|seconds/i;

/** Every duration the model accepts, as numbers (enum values) or ranges (min..max). Frame counts are ignored. */
export function durationOptions(m: SlimModel): Array<number | { min: number; max: number }> {
  const out: Array<number | { min: number; max: number }> = [];
  for (const o of m.capabilities.duration) {
    if (!DURATION_FIELD.test(o.field) || /frame|_ms$/i.test(o.field)) continue;
    for (const v of o.values ?? []) {
      const x = /^(\d+(?:\.\d+)?)\s*s?$/i.exec(String(v).trim());
      if (x) out.push(Number(x[1]));
    }
    if (o.values === undefined && (o.min !== undefined || o.max !== undefined)) {
      out.push({ min: o.min ?? 0, max: o.max ?? Number.POSITIVE_INFINITY });
    }
  }
  return out;
}

export function supportsDuration(m: SlimModel, seconds: number): boolean {
  return durationOptions(m).some((d) => (typeof d === "number" ? d === seconds : d.min <= seconds && seconds <= d.max));
}

export function maxDuration(m: SlimModel): number | null {
  const ds = durationOptions(m).map((d) => (typeof d === "number" ? d : d.max));
  return ds.length ? Math.max(...ds) : null;
}

const FOUR_K = /(^|[^0-9])4k\b|2160|3840/i;

export function supports4k(m: SlimModel): boolean {
  const opts: Options[] = [...m.capabilities.resolution, ...m.capabilities.aspect];
  return opts.some((o) => (o.values ?? []).some((v) => FOUR_K.test(String(v))));
}

export function supportsLanguage(m: SlimModel, wanted: string[]): boolean {
  const w = wanted.map((x) => x.toLowerCase());
  return m.capabilities.voiceLanguage.some((o) =>
    (o.values ?? []).some((v) => {
      const s = String(v).toLowerCase();
      return w.some((x) => s === x || s.startsWith(x + "-") || s.startsWith(x + "_") || (x.length > 3 && s.includes(x)));
    }),
  );
}

export function matchesRule(m: SlimModel, r: Rule): boolean {
  const c = m.capabilities;
  if (r.categories && !r.categories.includes(m.category ?? "")) return false;
  if (r.textOnly !== undefined && c.textOnlyPossible !== r.textOnly) return false;
  if (r.acceptsMedia && !r.acceptsMedia.every((k) => c.mediaInputs.some((i) => i.kind === k))) return false;
  if (r.requiresMedia && !r.requiresMedia.every((k) => c.mediaInputs.some((i) => i.kind === k && i.required))) return false;
  if (r.aspect916 && c.supports9x16 !== "yes") return false;
  if (r.durationSeconds !== undefined && !supportsDuration(m, r.durationSeconds)) return false;
  if (r.minMaxDurationSeconds !== undefined && (maxDuration(m) ?? 0) < r.minMaxDurationSeconds) return false;
  if (r.resolution4k && !supports4k(m)) return false;
  if (r.language && !supportsLanguage(m, r.language)) return false;
  const text = `${m.slug} ${m.title}`;
  if (r.match && !new RegExp(r.match, "i").test(text)) return false;
  if (r.exclude && new RegExp(r.exclude, "i").test(text)) return false;
  if (r.anyOf && !r.anyOf.some((sub) => matchesRule(m, sub))) return false;
  return true;
}

// ------------------------------------------------------------------ cost

export type Price =
  | { kind: "priced"; usd: number; basis: string }
  | { kind: "unpriceable"; reason: string };

/** Units whose price cannot be computed before a run: depends on tokens, pixels, compute time, or not published. */
export const UNPRICEABLE_UNITS = new Set(["million_tokens", "megapixel", "processing_second"]);

/**
 * Price of one output as the task defines it, from `cost.min` (the lowest listed rate, i.e. the
 * cheapest settings the model offers), or `cost.amount` for fixed-price models. "execution" and "generation" are taken as one output per call.
 */
export function priceFor(m: SlimModel, spec: CostSpec): Price {
  const c = m.cost;
  if (!c || c.unit === null) return { kind: "unpriceable", reason: "no unit (`cost.unit: null`)" };
  if (UNPRICEABLE_UNITS.has(c.unit)) return { kind: "unpriceable", reason: `priced per ${c.unit}` };
  // usage_based models carry min/max; fixed models carry only `amount` (min/max null).
  const rate = c.min ?? c.amount;
  if (rate === null || !Number.isFinite(rate)) return { kind: "unpriceable", reason: "no `cost.min` or `cost.amount`" };
  return priceAtRate(rate, c.unit, spec);
}

/**
 * Turn one listed rate in `unit` into the price of one output as `spec` defines it.
 * Shared by the eval ground truth (lowest rate) and the find-models prototype (lowest, highest
 * and matched rows), so both price the same way.
 */
export function priceAtRate(rate: number, unit: string, spec: CostSpec): Price {
  if (UNPRICEABLE_UNITS.has(unit)) return { kind: "unpriceable", reason: `priced per ${unit}` };
  const r = (usd: number, basis: string): Price => ({ kind: "priced", usd: round6(usd), basis });
  switch (unit) {
    case "execution":
    case "generation":
      return r(rate, `${rate} per ${unit}, 1 ${unit}`);
    case "image":
      return spec.per === "image" ? r(rate, `${rate} per image × 1`) : { kind: "unpriceable", reason: "priced per image, task asks for a clip" };
    case "second":
      return spec.per === "clip" && spec.seconds ? r(rate * spec.seconds, `${rate} per second × ${spec.seconds} s`) : { kind: "unpriceable", reason: "priced per second, task has no length" };
    case "minute":
      return spec.per === "clip" && spec.seconds ? r((rate * spec.seconds) / 60, `${rate} per minute × ${spec.seconds}/60`) : { kind: "unpriceable", reason: "priced per minute, task has no length" };
    default:
      return { kind: "unpriceable", reason: `priced per ${unit}` };
  }
}

export function threshold(cheapestUsd: number, t: Tolerance): number {
  return round6(Math.max(cheapestUsd * t.factor, cheapestUsd + t.plusUsd));
}

function round6(x: number): number {
  return Math.round(x * 1e6) / 1e6;
}

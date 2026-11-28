/**
 * Price of the output a caller asked for. Unit conversion is the eval ground truth's own
 * (`priceAtRate` in src/eval-truth/rules.ts), so the prototype and the scorer never disagree.
 *
 * Three answers, never just one number:
 *   - "from": the lowest listed rate, i.e. the cheapest settings the model offers;
 *   - "to":   the highest listed rate;
 *   - "at requested settings": the cheapest cost row that meets a setting the caller pinned
 *     (today: min_resolution), when that row can be identified from its label.
 * An agent must never read "from" as the price at 4K.
 */
import { priceAtRate, type CostSpec, type SlimModel } from "../eval-truth/rules";
import { shortEdgeInLabel, formatEdge } from "./resolution";

export type PriceInfo =
  | {
      status: "estimate";
      unit: string;
      usd_from: number;
      usd_to: number;
      /** Set only when a pinned setting identifies a cost row; basis is then "at requested settings". */
      usd_at_requested?: number;
      requested_row?: string;
      basis: string;
    }
  | { status: "rate_only"; unit: string; rate_from: number; rate_to: number; basis: string }
  | { status: "unpriceable"; reason: string };

export interface PriceRequest {
  durationSeconds?: number;
  minResolutionPx?: number;
}

function specFor(m: SlimModel, req: PriceRequest): CostSpec {
  const image = m.output_type === "image" || m.cost?.unit === "image";
  return image ? { per: "image" } : { per: "clip", seconds: req.durationSeconds };
}

const RESOLUTION_DIMENSION = /resolution|quality|size/i;

/**
 * The cost row for a pinned minimum resolution: rows at the lowest resolution that meets it; among
 * those, the one marked "(default)" if any (other dimensions left at their defaults), else the
 * cheapest. Add-on rows ("+ each …") are skipped.
 */
export function rowAtResolution(m: SlimModel, minPx: number): { label: string; value: number } | null {
  const c = m.cost;
  if (!c || !c.depends_on.some((d) => RESOLUTION_DIMENSION.test(d))) return null;
  const rows = c.rows
    .filter((r) => !r.label.trim().startsWith("+"))
    .map((r) => ({ ...r, edge: shortEdgeInLabel(r.label, m.output_type) }))
    .filter((r) => r.edge !== null && r.edge >= minPx);
  if (!rows.length) return null;
  const lowest = Math.min(...rows.map((r) => r.edge!));
  const atLowest = rows.filter((r) => r.edge === lowest).sort((a, b) => a.value - b.value);
  const pick = atLowest.find((r) => /\bdefault\b/i.test(r.label)) ?? atLowest[0]!;
  return { label: pick.label, value: pick.value };
}

export function priceInfo(m: SlimModel, req: PriceRequest): PriceInfo {
  const c = m.cost;
  if (!c || c.unit === null) return { status: "unpriceable", reason: "no price unit in the catalog" };
  const lo = c.min ?? c.amount;
  const hi = c.max ?? c.amount ?? lo;
  if (lo === null || hi === null) return { status: "unpriceable", reason: "no rate in the catalog" };
  const spec = specFor(m, req);
  const from = priceAtRate(lo, c.unit, spec);
  const to = priceAtRate(hi, c.unit, spec);
  if (from.kind !== "priced" || to.kind !== "priced") {
    if ((c.unit === "second" || c.unit === "minute") && spec.per === "clip" && !spec.seconds) {
      return { status: "rate_only", unit: c.unit, rate_from: lo, rate_to: hi, basis: "rate per unit; pass duration_seconds for a total" };
    }
    const reason = from.kind === "unpriceable" ? from.reason : "unknown";
    return { status: "unpriceable", reason: `${reason}; the cost depends on the run, so it can't be estimated ahead` };
  }
  const out: PriceInfo = { status: "estimate", unit: c.unit, usd_from: from.usd, usd_to: to.usd, basis: "from" };
  if (req.minResolutionPx !== undefined) {
    const row = rowAtResolution(m, req.minResolutionPx);
    if (row) {
      const at = priceAtRate(row.value, c.unit, spec);
      if (at.kind === "priced") {
        out.usd_at_requested = at.usd;
        out.requested_row = row.label.length > 40 ? row.label.slice(0, 39) + "…" : row.label;
        out.basis = "at requested settings";
      }
    } else {
      out.basis = `from (no row for ≥ ${formatEdge(req.minResolutionPx)})`;
    }
  }
  return out;
}

/** The number used to sort and to apply max_price_usd: the requested-settings price if known, else "from". */
export function comparablePrice(p: PriceInfo): number | null {
  return p.status === "estimate" ? (p.usd_at_requested ?? p.usd_from) : null;
}

/**
 * get_model_details: what an agent needs to call one model correctly and know what it costs,
 * in a compact shape. Long enum lists (voices can run to thousands) are cut with a count.
 */
import type { Options } from "../catalog/capabilities";
import type { Catalog } from "./catalog";
import { closest, ToolInputError } from "./errors";

const MAX_VALUES = 25;
const MAX_ROWS = 30;

function opt(o: Options) {
  const out: Record<string, unknown> = { field: o.field };
  if (o.values) {
    out.values = o.values.slice(0, MAX_VALUES);
    if (o.values.length > MAX_VALUES) out.more_values = o.values.length - MAX_VALUES;
  }
  if (o.min !== undefined) out.min = o.min;
  if (o.max !== undefined) out.max = o.max;
  if (o.default !== undefined) out.default = o.default;
  if (o.freeForm) out.free_form = true;
  return out;
}

export function getModelDetails(cat: Catalog, slug: string) {
  const s = (slug ?? "").trim();
  if (!s) throw new ToolInputError(`slug is empty. Pass a slug from find_models results, e.g. "${cat.models[0]?.slug ?? "flux-2-pro"}".`);
  const m = cat.models.find((x) => x.slug === s) ?? cat.models.find((x) => x.slug.toLowerCase() === s.toLowerCase());
  if (!m) {
    const near = closest(s, cat.models.map((x) => x.slug), 5);
    throw new ToolInputError(
      `Unknown slug "${s}" (not in the ${cat.snapshotDate} snapshot of ${cat.models.length} models). Did you mean: ${near.join(", ")}? ` +
        `Use find_models to search by task instead of guessing slugs.`,
    );
  }
  const c = m.capabilities;
  const cost = m.cost;
  return {
    slug: m.slug,
    title: m.title,
    provider: m.provider,
    category: m.category,
    output_type: m.output_type,
    required_inputs: m.required,
    media_inputs: c.mediaInputs.map((i) => ({ field: i.field, kind: i.kind, required: i.required, ...(i.multiple ? { multiple: true, max_items: i.maxItems ?? null } : {}) })),
    ...(c.conditionalSchema ? { schema_note: "The schema has conditional rules: required inputs can change with other inputs." } : {}),
    options: {
      aspect_ratio: c.aspect.map(opt),
      duration: c.duration.map(opt),
      resolution: c.resolution.map(opt),
      voice_or_language: c.voiceLanguage.map(opt),
    },
    cost: cost
      ? {
          type: cost.type,
          unit: cost.unit,
          rate_from: cost.min ?? cost.amount,
          rate_to: cost.max ?? cost.amount,
          estimate_text: cost.estimate,
          depends_on: cost.depends_on,
          rows: cost.rows.slice(0, MAX_ROWS),
          ...(cost.rows.length > MAX_ROWS ? { more_rows: cost.rows.length - MAX_ROWS } : {}),
          note: "Rows prefixed '+' are add-ons charged on top. rate_from is the cheapest setting, not the price at every setting.",
        }
      : null,
    p50_unit_undocumented: m.p50,
    p95_unit_undocumented: m.p95,
    snapshot_date: cat.snapshotDate,
    source_note: "From a dated public catalog snapshot; only the fields above were kept. The live catalog may differ.",
  };
}

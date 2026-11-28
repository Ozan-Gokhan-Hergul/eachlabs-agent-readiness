/**
 * Tool and parameter descriptions. These are product copy: they are what an agent reads to decide
 * which tool to call and how. Each says what the tool does, when to use it, what it does NOT do,
 * and the units.
 */
import { LIMIT_DEFAULT, LIMIT_MAX } from "./find";
import { MIN_RESOLUTION_VALUES } from "./resolution";

export function findModelsDescription(categories: string[], snapshotDate: string, total: number): string {
  return [
    `Find each::labs models that meet hard constraints, cheapest first, with an estimated price for the output you describe.`,
    ``,
    `Use it first, whenever the user needs a model for a task: "cheapest 5 s vertical video from text", "a Turkish text-to-speech voice", "image to 3D". Filters combine with AND. Leave out any filter the user didn't ask for.`,
    ``,
    `What it returns: compact rows (slug, title, category, the filters each row matched, price) and paging fields: total_matches, returned, has_more, next_offset. If nothing matches, it says so in no_match and lists up to 3 nearest_misses, each with the filters it failed. Report that to the user; don't silently pick a near miss.`,
    ``,
    `Price, in USD: usd_from is the price at the model's cheapest listed setting and usd_to at its most expensive. usd_at_requested is set only when a filter you passed (min_resolution) identifies the matching cost row. Never quote usd_from as the price at a higher resolution. Per-second models need duration_seconds for a total (otherwise status "rate_only"). Models priced per token, per megapixel, per processing second, per character, or without a unit come back as "unpriceable", with the reason.`,
    ``,
    `What it does NOT do: run or reserve a model, check your balance, or read the live catalog. It reads a dated snapshot (${snapshotDate}, ${total} models); a model added since is missing. Capabilities are read from each model's input schema; call get_model_details before you rely on a specific option. p50 runtimes (sort "p50") come from the catalog, which doesn't document their unit.`,
    ``,
    `Tasks (categories): ${categories.join(", ")}.`,
  ].join("\n");
}

export const findModelsParams = (categories: string[], outputTypes: string[]) => ({
  task: `Model category, exactly one of: ${categories.join(", ")}. There is no text-to-3d category.`,
  output_type: `What the model returns, one of: ${outputTypes.join(", ")}. 3D models report "object".`,
  inputs: `What the user can provide, e.g. ["text"] or ["text","image"]. A model matches only if every input it requires is in this list. Values: text, image, video, audio.`,
  aspect_ratio: `Output aspect ratio as width:height, e.g. "9:16" (vertical), "16:9", "1:1". Matches models that offer this exact option.`,
  duration_seconds: `Clip length in seconds (video/audio). Matches models that accept exactly this length, and turns per-second prices into a total.`,
  min_resolution: `Minimum output resolution (short edge), one of: ${Object.keys(MIN_RESOLUTION_VALUES).join(", ")}. "4k" = 2160p. Models whose schema states no resolution are excluded. Also selects the price row at that resolution.`,
  language: `Spoken or output language, as an ISO 639-1 code ("tr") or English name ("Turkish"). Matches voice and language options.`,
  max_price_usd: `Upper limit in USD for one output (1 image, or 1 clip of duration_seconds). Compared with usd_at_requested if known, else usd_from. Unpriceable models are excluded.`,
  sort: `"price" (default): cheapest first. "p50": fastest typical runtime first, then price; the p50 unit is undocumented, so compare models with it, not with wall-clock time.`,
  limit: `Rows per page, 1–${LIMIT_MAX}, default ${LIMIT_DEFAULT}. Over ${LIMIT_MAX} is an error, never a silent cap.`,
  offset: `Rows to skip. Use next_offset from the previous page.`,
});

export const GET_DETAILS_DESCRIPTION = [
  `Get one model's details from the catalog snapshot: required inputs, media inputs, the options that matter (aspect ratio, duration, resolution, voice/language, with valid values and defaults), and every cost row with its unit.`,
  ``,
  `Use it after find_models, before you recommend or call a model, to confirm an option exists and to see what each setting costs. Rates are in USD per the stated unit (image, second, execution, million_tokens, …). Rows starting with "+" are add-ons charged on top.`,
  ``,
  `What it does NOT do: run the model, return the full JSON schema, or read the live catalog. An unknown slug returns an error with the closest slugs; don't guess slugs, search with find_models.`,
].join("\n");

export const GET_DETAILS_SLUG = `Exact model slug from find_models, e.g. "flux-2-pro-text-to-image".`;

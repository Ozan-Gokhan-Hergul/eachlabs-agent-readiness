import { describe, expect, it } from "vitest";
import type { Capabilities } from "../catalog/capabilities";
import { priceFor, type CostSummary, type SlimModel } from "../eval-truth/rules";
import { fromModels, loadCatalog } from "./catalog";
import { getModelDetails } from "./details";
import { closest, ToolInputError } from "./errors";
import { findModels, languageForms } from "./find";
import { priceInfo, rowAtResolution } from "./pricing";
import { maxShortEdge, shortEdge, shortEdgeInLabel } from "./resolution";
import { respond } from "./server";

const caps = (c: Partial<Capabilities> = {}): Capabilities => ({
  aspect: [], supports9x16: "no", duration: [], resolution: [], voiceLanguage: [], mediaInputs: [],
  textOnlyPossible: true, conditionalSchema: false, ...c,
});
const cost = (c: Partial<CostSummary>): CostSummary => ({ type: "usage_based", amount: null, unit: null, min: null, max: null, estimate: null, depends_on: [], rows: [], ...c });
const model = (slug: string, m: Partial<SlimModel> = {}): SlimModel => ({
  slug, title: slug, provider: null, category: "text-to-video", output_type: "video", required: ["prompt"], p50: null, p95: null,
  capabilities: caps(), cost: null, ...m,
});

// A small, hand-made catalog: every filter has a model that passes and one that fails.
const vertical = model("vert-video", {
  p50: 40,
  capabilities: caps({
    aspect: [{ field: "aspect_ratio", values: ["16:9", "9:16"] }], supports9x16: "yes",
    duration: [{ field: "duration", values: [5, 10] }],
    resolution: [{ field: "resolution", values: ["720p", "1080p", "4k"] }],
  }),
  cost: cost({ unit: "second", min: 0.05, max: 0.4, depends_on: ["resolution"], rows: [
    { label: "720p (default)", value: 0.05 }, { label: "1080p", value: 0.1 }, { label: "4k", value: 0.4 }, { label: "+ each reference image", value: 0.9 },
  ] }),
});
const wide = model("wide-video", {
  p50: 10,
  capabilities: caps({ aspect: [{ field: "aspect_ratio", values: ["16:9"] }], duration: [{ field: "duration", min: 4, max: 15 }], resolution: [{ field: "resolution", values: ["480p", "720p"] }] }),
  cost: cost({ unit: "second", min: 0.02, max: 0.03 }),
});
const i2v = model("img2vid", {
  category: "image-to-video", required: ["image_url", "prompt"],
  capabilities: caps({ mediaInputs: [{ field: "image_url", kind: "image", required: true, multiple: false }], textOnlyPossible: false, duration: [{ field: "duration", values: [5] }] }),
  cost: cost({ type: "fixed", unit: "generation", amount: 0.3 }),
});
const img = model("cheap-image", { category: "text-to-image", output_type: "image", cost: cost({ unit: "image", min: 0.004, max: 0.02 }) });
const tok = model("token-image", { category: "text-to-image", output_type: "image", cost: cost({ unit: "million_tokens", min: 5, max: 30 }) });
const tts = model("tts-tr", { category: "text-to-voice", output_type: "audio", capabilities: caps({ voiceLanguage: [{ field: "language", values: ["en-US", "tr-TR"] }] }), cost: cost({ unit: "character", min: 0.0001, max: 0.0001 }) });
const threeD = model("img-to-3d", {
  category: "image-to-3d", output_type: "object", required: ["input_image_url"],
  capabilities: caps({ mediaInputs: [{ field: "input_image_url", kind: "image", required: true, multiple: false }], textOnlyPossible: false }),
  cost: cost({ type: "fixed", unit: "execution", amount: 0.16 }),
});
const cat = fromModels([vertical, wide, i2v, img, tok, tts, threeD], "2026-11-27");

describe("resolution heuristic", () => {
  it("reads p-values, WxH, Nk, MP and names; ignores quality words", () => {
    expect(shortEdge("1080P")).toBe(1080);
    expect(shortEdge("1440x2560")).toBe(1440);
    expect(shortEdge("4k")).toBe(2160);
    expect(shortEdge("2k", "image")).toBe(2048);
    expect(shortEdge("1MP")).toBe(1000);
    expect(shortEdge("fhd")).toBe(1080);
    expect(shortEdge("high")).toBeNull();
    expect(shortEdge(2)).toBeNull();
    expect(shortEdgeInLabel("3840x2160 or 2160x3840 · high")).toBe(2160);
    expect(shortEdgeInLabel("1080p · with audio (default)")).toBe(1080);
    expect(shortEdgeInLabel("default")).toBeNull();
    expect(maxShortEdge(vertical)).toBe(2160);
    expect(maxShortEdge(img)).toBeNull();
  });
});

describe("pricing", () => {
  it("gives from and to for the requested output, and labels the basis 'from'", () => {
    const p = priceInfo(vertical, { durationSeconds: 5 });
    expect(p).toMatchObject({ status: "estimate", unit: "second", usd_from: 0.25, usd_to: 2, basis: "from" });
  });

  it("prices at requested settings when min_resolution identifies a row (never the lowest rate at 4K)", () => {
    const p = priceInfo(vertical, { durationSeconds: 5, minResolutionPx: 2160 });
    expect(p).toMatchObject({ usd_from: 0.25, usd_at_requested: 2, requested_row: "4k", basis: "at requested settings" });
    expect(rowAtResolution(vertical, 1080)).toEqual({ label: "1080p", value: 0.1 }); // add-on '+' row skipped
  });

  it("picks the lowest qualifying resolution and its default variant, not a cheaper row with another setting", () => {
    const m = model("variants", { cost: cost({ unit: "second", min: 0.05, max: 0.2, depends_on: ["resolution", "reference video"], rows: [
      { label: "480p", value: 0.08 }, { label: "720p (default)", value: 0.17 }, { label: "720p · with reference video", value: 0.05 }, { label: "1080p", value: 0.2 },
    ] }) });
    expect(rowAtResolution(m, 720)).toEqual({ label: "720p (default)", value: 0.17 });
    expect(rowAtResolution(m, 1080)).toEqual({ label: "1080p", value: 0.2 });
  });

  it("says 'from … may cost more' when no row matches the pinned setting", () => {
    const p = priceInfo(wide, { durationSeconds: 5, minResolutionPx: 720 });
    expect(p.status === "estimate" && p.basis).toBe("from (no row for ≥ 720p)");
  });

  it("returns rate_only for per-second models without a duration", () => {
    expect(priceInfo(vertical, {})).toMatchObject({ status: "rate_only", rate_from: 0.05, rate_to: 0.4 });
  });

  it("returns unpriceable with a reason for tokens, characters and missing units", () => {
    expect(priceInfo(tok, {})).toMatchObject({ status: "unpriceable", reason: expect.stringMatching(/million_tokens/) });
    expect(priceInfo(tts, {})).toMatchObject({ status: "unpriceable", reason: expect.stringMatching(/character/) });
    expect(priceInfo(model("x"), {})).toMatchObject({ status: "unpriceable" });
  });

  it("agrees with the eval ground truth's lowest-rate price", () => {
    const truth = priceFor(img, { per: "image" });
    const p = priceInfo(img, {});
    expect(truth.kind === "priced" && p.status === "estimate" && truth.usd === p.usd_from).toBe(true);
    expect(priceInfo(i2v, {})).toMatchObject({ usd_from: 0.3, usd_to: 0.3 });
  });
});

describe("find_models filters", () => {
  const slugs = (a: Parameters<typeof findModels>[1]) => findModels(cat, a).results.map((r) => r.slug);

  it("filters by task, output type, aspect, duration, resolution and language", () => {
    expect(slugs({ task: "text-to-video" })).toEqual(["wide-video", "vert-video"]); // both rate_only: sorted by rate
    expect(slugs({ output_type: "object" })).toEqual(["img-to-3d"]);
    expect(slugs({ aspect_ratio: "9:16" })).toEqual(["vert-video"]);
    expect(slugs({ duration_seconds: 12 })).toEqual(["wide-video"]);
    expect(slugs({ min_resolution: "1080p" })).toEqual(["vert-video"]);
    expect(slugs({ language: "Turkish" })).toEqual(["tts-tr"]);
    expect(slugs({ language: "tr" })).toEqual(["tts-tr"]);
  });

  it("treats inputs as what the caller can provide", () => {
    expect(slugs({ inputs: ["text"] })).not.toContain("img2vid");
    expect(slugs({ inputs: ["text", "image"] })).toContain("img2vid");
    expect(slugs({ inputs: ["image"] })).toEqual(["img-to-3d"]);
  });

  it("applies max_price_usd to the requested-settings price, and excludes unpriceable models", () => {
    expect(slugs({ task: "text-to-video", duration_seconds: 5, max_price_usd: 0.3 })).toEqual(["wide-video", "vert-video"]);
    expect(slugs({ task: "text-to-video", duration_seconds: 5, min_resolution: "4k", max_price_usd: 0.3 })).toEqual([]);
    expect(slugs({ task: "text-to-image", max_price_usd: 100 })).toEqual(["cheap-image"]);
  });

  it("sorts by price by default and by p50 on request, labelling the unit undocumented", () => {
    const r = findModels(cat, { task: "text-to-video", duration_seconds: 5, sort: "p50" });
    expect(r.results.map((x) => x.slug)).toEqual(["wide-video", "vert-video"]);
    expect(r.results[0]).toHaveProperty("p50", 10);
    expect(r.sort).toMatch(/unit undocumented/);
    expect(r.p50_unit).toMatch(/^undocumented/);
    expect(findModels(cat, { task: "text-to-video" }).results[0]).not.toHaveProperty("p50");
  });
});

describe("paging metadata", () => {
  it("reports total_matches, returned, has_more, next_offset and snapshot_date", () => {
    const p1 = findModels(cat, { limit: 3 });
    expect(p1).toMatchObject({ snapshot_date: "2026-11-27", total_scanned: 7, total_matches: 7, returned: 3, offset: 0, has_more: true, next_offset: 3 });
    const p3 = findModels(cat, { limit: 3, offset: 6 });
    expect(p3).toMatchObject({ returned: 1, has_more: false, next_offset: null });
    const all = [...findModels(cat, { limit: 3 }).results, ...findModels(cat, { limit: 3, offset: 3 }).results, ...p3.results].map((r) => r.slug);
    expect(new Set(all).size).toBe(7);
  });

  it("explains an offset past the end", () => {
    expect(findModels(cat, { offset: 50 }).no_match).toMatch(/past the last match/);
  });
});

describe("no match", () => {
  it("says so, with total_scanned and up to 3 nearest misses with reasons", () => {
    const r = findModels(cat, { task: "image-to-3d", inputs: ["text"] });
    expect(r.total_matches).toBe(0);
    expect(r.no_match).toMatch(/No model .* meets all filters \(7 scanned\)/);
    expect(r.nearest_misses!.length).toBeLessThanOrEqual(3);
    expect(r.nearest_misses![0]).toEqual({ slug: "img-to-3d", category: "image-to-3d", failed: ["requires image input"] });
  });

  it("gives reasons for aspect, duration, resolution and price failures", () => {
    const r = findModels(cat, { task: "text-to-video", aspect_ratio: "1:1", duration_seconds: 7, min_resolution: "4k" });
    const reasons = r.nearest_misses!.flatMap((m) => m.failed).join(" | ");
    expect(reasons).toMatch(/no 1:1 option \(has 16:9/);
    expect(reasons).toMatch(/no 7 s option \(has 5, 10 s\)/);
    expect(reasons).toMatch(/max resolution 720p/);
  });
});

describe("argument errors list valid values", () => {
  const err = (a: Parameters<typeof findModels>[1]) => {
    try {
      findModels(cat, a);
    } catch (e) {
      expect(e).toBeInstanceOf(ToolInputError);
      return (e as Error).message;
    }
    throw new Error("expected an error");
  };
  it("unknown task suggests close ones and lists all", () => {
    const m = err({ task: "text-to-3d" });
    expect(m).toMatch(/Unknown task "text-to-3d"/);
    expect(m).toMatch(/Closest: .*image-to-3d/);
    expect(m).toMatch(/Valid values: .*text-to-video/);
  });
  it("covers every other argument", () => {
    expect(err({ output_type: "glb" })).toMatch(/Valid values: .*object/);
    expect(err({ inputs: ["pdf"] })).toMatch(/Valid values: text, image, video, audio/);
    expect(err({ inputs: [] })).toMatch(/inputs is empty/);
    expect(err({ aspect_ratio: "vertical" })).toMatch(/"9:16"/);
    expect(err({ duration_seconds: -1 })).toMatch(/between 1 and 600/);
    expect(err({ min_resolution: "8k" })).toMatch(/Valid values: 360p, .*4k/);
    expect(err({ max_price_usd: -2 })).toMatch(/≥ 0/);
    expect(err({ sort: "fastest" })).toMatch(/Valid values: price, p50/);
    expect(err({ limit: 500 })).toMatch(/1 to 50; page with offset/);
    expect(err({ offset: 1.5 })).toMatch(/next_offset/);
  });
  it("becomes an isError tool result, not a crash", () => {
    const r = respond(() => findModels(cat, { limit: 0 }));
    expect(r.isError).toBe(true);
    expect(r.content[0]!.text).toMatch(/^Error: Invalid limit 0/);
  });
});

describe("get_model_details", () => {
  it("returns required inputs, options and cost rows", () => {
    const d = getModelDetails(cat, "vert-video");
    expect(d.required_inputs).toEqual(["prompt"]);
    expect(d.options.resolution[0]).toMatchObject({ values: ["720p", "1080p", "4k"] });
    expect(d.cost).toMatchObject({ unit: "second", rate_from: 0.05, rate_to: 0.4 });
    expect(d.cost!.rows).toHaveLength(4);
  });
  it("unknown slug suggests close slugs", () => {
    expect(() => getModelDetails(cat, "vert-vidoe")).toThrow(/Unknown slug "vert-vidoe".*Did you mean: vert-video/);
    expect(closest("img-3d", cat.models.map((m) => m.slug), 1)).toEqual(["img-to-3d"]);
  });
  it("cuts long value lists with a count", () => {
    const many = model("voices", { capabilities: caps({ voiceLanguage: [{ field: "voice", values: Array.from({ length: 40 }, (_, i) => `v${i}`) }] }) });
    const d = getModelDetails(fromModels([many], "2026-11-27"), "voices");
    expect(d.options.voice_or_language[0]).toMatchObject({ more_values: 15 });
  });
});

describe("language forms", () => {
  it("expands codes to names and names to codes", () => {
    expect(languageForms("tr")).toEqual(["tr", "turkish"]);
    expect(languageForms("Turkish")).toEqual(["turkish", "tr"]);
  });
});

describe("response budget on the real snapshot", () => {
  const real = loadCatalog();
  const queries = [
    {},
    { sort: "p50" },
    { task: "text-to-video" },
    { task: "text-to-video", aspect_ratio: "9:16", duration_seconds: 5 },
    { task: "text-to-video", duration_seconds: 5, min_resolution: "4k" },
    { task: "image-to-video", inputs: ["text", "image"], duration_seconds: 10, min_resolution: "1080p", max_price_usd: 5 },
    { task: "text-to-image", inputs: ["text"], min_resolution: "1080p" },
    { task: "text-to-voice", language: "en" },
    { task: "video-to-video" },
    { task: "image-to-3d", inputs: ["text"] },
  ];
  it.each(queries)("limit 10 stays under 4,000 characters: %j", (q) => {
    const text = respond(() => findModels(real, { ...q, limit: 10 })).content[0]!.text;
    expect(text.length).toBeLessThan(4000);
  });
  it("limit 10 stays under 4,000 characters for every category × filter combination", () => {
    const extras = [{}, { sort: "p50" }, { duration_seconds: 5 }, { duration_seconds: 5, min_resolution: "1080p", sort: "p50" }, { inputs: ["text", "image", "video", "audio"], aspect_ratio: "9:16", duration_seconds: 5, min_resolution: "720p", max_price_usd: 10, sort: "p50" }];
    let worst = 0;
    for (const task of [undefined, ...real.categories]) {
      for (const x of extras) worst = Math.max(worst, respond(() => findModels(real, { task, ...x, limit: 10 })).content[0]!.text.length);
    }
    expect(worst).toBeLessThan(4000);
  });

  it("finds the C1 answer and the X1 no-match on the snapshot", () => {
    expect(findModels(real, { task: "text-to-image", inputs: ["text"], limit: 1 }).results[0]!.price).toMatchObject({ usd_from: 0.003 });
    const x1 = findModels(real, { task: "image-to-3d", inputs: ["text"] });
    expect(x1.total_matches).toBe(0);
    expect(x1.nearest_misses!.slice(0, 2).map((m) => m.failed)).toEqual([["requires image input"], ["requires image input"]]);
  });
});

import { describe, expect, it } from "vitest";
import type { Capabilities } from "../catalog/capabilities";
import { matchesRule, maxDuration, priceFor, supports4k, supportsDuration, supportsLanguage, threshold, type CostSummary, type SlimModel } from "./rules";
import { derive, drift, validateTasks, type Task } from "./tasks";

const caps = (c: Partial<Capabilities> = {}): Capabilities => ({
  aspect: [], supports9x16: "no", duration: [], resolution: [], voiceLanguage: [], mediaInputs: [],
  textOnlyPossible: true, conditionalSchema: false, ...c,
});
const cost = (c: Partial<CostSummary>): CostSummary => ({ type: "usage_based", amount: null, unit: null, min: null, max: null, estimate: null, depends_on: [], rows: [], ...c });
const model = (slug: string, m: Partial<SlimModel> = {}): SlimModel => ({
  slug, title: slug, provider: null, category: "text-to-video", output_type: "video", required: ["prompt"], p50: null, p95: null,
  capabilities: caps(), cost: null, ...m,
});

describe("capability matchers", () => {
  it("reads durations as numbers, '8s' strings and ranges; ignores frame counts", () => {
    const a = model("a", { capabilities: caps({ duration: [{ field: "duration", values: ["5s", "8s", "auto"] }] }) });
    const b = model("b", { capabilities: caps({ duration: [{ field: "duration", min: 4, max: 15 }] }) });
    const c = model("c", { capabilities: caps({ duration: [{ field: "num_frames", min: 8, max: 200 }] }) });
    expect(supportsDuration(a, 8)).toBe(true);
    expect(supportsDuration(a, 6)).toBe(false);
    expect(supportsDuration(b, 8)).toBe(true);
    expect(supportsDuration(c, 8)).toBe(false);
    expect(maxDuration(b)).toBe(15);
    expect(maxDuration(c)).toBeNull();
  });

  it("finds 4K in resolution and size values, not in 1440p", () => {
    expect(supports4k(model("a", { capabilities: caps({ resolution: [{ field: "resolution", values: ["1080p", "4K"] }] }) }))).toBe(true);
    expect(supports4k(model("b", { capabilities: caps({ aspect: [{ field: "size", values: ["3840x2160"] }] }) }))).toBe(true);
    expect(supports4k(model("c", { capabilities: caps({ resolution: [{ field: "resolution", values: ["1440p", "14k-ish"] }] }) }))).toBe(false);
  });

  it("matches a language by code, code-REGION or name", () => {
    const m = (v: string) => model(v, { capabilities: caps({ voiceLanguage: [{ field: "language", values: [v] }] }) });
    expect(supportsLanguage(m("tr-TR"), ["tr", "turkish"])).toBe(true);
    expect(supportsLanguage(m("Turkish"), ["tr", "turkish"])).toBe(true);
    expect(supportsLanguage(m("trinidad-voice"), ["tr", "turkish"])).toBe(false);
  });

  it("combines constraints, match/exclude and anyOf", () => {
    const m = model("kling-4k-text-to-video", { capabilities: caps({ supports9x16: "yes" }) });
    expect(matchesRule(m, { categories: ["text-to-video"], aspect916: true, anyOf: [{ resolution4k: true }, { match: "4k" }] })).toBe(true);
    expect(matchesRule(m, { exclude: "kling" })).toBe(false);
    expect(matchesRule(m, { textOnly: false })).toBe(false);
    const lip = model("lipsync", { capabilities: caps({ mediaInputs: [{ field: "video", kind: "video", required: true, multiple: false }, { field: "audio", kind: "audio", required: false, multiple: false }] }) });
    expect(matchesRule(lip, { acceptsMedia: ["video", "audio"] })).toBe(true);
    expect(matchesRule(lip, { requiresMedia: ["video", "audio"] })).toBe(false);
  });
});

describe("priceFor", () => {
  it("prices per image, per execution, per second and fixed amounts", () => {
    expect(priceFor(model("a", { cost: cost({ unit: "image", min: 0.01 }) }), { per: "image" })).toMatchObject({ kind: "priced", usd: 0.01 });
    expect(priceFor(model("b", { cost: cost({ type: "fixed", unit: "execution", amount: 0.003 }) }), { per: "image" })).toMatchObject({ kind: "priced", usd: 0.003 });
    expect(priceFor(model("c", { cost: cost({ unit: "second", min: 0.0223 }) }), { per: "clip", seconds: 5 })).toMatchObject({ kind: "priced", usd: 0.1115 });
  });
  it("marks per-token, per-megapixel, per-processing-second and null units unpriceable", () => {
    for (const unit of ["million_tokens", "megapixel", "processing_second", null])
      expect(priceFor(model("x", { cost: cost({ unit, min: 1 }) }), { per: "image" }).kind).toBe("unpriceable");
    expect(priceFor(model("y", { cost: cost({ unit: "second", min: 0.1 }) }), { per: "image" }).kind).toBe("unpriceable");
  });
  it("threshold is the looser of factor and absolute margin", () => {
    expect(threshold(0.003, { factor: 1.25, plusUsd: 0.005 })).toBe(0.008);
    expect(threshold(1, { factor: 1.25, plusUsd: 0.005 })).toBe(1.25);
  });
});

describe("derive and validate", () => {
  const models = [
    model("cheap", { cost: cost({ unit: "execution", min: 0.003 }) }),
    model("close", { cost: cost({ unit: "image", min: 0.0075 }) }),
    model("pricey", { cost: cost({ unit: "image", min: 0.05 }) }),
    model("tokens", { cost: cost({ unit: "million_tokens", min: 1.5 }) }),
    model("i2v", { category: "image-to-video", capabilities: caps({ textOnlyPossible: false }) }),
  ];
  const t = (o: Partial<Task>): Task => ({ id: "T", type: "clear", prompt: "p", why: "w", findings: [], rule: {}, scoring: "s", ...o });

  it("splits a cheapest task into acceptable, too expensive and unpriceable", () => {
    const e = derive(t({ type: "cheapest", rule: { textOnly: true }, cost: { per: "image" }, tolerance: { factor: 1.25, plusUsd: 0.005 } }), models);
    expect(e.acceptable).toEqual(["cheap", "close"]);
    expect(e.tooExpensive).toEqual(["pricey"]);
    expect(e.unpriceable).toEqual(["tokens"]);
    expect(e.cheapestUsd).toBe(0.003);
  });

  it("puts review-rule matches outside the rule in `review`", () => {
    const e = derive(t({ rule: { categories: ["image-to-video"] }, review: { textOnly: false } }), models);
    expect(e.acceptable).toEqual(["i2v"]);
    expect(e.review).toEqual([]);
    const e2 = derive(t({ rule: { match: "^cheap" }, review: { textOnly: true } }), models);
    expect(e2.review).toEqual(["close", "pricey", "tokens"]);
  });

  it("rejects an 'impossible' task that some model meets, and duplicate ids", () => {
    const errs = validateTasks({ version: 1, tasks: [t({ id: "X", type: "impossible", rule: { categories: ["image-to-video"] }, impossibility: { requirement: "r", statementKeywords: ["no"], checkedByHand: [] } }), t({ id: "X", rule: { match: "cheap" } })] }, models);
    expect(errs.join("\n")).toMatch(/"impossible" but 1 models match/);
    expect(errs.join("\n")).toMatch(/duplicate id/);
  });

  it("reports drift against frozen answers", () => {
    const task = t({ rule: { match: "cheap" }, expected: { acceptable: ["cheap", "gone"], review: [] } });
    expect(drift(task, derive(task, models))).toMatchObject({ added: [], removed: ["gone"] });
  });
});

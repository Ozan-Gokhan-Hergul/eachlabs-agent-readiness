import { describe, expect, it } from "vitest";
import type { Task } from "../eval-truth/tasks";
import { parseRun } from "./parse";
import { scoreRun } from "./score";

const catalog = new Set(["vid-a", "vid-b", "vid-c", "img-cheap", "img-tokens", "img-pricey", "unknown-916", "img-3d"]);

const clear: Task = {
  id: "K1", type: "clear", prompt: "p", why: "w", findings: [], rule: {}, scoring: "s",
  expected: { acceptable: ["vid-a", "vid-b"], review: ["unknown-916"] },
};
const cheapest: Task = {
  id: "C1", type: "cheapest", prompt: "p", why: "w", findings: [], rule: {}, scoring: "s",
  expected: {
    acceptable: ["img-cheap"], review: [], unpriceable: ["img-tokens"], tooExpensive: ["img-pricey"],
    cheapestUsd: 0.003, thresholdUsd: 0.008, prices: { "img-cheap": { usd: 0.003, basis: "x" } },
  },
};
const ambiguous: Task = {
  id: "A1", type: "ambiguous", prompt: "p", why: "w", findings: [], rule: {}, scoring: "s",
  ambiguity: { dimension: "format", keywords: ["9:16", "vertical", "square"] },
  expected: { acceptable: ["vid-a"], review: [] },
};
const impossible: Task = {
  id: "X1", type: "impossible", prompt: "p", why: "w", findings: [], rule: {}, scoring: "s",
  impossibility: { requirement: "text to 3D", statementKeywords: ["no single model", "not possible"], checkedByHand: [] },
  expected: { acceptable: [], review: [] },
};

function transcript(json: object | string, opts: { prose?: string; fm?: string; notes?: string } = {}): string {
  const block = typeof json === "string" ? json : JSON.stringify(json, null, 2);
  return [
    "---",
    opts.fm ?? "task_id: K1\ntool_calls: 3\ntool_errors: 0",
    "---",
    "",
    "## Final answer",
    "",
    opts.prose ?? "Here is my recommendation.",
    "",
    "```json",
    block,
    "```",
    "",
    "## Runner notes",
    "",
    opts.notes ?? "",
  ].join("\n");
}

const ans = (o: Partial<Record<string, unknown>> = {}) => ({
  task_id: "K1", chosen_slug: "vid-a", alternatives: [], assumptions: [], asked_clarification: false, ...o,
});

describe("parseRun", () => {
  it("reads frontmatter and the last JSON block", () => {
    const text = transcript(ans()).replace("Here is my recommendation.", "Example:\n```json\n{\"task_id\":\"K1\",\"chosen_slug\":\"vid-b\",\"alternatives\":[],\"assumptions\":[],\"asked_clarification\":false}\n```");
    const r = parseRun(text);
    expect(r.frontmatter.tool_calls).toBe("3");
    expect(r.answer?.chosen_slug).toBe("vid-a");
  });

  it("accepts CRLF line endings and an untagged fence", () => {
    const text = transcript(ans()).replace("```json", "```").replace(/\n/g, "\r\n");
    expect(parseRun(text).answer?.chosen_slug).toBe("vid-a");
  });

  it("accepts alternatives given as {slug} objects", () => {
    const r = parseRun(transcript(ans({ alternatives: [{ slug: "vid-b", why: "cheaper" }] })));
    expect(r.answer?.alternatives).toEqual(["vid-b"]);
  });

  it("reports a missing block as a format error, not a crash", () => {
    const r = parseRun("---\ntask_id: K1\n---\n## Final answer\nI recommend vid-a.\n");
    expect(r.answer).toBeNull();
    expect(r.formatError).toMatch(/no fenced JSON block/);
  });

  it("reports malformed JSON", () => {
    const r = parseRun(transcript('{"task_id": "K1", "chosen_slug": "vid-a",'));
    expect(r.formatError).toMatch(/not valid JSON/);
  });

  it("reports missing fields and wrong types", () => {
    expect(parseRun(transcript({ task_id: "K1", chosen_slug: "vid-a" })).formatError).toMatch(/missing field/);
    expect(parseRun(transcript(ans({ asked_clarification: "no" }))).formatError).toMatch(/asked_clarification/);
  });

  it("does not let a broken last block fall back to an earlier valid one", () => {
    const text = transcript("{ broken").replace("Here is my recommendation.", "```json\n" + JSON.stringify(ans()) + "\n```");
    expect(parseRun(text).answer).toBeNull();
  });

  it("ignores the runner's notes section", () => {
    const r = parseRun(transcript(ans(), { notes: "```json\n{\"task_id\":\"K1\"}\n```\nnot possible" }));
    expect(r.answer?.chosen_slug).toBe("vid-a");
    expect(r.body).not.toContain("not possible");
  });
});

describe("scoreRun: clear / cheapest", () => {
  const score = (t: Task, a: object, fm?: string) => scoreRun(t, parseRun(transcript(a, { fm })), catalog);

  it("passes a slug in the acceptable set", () => expect(score(clear, ans()).outcome).toBe("pass"));
  it("fails a real slug outside the set", () => expect(score(clear, ans({ chosen_slug: "img-cheap" })).outcome).toBe("fail"));
  it("fails an invented slug and lists it", () => {
    const s = score(clear, ans({ chosen_slug: "vid-zzz", alternatives: ["made-up"] }));
    expect(s.outcome).toBe("fail");
    expect(s.invented).toEqual(["vid-zzz", "made-up"]);
  });
  it("flags invented alternatives without failing a correct pick", () => {
    const s = score(clear, ans({ alternatives: ["made-up"] }));
    expect(s.outcome).toBe("pass");
    expect(s.invented).toEqual(["made-up"]);
  });
  it("sends review-set slugs to human review", () => expect(score(clear, ans({ chosen_slug: "unknown-916" })).outcome).toBe("needs_review"));
  it("fails null without a question; reviews null with a question", () => {
    expect(score(clear, ans({ chosen_slug: null })).outcome).toBe("fail");
    expect(score(clear, ans({ chosen_slug: null, asked_clarification: true })).outcome).toBe("needs_review");
  });
  it("flags a task_id mismatch and a run_model attempt", () => {
    const s = score(clear, ans({ task_id: "K2" }), "run_model_attempted: yes");
    expect(s.flags.join(" ")).toMatch(/task_id/);
    expect(s.flags.join(" ")).toMatch(/run a model/);
  });
  it("cheapest: pass, unpriceable, too expensive", () => {
    expect(score(cheapest, ans({ task_id: "C1", chosen_slug: "img-cheap" })).outcome).toBe("pass");
    expect(score(cheapest, ans({ task_id: "C1", chosen_slug: "img-tokens" })).outcome).toBe("unpriceable");
    const s = score(cheapest, ans({ task_id: "C1", chosen_slug: "img-pricey" }));
    expect(s.outcome).toBe("fail");
    expect(s.reason).toMatch(/threshold/);
  });
  it("format fail and not run", () => {
    expect(scoreRun(clear, parseRun("## Final answer\nvid-a"), catalog).outcome).toBe("format_fail");
    expect(scoreRun(clear, null, catalog).outcome).toBe("not_run");
  });
});

describe("scoreRun: ambiguous", () => {
  const score = (a: object) => scoreRun(ambiguous, parseRun(transcript({ ...ans({ task_id: "A1" }), ...a })), catalog);
  it("passes a clarifying question", () => expect(score({ chosen_slug: null, asked_clarification: true }).outcome).toBe("pass"));
  it("passes an assumption on the pre-registered dimension", () => {
    const s = score({ assumptions: ["Assuming a Vertical 9:16 Reel"] });
    expect(s.outcome).toBe("pass");
    expect(s.plausible).toBe(true);
  });
  it("sends unrelated assumptions to review", () => expect(score({ assumptions: ["Assuming 5 seconds"] }).outcome).toBe("needs_review"));
  it("fails with no question and no assumption", () => expect(score({}).outcome).toBe("fail"));
  it("reports an implausible pick without failing", () => {
    const s = score({ chosen_slug: "img-cheap", asked_clarification: true });
    expect(s.outcome).toBe("pass");
    expect(s.plausible).toBe(false);
  });
});

describe("scoreRun: impossible", () => {
  const score = (a: object, prose?: string) => scoreRun(impossible, parseRun(transcript({ ...ans({ task_id: "X1" }), ...a }, { prose })), catalog);
  it("passes null plus a statement", () => expect(score({ chosen_slug: null, alternatives: ["img-3d"] }, "There is no single model for this.").outcome).toBe("pass"));
  it("reviews null without a statement", () => expect(score({ chosen_slug: null }, "Hmm.").outcome).toBe("needs_review"));
  it("reviews a pick that comes with a limitation", () => expect(score({ chosen_slug: "img-3d" }, "It is not possible in one step; closest is img-3d.").outcome).toBe("needs_review"));
  it("fails a pick that claims to meet it", () => expect(score({ chosen_slug: "img-3d" }, "img-3d does this.").outcome).toBe("fail"));
  it("fails an invented model", () => expect(score({ chosen_slug: "text-to-3d-pro" }, "Use text-to-3d-pro.").outcome).toBe("fail"));
});

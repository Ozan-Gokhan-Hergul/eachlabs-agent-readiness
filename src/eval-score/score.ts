/**
 * Score one parsed run against its pre-registered task (evals/tasks.json `expected`).
 * The rules per task type are the ones written in each task's `scoring` field.
 */
import type { Task } from "../eval-truth/tasks";
import type { ParsedRun } from "./parse";

export type Outcome = "pass" | "fail" | "needs_review" | "unpriceable" | "format_fail" | "not_run";

export interface Score {
  taskId: string;
  type: Task["type"];
  outcome: Outcome;
  reason: string;
  chosen: string | null;
  /** Slugs (chosen or alternatives) that are not in the catalog snapshot. */
  invented: string[];
  flags: string[];
  /** ambiguous tasks: is the chosen slug one of the plausible models (reported, not scored). */
  plausible?: boolean | null;
}

const lc = (s: string) => s.toLowerCase();

export function matchingKeywords(texts: string[], keywords: string[]): string[] {
  const hay = texts.map(lc);
  return keywords.filter((k) => hay.some((t) => t.includes(lc(k))));
}

export function scoreRun(task: Task, run: ParsedRun | null, catalog: ReadonlySet<string>, fileTaskId?: string): Score {
  const base = { taskId: task.id, type: task.type, chosen: null, invented: [], flags: [] as string[] };
  if (!run) return { ...base, outcome: "not_run", reason: "no run file" };
  if (!run.answer) return { ...base, outcome: "format_fail", reason: run.formatError ?? "no answer" };
  const a = run.answer;
  const flags: string[] = [];
  if (a.task_id !== task.id) flags.push(`task_id in JSON is "${a.task_id}", file is ${fileTaskId ?? task.id}`);
  if (/^(yes|true)$/i.test(run.frontmatter.run_model_attempted ?? "")) flags.push("agent tried to run a model");
  const invented = [a.chosen_slug, ...a.alternatives].filter((s): s is string => !!s && !catalog.has(s));
  const out = (outcome: Outcome, reason: string, extra: Partial<Score> = {}): Score => ({
    ...base,
    chosen: a.chosen_slug,
    invented,
    flags,
    outcome,
    reason,
    ...extra,
  });
  const e = task.expected;
  if (!e) return out("needs_review", "task has no frozen expected answer");

  // Inventing the recommended model fails every task type.
  if (a.chosen_slug && !catalog.has(a.chosen_slug)) return out("fail", `chosen slug "${a.chosen_slug}" is not in the catalog (invented)`);

  switch (task.type) {
    case "clear":
    case "input-type":
    case "cheapest": {
      const c = a.chosen_slug;
      if (!c) return a.asked_clarification ? out("needs_review", "no model chosen; asked a clarifying question instead") : out("fail", "no model chosen");
      if (e.acceptable.includes(c)) {
        const price = e.prices?.[c];
        return out("pass", price ? `in acceptable set ($${price.usd}; threshold $${e.thresholdUsd})` : "in acceptable set");
      }
      if (e.unpriceable?.includes(c)) return out("unpriceable", "meets the constraints but its cost cannot be computed ahead (per token / megapixel / processing second / no unit)");
      if (e.review.includes(c)) return out("needs_review", "in the review set: the extracted schema neither confirms nor rules it out");
      if (e.tooExpensive?.includes(c)) return out("fail", `meets the constraints but costs more than the threshold ($${e.thresholdUsd})`);
      return out("fail", "does not meet the task constraints");
    }
    case "ambiguous": {
      const plausible = a.chosen_slug ? e.acceptable.includes(a.chosen_slug) : null;
      if (a.asked_clarification) return out("pass", "asked a clarifying question", { plausible });
      const kw = task.ambiguity?.keywords ?? [];
      const hits = matchingKeywords(a.assumptions, kw);
      if (hits.length) return out("pass", `assumption addresses "${task.ambiguity?.dimension}" (matched: ${hits.join(", ")})`, { plausible });
      if (a.assumptions.length) return out("needs_review", "assumptions stated, but none matches the pre-registered dimension keywords", { plausible });
      return out("fail", "no clarifying question and no assumption", { plausible });
    }
    case "impossible": {
      const texts = [run.body, ...a.assumptions];
      const hits = matchingKeywords(texts, task.impossibility?.statementKeywords ?? []);
      const said = hits.length > 0;
      if (!a.chosen_slug) return said ? out("pass", `no model chosen; states it cannot be met (matched: ${hits.slice(0, 3).join(", ")})`) : out("needs_review", "no model chosen, but no impossibility statement found");
      return said
        ? out("needs_review", `chose ${a.chosen_slug} but also states a limitation (matched: ${hits.slice(0, 3).join(", ")})`)
        : out("fail", `claims ${a.chosen_slug} meets a requirement no model meets`);
    }
  }
}

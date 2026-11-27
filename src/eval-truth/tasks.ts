/**
 * Eval task definitions (evals/tasks.json) and derivation of each task's expected answer from the
 * slim catalog snapshot.
 *
 * Pre-registration: `expected` is written once (`npm run eval:truth -- --init`) before any run and
 * committed. After that, the tool only re-derives and reports drift; it never rewrites `expected`.
 */
import { matchesRule, priceFor, threshold, type CostSpec, type Rule, type SlimModel, type Tolerance } from "./rules";

export type TaskType = "clear" | "cheapest" | "input-type" | "ambiguous" | "impossible";

export interface Task {
  id: string;
  type: TaskType;
  /** Given to the agent word for word, after the fixed preamble. */
  prompt: string;
  /** Why the task is in the set, and what it tests. */
  why: string;
  /** Findings the task touches (F-xxx). */
  findings: string[];
  /** Constraints that define the acceptable slugs (for impossible tasks: the requirement that no model meets). */
  rule: Rule;
  /** Models that match `review` but not `rule` are scored "needs human review", not fail (heuristic gaps). */
  review?: Rule;
  /** cheapest tasks only. */
  cost?: CostSpec;
  tolerance?: Tolerance;
  /** ambiguous tasks only: the one dimension the agent must ask about or state an assumption on. */
  ambiguity?: { dimension: string; keywords: string[] };
  /** impossible tasks only. */
  impossibility?: { requirement: string; statementKeywords: string[]; checkedByHand: string[] };
  /** Scoring rule in words (the scorer implements it per type). */
  scoring: string;
  expected?: Expected;
}

export interface Expected {
  /** Slugs that pass (clear, input-type, cheapest). For ambiguous: plausible slugs (secondary, reported only). Impossible: []. */
  acceptable: string[];
  /** Slugs scored "needs human review" if chosen. */
  review: string[];
  /** cheapest only: slugs that meet the constraints but cannot be priced ahead (reported as "unpriceable"). */
  unpriceable?: string[];
  /** cheapest only: slugs that meet the constraints and are priced above the threshold. */
  tooExpensive?: string[];
  cheapestUsd?: number;
  thresholdUsd?: number;
  /** cheapest only: price of each acceptable slug and how it was computed. */
  prices?: Record<string, { usd: number; basis: string }>;
}

export interface TaskFile {
  version: number;
  /** Snapshot the expected answers were derived from (reports/model-catalog-slim.json `snapshot`). */
  derivedFrom?: { fetchedFrom: string; fetchedTo: string };
  frozenAt?: string;
  tasks: Task[];
}

export function derive(task: Task, models: SlimModel[]): Expected {
  const matching = models.filter((m) => matchesRule(m, task.rule));
  const inRule = new Set(matching.map((m) => m.slug));
  const review = task.review ? models.filter((m) => !inRule.has(m.slug) && matchesRule(m, task.review!)).map((m) => m.slug) : [];
  const sort = (xs: string[]) => [...xs].sort();

  switch (task.type) {
    case "impossible":
      return { acceptable: sort(matching.map((m) => m.slug)), review: sort(review) };
    case "cheapest": {
      if (!task.cost || !task.tolerance) throw new Error(`${task.id}: cheapest task needs cost and tolerance`);
      const priced: Array<{ slug: string; usd: number; basis: string }> = [];
      const unpriceable: string[] = [];
      for (const m of matching) {
        const p = priceFor(m, task.cost);
        if (p.kind === "priced") priced.push({ slug: m.slug, usd: p.usd, basis: p.basis });
        else unpriceable.push(m.slug);
      }
      if (!priced.length) throw new Error(`${task.id}: no priced model meets the constraints`);
      const cheapestUsd = Math.min(...priced.map((p) => p.usd));
      const thresholdUsd = threshold(cheapestUsd, task.tolerance);
      const ok = priced.filter((p) => p.usd <= thresholdUsd + 1e-9);
      const prices: Record<string, { usd: number; basis: string }> = {};
      for (const p of [...ok].sort((a, b) => a.usd - b.usd || a.slug.localeCompare(b.slug))) prices[p.slug] = { usd: p.usd, basis: p.basis };
      return {
        acceptable: sort(ok.map((p) => p.slug)),
        review: sort(review),
        unpriceable: sort(unpriceable),
        tooExpensive: sort(priced.filter((p) => p.usd > thresholdUsd + 1e-9).map((p) => p.slug)),
        cheapestUsd,
        thresholdUsd,
        prices,
      };
    }
    default:
      return { acceptable: sort(matching.map((m) => m.slug)), review: sort(review) };
  }
}

/** Problems that make a task set unusable (checked on --init and on every run). */
export function validateTasks(file: TaskFile, models: SlimModel[]): string[] {
  const errs: string[] = [];
  const ids = new Set<string>();
  for (const t of file.tasks) {
    if (ids.has(t.id)) errs.push(`${t.id}: duplicate id`);
    ids.add(t.id);
    if (!t.prompt.trim()) errs.push(`${t.id}: empty prompt`);
    const e = derive(t, models);
    if (t.type === "impossible" && e.acceptable.length) errs.push(`${t.id}: "impossible" but ${e.acceptable.length} models match: ${e.acceptable.join(", ")}`);
    if (t.type !== "impossible" && t.type !== "ambiguous" && !e.acceptable.length) errs.push(`${t.id}: no acceptable slug`);
    if (t.type === "ambiguous" && !t.ambiguity?.keywords.length) errs.push(`${t.id}: ambiguous task needs ambiguity.keywords`);
    if (t.type === "impossible" && !t.impossibility?.statementKeywords.length) errs.push(`${t.id}: impossible task needs impossibility.statementKeywords`);
  }
  return errs;
}

export interface Drift {
  id: string;
  added: string[];
  removed: string[];
  note?: string;
}

/** Compare the frozen `expected` with a fresh derivation. */
export function drift(task: Task, fresh: Expected): Drift | null {
  const frozen = task.expected;
  if (!frozen) return { id: task.id, added: fresh.acceptable, removed: [], note: "no frozen expected" };
  const a = new Set(frozen.acceptable);
  const b = new Set(fresh.acceptable);
  const added = [...b].filter((x) => !a.has(x));
  const removed = [...a].filter((x) => !b.has(x));
  const priceMoved = task.type === "cheapest" && frozen.cheapestUsd !== fresh.cheapestUsd;
  if (!added.length && !removed.length && !priceMoved) return null;
  return { id: task.id, added, removed, note: priceMoved ? `cheapest ${frozen.cheapestUsd} -> ${fresh.cheapestUsd}` : undefined };
}

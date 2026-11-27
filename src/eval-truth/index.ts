/**
 * eval:truth — derive each eval task's expected answer from the slim catalog snapshot.
 *
 *   npm run eval:truth              re-derive, write evals/ground-truth.json, report drift from the frozen answers
 *   npm run eval:truth -- --init    fill in `expected` for tasks that have none (only before any run exists)
 *
 * Reads only local files (evals/tasks.json, reports/model-catalog-slim.json). No network.
 */
import { readdirSync, existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { derive, drift, validateTasks, type TaskFile } from "./tasks";
import type { SlimModel } from "./rules";

export const TASKS_PATH = "evals/tasks.json";
export const SLIM_PATH = "reports/model-catalog-slim.json";
const TRUTH_PATH = "evals/ground-truth.json";
const RUNS_DIR = "evals/runs";

export interface SlimFile {
  snapshot: { fetchedFrom: string; fetchedTo: string; generatedAt: string };
  models: SlimModel[];
}

function runFiles(): string[] {
  if (!existsSync(RUNS_DIR)) return [];
  return readdirSync(RUNS_DIR).filter((f) => f.endsWith(".md") && !f.startsWith("_") && f !== "README.md");
}

async function main() {
  const init = process.argv.includes("--init");
  const file = JSON.parse(await readFile(TASKS_PATH, "utf8")) as TaskFile;
  const slim = JSON.parse(await readFile(SLIM_PATH, "utf8")) as SlimFile;

  const errs = validateTasks(file, slim.models);
  if (errs.length) {
    console.error("Task set is invalid:\n- " + errs.join("\n- "));
    process.exit(1);
  }

  if (init) {
    const runs = runFiles();
    if (runs.length) {
      console.error(`Refusing --init: ${runs.length} run file(s) exist in ${RUNS_DIR}. Expected answers are frozen once runs start.`);
      process.exit(1);
    }
    let filled = 0;
    for (const t of file.tasks) {
      if (t.expected) continue;
      t.expected = derive(t, slim.models);
      filled++;
    }
    if (!filled) {
      console.log("Every task already has `expected`; nothing changed.");
      return;
    }
    file.derivedFrom = { fetchedFrom: slim.snapshot.fetchedFrom, fetchedTo: slim.snapshot.fetchedTo };
    file.frozenAt = new Date().toISOString();
    await writeFile(TASKS_PATH, JSON.stringify(file, null, 2) + "\n", "utf8");
    console.log(`Filled expected for ${filled} task(s). Commit ${TASKS_PATH} before any run.`);
  }

  const out = {
    generatedAt: new Date().toISOString(),
    snapshot: slim.snapshot,
    note: "Re-derived from the snapshot. The frozen answers used for scoring are in evals/tasks.json (`expected`).",
    drift: [] as ReturnType<typeof drift>[],
    tasks: {} as Record<string, ReturnType<typeof derive>>,
  };
  for (const t of file.tasks) {
    const fresh = derive(t, slim.models);
    out.tasks[t.id] = fresh;
    const d = drift(t, fresh);
    if (d) out.drift.push(d);
  }
  await writeFile(TRUTH_PATH, JSON.stringify(out, null, 2) + "\n", "utf8");
  for (const t of file.tasks) {
    const e = out.tasks[t.id]!;
    const extra = t.type === "cheapest" ? ` cheapest $${e.cheapestUsd} threshold $${e.thresholdUsd}; unpriceable ${e.unpriceable?.length}` : "";
    console.log(`${t.id.padEnd(4)} ${t.type.padEnd(11)} acceptable ${String(e.acceptable.length).padStart(3)}, review ${e.review.length}${extra}`);
  }
  if (out.drift.length) {
    console.log(`\nDrift from frozen answers (${out.drift.length} task(s)):`);
    for (const d of out.drift) console.log(`- ${d!.id}: +${d!.added.length} -${d!.removed.length}${d!.note ? `; ${d!.note}` : ""}`);
  } else console.log("\nNo drift: frozen answers match the snapshot.");
  console.log(`wrote ${TRUTH_PATH}`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

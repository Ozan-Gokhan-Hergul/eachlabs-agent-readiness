/**
 * eval:score — score the hand-recorded agent runs in evals/runs/*.md against evals/tasks.json.
 *
 *   npm run eval:score
 *
 * Reads local files only. Writes reports/eval-results.md and reports/eval-results.json.
 * A run file with no valid JSON block scores "format_fail"; a task with no run file scores "not_run".
 */
import { existsSync, readdirSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { TaskFile } from "../eval-truth/tasks";
import { parseFrontmatter, parseRun, type ParsedRun } from "./parse";
import { renderReport, summarise, type RunMeta } from "./report";
import { scoreRun } from "./score";

const RUNS_DIR = "evals/runs";

async function main() {
  const tasks = JSON.parse(await readFile("evals/tasks.json", "utf8")) as TaskFile;
  const slim = JSON.parse(await readFile("reports/model-catalog-slim.json", "utf8")) as { models: Array<{ slug: string }> };
  const catalog = new Set(slim.models.map((m) => m.slug));

  const files = existsSync(RUNS_DIR) ? readdirSync(RUNS_DIR).filter((f) => f.endsWith(".md") && f !== "README.md") : [];
  const setupFile = files.find((f) => f === "_setup.md");
  const setup = setupFile
    ? { file: `${RUNS_DIR}/${setupFile}`, frontmatter: parseFrontmatter(await readFile(path.join(RUNS_DIR, setupFile), "utf8")).frontmatter }
    : { file: null, frontmatter: {} };

  const known = new Set(tasks.tasks.map((t) => t.id));
  const unknown = files.filter((f) => !f.startsWith("_") && !known.has(f.replace(/\.md$/, "")));
  if (unknown.length) console.warn(`Ignoring run files with no matching task id: ${unknown.join(", ")}`);

  const runs: RunMeta[] = [];
  const scores = [];
  for (const t of tasks.tasks) {
    const name = `${t.id}.md`;
    let parsed: ParsedRun | null = null;
    if (files.includes(name)) {
      parsed = parseRun(await readFile(path.join(RUNS_DIR, name), "utf8"));
      runs.push({ taskId: t.id, file: `${RUNS_DIR}/${name}`, frontmatter: parsed.frontmatter });
    } else runs.push({ taskId: t.id, file: null, frontmatter: {} });
    scores.push(scoreRun(t, parsed, catalog, t.id));
  }

  const generatedAt = new Date().toISOString();
  await writeFile("reports/eval-results.md", renderReport(tasks.tasks, scores, runs, setup, generatedAt, tasks.frozenAt), "utf8");
  await writeFile(
    "reports/eval-results.json",
    JSON.stringify({ generatedAt, frozenAt: tasks.frozenAt ?? null, setup, summary: summarise(scores), scores }, null, 2) + "\n",
    "utf8",
  );
  const all = summarise(scores).all!;
  console.log(Object.entries(all).map(([k, n]) => `${k} ${n}`).join(", "));
  console.log("wrote reports/eval-results.md and reports/eval-results.json");
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

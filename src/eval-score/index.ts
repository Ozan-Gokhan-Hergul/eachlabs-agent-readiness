/**
 * eval:score — score the hand-recorded agent runs against evals/tasks.json.
 *
 *   npm run eval:score
 *
 * Reads local files only:
 *   - evals/runs/*.md        (each::labs plugin) → reports/eval-results.md and .json
 *   - evals/runs-proto/*.md  (prototype server)  → reports/eval-proto-comparison.md, side by side with the plugin runs
 * A run file with no valid JSON block scores "format_fail"; a task with no run file scores "not_run".
 */
import { existsSync, readdirSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { TaskFile } from "../eval-truth/tasks";
import { renderComparison, type Side } from "./compare";
import { parseFrontmatter, parseRun, type ParsedRun } from "./parse";
import { renderReport, summarise, type RunMeta, type Setup } from "./report";
import { scoreRun, type Score } from "./score";

const RUNS_DIR = "evals/runs";
const PROTO_DIR = "evals/runs-proto";

export async function scoreFolder(dir: string, tasks: TaskFile, catalog: ReadonlySet<string>): Promise<{ setup: Setup; runs: RunMeta[]; scores: Score[] }> {
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "README.md") : [];
  // The prototype guide says `_setup.md`; the template is named `_setup-proto.md`, and either may be saved.
  const setupName = ["_setup.md", "_setup-proto.md"].find((f) => files.includes(f));
  const setup: Setup = setupName
    ? { file: `${dir}/${setupName}`, frontmatter: parseFrontmatter(await readFile(path.join(dir, setupName), "utf8")).frontmatter }
    : { file: null, frontmatter: {} };

  const known = new Set(tasks.tasks.map((t) => t.id));
  const unknown = files.filter((f) => !f.startsWith("_") && !known.has(f.replace(/\.md$/, "")));
  if (unknown.length) console.warn(`${dir}: ignoring run files with no matching task id: ${unknown.join(", ")}`);

  const runs: RunMeta[] = [];
  const scores: Score[] = [];
  for (const t of tasks.tasks) {
    const name = `${t.id}.md`;
    let parsed: ParsedRun | null = null;
    if (files.includes(name)) {
      parsed = parseRun(await readFile(path.join(dir, name), "utf8"));
      runs.push({ taskId: t.id, file: `${dir}/${name}`, frontmatter: parsed.frontmatter });
    } else runs.push({ taskId: t.id, file: null, frontmatter: {} });
    scores.push(scoreRun(t, parsed, catalog, t.id));
  }
  return { setup, runs, scores };
}

async function main() {
  const tasks = JSON.parse(await readFile("evals/tasks.json", "utf8")) as TaskFile;
  const slim = JSON.parse(await readFile("reports/model-catalog-slim.json", "utf8")) as { models: Array<{ slug: string }> };
  const catalog = new Set(slim.models.map((m) => m.slug));
  const generatedAt = new Date().toISOString();

  const plugin = await scoreFolder(RUNS_DIR, tasks, catalog);
  await writeFile("reports/eval-results.md", renderReport(tasks.tasks, plugin.scores, plugin.runs, plugin.setup, generatedAt, tasks.frozenAt), "utf8");
  await writeFile(
    "reports/eval-results.json",
    JSON.stringify({ generatedAt, frozenAt: tasks.frozenAt ?? null, setup: plugin.setup, summary: summarise(plugin.scores), scores: plugin.scores }, null, 2) + "\n",
    "utf8",
  );
  const all = summarise(plugin.scores).all!;
  console.log(`plugin: ${Object.entries(all).map(([k, n]) => `${k} ${n}`).join(", ")}`);

  const proto = await scoreFolder(PROTO_DIR, tasks, catalog);
  const sides: Side[] = [
    { label: "each::labs plugin", dir: RUNS_DIR, ...plugin },
    { label: "prototype", dir: PROTO_DIR, ...proto },
  ];
  await writeFile("reports/eval-proto-comparison.md", renderComparison(tasks.tasks, sides, generatedAt), "utf8");
  console.log(`prototype: ${proto.runs.filter((r) => r.file).length} run file(s)`);
  console.log("wrote reports/eval-results.md, reports/eval-results.json and reports/eval-proto-comparison.md");
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

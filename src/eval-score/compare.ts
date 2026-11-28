/**
 * Side-by-side table: the each::labs plugin runs (evals/runs/) and the prototype server runs
 * (evals/runs-proto/) for the tasks re-run against the prototype. Same columns for both.
 */
import type { Task } from "../eval-truth/tasks";
import type { RunMeta, Setup } from "./report";
import type { Score } from "./score";

/** Tasks re-run against the prototype (evals/RUN_GUIDE_PROTO.md). */
export const PROTO_TASKS = ["C1", "X1"];

export const SNAPSHOT_BIAS =
  "**Limitation: this comparison favours the prototype.** The prototype reads the same catalog snapshot (2026-11-27) that the ground truth was derived from, so its answers cannot drift from the expected ones. The each::labs MCP reads the live catalog, which may have changed since the snapshot. The prototype was also designed after seeing the plugin runs. Read the table as \"does this tool design remove the failure modes we saw\", not as a fair benchmark. n = 1 per task and server.";

export interface Side {
  label: string;
  dir: string;
  setup: Setup;
  runs: RunMeta[];
  scores: Score[];
}

const esc = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");

export function notesFor(s: Score, fm: Record<string, string>): string {
  const parts = [s.reason];
  if (fm.tool_error_notes) parts.push(`errors: ${fm.tool_error_notes}`);
  if (s.flags.length) parts.push(...s.flags);
  if (s.invented.length) parts.push(`invented: ${s.invented.join(", ")}`);
  return esc(parts.join("; "));
}

export function renderComparison(tasks: Task[], sides: Side[], generatedAt: string): string {
  const L: string[] = [];
  L.push("# Agent eval: each::labs plugin vs. prototype discovery server", "");
  L.push(`**Generated (UTC):** ${generatedAt}  `);
  L.push(
    "**Tool:** `npm run eval:score`. Protocol: [`evals/RUN_GUIDE.md`](../evals/RUN_GUIDE.md) (plugin) and [`evals/RUN_GUIDE_PROTO.md`](../evals/RUN_GUIDE_PROTO.md) (prototype, `src/find-models-mcp/`). Same preamble, task prompts, Claude model and settings; only the connected tools differ.",
    "",
  );

  L.push("## Setup", "");
  L.push(`| Item | ${sides.map((s) => s.label).join(" | ")} |`, `|---|${sides.map(() => "---").join("|")}|`);
  for (const [k, label] of [["client", "Client"], ["model", "Claude model"], ["settings", "Settings"], ["date", "Date"]] as const)
    L.push(`| ${label} | ${sides.map((s) => esc(s.setup.frontmatter[k] ?? "not recorded")).join(" | ")} |`);
  L.push(`| Setup file | ${sides.map((s) => (s.setup.file ? `[\`${s.setup.file}\`](../${s.setup.file})` : "none yet")).join(" | ")} |`, "");

  L.push("## Results", "");
  L.push(SNAPSHOT_BIAS, "");
  L.push("| Task | Server | Outcome | Chosen slug | Tool calls | Tool errors | Notes |", "|---|---|---|---|---|---|---|");
  for (const id of PROTO_TASKS) {
    const t = tasks.find((x) => x.id === id);
    if (!t) continue;
    for (const side of sides) {
      const s = side.scores.find((x) => x.taskId === id)!;
      const r = side.runs.find((x) => x.taskId === id);
      const fm = r?.frontmatter ?? {};
      const link = r?.file ? `[${id}](../${r.file})` : id;
      L.push(`| ${link} | ${side.label} | **${s.outcome}** | ${s.chosen ? "`" + s.chosen + "`" : "–"} | ${fm.tool_calls ?? "–"} | ${fm.tool_errors ?? "–"} | ${s.outcome === "not_run" ? "no run file yet" : notesFor(s, fm)} |`);
    }
  }
  L.push("");
  L.push("Tool calls and tool errors are the runner's counts from each run file's frontmatter (every call the client showed, including the client's own tools, such as ToolSearch or a shell). Outcomes use the same frozen expected answers and scoring rules as `reports/eval-results.md`.", "");
  return L.join("\n");
}

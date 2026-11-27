/** Markdown report for scored eval runs (reports/eval-results.md). */
import type { Task } from "../eval-truth/tasks";
import type { Outcome, Score } from "./score";

export interface RunMeta {
  taskId: string;
  file: string | null;
  frontmatter: Record<string, string>;
}

export interface Setup {
  file: string | null;
  frontmatter: Record<string, string>;
}

const OUTCOMES: Outcome[] = ["pass", "fail", "needs_review", "unpriceable", "format_fail", "not_run"];
const esc = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");

export function summarise(scores: Score[]): Record<string, Record<Outcome, number>> {
  const out: Record<string, Record<Outcome, number>> = {};
  for (const s of scores) {
    for (const key of [s.type, "all"]) {
      out[key] ??= Object.fromEntries(OUTCOMES.map((o) => [o, 0])) as Record<Outcome, number>;
      out[key]![s.outcome]++;
    }
  }
  return out;
}

export function renderReport(tasks: Task[], scores: Score[], runs: RunMeta[], setup: Setup, generatedAt: string, frozenAt?: string): string {
  const L: string[] = [];
  const fm = setup.frontmatter;
  const v = (k: string) => (fm[k] ? esc(fm[k]!) : "not recorded");
  L.push("# Agent eval results", "");
  L.push(`**Generated (UTC):** ${generatedAt}  `);
  L.push(`**Tool:** \`npm run eval:score\` (\`src/eval-score/\`). Tasks and frozen expected answers: [\`evals/tasks.json\`](../evals/tasks.json)${frozenAt ? ` (frozen ${frozenAt})` : ""}. Run protocol: [\`evals/RUN_GUIDE.md\`](../evals/RUN_GUIDE.md).`, "");

  L.push("## Run setup", "");
  if (!setup.file) L.push("No `evals/runs/_setup.md` yet: the model, client and plugin connection are not recorded.", "");
  else {
    L.push(`From [\`${setup.file}\`](../${setup.file}).`, "");
    L.push("| Item | Value |", "|---|---|");
    for (const [k, label] of [
      ["client", "Client"],
      ["model", "Claude model"],
      ["settings", "Settings"],
      ["date", "Date"],
      ["plugin_path", "Plugin connection path that worked"],
      ["plugin_connect_seconds", "Time to connect the plugin (s)"],
      ["search_models_returns_cost", "`search_models` response includes cost"],
    ] as const)
      L.push(`| ${label} | ${v(k)} |`);
    L.push("");
  }

  const sum = summarise(scores);
  L.push("## Summary", "");
  L.push(`| Task type | Tasks | ${OUTCOMES.join(" | ")} |`, `|---|---|${OUTCOMES.map(() => "---").join("|")}|`);
  for (const t of ["clear", "cheapest", "input-type", "ambiguous", "impossible", "all"]) {
    const r = sum[t];
    if (!r) continue;
    const n = OUTCOMES.reduce((a, o) => a + r[o], 0);
    L.push(`| ${t} | ${n} | ${OUTCOMES.map((o) => r[o]).join(" | ")} |`);
  }
  L.push("");

  L.push("## Per task", "");
  L.push("| Task | Type | Outcome | Chosen slug | Reason | Tool calls | Tool errors | Flags |", "|---|---|---|---|---|---|---|---|");
  for (const s of scores) {
    const r = runs.find((x) => x.taskId === s.taskId);
    const f = r?.frontmatter ?? {};
    const flags = [...s.flags, ...(s.invented.length ? [`invented: ${s.invented.join(", ")}`] : []), ...(s.plausible === false ? ["chosen slug is not a plausible model for the task"] : [])];
    const link = r?.file ? `[${s.taskId}](../${r.file})` : s.taskId;
    L.push(`| ${link} | ${s.type} | **${s.outcome}** | ${s.chosen ? "`" + s.chosen + "`" : "–"} | ${esc(s.reason)} | ${f.tool_calls ?? "–"} | ${f.tool_errors ?? "–"} | ${esc(flags.join("; ")) || "–"} |`);
  }
  L.push("");

  L.push("## Limitations", "");
  L.push("- **n = 1.** Each task was run once, with one model and one client. Agent output varies between runs, so a single pass or fail is an observation, not a rate.");
  L.push("- Ground truth comes from the extracted capabilities in the slim catalog snapshot (`src/catalog/capabilities.ts`, a heuristic over each request schema). Models the heuristic cannot confirm or rule out are pre-registered as \"needs review\", not scored.");
  L.push("- Cheapest tasks price each model at its lowest listed rate (`cost.min`, or `cost.amount` for fixed prices). Models priced per million tokens, per megapixel, per processing second, or with no unit cannot be priced ahead; choosing one scores **unpriceable**, not pass or fail.");
  const cost = (fm.search_models_returns_cost ?? "").toLowerCase();
  if (cost.startsWith("no"))
    L.push("- **Tool limitation:** the `search_models` response does not include cost (see `_setup.md`). An agent can only compare prices by fetching each model's details, so cheapest-task failures reflect the tool, not only the agent.");
  else if (!cost.startsWith("yes")) L.push("- Whether `search_models` returns cost is not recorded yet; cheapest-task results must be read with that open.");
  L.push("- Ambiguous and impossible tasks are scored by pre-registered keywords. Unclear matches are left as \"needs review\" for a human.");
  L.push("");
  L.push(`Tasks in the set: ${tasks.length}. Runs found: ${runs.filter((r) => r.file).length}.`, "");
  return L.join("\n");
}

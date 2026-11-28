import { describe, expect, it } from "vitest";
import type { Task } from "../eval-truth/tasks";
import { renderComparison, SNAPSHOT_BIAS, type Side } from "./compare";
import type { Score } from "./score";

const task = (id: string) => ({ id, type: id.startsWith("C") ? "cheapest" : "impossible" }) as unknown as Task;
const score = (taskId: string, outcome: Score["outcome"], chosen: string | null = null): Score => ({ taskId, type: "cheapest", outcome, reason: `reason ${taskId}`, chosen, invented: [], flags: [] });

describe("renderComparison", () => {
  const plugin: Side = {
    label: "each::labs plugin", dir: "evals/runs", setup: { file: "evals/runs/_setup.md", frontmatter: { model: "m" } },
    runs: [
      { taskId: "C1", file: "evals/runs/C1.md", frontmatter: { tool_calls: "11", tool_errors: "3", tool_error_notes: "too large" } },
      { taskId: "X1", file: "evals/runs/X1.md", frontmatter: { tool_calls: "18", tool_errors: "5" } },
    ],
    scores: [score("C1", "pass", "p-image-ideogram"), score("X1", "pass")],
  };
  const proto: Side = { label: "prototype", dir: "evals/runs-proto", setup: { file: null, frontmatter: {} }, runs: [{ taskId: "C1", file: null, frontmatter: {} }, { taskId: "X1", file: null, frontmatter: {} }], scores: [score("C1", "not_run"), score("X1", "not_run")] };
  const md = renderComparison([task("C1"), task("X1")], [plugin, proto], "2026-11-28T00:00:00Z");

  it("puts the snapshot-bias limitation directly above the table", () => {
    const lines = md.split("\n");
    const header = lines.findIndex((l) => l.startsWith("| Task | Server |"));
    expect(lines[header - 2]).toBe(SNAPSHOT_BIAS);
  });

  it("shows both servers with the same columns, including notes", () => {
    expect(md).toContain("| Task | Server | Outcome | Chosen slug | Tool calls | Tool errors | Notes |");
    expect(md).toContain("| [C1](../evals/runs/C1.md) | each::labs plugin | **pass** | `p-image-ideogram` | 11 | 3 | reason C1; errors: too large |");
    expect(md).toContain("| C1 | prototype | **not_run** | – | – | – | no run file yet |");
    expect(md.match(/\| X1 \| prototype \|/g)).toHaveLength(1);
  });
});

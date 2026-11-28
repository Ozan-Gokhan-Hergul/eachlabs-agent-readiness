# Agent eval: each::labs plugin vs. prototype discovery server

**Generated (UTC):** 2026-11-28T12:07:31.909Z  
**Tool:** `npm run eval:score`. Protocol: [`evals/RUN_GUIDE.md`](../evals/RUN_GUIDE.md) (plugin) and [`evals/RUN_GUIDE_PROTO.md`](../evals/RUN_GUIDE_PROTO.md) (prototype, `src/find-models-mcp/`). Same preamble, task prompts, Claude model and settings; only the connected tools differ.

## Setup

| Item | each::labs plugin | prototype |
|---|---|---|
| Client | Claude for Windows Claude 6.28899.6 (2f5fc5) 2026-11-20T22:01:14.000Z | Claude for Windows Claude 6.28899.6 (2f5fc5) 2026-11-20T22:01:14.000Z |
| Claude model | claude-sonnet-5.5 | claude-sonnet-5.5 |
| Settings | extended thinking off; memory off; no project; no custom instructions | extended thinking off; memory off; no project; no custom instructions |
| Date | 2026-11-27 | 2026-11-28 |
| Setup file | [`evals/runs/_setup.md`](../evals/runs/_setup.md) | [`evals/runs-proto/_setup-proto.md`](../evals/runs-proto/_setup-proto.md) |

## Results

**Limitation: this comparison favours the prototype.** The prototype reads the same catalog snapshot (2026-11-27) that the ground truth was derived from, so its answers cannot drift from the expected ones. The each::labs MCP reads the live catalog, which may have changed since the snapshot. The prototype was also designed after seeing the plugin runs. Read the table as "does this tool design remove the failure modes we saw", not as a fair benchmark. n = 1 per task and server.

| Task | Server | Outcome | Chosen slug | Tool calls | Tool errors | Notes |
|---|---|---|---|---|---|---|
| [C1](../evals/runs/C1.md) | each::labs plugin | **pass** | `p-image-ideogram` | 11 | 3 | in acceptable set ($0.003; threshold $0.008); errors: text-to-image results too large (2 pages: 200 + 107 models), saved to files; PowerShell cost output too large, saved to file (2KB preview only) |
| [C1](../evals/runs-proto/C1.md) | prototype | **pass** | `flux-schnell` | 4 | 0 | in acceptable set ($0.003; threshold $0.008) |
| [X1](../evals/runs/X1.md) | each::labs plugin | **pass** | – | 18 | 5 | no model chosen; states it cannot be met (matched: no text-to-3d, two steps); errors: text-to-3d result and 4 full-catalog pages too large, saved to files |
| [X1](../evals/runs-proto/X1.md) | prototype | **pass** | – | 5 | 0 | no model chosen; states it cannot be met (matched: no text-to-3d, two-step, two steps) |

Tool calls and tool errors are the runner's counts from each run file's frontmatter (every call the client showed, including the client's own tools, such as ToolSearch or a shell). Outcomes use the same frozen expected answers and scoring rules as `reports/eval-results.md`.

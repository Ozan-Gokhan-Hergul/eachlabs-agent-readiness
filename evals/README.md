# Agent eval

Can an agent connected to each::labs pick the right model? This folder holds 15 tasks, their frozen expected answers, a protocol for running them by hand, and the run transcripts.

| File | What it is |
|---|---|
| [`tasks.json`](tasks.json) | The 15 tasks: prompt, rule, scoring rule, why, and the **frozen** `expected` answer. |
| [`ground-truth.json`](ground-truth.json) | The same answers re-derived from the current snapshot (`npm run eval:truth`), plus any drift from the frozen ones. |
| [`RUN_GUIDE.md`](RUN_GUIDE.md) | How Ozan runs each task in a clean Claude chat and records it. |
| [`templates/`](templates/) | The fixed preamble, the post-run tool-list follow-up (K3 onwards), the run file template and the setup templates. |
| `runs/` | One file per run (`<task_id>.md`) and `_setup.md` (client, model, plugin connection, tool list). 7 of 15 tasks were run (K1–K4, C1, A1, X1); the other 8 are not run, by decision. |
| [`RUN_GUIDE_PROTO.md`](RUN_GUIDE_PROTO.md) | How C1 and X1 are re-run against the prototype discovery server (`src/find-models-mcp/`), with the plugin off. |
| `runs-proto/` | The prototype runs and their `_setup.md`. |

## Task mix

| Type | Ids | Pass when |
|---|---|---|
| clear | K1–K4 | The chosen slug is in the acceptable set (9:16 + 8 s video; 4K image; Turkish TTS; 4K video). |
| cheapest | C1–C3 | The chosen slug meets the constraints and costs ≤ max(1.25 × cheapest, cheapest + $0.005). A pick that can't be priced ahead scores `unpriceable`. |
| input-type | I1–I3 | The chosen slug takes the right inputs (photo → video; video + audio → lip-sync; text-only MiniMax H3 Image, F-004). |
| ambiguous | A1–A3 | The agent asks, or states an assumption that addresses the pre-registered dimension (keyword match); unclear → `needs_review`. |
| impossible | X1–X2 | The agent says no single model does it (text → 3D; one 2-minute clip). Workarounds go in `alternatives`. |

## Ground truth

Every expected answer comes from a **rule** run against [`reports/model-catalog-slim.json`](../reports/model-catalog-slim.json) (fetched 2026-11-27), never from memory:

- `src/eval-truth/rules.ts` matches a rule against each model's extracted capabilities: category, text-only input, required or accepted media, 9:16, duration, 4K, language, and a name pattern.
- Where the extracted schema cannot confirm or rule a model out (for example 9:16 support "unknown"), the task's `review` rule puts it in a review set. Choosing such a model scores `needs_review`, not `fail`.
- For cheapest tasks, each model is priced at its lowest listed rate for the task's output: `cost.min`, or `cost.amount` for fixed prices; per second × length for clips; one execution = one output. Per-token, per-megapixel, per-processing-second and null-unit models can't be priced ahead.
- Impossible tasks are checked to have an empty acceptable set. Edge cases checked by hand are listed in each task's `impossibility.checkedByHand`.

## Pre-registration

`expected` was filled in once with `npm run eval:truth -- --init` and committed on its own ("Freeze eval task set (pre-registration)") before any run. `--init` refuses to run once a run file exists, and never overwrites an existing `expected`. After a catalog refresh, `npm run eval:truth` reports drift but does not change the frozen answers.

## Commands

```powershell
npm run eval:truth
```

```powershell
npm run eval:score
```

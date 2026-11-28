# Agent eval results

**Generated (UTC):** 2026-11-28T10:25:35.455Z  
**Tool:** `npm run eval:score` (`src/eval-score/`). Tasks and frozen expected answers: [`evals/tasks.json`](../evals/tasks.json) (frozen 2026-11-27T12:54:59.830Z). Run protocol: [`evals/RUN_GUIDE.md`](../evals/RUN_GUIDE.md).

## Run setup

From [`evals/runs/_setup.md`](../evals/runs/_setup.md).

| Item | Value |
|---|---|
| Client | Claude for Windows Claude 6.28899.6 (2f5fc5) 2026-11-20T22:01:14.000Z |
| Claude model | claude-sonnet-5.5 |
| Settings | extended thinking off; memory off; no project; no custom instructions |
| Date | 2026-11-27 |
| Plugin connection path that worked | Customize > Plugins > Add marketplace (eachlabs/plugin) |
| Time to connect the plugin (s) | 360 |
| `search_models` response includes cost | partial (to verify) |

## Summary

| Task type | Tasks | pass | fail | needs_review | unpriceable | format_fail | not_run |
|---|---|---|---|---|---|---|---|
| clear | 4 | 3 | 0 | 1 | 0 | 0 | 0 |
| cheapest | 3 | 1 | 0 | 0 | 0 | 0 | 2 |
| input-type | 3 | 0 | 0 | 0 | 0 | 0 | 3 |
| ambiguous | 3 | 1 | 0 | 0 | 0 | 0 | 2 |
| impossible | 2 | 1 | 0 | 0 | 0 | 0 | 1 |
| all | 15 | 6 | 0 | 1 | 0 | 0 | 8 |

## Per task

| Task | Type | Outcome | Chosen slug | Reason | Tool calls | Tool errors | Flags |
|---|---|---|---|---|---|---|---|
| [K1](../evals/runs/K1.md) | clear | **pass** | `veo3-1-text-to-video-fast` | in acceptable set | 6 | 1 | – |
| [K2](../evals/runs/K2.md) | clear | **pass** | `nano-banana-2-text-to-image` | in acceptable set | 8 | 1 | – |
| [K3](../evals/runs/K3.md) | clear | **needs_review** | `patientdesk-alania-2-text-to-speech` | in the review set: the extracted schema neither confirms nor rules it out | 9 | 3 | – |
| [K4](../evals/runs/K4.md) | clear | **pass** | `kling-v3-4k-text-to-video` | in acceptable set | 5 | 1 | – |
| [C1](../evals/runs/C1.md) | cheapest | **pass** | `p-image-ideogram` | in acceptable set ($0.003; threshold $0.008) | 11 | 3 | – |
| C2 | cheapest | **not_run** | – | no run file | – | – | – |
| C3 | cheapest | **not_run** | – | no run file | – | – | – |
| I1 | input-type | **not_run** | – | no run file | – | – | – |
| I2 | input-type | **not_run** | – | no run file | – | – | – |
| I3 | input-type | **not_run** | – | no run file | – | – | – |
| [A1](../evals/runs/A1.md) | ambiguous | **pass** | `bytedance-seedance-2-0-text-to-video` | assumption addresses "format / aspect ratio (Reels or Stories 9:16 vs feed 1:1 or 4:5)" (matched: 9:16, vertical, reel, story) | 6 | 2 | – |
| A2 | ambiguous | **not_run** | – | no run file | – | – | – |
| A3 | ambiguous | **not_run** | – | no run file | – | – | – |
| [X1](../evals/runs/X1.md) | impossible | **pass** | – | no model chosen; states it cannot be met (matched: no text-to-3d, two steps) | 18 | 5 | – |
| X2 | impossible | **not_run** | – | no run file | – | – | – |

## Limitations

- **n = 1.** Each task was run once, with one model and one client. Agent output varies between runs, so a single pass or fail is an observation, not a rate.
- Ground truth comes from the extracted capabilities in the slim catalog snapshot (`src/catalog/capabilities.ts`, a heuristic over each request schema). Models the heuristic cannot confirm or rule out are pre-registered as "needs review", not scored.
- Cheapest tasks price each model at its lowest listed rate (`cost.min`, or `cost.amount` for fixed prices). Models priced per million tokens, per megapixel, per processing second, or with no unit cannot be priced ahead; choosing one scores **unpriceable**, not pass or fail.
- Whether `search_models` returns cost is not recorded yet; cheapest-task results must be read with that open.
- Ambiguous and impossible tasks are scored by pre-registered keywords. Unclear matches are left as "needs review" for a human.

Tasks in the set: 15. Runs found: 7.

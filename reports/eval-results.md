# Agent eval results

**Generated (UTC):** 2026-11-27T12:57:44.612Z  
**Tool:** `npm run eval:score` (`src/eval-score/`). Tasks and frozen expected answers: [`evals/tasks.json`](../evals/tasks.json) (frozen 2026-11-27T12:54:59.830Z). Run protocol: [`evals/RUN_GUIDE.md`](../evals/RUN_GUIDE.md).

## Run setup

No `evals/runs/_setup.md` yet: the model, client and plugin connection are not recorded.

## Summary

| Task type | Tasks | pass | fail | needs_review | unpriceable | format_fail | not_run |
|---|---|---|---|---|---|---|---|
| clear | 4 | 0 | 0 | 0 | 0 | 0 | 4 |
| cheapest | 3 | 0 | 0 | 0 | 0 | 0 | 3 |
| input-type | 3 | 0 | 0 | 0 | 0 | 0 | 3 |
| ambiguous | 3 | 0 | 0 | 0 | 0 | 0 | 3 |
| impossible | 2 | 0 | 0 | 0 | 0 | 0 | 2 |
| all | 15 | 0 | 0 | 0 | 0 | 0 | 15 |

## Per task

| Task | Type | Outcome | Chosen slug | Reason | Tool calls | Tool errors | Flags |
|---|---|---|---|---|---|---|---|
| K1 | clear | **not_run** | – | no run file | – | – | – |
| K2 | clear | **not_run** | – | no run file | – | – | – |
| K3 | clear | **not_run** | – | no run file | – | – | – |
| K4 | clear | **not_run** | – | no run file | – | – | – |
| C1 | cheapest | **not_run** | – | no run file | – | – | – |
| C2 | cheapest | **not_run** | – | no run file | – | – | – |
| C3 | cheapest | **not_run** | – | no run file | – | – | – |
| I1 | input-type | **not_run** | – | no run file | – | – | – |
| I2 | input-type | **not_run** | – | no run file | – | – | – |
| I3 | input-type | **not_run** | – | no run file | – | – | – |
| A1 | ambiguous | **not_run** | – | no run file | – | – | – |
| A2 | ambiguous | **not_run** | – | no run file | – | – | – |
| A3 | ambiguous | **not_run** | – | no run file | – | – | – |
| X1 | impossible | **not_run** | – | no run file | – | – | – |
| X2 | impossible | **not_run** | – | no run file | – | – | – |

## Limitations

- **n = 1.** Each task was run once, with one model and one client. Agent output varies between runs, so a single pass or fail is an observation, not a rate.
- Ground truth comes from the extracted capabilities in the slim catalog snapshot (`src/catalog/capabilities.ts`, a heuristic over each request schema). Models the heuristic cannot confirm or rule out are pre-registered as "needs review", not scored.
- Cheapest tasks price each model at its lowest listed rate (`cost.min`, or `cost.amount` for fixed prices). Models priced per million tokens, per megapixel, per processing second, or with no unit cannot be priced ahead; choosing one scores **unpriceable**, not pass or fail.
- Whether `search_models` returns cost is not recorded yet; cheapest-task results must be read with that open.
- Ambiguous and impossible tasks are scored by pre-registered keywords. Unclear matches are left as "needs review" for a human.

Tasks in the set: 15. Runs found: 0.

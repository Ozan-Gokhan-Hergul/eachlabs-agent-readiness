# each::labs agent readiness: report

*For the each::labs engineering team. An independent, unofficial review by Ozan Hergül, 2026-11-28. Every claim links to its evidence in this repo.*

## Summary

Agents connected through the each::labs MCP plugin completed every task they were given, but at a high cost: many tool calls, search results too large to read, code execution to parse them, and gaps filled from general knowledge. A small prototype of the proposed tool design ran two of those tasks without any of these costs.

## Method and limitations

- **Free checks:** the public docs (114 pages) and model catalog (676 models), plus 7 free API calls and 2 prediction requests at a $0 balance. No money was spent.
- **Agent eval:** 15 tasks with expected answers frozen before any run ([tasks](evals/tasks.json)). Each run used a fresh Claude chat with the each::labs plugin as the only model-related connector (client defaults recorded in [evals/runs/_setup.md](evals/runs/_setup.md)).
- **Limitations:**
    - n = 1 per task.
    - Only 7 of the 15 tasks were run, by decision.
    - The prototype reads the same catalog snapshot as the ground truth, and it was designed after seeing the failures, so the comparison favours it.
    - Response time was not measured, only noted by the runner.
    - No paid calls were made, so F-013 is a docs finding only.

## Plugin vs. prototype

| Task | Server | Outcome | Chosen slug | Tool calls | Tool errors | Notes |
|---|---|---|---|---|---|---|
| C1 cheapest text-to-image | plugin | pass | `p-image-ideogram` | 11 | 3 | $0.003 only with `thinking: "very low"`; two oversized pages read with PowerShell |
| C1 | prototype | pass | `flux-schnell` | 4 | 0 | flat $0.003; flagged the ideogram setting trap |
| X1 text-to-3D (impossible) | plugin | pass | none | 18 | 5 | paged the whole catalog and parsed it with PowerShell |
| X1 | prototype | pass | none | 5 | 0 | no text-to-3D category; offered a two-step route |

Source: [eval-proto-comparison.md](reports/eval-proto-comparison.md); run files in [evals/runs/](evals/runs/) and [evals/runs-proto/](evals/runs-proto/). Across all 7 plugin runs: 7 passes (K3 after human review), 5–18 tool calls and at least 1 tool error each ([eval-results.md](reports/eval-results.md)).

## Five findings

**1. `search_models` results are too large to read ([F-034](docs/FINDINGS.md), high).** Each match carries its full `request_schema`: 50 results come to 155–195K characters and 200 results to 731–946K. These results exceeded the client's tool-result limit, so the client saved each one to a file and gave the agent only a notice. Agents then needed a shell to read them. In A1 the agent never read the files and took its claims about three models from general knowledge ([A1](evals/runs/A1.md)). *Fix:* compact rows by default (slug, title, category, price), with schemas left to `get_model_schema`.

**2. A silent 200-row cap on REST and MCP ([F-021](docs/FINDINGS.md), [F-035](docs/FINDINGS.md), high).** `GET /v1/models` and `search_models` both accept `limit` up to 500, but `limit: 500` returns 200 (observed on REST and in X1). No total and no `has_more` tell the caller that more exist, so a normal paging loop sees 200 of 676 models. In C1 the agent asked for 200, and the winning model was on page 2. Nothing on page 1 said a page 2 existed. *Fix:* honour the limit or reject it with a 400, and return `total_matches`, `has_more` and `next_offset`.

**3. Search by name only ([F-036](docs/FINDINGS.md), [F-040](docs/FINDINGS.md), [F-037](docs/FINDINGS.md), medium).** There is no category, input, aspect-ratio or price filter. A "text-to-image" search returned 221 models from other categories and left out 20 of the 106 text-to-image models. The plugin agent picked a model that costs $0.003 only at a non-default setting ($0.015 at the default), and it did tell the user to set it. Meanwhile, `flux-schnell`, a flat $0.003 model, was among the 20 the search left out. The tool description also promises `pricing`, but the field is called `cost`. *Fix:* structured filters, and an explicit "no match" answer with near misses.

**4. The failure status differs between the docs and the SDK examples ([F-013](docs/FINDINGS.md), high, docs only).** The get-prediction page and both SDK pages poll for `"error"`. The OpenAPI enum lists `failed` and has no `error`. If the spec is right, code copied from those examples never sees a failure and polls until it times out ([report](reports/docs-consistency.md#prediction-status-what-polling-code-waits-for)). *Fix:* use one literal everywhere, generated from the spec.

**5. The composer's default image model needs a reference image ([F-004](docs/FINDINGS.md), low).** The Image tab opens on minimax-h3-image-image-to-image (a14). Without a reference image the prompt cannot be sent, so a first-time user who only wants to type a prompt has to find out why and switch models. Not tested: an agent that copies this slug from the composer and sends text only would likely get a validation error. Fix: default to minimax-h3-image-text-to-image, which has the same price.

## What works well

- **Signup:** GitHub sign-in to a ready dashboard took about 2 minutes ([F-001](docs/FINDINGS.md)).
- **API keys:** a clear copy-before-continue key flow, and the same key works for billing and predictions ([F-006](docs/FINDINGS.md), [F-007](docs/FINDINGS.md)).
- **Docs for agents:** every docs page has a `.md` version, and `llms-full.txt` is complete ([F-017](docs/FINDINGS.md)). Model details carry cost rows and enum descriptions, and need no key ([F-029](docs/FINDINGS.md)).

## Links

- All 40 findings, with status and evidence: [docs/FINDINGS.md](docs/FINDINGS.md)
- Eval reports: [eval-results.md](reports/eval-results.md), [eval-proto-comparison.md](reports/eval-proto-comparison.md)
- The concrete proposal, the prototype's tool descriptions: [src/find-models-mcp/descriptions.ts](src/find-models-mcp/descriptions.ts) (server: [src/find-models-mcp/](src/find-models-mcp/))

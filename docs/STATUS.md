# Status

## Top candidates for the report

Ozan's shortlist (Session 02) for `REPORT.md`. Details and evidence are in `docs/FINDINGS.md`.

- **F-013**: polling examples wait for `"error"`; the OpenAPI enum says `"failed"`. Code built from those examples may poll forever (docs verified; API behaviour still to confirm in Session 05).
- **F-019**: every 401 has an empty `{}` body instead of the documented error message, so nothing tells a developer or an agent what to fix.
- **F-021** (high): `GET /v1/models` caps pages at 200 without saying so (`limit` is documented up to 500). A normal pagination loop sees 200 of 676 models.
- **F-005**: image models priced per million tokens. Neither the composer nor `cost` in the API gives a per-image price.
- **F-014**: llms.txt does not link 53 of the 109 sitemap pages, including the whole API reference and the MCP server page.

Suggested additions from the Session 04 eval runs, for Ozan to accept or reject: **F-034** (high: `search_models` results too large to read, 7 of 7 runs) and **F-035** (high: silent 200-row cap and no paging fields on MCP, the same pattern as F-021).

## Where we are

- **Part A** (first five minutes) was done manually by Ozan on 2026-11-27: findings F-001 to F-011, screenshots in `evidence/`.
- **Session 01** built the scaffold and the docs consistency checker (`npm run docs:check`): F-012 to F-017.
- **Session 02** built:
    - `npm run auth:check`: 7 free calls (balance endpoint, plus a prediction lookup with a random UUID)
    - `npm run catalog:snapshot`: the public model catalog, all 676 models with details and `cost`, used as ground truth for the agent eval

  It also added F-018 to F-029, resolved F-007 (the key works for predictions) and moved F-004 and F-005 forward.
- **Session 03** built:
    - the slim catalog snapshot (`reports/model-catalog-slim.json`, committed). The full 2.8 MB JSON is no longer tracked.
    - the agent eval:
        - 15 pre-registered tasks (`evals/tasks.json`, frozen in commit "Freeze eval task set (pre-registration)")
        - `npm run eval:truth`
        - the run guide and templates
        - `npm run eval:score`
    - `npm run predict:check` (two POSTs at a $0 balance)
- **Session 04** (scope change agreed with Ozan): see the session log.
    - Ozan ran 7 of the 15 eval tasks (K1–K4, C1, A1, X1). The other 8 are **not run, by decision** (time and usage limits).
    - Built the prototype discovery server `src/find-models-mcp/` (`npm run proto:mcp`, `npm run proto:smoke`) and the comparison protocol `evals/RUN_GUIDE_PROTO.md`.
- No money spent. Balance: $0.00.

## Next task: Session 05, prototype runs (Ozan) and comparison review

1. **Ozan:** follow [`evals/RUN_GUIDE_PROTO.md`](../evals/RUN_GUIDE_PROTO.md).
    - Run `npm run proto:smoke` first, and stop if it doesn't print `OK`.
    - Add this repo folder as a local plugin marketplace (**Customize > Plugins > Add marketplace**), install `find-models-proto`, switch the each::labs plugin off, and check with `/mcp` that only the prototype's two tools are visible.
    - Save `evals/runs-proto/_setup.md`, then run C1 and X1 into `evals/runs-proto/` with the same preamble, model and settings as the plugin runs. Send the follow-up tool-list question after copying each final answer.
2. **Session 05 (Claude):**
    - Run `npm run eval:score` and read `reports/eval-proto-comparison.md`. Check the prototype's tool calls against `src/find-models-mcp/` behaviour, and note any description that misled the agent.
    - Settle K3's `needs_review` with Ozan (`patientdesk-alania-2-text-to-speech`). Write the verdict in the run file's notes **only if Ozan agrees to edit that file**; otherwise in STATUS.
    - Turn the comparison into findings, with the snapshot-bias limitation attached to every claim.
3. Follow the end-of-session protocol in `CLAUDE.md`.

## Backlog (in order)

- Session 06: cost reconciliation (paid; needs approval for each batch).
    - Include one deliberately failing prediction to confirm the real failure status (F-013).
    - Re-send the F-030 snippet body once there is a balance. A body missing required fields should be rejected without cost, but confirm first.
    - Check whether the docs describe the two `cost` shapes (F-033).
- Session 07: `REPORT.md`. Include the prototype comparison with its limitation, and the 8 tasks not run, by decision.
- Before the final report:
    - Re-run `npm run docs:check -- --refresh` and `npm run catalog:snapshot -- --refresh --details all`, because docs and catalog change (F-012's evidence page disappeared within a day).
    - Then run `npm run eval:truth` to see whether the frozen eval answers drifted.
- Optional, free: scan the snapshot for other models whose description contradicts their schema enums (F-039).

## Session log

### Session 01, 2026-11-27: scaffold and docs consistency checker

- Repo initialised. The first commit on `main` holds the docs, the 13 redacted screenshots (a01–a13) and `.gitignore` (`.env`, `node_modules/`, `data/cache/`, `*.mp4`, `*.mov`, `*.webm`). `git check-ignore` confirmed `.env` is ignored before that commit. Remote: `Ozan-Gokhan-Hergul/eachlabs-agent-readiness` (private).
- Scaffold: `package.json` (tsx, vitest, typescript, @types/node), `tsconfig.json`, `.env.example`, `README.md`, `src/`, `reports/`, `evidence/`, `data/cache/`.
- Plan change agreed with Ozan mid-session: `llms.txt` turned out to be a standalone doc that links only 61 pages, while the sitemap lists 109. The page set became llms.txt links plus sitemap pages, with each page tagged by source, URLs normalized before comparison, and `llms-full.txt` scanned as one extra document.
- `src/docs-check/` built:
    - fetcher: docs host only, ≤2 in flight, 400 ms delay, cached, redirects recorded hop by hop
    - extractors: auth scheme and header casing reported separately; status literals in comparisons, membership checks, collections, JSON/YAML fields, enums, switch cases and status-section prose; base URLs
    - report generator; 37 vitest cases
- Run (page fetch window 2026-11-27 10:40–10:43 UTC; link checks later): 114 pages, all read from `.md`, with 0 HTML fallbacks. 139 requests to docs.eachlabs.ai in total this session: 121 in the first full run, 8 HTML link checks, and 10 manual probes and re-fetches. Re-runs are served from cache.
- Discovered that docs.eachlabs.ai negotiates on `Accept`: asking for `text/markdown` returns Markdown even on the page URL. The fetcher now sends `Accept: text/html` for HTML checks and link checks.
- Findings: F-002 to F-011 evidence links now point to exact screenshots. F-012 is not reproduced and its evidence URL returns 404. F-013 is confirmed and mapped. New: F-014 (llms.txt misses 53 sitemap pages), F-015 (5 unlisted `/models/*` pages), F-016 (llms.txt says "all APIs use Bearer" but documents an exception), F-017 (positive: `.md` everywhere, llms-full complete).
- No paid or authenticated calls. `docs/BUDGET.md` is unchanged.

### Session 02, 2026-11-27: auth check and model catalog snapshot

- Review fixes: F-012 now says the original observation was made on 2026-11-24 from search-engine copies. Added F-018 (the old reference URL returns 404 with no redirect). `docs/PROJECT.md` now allows `GET /v1/prediction/{id}` with a random, non-existent UUID (approved by Ozan).
- Moved the polite fetcher to `src/lib/polite-fetch.ts`, adding a host allowlist, a User-Agent option and a `json` mode. `docs:check` runs unchanged, with 0 network requests and an identical report apart from its timestamp. New helpers:
    - `src/lib/redact.ts`: a write fails if any 12-character fragment of a key is still present
    - `src/lib/env.ts`
- `npm run auth:check`:
    - 7 requests, one at a time, 1.5 s apart, at 11:51:48–11:51:58 UTC.
    - Results: a/b (Bearer / `X-API-Key`, valid key) 200; c/d/e (no header, wrong key) 401 `{}`; f (valid key, random UUID) 404 `execution not found`; g (wrong key) 401 `{}`.
    - Evidence is in `evidence/auth-check/`. A scan of `evidence/`, `reports/`, `src/` and `docs/` found no key fragment.
- `npm run catalog:snapshot`:
    - List: 5 pages at 11:52:32–11:52:58 UTC, 2 at a time with a 600 ms delay. Default User-Agent.
    - Detail sample: 20 slugs, same settings. Default User-Agent. Shown to Ozan before going on.
    - All other details: 656 more requests, one at a time, 1 s apart, with the User-Agent Ozan specified and a stop rule for 429/5xx. 676/676 returned 200, with no 429 or 5xx.
    - No API key was sent on any catalog call.
- Findings:
    - New: F-019 (empty 401 bodies), F-020, F-021 (200-item page cap), F-022 (list response vs docs), F-023 (`p50`/`p95` undocumented; latency in seconds is a hypothesis), F-024 to F-028, and F-029 (positive).
    - Updated: F-004 (schemas checked; the composer slug is still a hypothesis), F-005 (the API also prices per million tokens), F-007 (verified: the key works for predictions), F-012 and F-016 (the balance endpoint accepts both headers).
- New tests: redaction and capability extraction. 51 vitest cases in total.
- No paid calls. `docs/BUDGET.md` is unchanged.

### Session 03, 2026-11-27: agent eval task set, run guide, scorer

- Review decisions applied:
    - F-021 raised to high. F-019 stays medium.
    - F-004's composer slug is verified from Ozan's screenshot a14: `minimax-h3-image-image-to-image`.
    - The full catalog JSON (`reports/model-catalog.json`, 2.8 MB) is no longer tracked. It is still in git history from PR #2, which Ozan approved leaving as is.
    - `catalog:snapshot` now writes:
        - `reports/model-catalog-slim.json`: committed, dated, one model per line, 664 KB
        - `data/catalog/model-catalog.json`: gitignored
- Catalog tool fixes:
    - The capability extractor now also reads `language_boost` and `output_language`, so the two MiniMax Speech 2.8 models now count as supporting Turkish.
    - The slim snapshot keeps `cost.amount`, because fixed-price models have no `min`/`max` (F-033).
    - Regenerated from cache: 0 network requests.
- Agent eval:
    - `evals/tasks.json` has 15 tasks: 4 clear, 3 cheapest, 3 input-type, 3 ambiguous, 2 impossible.
        - Each task has an id, type, prompt, rule, `review` rule where the extracted schema can't decide, scoring rule and why.
        - Ambiguous tasks name one dimension, with keywords. Impossible tasks say what was checked by hand.
        - Cheapest tolerance: ≤ max(1.25 × cheapest, cheapest + $0.005). Picks that can't be priced ahead score `unpriceable`, which is reported but not counted.
    - Expected answers were derived by `npm run eval:truth -- --init` and committed on their own (commit "Freeze eval task set (pre-registration)") before any run.
    - Acceptable-set sizes: K1 57, K2 16, K3 7, K4 14; C1 11 (cheapest $0.003), C2 2 ($0.017), C3 1 ($0.05); I1 123, I2 6, I3 2; X1 0, X2 0.
    - The STATUS ask for a "fastest" task (F-023) is not in Ozan's 4/3/3/3/2 mix, so it was left out.
    - `evals/RUN_GUIDE.md` and `evals/templates/`:
        - the fixed preamble
        - step 0: time the plugin connection, record the tool list verbatim, save a raw `search_models` response, note whether it includes cost
        - the same model and settings for all runs, with no extra context
        - n = 1 stated as a limitation
    - `npm run eval:score` (`src/eval-score/`) reads only the "## Final answer" section of each run file. A missing or broken JSON block scores `format_fail`, not a crash. It flags invented slugs, a `task_id` mismatch and `run_model` attempts.
    - Smoke-tested with two temporary run files (deleted). The committed `reports/eval-results.md` shows 15 `not_run`.
- `npm run predict:check` (approved by Ozan this session):
    - 4 requests at 12:55:54–12:55:59 UTC: balance 0, POST (a) 402, POST (b) 402, balance 0.
    - Both POSTs returned the same 402 body. The balance check runs before input validation (F-031), so the F-030 body is still untested against the API.
    - The 402 body is rated in F-032. Logged in `docs/BUDGET.md` at cost 0.
- New findings: F-030 to F-033. Updated: F-004 and F-021.
- Tests: 89 vitest cases in total (51 before). `tsc --noEmit` is clean.

### Session 04, 2026-11-28: eval runs committed, prototype discovery server

- Plan changes agreed with Ozan:
    - This session replaces the planned "scorer results" session.
    - 7 of 15 tasks were run (K1–K4, C1, A1, X1). The other 8 stay **not run, by decision**.
    - Scope change: one small read-only prototype MCP server is now in scope, as a proposal in working form (`CLAUDE.md`, `docs/PROJECT.md` part C2).
- Housekeeping:
    - `evals/runs/*` and `_setup.md` committed as Ozan left them. The only edit is the one Ozan asked for: in `_setup.md`, "Changes during the runs" now links the follow-up file.
    - `evals/templates/preamble.txt`: Ozan's uncommitted edit (a post-run tool-list question) was removed. The file is back to the version committed in Session 03 (e1bd19f, identical to the preamble in `RUN_GUIDE.md`). The preamble is not in the pre-registration commit e58d16c, which froze only `tasks.json`. The question moved to `evals/templates/followup-toollist.txt`, which is referenced in `RUN_GUIDE.md` (a new "Follow-up" step) and `_setup.md`. It was sent as a separate message after the final answer was copied, from K3 onwards.
    - `npm run eval:score` was run once and the report committed: **pass 6, needs_review 1 (K3), not_run 8**, fail 0, format_fail 0. Later re-runs that changed only the timestamp were reverted. `REPORT.md` not written yet.
    - `npm run eval:truth`: no drift, so the frozen answers still match the snapshot. Its output file was reverted (timestamp only).
- `src/find-models-mcp/` (stdio, `@modelcontextprotocol/sdk` 1.32.2 and `zod` 4, the first runtime dependencies; the SDK needs zod for tool schemas):
    - `find_models` filters: task (category), output_type, inputs (what the caller can provide; a model matches if every input it requires is provided), aspect_ratio, duration_seconds, min_resolution, language (code or name), max_price_usd.
        - Sort by price (default) or p50, labelled "unit undocumented".
        - Paging: limit 1–50; anything over 50 is an error, never a silent cap. Every response has `total_matches`, `returned`, `has_more`, `next_offset` and `snapshot_date`.
        - No match: an explicit `no_match`, `total_scanned`, and up to 3 nearest misses with their reasons.
    - Pricing reuses the eval truth's unit conversion, extracted as `priceAtRate` in `src/eval-truth/rules.ts`. The eval truth's output is unchanged (verified: no drift).
        - Each row has `usd_from` and `usd_to` (lowest and highest listed rate), and `usd_at_requested` plus `requested_row` when `min_resolution` identifies the cost row: the lowest qualifying resolution, preferring the row marked "(default)".
        - `basis` is "from" or "at requested settings".
        - Per-second prices without a duration are `rate_only`. Per token, megapixel, processing second, character or null unit are `unpriceable`, with the reason.
    - Resolution is a heuristic over 134 free-form option values (short edge in pixels). Quality words such as low or high don't count; models whose schema states no resolution are excluded when `min_resolution` is set.
    - `get_model_details`: required inputs, media inputs, options (long value lists cut with a count), cost rows. An unknown slug returns an error with the 5 closest slugs.
    - Every invalid argument returns an `isError` result that lists the valid values. An unknown task also suggests the closest categories, so `text-to-3d` points to `image-to-3d`.
    - Budget: a limit-10 response stays under 4,000 characters for every category × 5 filter sets. Worst case after compaction: 3,925 characters. The first draft broke the budget at 4,620; the test caught it.
    - `npm run proto:smoke` passed: it starts the server over stdio, lists 2 tools and calls `find_models` once.
- `evals/RUN_GUIDE_PROTO.md`, `evals/templates/_setup-proto.md` and `evals/runs-proto/`. `npm run eval:score` now also writes `reports/eval-proto-comparison.md`, with C1 and X1 for both servers and the same columns (outcome, chosen slug, tool calls, tool errors, notes). The snapshot-bias limitation is printed right above the table.
- Findings from the runs: new F-034 to F-039. F-011 updated with Ozan's timed setup (360 s; the dashboard path only partly works). `search_models_returns_cost` is now answered: 12 of the 13 saved responses carry `cost` on every entry; one (the setup query) has none (F-037).
- Tests: 126 vitest cases (89 before). `tsc --noEmit` is clean.
- No paid or authenticated calls, and no each::labs requests at all. `docs/BUDGET.md` is unchanged.

### Session 04b, 2026-11-28: commit author identity

- Rewrote the author and committer email on every commit in all branches from a former work address to `ozan@ozanhergul.com.tr`, so GitHub attributes the commits to the FSOzan account. All branches were force-pushed; every commit hash changed.
- Updated the two commit hashes quoted in the Session 04 log above (`ff518d3` → `e1bd19f`, `669df10` → `e58d16c`).
- No code, findings or budget changes. Next task is unchanged.

### Session 04c, 2026-11-28: prototype packaged as a local plugin

- Problem: Claude for Windows 6.28899.6 (Microsoft Store build) has no **Settings > Developer** menu and no `claude_desktop_config.json`, so step 1 of `RUN_GUIDE_PROTO.md` could not be followed. Its chats use plugins and `/mcp` (Claude Code engine).
- Added a local marketplace and plugin, packaged like the each::labs plugin: `.claude-plugin/marketplace.json` (marketplace `eachlabs-agent-readiness`), `plugins/find-models-proto/.claude-plugin/plugin.json`, and `plugins/find-models-proto/.mcp.json` (stdio, the same `node` + repo `tsx` command as `proto:smoke`, absolute paths for this machine because installed plugins are copied to the plugin cache).
- Rewrote steps 1 to 3 and the clean-up section of `RUN_GUIDE_PROTO.md` (add marketplace from the local folder; GitHub repo only as fallback; check with `/mcp`). Kept the "plugin OFF, prototype ON, check the tool list" checks. Updated `evals/templates/_setup-proto.md` and the README note to match.
- Verified: the manifests parse, the plugin names match, every path in `.mcp.json` exists, and the server starts with exactly that command from an unrelated working folder and lists `find_models` and `get_model_details`. `npm run proto:smoke` OK, `npm test` 126/126, `npm run typecheck` clean.
- Not verified: that this client accepts a local folder in **Add marketplace** and loads the plugin's stdio server. No `claude` CLI is on PATH, so `claude plugin validate` was not run. Ozan checks this in step 1 to 3 of the guide.
- No paid calls, no findings changed (the missing Developer menu is a Claude client matter, not an each::labs one). Next task is unchanged apart from the setup wording.

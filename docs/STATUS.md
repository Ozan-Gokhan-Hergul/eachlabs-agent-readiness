# Status

## Top candidates for the report

Ozan's shortlist (Session 02) for `REPORT.md`. **Session 05: `REPORT.md` is written with five findings chosen by Ozan: F-034, F-021 + F-035, F-036 + F-040 (+ F-037), F-013, F-004.** Details and evidence are in `docs/FINDINGS.md`.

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

## Next task: Ozan, pre-publication review (no Claude session needed)

`REPORT.md` and the new `README.md` are written (Session 05). Before making the repo public, Ozan decides on each item of the pre-publication list in the Session 05 log below:

1. ~~Local paths~~: done in Session 05b (placeholders in `.mcp.json` and `RUN_GUIDE_PROTO.md`; `_setup-proto.md` kept as a record).
2. Old work email on the commits of merged PRs #1 to #4 on GitHub (PR refs keep the pre-rewrite commits).
3. Screenshots that show name, email, avatar or the key name `video-test-key` (a05, a08, a10, a01–a04).
4. Revoke `video-test-key` if it still exists (a08 shows it; its last four characters do not match the current key).

Repo visibility is Ozan's to change. If any fix needs a Claude session, it is a small housekeeping session; otherwise the project is complete apart from the optional paid Session 06 below.

## Backlog (in order)

- Session 06 (optional): cost reconciliation (paid; needs approval for each batch).
    - Include one deliberately failing prediction to confirm the real failure status (F-013).
    - Re-send the F-030 snippet body once there is a balance. A body missing required fields should be rejected without cost, but confirm first.
    - Check whether the docs describe the two `cost` shapes (F-033).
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

### Session 05, 2026-11-28: prototype runs, final report, pre-publication check

- Housekeeping:
    - Committed `evals/runs-proto/C1.md`, `X1.md` and `_setup-proto.md` unchanged.
    - The scorer looked only for `_setup.md`, so the prototype setup showed as "not recorded". `src/eval-score/index.ts` now also reads `_setup-proto.md` (the template's name); the run files were not touched.
    - `npm run eval:score`: plugin pass 6, needs_review 1 (K3, passed on Ozan's human review in the run notes), not_run 8. Prototype: C1 pass (`flux-schnell`, 4 calls, 0 errors), X1 pass (no model, 5 calls, 0 errors). Plugin: C1 11 calls / 3 errors, X1 18 / 5.
    - `npm test` 126/126, `npm run typecheck` clean.
- F-040 (new, medium):
    - Verified: the plugin's `name: "text-to-image"` search (C1, 307 results over 2 pages; and K2's 200) left out 20 of the 106 text-to-image models, including `flux-schnell` (flat $0.003). 221 of the 307 results were from other categories.
    - Hypothesis: the cause. Ozan's first explanation (the slug lacks "text-to-image") was checked and does not hold: `p-image-ideogram` and 22 other returned models lack it too. Descriptions are not in the local catalog, so it could not be tested offline.
    - The plugin agent's answer was correct as written (it told the user to set `thinking: "very low"`). The risk is that the pick depends on an easy-to-miss non-default setting ($0.015 at default, 5×).
    - The "12 of 13 saved responses carry `cost`" point stays in F-037 as it was.
- `README.md`: purpose and an unofficial / not-affiliated note, the one-paragraph result, a one-line-per-tool table, links to the report, findings and eval reports. The detailed tool sections are kept below as "Tool details".
- `REPORT.md`: one page, structured as Ozan specified. About 650 words of prose (801 by `wc -w`, with the table and link markup).
- Pre-publication check:
    - Clean:
        - The `.env` key is in no commit and in no file in the working tree (12-character fragment check over `git log --all -p` and all tracked files; 0 hits). `.env` was never tracked.
        - The only key-like strings are docs placeholders (`YOUR_API_KEY`) and fake test fixtures.
        - No tokens, cookies or account IDs in `evidence/*.json`.
        - Commit authors on all local branches: `ozan@ozanhergul.com.tr` (plus Claude's noreply co-author line).
        - a07's key is covered by red marker.
    - For Ozan to decide:
        - **Old email on GitHub:** merged PRs #1–#4 still list commits authored with the former work address, because GitHub keeps PR refs to the pre-rewrite commits. Only GitHub support can purge those refs, or Ozan can accept it.
        - **Local paths (unchanged, as asked):**
            - `plugins/find-models-proto/.mcp.json` L5, L7, L8 (`C:\nvm4w\nodejs\node.exe`, `D:\OzanHergulWS\demos\eachlabs-agent-readiness\...`)
            - `evals/RUN_GUIDE_PROTO.md` L57–59, L68
            - `evals/runs-proto/_setup-proto.md` L26
            - Older versions of the same text are in the history.
        - **Screenshots:**
            - a01–a04 show the full name in the publisher field.
            - a05 shows the name and an avatar photo at the bottom left; a second line under the name is cut off, so check it at full size.
            - a08 and a10 show `ozan@ozanhergul.com.tr`. a10 also shows Türkiye as the billing country.
            - a08 shows the key name `video-test-key` and its masked suffix. That suffix does not match the current key, so it is a different key, probably revoked; confirm in the dashboard.
            - a05 also shows each::labs' own promotional workflow thumbnails with people's faces (their content, shown as captured).
            - a07: check the red marker at full size; nothing readable was visible at normal view.
        - **Minor:** `evidence/auth-check/*.json` keep Cloudflare `cf-ray` headers ending in `-SOF` (the edge location, Sofia).
- No paid or authenticated calls, and no requests to each::labs at all. `docs/BUDGET.md` is unchanged.

### Session 05b, 2026-11-28: report wording and path placeholders (same branch)

- `REPORT.md`, four wording fixes from Ozan's review:
    - Finding 1: the results exceeded the client's tool-result limit, so the client saved each to a file and gave the agent only a notice.
    - Finding 2: "limit 500 returns 200" is attributed to REST and X1. In C1 (limit 200) the problem was the missing `has_more`: the winning model was on page 2, and nothing on page 1 said a page 2 existed.
    - Finding 3: no causal "so". The plugin agent's pick is $0.003 only at a non-default setting, which it told the user to set. A flat $0.003 model was among the 20 the search left out.
    - Method: "the each::labs plugin as the only model-related connector", with a link to the recorded client defaults.
- Local paths:
    - `plugins/find-models-proto/.mcp.json` now has `<NODE_PATH>` and `<REPO_PATH>` placeholders.
    - `evals/RUN_GUIDE_PROTO.md` explains how to fill them and how to keep the filled-in file out of commits (`skip-worktree`). Its user-profile path is now `%USERPROFILE%`.
    - README note updated. `evals/runs-proto/_setup-proto.md` unchanged (a record).
    - The paths remain in git history.
- `proto:smoke` builds its own command line and never read `.mcp.json`. It still prints OK. `npm test` 126/126, typecheck clean, `.mcp.json` parses.
- The plugin copy already installed in Ozan's client keeps the real paths until the marketplace is updated.
- No paid calls and no each::labs requests.

# Status

## Top candidates for the report

Ozan's shortlist (Session 02) for `REPORT.md`. Details and evidence are in `docs/FINDINGS.md`.

- **F-013**: polling examples wait for `"error"`; the OpenAPI enum says `"failed"`. Code built from those examples may poll forever (docs verified; API behaviour still to confirm in Session 05).
- **F-019**: every 401 has an empty `{}` body instead of the documented error message, so nothing tells a developer or an agent what to fix.
- **F-021**: `GET /v1/models` caps pages at 200 without saying so (`limit` is documented up to 500). A normal pagination loop sees 200 of 676 models.
- **F-005**: image models priced per million tokens. Neither the composer nor `cost` in the API gives a per-image price.
- **F-014**: llms.txt does not link 53 of the 109 sitemap pages, including the whole API reference and the MCP server page.

## Where we are

- **Part A** (first five minutes) was done manually by Ozan on 2026-11-27: findings F-001 to F-011, screenshots in `evidence/`.
- **Session 01** built the scaffold and the docs consistency checker (`npm run docs:check`): F-012 to F-017.
- **Session 02** built:
    - `npm run auth:check`: 7 free calls (balance endpoint, plus a prediction lookup with a random UUID)
    - `npm run catalog:snapshot`: the public model catalog, all 676 models with details and `cost`, used as ground truth for the agent eval

  It also added F-018 to F-029, resolved F-007 (the key works for predictions) and moved F-004 and F-005 forward.
- No paid calls so far. Balance: $0.00.

## Next task: Session 03, agent eval task set and transcript format

Nothing in this session calls each::labs, except re-reading the cached catalog.

1. **Task set** (`evals/tasks.json` plus a short `evals/README.md`): 15–20 tasks an agent solves with the free `search_models` tool only. Take the ground truth from `reports/model-catalog.json`, never from memory. Each task has:
    - the prompt given to the agent, word for word
    - constraints the scorer can check: category, `output_type`, 9:16 support, duration, required inputs/text-only, voice/language, and a cost ceiling taken from `cost`
    - a list of acceptable slugs, or a rule that produces them, plus the best slug where "cheapest" or "fastest" makes one exist
    - a note on ambiguity
    - Include:
        - a few ambiguous tasks
        - tasks that hit F-004 (text-only image request), F-026 (models with no cost figure) and F-028 (empty `required`)
        - one "fastest" task, marked as resting on the F-023 hypothesis
2. **Ground-truth helper** (`src/eval-truth/`, `npm run eval:truth`): turns each task's rule into the slug set from the catalog JSON and writes `evals/ground-truth.json`, so the truth can be re-derived after a catalog refresh. Add vitest cases.
3. **Transcript format** (`evals/runs/README.md` and a TypeScript type or JSON schema): task ID, date, client and model, MCP tools called with their arguments and results (redacted), the final answer, the chosen slug, and the number of steps and errors. Ozan runs the tasks in clean Claude chats with the each::labs MCP connected. Development sessions never connect to it.
4. Follow the end-of-session protocol in `CLAUDE.md`.

## Backlog (in order)

- Session 04: scorer for eval transcripts; results report.
- Session 05: cost reconciliation (paid, needs approval for each batch). Include one deliberately failing prediction to confirm the real failure status (F-013). Check F-004 by reading the composer's API snippet first (free).
- Session 06: `REPORT.md`.
- Before the final report: re-run `npm run docs:check -- --refresh` and `npm run catalog:snapshot -- --refresh --details none`, because docs and catalog change (F-012's evidence page disappeared within a day).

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

# Status

## Where we are

Part A (first five minutes) was done manually by Ozan on 2026-11-27 (findings F-001 to F-011, screenshots in `evidence/`). Session 01 built the repo scaffold and the docs consistency checker (`npm run docs:check`). It mapped 114 docs pages plus `llms.txt` and `llms-full.txt`, and added findings F-014 to F-017. F-013 is confirmed and mapped. F-012 did not reproduce in the current docs. No paid or authenticated calls have been made. Balance: $0.00 (no top-up yet).

The API key shown (masked) in `evidence/a08-api-keys-list.png` has been deleted by Ozan. Session 02 needs a new key in `.env`.

## Next task: Session 02, auth header test and model catalog snapshot

Before starting, Ozan creates a new API key and puts it in `.env` as `EACHLABS_API_KEY`. The session must never print it.

1. **Auth header test** (`src/auth-check/`, npm script `auth:check`). Only the free, read-only `GET https://api.eachlabs.ai/v1/billing/balance` (listed in `docs/PROJECT.md` under allowed calls).
    - Variants: `Authorization: Bearer <key>`, `X-API-Key: <key>`, `X-API-KEY: <key>`, no auth header, and a deliberately wrong key with each scheme. Send one request per variant, sequentially, with a delay.
    - Save each response to `evidence/` with the status code and body. Redact every header value and anything key-like. Record the error body for 401s: does it match the documented `{"error": "Invalid or missing API key"}` (llms.txt L26)?
    - Update F-012 (API behaviour part) and F-016 (only what the balance endpoint shows; the public-workflow trigger route is paid and out of scope).
2. **Model catalog snapshot** (`src/catalog/`, npm script `catalog:snapshot`). Public `GET https://api.eachlabs.ai/v1/models` (no auth), with pagination if any. Cache the raw responses and write `reports/model-catalog.json` and a short `.md` summary: slug, category, output type, required inputs, and where a per-model cost or price field lives, if one does.
    - Use it to check F-004: does `minimax-h3-image` (or whatever slug the composer default maps to) require reference images in its request schema?
    - `GET /v1/models/{slug}` is also public per llms.txt L23/L155. Fetch it only for the few models needed, at most 2 concurrent, cached.
3. Follow the end-of-session protocol in `CLAUDE.md`.

## Backlog (in order)

- Session 03: write the agent eval task set and the transcript format; Ozan runs the tasks in clean Claude chats with the each::labs MCP connected.
- Session 04: scorer for eval transcripts; results report.
- Session 05: cost reconciliation (paid, needs approval for each batch). Include one deliberately failing prediction to confirm the real failure status (F-013).
- Session 06: `REPORT.md`.
- Later, optional: re-run `npm run docs:check -- --refresh` before the final report, because the docs change (F-012's evidence page disappeared within a day).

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

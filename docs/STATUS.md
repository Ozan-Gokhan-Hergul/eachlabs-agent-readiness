# Status

## Where we are

Part A (first five minutes) has been done manually by Ozan on 2026-11-27. Findings F-001 to F-013 are in `docs/FINDINGS.md`. No code exists yet. Balance: $0.00 (no top-up yet).

## Next task: Session 01, scaffold and docs consistency checker

1. **Scaffold the repo.**
    - `package.json`, `tsconfig.json`, `tsx` and `vitest`.
    - `.gitignore` containing at least `.env`, `node_modules/` and `data/cache/`.
    - `.env.example` with `EACHLABS_API_KEY=` left empty.
    - A short `README.md` saying what this repo is.
    - The folders listed in `CLAUDE.md`.
    - Verify `.env` is ignored before the first commit.
2. **Build `src/docs-check/`** (npm script `docs:check`).
    - Fetch `https://docs.eachlabs.ai/llms.txt` and collect every docs page URL it lists.
    - For each page, prefer its `.md` version if one exists (some pages are known to have one, for example `/api/overview.md`). Check this rather than assume it.
    - Cache raw responses in `data/cache/docs/`. Keep at most 2 concurrent requests.
    - From the page text and its code blocks, extract:
        - Auth header style: `X-API-Key` / `X-API-KEY` / `Authorization: Bearer`.
        - Status literals used when polling predictions: `success`, `failed`, `error`, `cancelled`, `canceled`, etc.
        - Base URLs.
    - Write `reports/docs-consistency.md` and `reports/docs-consistency.json`. For each pattern, list which pages use which variant, with page URL, line number and a one-line excerpt.
    - Add unit tests for the extractors using small inline fixtures, not copies of their docs.
3. **Do not call any authenticated endpoint in this session.** Testing which auth header the API accepts is the next session's task.
4. Update `docs/FINDINGS.md`: confirm, refine or add docs findings (F-012, F-013 and any new ones) with evidence links to the report.
5. Follow the end-of-session protocol in `CLAUDE.md`.

## Backlog (in order)

- Session 02: test auth header variants against `GET /v1/billing/balance` (free, read-only); build a model catalog snapshot from the public `GET /v1/models` (inputs, output type, category) and find where the per-model cost estimate lives.
- Session 03: write the agent eval task set and the transcript format; Ozan runs the tasks in clean Claude chats with the each::labs MCP connected.
- Session 04: scorer for eval transcripts; results report.
- Session 05: cost reconciliation (paid, needs approval for each batch).
- Session 06: `REPORT.md`.

## Session log

(none yet)

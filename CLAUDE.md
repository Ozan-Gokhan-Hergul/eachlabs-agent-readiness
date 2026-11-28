# CLAUDE.md

Instructions for any Claude Code session working in this repository. Read this file first, every session.

## What this project is

An independent, evidence-based review of how ready **each::labs** (eachlabs.ai) is for its two kinds of users:

1. **Developers**: the "first five minutes" from signup to a first generation, and whether costs shown in the API, dashboard and billing agree.
2. **AI agents**: whether an agent connected through each::labs' MCP server (or reading only the docs) picks the right model, stays within budget and recovers from errors.

The output is a public GitHub repo with small, reproducible TypeScript tools and a short report. The audience is the each::labs engineering team. It is written by Ozan Hergül as part of a job application, so accuracy matters more than volume.

Full scope: `docs/PROJECT.md`. Current state and next task: `docs/STATUS.md`.

## Session protocol

At the start of every session:

1. Read `CLAUDE.md`, `docs/STATUS.md`, `docs/PROJECT.md` and `docs/FINDINGS.md`.
2. Do only the task listed under **Next task** in `docs/STATUS.md`. If it is unclear or blocked, stop and ask Ozan.

At the end of every session:

1. Update `docs/STATUS.md`: add a session log entry and rewrite **Next task**.
2. Update `docs/FINDINGS.md` with any new or changed findings (never delete one; change its status instead).
3. Update `docs/BUDGET.md` if any paid call was made.
4. Commit on a branch named `session-NN-short-topic`, push and open a PR. The PR description says what was done, what was verified, what is still a hypothesis, and any open questions.
5. Report the same summary to Ozan in chat. Do not merge the PR; Ozan merges after review.

## Hard rules

### Money

- **Never call an endpoint or tool that spends money without Ozan's explicit approval in the current session.** This includes creating a prediction (`POST /v1/prediction`), `run_model`, `trigger_workflow`, LLM router calls, or anything whose docs mention cost.
- Before asking for approval, state: the endpoint, the model, the inputs, the expected cost and why it is needed.
- Log every approved paid call in `docs/BUDGET.md`, including the balance before and after.
- Free calls that are allowed without approval: public `GET` endpoints that list models or docs, and authenticated read-only `GET` endpoints listed in `docs/PROJECT.md` under "Allowed free authenticated calls".

### Secrets

- The each::labs API key lives only in `.env` as `EACHLABS_API_KEY`. `.env` must be in `.gitignore` before the first commit.
- Never print, log, echo, commit or paste the key, not even partially. Redact any `Authorization` or `X-API-Key` header values in logs and saved responses.
- Never put the key in a Markdown file, test fixture, prompt, screenshot or PR description.
- Ship a `.env.example` with an empty value.

### Evidence and claims

- Every finding is either **verified** (with evidence: a saved response, a screenshot, a doc URL plus quote) or a **hypothesis**. Never upgrade a hypothesis without new evidence.
- A difference between two doc pages is a docs finding. It says nothing about what the API actually does until a call confirms it. Keep those two claims separate.
- Quote docs briefly (one line) and link the page. Do not copy whole doc pages into the repo.
- Be polite to each::labs servers: at most 2 concurrent requests, a short delay between requests, and cache responses locally.

### Scope

- Do not build a replacement MCP server or product. Measure, document and propose.
- One exception, agreed with Ozan in Session 04: `src/find-models-mcp/`, a small prototype MCP server that shows the model-discovery tool design we propose, in working form. It is a proposal, not a product. It stays read-only, reads only the committed public catalog snapshot (`reports/model-catalog-slim.json`), needs no API key, makes no paid calls and uses no network at runtime. Do not grow it beyond discovery (`find_models`, `get_model_details`).
- Keep tools small, typed and runnable with one command.

## Tech conventions

- Node.js 20+ (built-in `fetch`), TypeScript, `tsx` to run scripts, `vitest` for tests. No other frameworks unless needed and justified in the PR.
- Layout:
  - `src/` for tools, one folder per tool.
  - `reports/` for generated Markdown and JSON reports (committed).
  - `data/cache/` for raw fetched responses (gitignored).
  - `evidence/` for redacted screenshots and saved responses (committed).
- Every tool has an npm script and a short usage note in `README.md`.
- Repo language: English. Commit messages: imperative, short.

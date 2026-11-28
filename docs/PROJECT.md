# Project: each::labs agent readiness review

## Goal

Show, with evidence, where a developer and an AI agent lose time, money or confidence when they start using each::labs, and propose concrete fixes. Every claim must be reproducible from this repo.

## Why

The each::labs Full Stack Engineer role lists these as current priorities: the first five minutes (signup → API key → first generation), costs developers can trust (dashboard, invoice and API agree to the cent), SDKs and docs people enjoy, and agents as first-class users (MCP server, LLM-readable docs, tool descriptions that get the right model chosen, errors an agent can recover from). This project measures those four areas from the outside.

## Parts

### A. First five minutes (human)

Ozan's own signup and first steps, timed and screen-recorded. Findings go into `docs/FINDINGS.md` with screenshots in `evidence/`.

### B. Docs consistency checker (tool)

A script that reads the public docs (starting from `https://docs.eachlabs.ai/llms.txt`), extracts code examples and flags inconsistencies across pages. Known starting points:

- Auth header: some pages use `X-API-Key`, others `Authorization: Bearer`.
- Prediction terminal statuses: some examples poll for `"failed"`, others for `"error"`.

Then, where it is free, confirm actual API behaviour (for example, which auth header an authenticated read-only endpoint accepts).

### C. Agent eval (tool)

A fixed set of 15–20 tasks such as "the cheapest fast text-to-image model" or "a model that makes 9:16 vertical video", including some ambiguous ones.

- Agent runs happen in separate, clean Claude chats with the each::labs MCP connected, using only the free `search_models` tool. Development sessions never connect to the each::labs MCP.
- Transcripts are saved to `evals/runs/`. A scorer compares the chosen model with ground truth from the public model catalog.
- Measures: correct model chosen, constraints respected, number of steps, recovery after an error.

### C2. Prototype discovery tools (Session 04)

A small read-only MCP server (`src/find-models-mcp/`, stdio) with two tools, `find_models` and `get_model_details`, that demonstrates the tool design we propose to each::labs: filters for task, inputs, aspect ratio, duration, resolution, language and price; prices for the requested output with their unit and basis; explicit paging; and an explicit "no match" answer with near misses. It reads only the committed catalog snapshot, needs no API key and makes no network calls at runtime.

C1 and X1 are re-run against it under the same protocol (`evals/RUN_GUIDE_PROTO.md`, runs in `evals/runs-proto/`), and the scorer writes a side-by-side table. Known bias: the prototype reads the same snapshot the ground truth came from, while the each::labs MCP reads the live catalog.

 (paid, small)

With a small balance ($10 minimum top-up), run 10–15 cheap image or audio generations. For each, compare:

1. the planning cost from the model endpoint,
2. `metrics.cost` in the prediction response,
3. the balance change,
4. what the dashboard (Usage, History) shows.

All four should agree. Every paid call needs Ozan's approval and is logged in `docs/BUDGET.md`.

### E. Report

A one-page `REPORT.md`: method, the 5–8 most important findings with evidence, and proposed fixes. Short and specific.

## Allowed free authenticated calls

- `GET https://api.eachlabs.ai/v1/billing/balance` (read-only; useful to test which auth header works)
- `GET https://api.eachlabs.ai/v1/prediction/{id}` with a random, non-existent UUID only, never a real prediction ID (read-only; tests whether the API key is accepted by the prediction API, F-007). Approved by Ozan, 2026-11-27 (Session 02).

Add to this list only with Ozan's approval.

## Definition of done

- Parts B, C and D each runnable with one npm script, with a README section.
- `docs/FINDINGS.md` has every finding marked verified or hypothesis, with evidence.
- `REPORT.md` exists and fits on one page.
- No secrets in the git history.

## Out of scope

Building a competing MCP server or product (the read-only prototype in C2 is a proposal in working form, not a replacement), load-testing each::labs, or anything that could look like abuse of their API.

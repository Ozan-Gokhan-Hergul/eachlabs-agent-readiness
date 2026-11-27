# each::labs agent readiness review

An independent, evidence-based review of how ready [each::labs](https://www.eachlabs.ai) is for its two kinds of users:

1. **Developers**: the first five minutes from signup to a first generation, and whether costs shown in the API, dashboard and billing agree.
2. **AI agents**: whether an agent using the each::labs MCP server, or reading only the docs, picks the right model, stays within budget and recovers from errors.

Findings, with their status (verified / hypothesis / positive) and evidence, are in [`docs/FINDINGS.md`](docs/FINDINGS.md). Scope and method are in [`docs/PROJECT.md`](docs/PROJECT.md).

This is an outside review. It is not affiliated with each::labs.

## Setup

Requires Node.js 20 or later.

```bash
npm install
cp .env.example .env   # only needed by later tools; docs:check uses no key
```

## Tools

### `npm run docs:check`: docs consistency checker

Reads the public docs and maps where pages disagree. It covers the auth header scheme and its spelling, the prediction status literals that polling code waits for, and base URLs. It also measures how well `llms.txt` and `llms-full.txt` cover `sitemap.xml`.

- Page set: every `docs.eachlabs.ai` page linked from [`llms.txt`](https://docs.eachlabs.ai/llms.txt) or listed in [`sitemap.xml`](https://docs.eachlabs.ai/sitemap.xml). `llms.txt` and [`llms-full.txt`](https://docs.eachlabs.ai/llms-full.txt) are also scanned as whole documents.
- Each page is read from its `.md` version when one exists, otherwise from HTML. HTML-derived matches are marked low confidence.
- Only public `GET` requests to `docs.eachlabs.ai`. No API key, no API calls. URLs on other hosts are listed in the report but never requested.
- Polite: at most 2 requests in flight with a delay before each. Responses are cached in `data/cache/docs/` (gitignored), so a re-run makes no requests. Use `npm run docs:check -- --refresh` to fetch again.
- Output: [`reports/docs-consistency.md`](reports/docs-consistency.md) and `reports/docs-consistency.json`.

The report describes what the docs say. A difference between pages is a docs finding. It says nothing about how the API behaves until an API call confirms it.

### Tests

```bash
npm test          # vitest unit tests for the extractors (inline fixtures)
npm run typecheck
```

## Layout

| Path | Contents |
|---|---|
| `src/<tool>/` | One folder per tool |
| `reports/` | Generated Markdown and JSON reports (committed) |
| `evidence/` | Redacted screenshots and saved responses (committed) |
| `data/cache/` | Raw fetched responses (gitignored) |
| `docs/` | Project scope, status, findings and paid-call ledger |

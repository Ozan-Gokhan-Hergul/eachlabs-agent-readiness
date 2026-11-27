# Docs consistency report

**Docs fetched (UTC):** 2026-11-27T10:40:48.593Z to 2026-11-27T10:42:59.034Z  
**Report generated (UTC):** 2026-11-27T10:46:08.950Z  
**Tool:** `npm run docs:check` (`src/docs-check/`). Network requests this run: 0; cache hits: 125.

> This report describes **what the docs say**. It makes no claim about how the API behaves. Differences between pages are docs findings until a real API call confirms or rules them out.

Scope: public pages on `docs.eachlabs.ai` only. Sources: [llms.txt](https://docs.eachlabs.ai/llms.txt), [sitemap.xml](https://docs.eachlabs.ai/sitemap.xml), [llms-full.txt](https://docs.eachlabs.ai/llms-full.txt). Each page is read from its `.md` version when one exists, otherwise from HTML. HTML-derived matches are marked **low confidence** (the HTML-to-text conversion is approximate, and line numbers refer to the converted text). Line numbers for `.md` pages refer to the `.md` file that is linked.

## Summary

| Pattern | Variant | Pages (incl. llms.txt / llms-full sections) | Matches |
|---|---|---:|---:|
| Auth scheme | <code>bearer</code> | 135 | 366 |
| Auth scheme | <code>api-key-header</code> | 5 | 7 |
| Auth header name (casing) | <code>Authorization</code> | 132 | 339 |
| Auth header name (casing) | <code>X-API-Key</code> | 5 | 7 |
| Base URL | <code>https://api.eachlabs.ai/v1</code> | 94 | 354 |
| Base URL | <code>https://eachsense-agent.core.eachlabs.run/v1</code> | 23 | 71 |
| Base URL | <code>https://cdn-us.eachlabs.ai</code> | 16 | 59 |
| Base URL | <code>https://mcp.eachlabs.ai</code> | 15 | 53 |
| Base URL | <code>https://api.eachlabs.ai</code> | 35 | 45 |
| Base URL | <code>https://eachsense-agent.core.eachlabs.run</code> | 13 | 32 |
| Base URL | <code>https://storage.eachlabs.ai</code> | 8 | 18 |
| Base URL | <code>https://eachlabs-storage.s3.amazonaws.com</code> | 3 | 4 |
| Failure / cancel status literal | <code>failed</code> | 36 | 60 |
| Failure / cancel status literal | <code>cancelled</code> | 35 | 57 |
| Failure / cancel status literal | <code>error</code> | 25 | 40 |
| Failure / cancel status literal | <code>FAILED</code> | 6 | 8 |
| Failure / cancel status literal | <code>ERROR</code> | 3 | 5 |

Pages analysed: 114 (114 from `.md`, 0 from HTML, 0 unavailable), plus llms.txt and llms-full.txt as whole documents.

## Prediction status: what polling code waits for

Status literals that appear in polling logic (comparisons, membership checks, status collections, switch cases), per page. A client that waits for a terminal status it never receives polls forever, so the failure literal matters most.

| Page | Success | Failure | Cancel | Other | Lines |
|---|---|---|---|---|---|
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | <code>success</code> | <code>error</code> | <code>cancelled</code> | – | 41, 47, 62 |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | <code>succeeded</code> | <code>failed</code> | – | – | 71, 75, 86, 89 |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | <code>success</code>, <code>completed</code> | <code>error</code>, <code>failed</code> | <code>cancelled</code> | – | 110, 202, 206, 242, 245 |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | <code>success</code>, <code>completed</code> | <code>error</code>, <code>failed</code> | <code>cancelled</code> | – | 182, 186, 225, 228 |
| [/sense/streaming/implementation](https://docs.eachlabs.ai/sense/streaming/implementation.md) | <code>complete</code> | <code>error</code> | – | – | 77, 80 |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | <code>completed</code> | <code>failed</code> | – | – | 151, 157 |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | <code>completed</code> | <code>failed</code> | – | – | 154, 160 |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | <code>completed</code> | <code>failed</code> | – | – | 152, 158 |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | <code>completed</code> | <code>failed</code> | – | – | 146, 152 |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | <code>completed</code> | <code>failed</code> | – | – | 146, 152 |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | <code>completed</code> | <code>failed</code> | – | – | 148, 154 |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | <code>completed</code> | <code>failed</code> | <code>cancelled</code> | – | 41, 47, 64 |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | <code>completed</code> | <code>failed</code> | <code>cancelled</code> | – | 113, 117 |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | <code>completed</code> | <code>failed</code> | – | – | 126, 130, 141, 144 |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | <code>success</code> | <code>error</code> | <code>cancelled</code> | – | 1296, 1302, 1317 |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | <code>succeeded</code> | <code>failed</code> | – | – | 1736, 1740, 1751, 1754 |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | <code>success</code>, <code>completed</code> | <code>error</code>, <code>failed</code> | <code>cancelled</code> | – | 6377, 6469, 6473, 6509, 6512 |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | <code>success</code>, <code>completed</code> | <code>error</code>, <code>failed</code> | <code>cancelled</code> | – | 6788, 6792, 6831, 6834 |
| [llms-full.txt (§ /sense/streaming/implementation)](https://docs.eachlabs.ai/llms-full.txt) | <code>complete</code> | <code>error</code> | – | – | 8524, 8527 |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | <code>completed</code> | <code>failed</code> | <code>cancelled</code> | – | 16587, 16593, 16610 |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | <code>completed</code> | <code>failed</code> | <code>cancelled</code> | – | 17572, 17576 |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | <code>completed</code> | <code>failed</code> | – | – | 18570, 18574, 18585, 18588 |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | <code>success</code> | <code>failed</code> | <code>cancelled</code> | – | 1055, 1121 |

Status values declared in schemas and examples (enums, JSON/YAML `status` fields):

| Page | Values | Lines |
|---|---|---|
| [/api-reference/ai-models-prediction/cancel-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/cancel-model-prediction.md) | <code>cancelled</code> | 111, 130 |
| [/api-reference/ai-models-prediction/create-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/create-model-prediction.md) | <code>success</code> | 162 |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | <code>success</code>, <code>starting</code>, <code>processing</code>, <code>failed</code>, <code>cancelled</code> | 111, 155, 156, 157, 158, 159 |
| [/api-reference/ai-models-prediction/run-model-prediction-synchronously](https://docs.eachlabs.ai/api-reference/ai-models-prediction/run-model-prediction-synchronously.md) | <code>success</code>, <code>failed</code>, <code>cancelled</code> | 109, 189, 190, 191 |
| [/api-reference/executions/list-workflow-executions](https://docs.eachlabs.ai/api-reference/executions/list-workflow-executions.md) | <code>completed</code>, <code>running</code>, <code>failed</code>, <code>cancelled</code> | 142, 151, 224, 225, 226, 227 |
| [/api-reference/webhooks/get-webhook-by-execution-id](https://docs.eachlabs.ai/api-reference/webhooks/get-webhook-by-execution-id.md) | <code>PENDING</code>, <code>SUCCESS</code>, <code>FAILED</code> | 163, 164, 165 |
| [/api-reference/workflows/bulk-trigger-workflow-executions](https://docs.eachlabs.ai/api-reference/workflows/bulk-trigger-workflow-executions.md) | <code>queued</code>, <code>failed</code> | 162, 163 |
| [/api-reference/workflows/create-workflow](https://docs.eachlabs.ai/api-reference/workflows/create-workflow.md) | <code>active</code> | 132, 152 |
| [/api-reference/workflows/trigger-workflow-execution](https://docs.eachlabs.ai/api-reference/workflows/trigger-workflow-execution.md) | <code>queued</code> | 148, 213 |
| [/api/predictions/create-prediction](https://docs.eachlabs.ai/api/predictions/create-prediction.md) | <code>success</code> | 132 |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | <code>success</code> | 84 |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | <code>FAILED</code>, <code>SUCCESS</code> | 69, 76 |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | <code>succeeded</code>, <code>failed</code> | 27, 45 |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | <code>success</code> | 349 |
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | <code>ok</code> | 79, 93 |
| [/sense/streaming/event-types](https://docs.eachlabs.ai/sense/streaming/event-types.md) | <code>completed</code>, <code>ok</code> | 210, 227 |
| [/sense/workflows](https://docs.eachlabs.ai/sense/workflows.md) | <code>ok</code>, <code>completed</code> | 36, 73 |
| [/video-api-reference/video/cancel-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/cancel-a-prediction.md) | <code>success</code> | 71 |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | <code>success</code>, <code>ERROR</code>, <code>error</code>, <code>processing</code>, <code>created</code>, <code>starting</code>, <code>cancelled</code> | 90, 128, 130, 154, 181, 285, 286, 287, 288, 289, 290 |
| [/video-api-reference/video/submit-a-video-job](https://docs.eachlabs.ai/video-api-reference/video/submit-a-video-job.md) | <code>success</code> | 137 |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | <code>error</code>, <code>ERROR</code>, <code>success</code> | 96, 108, 131, 144, 214 |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | <code>success</code>, <code>error</code> | 1585, 1596, 1614, 1629, 1643, 1661, 1672, 1683 |
| [/video/mcp/tools](https://docs.eachlabs.ai/video/mcp/tools.md) | <code>created</code>, <code>starting</code>, <code>success</code>, <code>error</code> | 2819, 2820, 2821, 2822 |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | <code>success</code> | 92, 113 |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | <code>completed</code>, <code>active</code>, <code>archived</code>, <code>deleted</code> | 95, 103, 117, 388, 389, 390 |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | <code>completed</code>, <code>queued</code> | 98, 106, 120, 437, 444 |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | <code>completed</code>, <code>active</code>, <code>archived</code>, <code>deleted</code>, <code>private</code>, <code>unlisted</code>, <code>public</code> | 96, 104, 118, 478, 479, 480, 486, 487, 488 |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | <code>completed</code>, <code>active</code>, <code>archived</code>, <code>deleted</code>, <code>private</code>, <code>unlisted</code>, <code>public</code> | 90, 98, 112, 353, 354, 355, 427, 428, 429, 435, 436, 437 |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | <code>completed</code>, <code>active</code>, <code>archived</code>, <code>deleted</code> | 90, 98, 112, 396, 397, 398 |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | <code>completed</code>, <code>active</code>, <code>archived</code>, <code>deleted</code>, <code>private</code>, <code>unlisted</code>, <code>public</code> | 92, 100, 114, 387, 388, 389, 461, 462, 463, 469, 470, 471 |
| [/workflows/concepts/fallback-configuration](https://docs.eachlabs.ai/workflows/concepts/fallback-configuration.md) | <code>failed</code>, <code>completed</code> | 68, 73 |
| [/workflows/concepts/workflow-structure](https://docs.eachlabs.ai/workflows/concepts/workflow-structure.md) | <code>completed</code> | 469, 502, 516 |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | <code>queued</code>, <code>failed</code> | 110, 114, 117 |
| [/workflows/endpoints/create-version](https://docs.eachlabs.ai/workflows/endpoints/create-version.md) | <code>active</code> | 188 |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | <code>active</code> | 128, 147 |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | <code>completed</code> | 83, 92, 109 |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | <code>active</code> | 61, 77, 92 |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | <code>completed</code>, <code>running</code> | 79, 90 |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | <code>active</code> | 76 |
| [/workflows/endpoints/public-workflows](https://docs.eachlabs.ai/workflows/endpoints/public-workflows.md) | <code>active</code>, <code>queued</code> | 53, 111 |
| [/workflows/endpoints/trigger-workflow](https://docs.eachlabs.ai/workflows/endpoints/trigger-workflow.md) | <code>queued</code> | 97 |
| [/workflows/endpoints/update-workflow](https://docs.eachlabs.ai/workflows/endpoints/update-workflow.md) | <code>active</code> | 90 |
| [/workflows/overview](https://docs.eachlabs.ai/workflows/overview.md) | <code>queued</code> | 90 |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | <code>active</code>, <code>queued</code>, <code>completed</code> | 63, 68, 93, 112, 117, 122 |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | <code>completed</code>, <code>failed</code> | 54, 62, 71, 89, 108 |
| [llms-full.txt (§ /api/predictions/create-prediction)](https://docs.eachlabs.ai/llms-full.txt) | <code>success</code> | 1223 |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | <code>success</code> | 1339 |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | <code>FAILED</code>, <code>SUCCESS</code> | 1458, 1465 |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | <code>succeeded</code>, <code>failed</code> | 1692, 1710 |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | <code>success</code> | 4088 |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | <code>ok</code> | 7662, 7676 |
| [llms-full.txt (§ /sense/streaming/event-types)](https://docs.eachlabs.ai/llms-full.txt) | <code>completed</code>, <code>ok</code> | 8403, 8420 |
| [llms-full.txt (§ /sense/workflows)](https://docs.eachlabs.ai/llms-full.txt) | <code>ok</code>, <code>completed</code> | 8939, 8976 |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | <code>error</code>, <code>ERROR</code>, <code>success</code> | 9585, 9597, 9620, 9633, 9703 |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | <code>success</code>, <code>error</code> | 11324, 11335, 11353, 11368, 11382, 11400, 11411, 11422 |
| [llms-full.txt (§ /video/mcp/tools)](https://docs.eachlabs.ai/llms-full.txt) | <code>created</code>, <code>starting</code>, <code>success</code>, <code>error</code> | 14480, 14481, 14482, 14483 |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | <code>success</code> | 15027, 15048 |
| [llms-full.txt (§ /workflows/concepts/fallback-configuration)](https://docs.eachlabs.ai/llms-full.txt) | <code>failed</code>, <code>completed</code> | 15302, 15307 |
| [llms-full.txt (§ /workflows/concepts/workflow-structure)](https://docs.eachlabs.ai/llms-full.txt) | <code>completed</code> | 15984, 16017, 16031 |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | <code>queued</code>, <code>failed</code> | 16152, 16156, 16159 |
| [llms-full.txt (§ /workflows/endpoints/create-version)](https://docs.eachlabs.ai/llms-full.txt) | <code>active</code> | 16372 |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | <code>active</code> | 16516, 16535 |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | <code>completed</code> | 16629, 16638, 16655 |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | <code>active</code> | 16760, 16776, 16791 |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | <code>completed</code>, <code>running</code> | 16926, 16937 |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | <code>active</code> | 17042 |
| [llms-full.txt (§ /workflows/endpoints/public-workflows)](https://docs.eachlabs.ai/llms-full.txt) | <code>active</code>, <code>queued</code> | 17162, 17220 |
| [llms-full.txt (§ /workflows/endpoints/trigger-workflow)](https://docs.eachlabs.ai/llms-full.txt) | <code>queued</code> | 17335 |
| [llms-full.txt (§ /workflows/endpoints/update-workflow)](https://docs.eachlabs.ai/llms-full.txt) | <code>active</code> | 17441 |
| [llms-full.txt (§ /workflows/overview)](https://docs.eachlabs.ai/llms-full.txt) | <code>queued</code> | 17670 |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | <code>active</code>, <code>queued</code>, <code>completed</code> | 18371, 18376, 18401, 18420, 18425, 18430 |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | <code>completed</code>, <code>failed</code> | 18498, 18506, 18515, 18533, 18552 |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | <code>success</code>, <code>queued</code>, <code>failed</code>, <code>completed</code> | 82, 119, 186, 209, 247, 258, 429, 457, 462 |

## Coverage: llms.txt, llms-full.txt and sitemap.xml

URLs are compared twice. **Raw**: exactly as written (relative links resolved against llms.txt, nothing else changed). **Normalized**: lower-case host, no `#fragment`, no trailing `/`, no trailing `.md`.

| | Raw | Normalized |
|---|---:|---:|
| Docs pages linked from llms.txt | 61 | 61 |
| Pages in sitemap.xml | 109 | 109 |
| In both | 55 | 56 |
| In sitemap, not linked from llms.txt | 54 | 53 |
| Linked from llms.txt, not in sitemap | 6 | 5 |

<details><summary>In sitemap, not linked from llms.txt (normalized): 53</summary>

- `/api-reference/ai-models-prediction/cancel-model-prediction`
- `/api-reference/ai-models-prediction/create-model-prediction`
- `/api-reference/ai-models-prediction/get-model-prediction`
- `/api-reference/ai-models-prediction/run-model-prediction-synchronously`
- `/api-reference/ai-models/get-model-details`
- `/api-reference/ai-models/list-ai-models`
- `/api-reference/executions/get-workflow-execution`
- `/api-reference/executions/list-executions-deprecated`
- `/api-reference/executions/list-executions-with-cursor-pagination`
- `/api-reference/executions/list-workflow-executions`
- `/api-reference/openai-compatibility/create-chat-completion`
- `/api-reference/openai-compatibility/stream-synthesized-speech`
- `/api-reference/openai-compatibility/transcribe-an-audio-file`
- `/api-reference/webhooks/get-webhook-by-execution-id`
- `/api-reference/webhooks/list-webhooks`
- `/api-reference/workflows/bulk-trigger-workflow-executions`
- `/api-reference/workflows/create-workflow`
- `/api-reference/workflows/trigger-workflow-execution`
- `/api/billing/get-balance`
- `/api/billing/get-usage`
- `/changelog`
- `/llm-router/audio`
- `/llm-router/decisions`
- `/mcp-server`
- `/mcp-server/claude-chat`
- `/plugin`
- `/plugin/claude`
- `/plugin/codex`
- `/plugin/hermes`
- `/storage-api-reference/uploads/create-presigned-upload-url`
- `/storage-api-reference/uploads/delete-file`
- `/storage/delete-file`
- `/storage/overview`
- `/storage/upload-file`
- `/video-api-reference/video/cancel-a-prediction`
- `/video-api-reference/video/poll-a-prediction`
- `/video-api-reference/video/submit-a-video-job`
- `/video/abuse-and-takedown`
- `/video/acceptable-use`
- `/video/billing-limits`
- `/video/capabilities`
- `/video/mcp/quickstart`
- `/video/mcp/tools`
- `/video/overview`
- `/video/quickstart`
- `/video/versioning`
- `/workflows-api-reference/public-workflows/get-public-workflow-version`
- `/workflows-api-reference/public-workflows/trigger-public-workflow-version`
- `/workflows-api-reference/workflows/create-or-update-workflow-version`
- `/workflows-api-reference/workflows/get-workflow-details`
- `/workflows-api-reference/workflows/list-workflows`
- `/workflows-api-reference/workflows/update-workflow`
- `/workflows/endpoints/list-workflows`

</details>

Linked from llms.txt, not in sitemap (normalized): 5

- `/models/audio-music`
- `/models/image-editing`
- `/models/image-generation`
- `/models/overview`
- `/models/video-generation`

### llms-full.txt

llms-full.txt is split into page sections, each with a `Source:` line naming the page. It has 110 such sections; 109 of them name a sitemap page. It includes 109 of 109 sitemap pages.

Sitemap pages with no section in llms-full.txt: 0

- (none)

Sections in llms-full.txt whose source is not in the sitemap: 1

- `/mcp/docs-search`

Pages linked from llms.txt with no section in llms-full.txt: 5

- `/models/audio-music`
- `/models/image-editing`
- `/models/image-generation`
- `/models/overview`
- `/models/video-generation`

## Link checks

Each URL fetched exactly as written (no `.md` added), following up to 5 redirects on docs.eachlabs.ai.

| URL | Why checked | Result | Chain |
|---|---|---|---|
| <code>/models/overview</code> | llms.txt link not in sitemap (llms.txt line 1254) | **ok** (200) | 200 |
| <code>/models/image-generation</code> | llms.txt link not in sitemap (llms.txt line 1255) | **ok** (200) | 200 |
| <code>/models/video-generation</code> | llms.txt link not in sitemap (llms.txt line 1256) | **ok** (200) | 200 |
| <code>/models/image-editing</code> | llms.txt link not in sitemap (llms.txt line 1257) | **ok** (200) | 200 |
| <code>/models/audio-music</code> | llms.txt link not in sitemap (llms.txt line 1258) | **ok** (200) | 200 |
| <code>/api-reference/models/get-prediction</code> | F-012 evidence URL | **not-found** (404) | 404 |
| <code>/api/predictions/get-prediction</code> | F-012 / F-013 evidence URL | **ok** (200) | 200 |
| <code>/api/predictions/get-prediction.md</code> | F-013 evidence URL | **ok** (200) | 200 |

## Listed in llms.txt, not fetched

URLs in llms.txt on other hosts. Recorded only; never requested.

| Host | URL as written | llms.txt line |
|---|---|---:|
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/models</code> | 23 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai</code> | 57 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai</code> | 58 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/prediction</code> | 68 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/prediction/abc123-def456</code> | 87 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/workflows/trigger/WORKFLOW_ID/v1</code> | 113 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/models</code> | 141 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/models/{slug}</code> | 155 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/prediction</code> | 161 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/billing/balance</code> | 190 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/prediction/{id}</code> | 203 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/prediction/pred-123/cancel</code> | 218 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/prediction/pred-123</code> | 219 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai</code> | 277 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/workflows/trigger/{workflowID}/{versionID}</code> | 417 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/workflows/bulk-trigger/{workflowID}/{versionID}</code> | 433 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/workflows/executions/{executionID}</code> | 451 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1</code> | 485 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/chat/completions</code> | 487 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/llm-router/model-catalog</code> | 489 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/prediction</code> | 661 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/prediction</code> | 1043 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/prediction/{prediction_id}</code> | 1053 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/prediction</code> | 1104 |
| api.eachlabs.ai | <code>https://api.eachlabs.ai/v1/prediction/${predictionID}</code> | 1119 |
| cdn.example.com | <code>https://cdn.example.com/result.png</code> | 211 |
| cdn.example.com | <code>https://cdn.example.com/result.png</code> | 248 |
| cdn.example.com | <code>https://cdn.example.com/image.png</code> | 463 |
| cdn.example.com | <code>https://cdn.example.com/image.png</code> | 464 |
| cdn.example.com | <code>https://cdn.example.com/upscaled.png</code> | 468 |
| cdn.example.com | <code>https://cdn.example.com/image.png</code> | 548 |
| cdn.example.com | <code>https://cdn.example.com/image.png</code> | 574 |
| discord.gg | <code>https://discord.gg/eachlabs</code> | 8 |
| dummyjson.com | <code>https://dummyjson.com/products/$.inputs.product_id</code> | 362 |
| eachsense-agent.core.eachlabs.run | <code>https://eachsense-agent.core.eachlabs.run/v1/models</code> | 24 |
| eachsense-agent.core.eachlabs.run | <code>https://eachsense-agent.core.eachlabs.run</code> | 59 |
| eachsense-agent.core.eachlabs.run | <code>https://eachsense-agent.core.eachlabs.run/v1</code> | 98 |
| eachsense-agent.core.eachlabs.run | <code>https://eachsense-agent.core.eachlabs.run/v1/chat/completions</code> | 512 |
| eachsense-agent.core.eachlabs.run | <code>https://eachsense-agent.core.eachlabs.run/workflow</code> | 626 |
| eachsense-agent.core.eachlabs.run | <code>https://eachsense-agent.core.eachlabs.run/v1</code> | 995 |
| eachsense-agent.core.eachlabs.run | <code>https://eachsense-agent.core.eachlabs.run/v1</code> | 1074 |
| example.com | <code>https://example.com/reference.jpg</code> | 522 |
| github.com | <code>https://github.com/eachlabs</code> | 7 |
| mcp.eachlabs.ai | <code>https://mcp.eachlabs.ai/mcp</code> | 10 |
| openrouter.ai | <code>https://openrouter.ai/models</code> | 488 |
| www.eachlabs.ai | <code>https://www.eachlabs.ai</code> | 5 |
| www.eachlabs.ai | <code>https://www.eachlabs.ai/api-keys</code> | 6 |
| your-server.com | <code>https://your-server.com/webhook</code> | 171 |
| your-server.com | <code>https://your-server.com/webhook</code> | 424 |
| your-server.com | <code>https://your-server.com/webhook</code> | 442 |

## Details by pattern

### Auth scheme

`api-key-header` = an `X-API-Key` header in any casing. `bearer` = `Authorization: Bearer …`, or an OpenAPI `scheme: bearer`.

| Variant | Pages | Matches | of which in code | of which from HTML |
|---|---:|---:|---:|---:|
| <code>bearer</code> | 135 | 366 | 322 | 0 |
| <code>api-key-header</code> | 5 | 7 | 2 | 0 |

<details><summary>bearer: 366 matches on 135 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/ai-models-prediction/cancel-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/cancel-model-prediction.md) | 207 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/ai-models-prediction/cancel-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/cancel-model-prediction.md) | 208 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/ai-models-prediction/create-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/create-model-prediction.md) | 299 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/ai-models-prediction/create-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/create-model-prediction.md) | 300 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 262 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 263 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/ai-models-prediction/run-model-prediction-synchronously](https://docs.eachlabs.ai/api-reference/ai-models-prediction/run-model-prediction-synchronously.md) | 290 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/ai-models-prediction/run-model-prediction-synchronously](https://docs.eachlabs.ai/api-reference/ai-models-prediction/run-model-prediction-synchronously.md) | 291 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/executions/get-workflow-execution](https://docs.eachlabs.ai/api-reference/executions/get-workflow-execution.md) | 226 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/executions/get-workflow-execution](https://docs.eachlabs.ai/api-reference/executions/get-workflow-execution.md) | 227 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/executions/list-executions-deprecated](https://docs.eachlabs.ai/api-reference/executions/list-executions-deprecated.md) | 474 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/executions/list-executions-deprecated](https://docs.eachlabs.ai/api-reference/executions/list-executions-deprecated.md) | 475 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/executions/list-executions-with-cursor-pagination](https://docs.eachlabs.ai/api-reference/executions/list-executions-with-cursor-pagination.md) | 360 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/executions/list-executions-with-cursor-pagination](https://docs.eachlabs.ai/api-reference/executions/list-executions-with-cursor-pagination.md) | 361 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/executions/list-workflow-executions](https://docs.eachlabs.ai/api-reference/executions/list-workflow-executions.md) | 373 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/executions/list-workflow-executions](https://docs.eachlabs.ai/api-reference/executions/list-workflow-executions.md) | 374 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/openai-compatibility/create-chat-completion](https://docs.eachlabs.ai/api-reference/openai-compatibility/create-chat-completion.md) | 8 | prose | md | <code>`Authorization: Bearer &lt;API_KEY&gt;` and point an OpenAI-compatible client at</code> |
| [/api-reference/openai-compatibility/create-chat-completion](https://docs.eachlabs.ai/api-reference/openai-compatibility/create-chat-completion.md) | 88 | code-other | md | <code>`Authorization: Bearer &lt;API_KEY&gt;` and point an OpenAI-compatible client</code> |
| [/api-reference/openai-compatibility/create-chat-completion](https://docs.eachlabs.ai/api-reference/openai-compatibility/create-chat-completion.md) | 300 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/openai-compatibility/create-chat-completion](https://docs.eachlabs.ai/api-reference/openai-compatibility/create-chat-completion.md) | 301 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/openai-compatibility/stream-synthesized-speech](https://docs.eachlabs.ai/api-reference/openai-compatibility/stream-synthesized-speech.md) | 7 | prose | md | <code>&gt; OpenAI-compatible text-to-speech. Use `Authorization: Bearer &lt;API_KEY&gt;`</code> |
| [/api-reference/openai-compatibility/stream-synthesized-speech](https://docs.eachlabs.ai/api-reference/openai-compatibility/stream-synthesized-speech.md) | 93 | code-other | md | <code>OpenAI-compatible text-to-speech. Use `Authorization: Bearer &lt;API_KEY&gt;`</code> |
| [/api-reference/openai-compatibility/stream-synthesized-speech](https://docs.eachlabs.ai/api-reference/openai-compatibility/stream-synthesized-speech.md) | 281 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/openai-compatibility/stream-synthesized-speech](https://docs.eachlabs.ai/api-reference/openai-compatibility/stream-synthesized-speech.md) | 282 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/openai-compatibility/transcribe-an-audio-file](https://docs.eachlabs.ai/api-reference/openai-compatibility/transcribe-an-audio-file.md) | 7 | prose | md | <code>&gt; OpenAI-compatible bounded file transcription. Use `Authorization: Bearer</code> |
| [/api-reference/openai-compatibility/transcribe-an-audio-file](https://docs.eachlabs.ai/api-reference/openai-compatibility/transcribe-an-audio-file.md) | 92 | code-other | md | <code>OpenAI-compatible bounded file transcription. Use `Authorization: Bearer</code> |
| [/api-reference/openai-compatibility/transcribe-an-audio-file](https://docs.eachlabs.ai/api-reference/openai-compatibility/transcribe-an-audio-file.md) | 297 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/openai-compatibility/transcribe-an-audio-file](https://docs.eachlabs.ai/api-reference/openai-compatibility/transcribe-an-audio-file.md) | 298 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/webhooks/get-webhook-by-execution-id](https://docs.eachlabs.ai/api-reference/webhooks/get-webhook-by-execution-id.md) | 257 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/webhooks/get-webhook-by-execution-id](https://docs.eachlabs.ai/api-reference/webhooks/get-webhook-by-execution-id.md) | 258 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/webhooks/list-webhooks](https://docs.eachlabs.ai/api-reference/webhooks/list-webhooks.md) | 231 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/webhooks/list-webhooks](https://docs.eachlabs.ai/api-reference/webhooks/list-webhooks.md) | 232 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/workflows/bulk-trigger-workflow-executions](https://docs.eachlabs.ai/api-reference/workflows/bulk-trigger-workflow-executions.md) | 389 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/workflows/bulk-trigger-workflow-executions](https://docs.eachlabs.ai/api-reference/workflows/bulk-trigger-workflow-executions.md) | 390 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/workflows/create-workflow](https://docs.eachlabs.ai/api-reference/workflows/create-workflow.md) | 383 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/workflows/create-workflow](https://docs.eachlabs.ai/api-reference/workflows/create-workflow.md) | 384 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/workflows/trigger-workflow-execution](https://docs.eachlabs.ai/api-reference/workflows/trigger-workflow-execution.md) | 348 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/api-reference/workflows/trigger-workflow-execution](https://docs.eachlabs.ai/api-reference/workflows/trigger-workflow-execution.md) | 349 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api/billing/get-balance](https://docs.eachlabs.ai/api/billing/get-balance.md) | 24 | raw-header | md | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [/api/billing/get-balance](https://docs.eachlabs.ai/api/billing/get-balance.md) | 38 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/api/billing/get-balance](https://docs.eachlabs.ai/api/billing/get-balance.md) | 46 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/api/billing/get-balance](https://docs.eachlabs.ai/api/billing/get-balance.md) | 58 | code-other | md | <code>{ headers: { Authorization: "Bearer YOUR_API_KEY" } }</code> |
| [/api/billing/get-usage](https://docs.eachlabs.ai/api/billing/get-usage.md) | 25 | raw-header | md | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [/api/billing/get-usage](https://docs.eachlabs.ai/api/billing/get-usage.md) | 46 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/api/billing/get-usage](https://docs.eachlabs.ai/api/billing/get-usage.md) | 58 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/api/billing/get-usage](https://docs.eachlabs.ai/api/billing/get-usage.md) | 71 | code-other | md | <code>headers: { Authorization: "Bearer YOUR_API_KEY" },</code> |
| [/api/models/get-model](https://docs.eachlabs.ai/api/models/get-model.md) | 29 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/api/models/get-model](https://docs.eachlabs.ai/api/models/get-model.md) | 37 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/api/models/get-model](https://docs.eachlabs.ai/api/models/get-model.md) | 49 | header-dict | md | <code>headers: { "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [/api/nsfw-content](https://docs.eachlabs.ai/api/nsfw-content.md) | 24 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/api/nsfw-content](https://docs.eachlabs.ai/api/nsfw-content.md) | 41 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/api/nsfw-content](https://docs.eachlabs.ai/api/nsfw-content.md) | 59 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/api/overview](https://docs.eachlabs.ai/api/overview.md) | 49 | prose | md | <code>…odels/{slug}`, `GET /v1/llm-router/model-catalog`) is public; all other endpoints require an API key via the `Authorization: Bearer` header.</code> |
| [/api/overview](https://docs.eachlabs.ai/api/overview.md) | 53 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/api/predictions/create-prediction](https://docs.eachlabs.ai/api/predictions/create-prediction.md) | 68 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/api/predictions/create-prediction](https://docs.eachlabs.ai/api/predictions/create-prediction.md) | 89 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/api/predictions/create-prediction](https://docs.eachlabs.ai/api/predictions/create-prediction.md) | 111 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 25 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 37 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 58 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 25 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 33 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 45 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/api/webhooks/list-webhooks](https://docs.eachlabs.ai/api/webhooks/list-webhooks.md) | 26 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/api/webhooks/list-webhooks](https://docs.eachlabs.ai/api/webhooks/list-webhooks.md) | 35 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/api/webhooks/list-webhooks](https://docs.eachlabs.ai/api/webhooks/list-webhooks.md) | 46 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/api/webhooks/overview](https://docs.eachlabs.ai/api/webhooks/overview.md) | 36 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 11 | prose | md | <code>All each::labs APIs authenticate requests with your API key sent as a Bearer token in the `Authorization` header.</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 15 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 31 | prose | md | <code>Include the `Authorization: Bearer YOUR_API_KEY` header in every request:</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 35 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 41 | header-dict | md | <code>headers = {"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 47 | header-dict | md | <code>headers: { "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 55 | prose | md | <code>&#124; each::api &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 56 | prose | md | <code>&#124; each::video &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 57 | prose | md | <code>&#124; each::workflows &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 58 | prose | md | <code>&#124; each::sense &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://eachsense-agent.core.eachlabs.run` &#124;</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 82 | prose | md | <code>&#124; Missing header &#124; Add `Authorization: Bearer YOUR_API_KEY` to your request headers &#124;</code> |
| [/changelog](https://docs.eachlabs.ai/changelog.md) | 485 | prose | md | <code>* `Authorization: Bearer YOUR_API_KEY` is now the documented authentication</code> |
| [/errors](https://docs.eachlabs.ai/errors.md) | 64 | prose | md | <code>* `Authorization: Bearer YOUR_API_KEY` header not included</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 46 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 62 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 81 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 61 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 73 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 113 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 148 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 178 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 219 | prose | md | <code>&gt; Supply API keys only as `Authorization: Bearer ...`. Query-string API keys</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 42 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 73 | raw-header | md | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 172 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 206 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 296 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 319 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/models/overview](https://docs.eachlabs.ai/models/overview.md) | 81 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/safety-identifier](https://docs.eachlabs.ai/safety-identifier.md) | 215 | header-dict | md | <code>headers={"Authorization": f"Bearer {os.environ['EACHLABS_API_KEY']}"},</code> |
| [/safety-identifier](https://docs.eachlabs.ai/safety-identifier.md) | 240 | raw-header | md | <code>Authorization: `Bearer ${process.env.EACHLABS_API_KEY}`,</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 72 | header-dict | md | <code>"Authorization": `Bearer ${apiKey}`,</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 128 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 177 | header-dict | md | <code>"Authorization": `Bearer ${API_KEY}`,</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 220 | header-dict | md | <code>"Authorization": `Bearer ${API_KEY}`,</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 74 | header-dict | md | <code>"Authorization": f"Bearer {api_key}"</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 116 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 160 | header-dict | md | <code>"Authorization": f"Bearer {API_KEY}"</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 202 | header-dict | md | <code>"Authorization": f"Bearer {API_KEY}"</code> |
| [/sense/endpoints/chat-completions](https://docs.eachlabs.ai/sense/endpoints/chat-completions.md) | 62 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/sense/endpoints/models](https://docs.eachlabs.ai/sense/endpoints/models.md) | 23 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/sense/endpoints/models](https://docs.eachlabs.ai/sense/endpoints/models.md) | 92 | prose | md | <code>…esponse from this endpoint indicates a missing or invalid API key; verify the `Authorization: Bearer` header before debugging anything else.</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 25 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 34 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 76 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 100 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | 32 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | 46 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | 61 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 62 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 82 | header-dict | md | <code>HEADERS = {"Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 109 | header-dict | md | <code>HEADERS = {"Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 141 | header-dict | md | <code>headers={"Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/sense/overview](https://docs.eachlabs.ai/sense/overview.md) | 36 | curl-header | md | <code>curl -H "Authorization: Bearer YOUR_API_KEY" ...</code> |
| [/sense/overview](https://docs.eachlabs.ai/sense/overview.md) | 74 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/sense/quickstart](https://docs.eachlabs.ai/sense/quickstart.md) | 69 | curl-header | md | <code>-H "Authorization: Bearer YOUR_EACHLABS_API_KEY" \</code> |
| [/sense/quickstart](https://docs.eachlabs.ai/sense/quickstart.md) | 103 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/sense/sessions](https://docs.eachlabs.ai/sense/sessions.md) | 79 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/sense/streaming/implementation](https://docs.eachlabs.ai/sense/streaming/implementation.md) | 19 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/sense/streaming/implementation](https://docs.eachlabs.ai/sense/streaming/implementation.md) | 98 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/sense/streaming/overview](https://docs.eachlabs.ai/sense/streaming/overview.md) | 34 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/sense/workflows](https://docs.eachlabs.ai/sense/workflows.md) | 20 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/storage-api-reference/uploads/create-presigned-upload-url](https://docs.eachlabs.ai/storage-api-reference/uploads/create-presigned-upload-url.md) | 255 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/storage-api-reference/uploads/create-presigned-upload-url](https://docs.eachlabs.ai/storage-api-reference/uploads/create-presigned-upload-url.md) | 256 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/storage-api-reference/uploads/delete-file](https://docs.eachlabs.ai/storage-api-reference/uploads/delete-file.md) | 212 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/storage-api-reference/uploads/delete-file](https://docs.eachlabs.ai/storage-api-reference/uploads/delete-file.md) | 213 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/storage/delete-file](https://docs.eachlabs.ai/storage/delete-file.md) | 31 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/storage/delete-file](https://docs.eachlabs.ai/storage/delete-file.md) | 39 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/storage/delete-file](https://docs.eachlabs.ai/storage/delete-file.md) | 49 | header-dict | md | <code>headers: { "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [/storage/overview](https://docs.eachlabs.ai/storage/overview.md) | 19 | prose | md | <code>* **One platform, one key** — uploads use the same `Authorization: Bearer` API key as the rest of each::api.</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 44 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 58 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 74 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/video-api-reference/video/cancel-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/cancel-a-prediction.md) | 132 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 5884 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/video-api-reference/video/submit-a-video-job](https://docs.eachlabs.ai/video-api-reference/video/submit-a-video-job.md) | 5664 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 214 | prose | md | <code>…/api.eachlabs.ai/v1/prediction/{id}/cancel` (`Authorization: Bearer` header) — the exact URL is returned on every poll as `urls.cancel`. A c…</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 17 | prose | md | <code>…//api.eachlabs.ai/v1/prediction` with header `Authorization: Bearer YOUR_API_KEY`, body `{"model": "eachlabs-video-api", "safety_identifier"…</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 15 | prose | md | <code>…w.eachlabs.ai/api-keys) under **Settings** &gt; **API Keys**. Every request authenticates with the `Authorization: Bearer YOUR_API_KEY` header.</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 38 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 55 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 74 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 99 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 425 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 426 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 9 | prose | md | <code>… in the request body. An `X-API-Key` header works as a fallback when `api_key` is absent; `Authorization: Bearer` is not read on this route.</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 290 | code-other | md | <code>is absent; `Authorization: Bearer` is not read on this route.</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 481 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 482 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 558 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 559 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 495 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 496 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 449 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 450 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 549 | openapi-securityScheme | md | <code>scheme: bearer</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 550 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/workflows/concepts/versioning](https://docs.eachlabs.ai/workflows/concepts/versioning.md) | 48 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/concepts/versioning](https://docs.eachlabs.ai/workflows/concepts/versioning.md) | 65 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 40 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 59 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 84 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 134 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/create-version](https://docs.eachlabs.ai/workflows/endpoints/create-version.md) | 53 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/endpoints/create-version](https://docs.eachlabs.ai/workflows/endpoints/create-version.md) | 127 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/workflows/endpoints/create-version](https://docs.eachlabs.ai/workflows/endpoints/create-version.md) | 168 | header-dict | md | <code>headers: { "Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | 39 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | 65 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | 93 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 25 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 37 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 60 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 27 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 35 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 45 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 34 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 38 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 47 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 59 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 37 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 46 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 58 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 132 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/workflows/endpoints/public-workflows](https://docs.eachlabs.ai/workflows/endpoints/public-workflows.md) | 72 | prose | md | <code>… the request body — this route does not read `Authorization: Bearer`. An `X-API-Key` header is accepted as a fallback when `api_key` is abse…</code> |
| [/workflows/endpoints/trigger-workflow](https://docs.eachlabs.ai/workflows/endpoints/trigger-workflow.md) | 40 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/endpoints/trigger-workflow](https://docs.eachlabs.ai/workflows/endpoints/trigger-workflow.md) | 57 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/trigger-workflow](https://docs.eachlabs.ai/workflows/endpoints/trigger-workflow.md) | 77 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/workflows/endpoints/update-workflow](https://docs.eachlabs.ai/workflows/endpoints/update-workflow.md) | 42 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/endpoints/update-workflow](https://docs.eachlabs.ai/workflows/endpoints/update-workflow.md) | 55 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/update-workflow](https://docs.eachlabs.ai/workflows/endpoints/update-workflow.md) | 69 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 33 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 48 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 62 | header-dict | md | <code>HEADERS = {"Authorization": f"Bearer {API_KEY}"}</code> |
| [/workflows/overview](https://docs.eachlabs.ai/workflows/overview.md) | 87 | curl-header | md | <code>-H "Authorization: Bearer $EACH_API_KEY" -H "Content-Type: application/json" \</code> |
| [/workflows/overview](https://docs.eachlabs.ai/workflows/overview.md) | 92 | curl-header | md | <code>-H "Authorization: Bearer $EACH_API_KEY" -H "Content-Type: application/json" \</code> |
| [/workflows/overview](https://docs.eachlabs.ai/workflows/overview.md) | 97 | curl-header | md | <code>-H "Authorization: Bearer $EACH_API_KEY"</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 17 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 79 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 103 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 20 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /api-reference/openai-compatibility/create-chat-completion)](https://docs.eachlabs.ai/llms-full.txt) | 273 | prose | txt | <code>`Authorization: Bearer &lt;API_KEY&gt;` and point an OpenAI-compatible client at</code> |
| [llms-full.txt (§ /api-reference/openai-compatibility/stream-synthesized-speech)](https://docs.eachlabs.ai/llms-full.txt) | 284 | prose | txt | <code>OpenAI-compatible text-to-speech. Use `Authorization: Bearer &lt;API_KEY&gt;`</code> |
| [llms-full.txt (§ /api-reference/openai-compatibility/transcribe-an-audio-file)](https://docs.eachlabs.ai/llms-full.txt) | 304 | prose | txt | <code>OpenAI-compatible bounded file transcription. Use `Authorization: Bearer</code> |
| [llms-full.txt (§ /api/billing/get-balance)](https://docs.eachlabs.ai/llms-full.txt) | 392 | raw-header | txt | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [llms-full.txt (§ /api/billing/get-balance)](https://docs.eachlabs.ai/llms-full.txt) | 406 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/billing/get-balance)](https://docs.eachlabs.ai/llms-full.txt) | 414 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /api/billing/get-balance)](https://docs.eachlabs.ai/llms-full.txt) | 426 | code-other | txt | <code>{ headers: { Authorization: "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /api/billing/get-usage)](https://docs.eachlabs.ai/llms-full.txt) | 513 | raw-header | txt | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [llms-full.txt (§ /api/billing/get-usage)](https://docs.eachlabs.ai/llms-full.txt) | 534 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /api/billing/get-usage)](https://docs.eachlabs.ai/llms-full.txt) | 546 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /api/billing/get-usage)](https://docs.eachlabs.ai/llms-full.txt) | 559 | code-other | txt | <code>headers: { Authorization: "Bearer YOUR_API_KEY" },</code> |
| [llms-full.txt (§ /api/models/get-model)](https://docs.eachlabs.ai/llms-full.txt) | 670 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/models/get-model)](https://docs.eachlabs.ai/llms-full.txt) | 678 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /api/models/get-model)](https://docs.eachlabs.ai/llms-full.txt) | 690 | header-dict | txt | <code>headers: { "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [llms-full.txt (§ /api/nsfw-content)](https://docs.eachlabs.ai/llms-full.txt) | 947 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /api/nsfw-content)](https://docs.eachlabs.ai/llms-full.txt) | 964 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /api/nsfw-content)](https://docs.eachlabs.ai/llms-full.txt) | 982 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /api/overview)](https://docs.eachlabs.ai/llms-full.txt) | 1081 | prose | txt | <code>…odels/{slug}`, `GET /v1/llm-router/model-catalog`) is public; all other endpoints require an API key via the `Authorization: Bearer` header.</code> |
| [llms-full.txt (§ /api/overview)](https://docs.eachlabs.ai/llms-full.txt) | 1085 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/predictions/create-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1159 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /api/predictions/create-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1180 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/predictions/create-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1202 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1280 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1292 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1313 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1414 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1422 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1434 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /api/webhooks/list-webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 1516 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/webhooks/list-webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 1525 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /api/webhooks/list-webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 1536 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /api/webhooks/overview)](https://docs.eachlabs.ai/llms-full.txt) | 1620 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 1999 | prose | txt | <code>All each::labs APIs authenticate requests with your API key sent as a Bearer token in the `Authorization` header.</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2003 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2019 | prose | txt | <code>Include the `Authorization: Bearer YOUR_API_KEY` header in every request:</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2023 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2029 | header-dict | txt | <code>headers = {"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2035 | header-dict | txt | <code>headers: { "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2043 | prose | txt | <code>&#124; each::api &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2044 | prose | txt | <code>&#124; each::video &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2045 | prose | txt | <code>&#124; each::workflows &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2046 | prose | txt | <code>&#124; each::sense &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://eachsense-agent.core.eachlabs.run` &#124;</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2070 | prose | txt | <code>&#124; Missing header &#124; Add `Authorization: Bearer YOUR_API_KEY` to your request headers &#124;</code> |
| [llms-full.txt (§ /changelog)](https://docs.eachlabs.ai/llms-full.txt) | 2564 | prose | txt | <code>* `Authorization: Bearer YOUR_API_KEY` is now the documented authentication</code> |
| [llms-full.txt (§ /errors)](https://docs.eachlabs.ai/llms-full.txt) | 3173 | prose | txt | <code>* `Authorization: Bearer YOUR_API_KEY` header not included</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3424 | curl-header | txt | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3440 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3459 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3581 | curl-header | txt | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3593 | curl-header | txt | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3633 | curl-header | txt | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3668 | curl-header | txt | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3698 | curl-header | txt | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3739 | prose | txt | <code>&gt; Supply API keys only as `Authorization: Bearer ...`. Query-string API keys</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3781 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3812 | raw-header | txt | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3911 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3945 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 4035 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 4058 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /safety-identifier)](https://docs.eachlabs.ai/llms-full.txt) | 6210 | header-dict | txt | <code>headers={"Authorization": f"Bearer {os.environ['EACHLABS_API_KEY']}"},</code> |
| [llms-full.txt (§ /safety-identifier)](https://docs.eachlabs.ai/llms-full.txt) | 6235 | raw-header | txt | <code>Authorization: `Bearer ${process.env.EACHLABS_API_KEY}`,</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6339 | header-dict | txt | <code>"Authorization": `Bearer ${apiKey}`,</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6395 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6444 | header-dict | txt | <code>"Authorization": `Bearer ${API_KEY}`,</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6487 | header-dict | txt | <code>"Authorization": `Bearer ${API_KEY}`,</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6680 | header-dict | txt | <code>"Authorization": f"Bearer {api_key}"</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6722 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6766 | header-dict | txt | <code>"Authorization": f"Bearer {API_KEY}"</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6808 | header-dict | txt | <code>"Authorization": f"Bearer {API_KEY}"</code> |
| [llms-full.txt (§ /sense/endpoints/chat-completions)](https://docs.eachlabs.ai/llms-full.txt) | 7281 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /sense/endpoints/models)](https://docs.eachlabs.ai/llms-full.txt) | 7403 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/endpoints/models)](https://docs.eachlabs.ai/llms-full.txt) | 7472 | prose | txt | <code>…esponse from this endpoint indicates a missing or invalid API key; verify the `Authorization: Bearer` header before debugging anything else.</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7496 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7505 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7547 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7571 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | 7615 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | 7629 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | 7644 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7755 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7775 | header-dict | txt | <code>HEADERS = {"Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7802 | header-dict | txt | <code>HEADERS = {"Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7834 | header-dict | txt | <code>headers={"Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /sense/overview)](https://docs.eachlabs.ai/llms-full.txt) | 7919 | curl-header | txt | <code>curl -H "Authorization: Bearer YOUR_API_KEY" ...</code> |
| [llms-full.txt (§ /sense/overview)](https://docs.eachlabs.ai/llms-full.txt) | 7957 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /sense/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 8043 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /sense/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 8077 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/sessions)](https://docs.eachlabs.ai/llms-full.txt) | 8179 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/streaming/implementation)](https://docs.eachlabs.ai/llms-full.txt) | 8466 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /sense/streaming/implementation)](https://docs.eachlabs.ai/llms-full.txt) | 8545 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/streaming/overview)](https://docs.eachlabs.ai/llms-full.txt) | 8664 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /sense/workflows)](https://docs.eachlabs.ai/llms-full.txt) | 8923 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /storage/delete-file)](https://docs.eachlabs.ai/llms-full.txt) | 9060 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /storage/delete-file)](https://docs.eachlabs.ai/llms-full.txt) | 9068 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /storage/delete-file)](https://docs.eachlabs.ai/llms-full.txt) | 9078 | header-dict | txt | <code>headers: { "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [llms-full.txt (§ /storage/overview)](https://docs.eachlabs.ai/llms-full.txt) | 9117 | prose | txt | <code>* **One platform, one key** — uploads use the same `Authorization: Bearer` API key as the rest of each::api.</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9207 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9221 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9237 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9703 | prose | txt | <code>…/api.eachlabs.ai/v1/prediction/{id}/cancel` (`Authorization: Bearer` header) — the exact URL is returned on every poll as `urls.cancel`. A c…</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 9756 | prose | txt | <code>…//api.eachlabs.ai/v1/prediction` with header `Authorization: Bearer YOUR_API_KEY`, body `{"model": "eachlabs-video-api", "safety_identifier"…</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 14950 | prose | txt | <code>…w.eachlabs.ai/api-keys) under **Settings** &gt; **API Keys**. Every request authenticates with the `Authorization: Bearer YOUR_API_KEY` header.</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 14973 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 14990 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15009 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15034 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows-api-reference/public-workflows/trigger-public-workflow-version)](https://docs.eachlabs.ai/llms-full.txt) | 15183 | prose | txt | <code>… in the request body. An `X-API-Key` header works as a fallback when `api_key` is absent; `Authorization: Bearer` is not read on this route.</code> |
| [llms-full.txt (§ /workflows/concepts/versioning)](https://docs.eachlabs.ai/llms-full.txt) | 15479 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/concepts/versioning)](https://docs.eachlabs.ai/llms-full.txt) | 15496 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16082 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16101 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16126 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16176 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/create-version)](https://docs.eachlabs.ai/llms-full.txt) | 16237 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/endpoints/create-version)](https://docs.eachlabs.ai/llms-full.txt) | 16311 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /workflows/endpoints/create-version)](https://docs.eachlabs.ai/llms-full.txt) | 16352 | header-dict | txt | <code>headers: { "Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16427 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16453 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16481 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16571 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16583 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16606 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16726 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16734 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16744 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16881 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16885 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16894 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16906 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17003 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17012 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17024 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17098 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /workflows/endpoints/public-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17181 | prose | txt | <code>… the request body — this route does not read `Authorization: Bearer`. An `X-API-Key` header is accepted as a fallback when `api_key` is abse…</code> |
| [llms-full.txt (§ /workflows/endpoints/trigger-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17278 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/endpoints/trigger-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17295 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/trigger-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17315 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /workflows/endpoints/update-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17393 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/endpoints/update-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17406 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/update-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17420 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17492 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17507 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17521 | header-dict | txt | <code>HEADERS = {"Authorization": f"Bearer {API_KEY}"}</code> |
| [llms-full.txt (§ /workflows/overview)](https://docs.eachlabs.ai/llms-full.txt) | 17667 | curl-header | txt | <code>-H "Authorization: Bearer $EACH_API_KEY" -H "Content-Type: application/json" \</code> |
| [llms-full.txt (§ /workflows/overview)](https://docs.eachlabs.ai/llms-full.txt) | 17672 | curl-header | txt | <code>-H "Authorization: Bearer $EACH_API_KEY" -H "Content-Type: application/json" \</code> |
| [llms-full.txt (§ /workflows/overview)](https://docs.eachlabs.ai/llms-full.txt) | 17677 | curl-header | txt | <code>-H "Authorization: Bearer $EACH_API_KEY"</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18325 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18387 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18411 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18464 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 16 | prose | txt | <code>All APIs authenticate with your API key as a Bearer token in the `Authorization` header.</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 19 | raw-header | txt | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 69 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 88 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 114 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 192 | prose | txt | <code>Authenticate with `Authorization: Bearer YOUR_API_KEY`. The response contains</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1040 | header-dict | txt | <code>headers = {"Authorization": "Bearer YOUR_API_KEY", "Content-Type": "application/json"}</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1101 | header-dict | txt | <code>const headers = { "Authorization": "Bearer YOUR_API_KEY", "Content-Type": "application/json" };</code> |

</details>

<details><summary>api-key-header: 7 matches on 5 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 9 | prose | md | <code>…API key as `api_key` in the request body. An `X-API-Key` header works as a fallback when `api_key` is absent; `Authorization: Bearer` is not…</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 289 | code-other | md | <code>request body. An `X-API-Key` header works as a fallback when `api_key`</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 375 | code-other | md | <code>body field instead of an `Authorization` header; an `X-API-Key`</code> |
| [/workflows/endpoints/public-workflows](https://docs.eachlabs.ai/workflows/endpoints/public-workflows.md) | 72 | prose | md | <code>… — this route does not read `Authorization: Bearer`. An `X-API-Key` header is accepted as a fallback when `api_key` is absent from the body.</code> |
| [llms-full.txt (§ /workflows-api-reference/public-workflows/trigger-public-workflow-version)](https://docs.eachlabs.ai/llms-full.txt) | 15183 | prose | txt | <code>…API key as `api_key` in the request body. An `X-API-Key` header works as a fallback when `api_key` is absent; `Authorization: Bearer` is not…</code> |
| [llms-full.txt (§ /workflows/endpoints/public-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17181 | prose | txt | <code>… — this route does not read `Authorization: Bearer`. An `X-API-Key` header is accepted as a fallback when `api_key` is absent from the body.</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 290 | prose | txt | <code>…ublic/@{nickname}/workflows/{slug}/versions/{versionID}/trigger` &#124; Trigger public workflow (`api_key` in JSON body, or `X-API-Key` header) &#124;</code> |

</details>

### Auth header name (exact casing)

HTTP header names are case-insensitive, so casing alone should not break a client; it is listed because it shows which pages were written from the same template.

| Variant | Pages | Matches | of which in code | of which from HTML |
|---|---:|---:|---:|---:|
| <code>Authorization</code> | 132 | 339 | 295 | 0 |
| <code>X-API-Key</code> | 5 | 7 | 2 | 0 |

<details><summary>Authorization: 339 matches on 132 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/ai-models-prediction/cancel-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/cancel-model-prediction.md) | 208 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/ai-models-prediction/create-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/create-model-prediction.md) | 300 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 263 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/ai-models-prediction/run-model-prediction-synchronously](https://docs.eachlabs.ai/api-reference/ai-models-prediction/run-model-prediction-synchronously.md) | 291 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/executions/get-workflow-execution](https://docs.eachlabs.ai/api-reference/executions/get-workflow-execution.md) | 227 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/executions/list-executions-deprecated](https://docs.eachlabs.ai/api-reference/executions/list-executions-deprecated.md) | 475 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/executions/list-executions-with-cursor-pagination](https://docs.eachlabs.ai/api-reference/executions/list-executions-with-cursor-pagination.md) | 361 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/executions/list-workflow-executions](https://docs.eachlabs.ai/api-reference/executions/list-workflow-executions.md) | 374 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/openai-compatibility/create-chat-completion](https://docs.eachlabs.ai/api-reference/openai-compatibility/create-chat-completion.md) | 8 | prose | md | <code>`Authorization: Bearer &lt;API_KEY&gt;` and point an OpenAI-compatible client at</code> |
| [/api-reference/openai-compatibility/create-chat-completion](https://docs.eachlabs.ai/api-reference/openai-compatibility/create-chat-completion.md) | 88 | code-other | md | <code>`Authorization: Bearer &lt;API_KEY&gt;` and point an OpenAI-compatible client</code> |
| [/api-reference/openai-compatibility/create-chat-completion](https://docs.eachlabs.ai/api-reference/openai-compatibility/create-chat-completion.md) | 301 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/openai-compatibility/stream-synthesized-speech](https://docs.eachlabs.ai/api-reference/openai-compatibility/stream-synthesized-speech.md) | 7 | prose | md | <code>&gt; OpenAI-compatible text-to-speech. Use `Authorization: Bearer &lt;API_KEY&gt;`</code> |
| [/api-reference/openai-compatibility/stream-synthesized-speech](https://docs.eachlabs.ai/api-reference/openai-compatibility/stream-synthesized-speech.md) | 93 | code-other | md | <code>OpenAI-compatible text-to-speech. Use `Authorization: Bearer &lt;API_KEY&gt;`</code> |
| [/api-reference/openai-compatibility/stream-synthesized-speech](https://docs.eachlabs.ai/api-reference/openai-compatibility/stream-synthesized-speech.md) | 282 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/openai-compatibility/transcribe-an-audio-file](https://docs.eachlabs.ai/api-reference/openai-compatibility/transcribe-an-audio-file.md) | 7 | prose | md | <code>&gt; OpenAI-compatible bounded file transcription. Use `Authorization: Bearer</code> |
| [/api-reference/openai-compatibility/transcribe-an-audio-file](https://docs.eachlabs.ai/api-reference/openai-compatibility/transcribe-an-audio-file.md) | 92 | code-other | md | <code>OpenAI-compatible bounded file transcription. Use `Authorization: Bearer</code> |
| [/api-reference/openai-compatibility/transcribe-an-audio-file](https://docs.eachlabs.ai/api-reference/openai-compatibility/transcribe-an-audio-file.md) | 298 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/webhooks/get-webhook-by-execution-id](https://docs.eachlabs.ai/api-reference/webhooks/get-webhook-by-execution-id.md) | 258 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/webhooks/list-webhooks](https://docs.eachlabs.ai/api-reference/webhooks/list-webhooks.md) | 232 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/workflows/bulk-trigger-workflow-executions](https://docs.eachlabs.ai/api-reference/workflows/bulk-trigger-workflow-executions.md) | 390 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/workflows/create-workflow](https://docs.eachlabs.ai/api-reference/workflows/create-workflow.md) | 384 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api-reference/workflows/trigger-workflow-execution](https://docs.eachlabs.ai/api-reference/workflows/trigger-workflow-execution.md) | 349 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/api/billing/get-balance](https://docs.eachlabs.ai/api/billing/get-balance.md) | 24 | raw-header | md | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [/api/billing/get-balance](https://docs.eachlabs.ai/api/billing/get-balance.md) | 38 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/api/billing/get-balance](https://docs.eachlabs.ai/api/billing/get-balance.md) | 46 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/api/billing/get-balance](https://docs.eachlabs.ai/api/billing/get-balance.md) | 58 | code-other | md | <code>{ headers: { Authorization: "Bearer YOUR_API_KEY" } }</code> |
| [/api/billing/get-usage](https://docs.eachlabs.ai/api/billing/get-usage.md) | 25 | raw-header | md | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [/api/billing/get-usage](https://docs.eachlabs.ai/api/billing/get-usage.md) | 46 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/api/billing/get-usage](https://docs.eachlabs.ai/api/billing/get-usage.md) | 58 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/api/billing/get-usage](https://docs.eachlabs.ai/api/billing/get-usage.md) | 71 | code-other | md | <code>headers: { Authorization: "Bearer YOUR_API_KEY" },</code> |
| [/api/models/get-model](https://docs.eachlabs.ai/api/models/get-model.md) | 29 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/api/models/get-model](https://docs.eachlabs.ai/api/models/get-model.md) | 37 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/api/models/get-model](https://docs.eachlabs.ai/api/models/get-model.md) | 49 | header-dict | md | <code>headers: { "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [/api/nsfw-content](https://docs.eachlabs.ai/api/nsfw-content.md) | 24 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/api/nsfw-content](https://docs.eachlabs.ai/api/nsfw-content.md) | 41 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/api/nsfw-content](https://docs.eachlabs.ai/api/nsfw-content.md) | 59 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/api/overview](https://docs.eachlabs.ai/api/overview.md) | 49 | prose | md | <code>…odels/{slug}`, `GET /v1/llm-router/model-catalog`) is public; all other endpoints require an API key via the `Authorization: Bearer` header.</code> |
| [/api/overview](https://docs.eachlabs.ai/api/overview.md) | 53 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/api/predictions/create-prediction](https://docs.eachlabs.ai/api/predictions/create-prediction.md) | 68 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/api/predictions/create-prediction](https://docs.eachlabs.ai/api/predictions/create-prediction.md) | 89 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/api/predictions/create-prediction](https://docs.eachlabs.ai/api/predictions/create-prediction.md) | 111 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 25 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 37 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 58 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 25 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 33 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 45 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/api/webhooks/list-webhooks](https://docs.eachlabs.ai/api/webhooks/list-webhooks.md) | 26 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/api/webhooks/list-webhooks](https://docs.eachlabs.ai/api/webhooks/list-webhooks.md) | 35 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/api/webhooks/list-webhooks](https://docs.eachlabs.ai/api/webhooks/list-webhooks.md) | 46 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/api/webhooks/overview](https://docs.eachlabs.ai/api/webhooks/overview.md) | 36 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 11 | prose | md | <code>All each::labs APIs authenticate requests with your API key sent as a Bearer token in the `Authorization` header.</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 15 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 31 | prose | md | <code>Include the `Authorization: Bearer YOUR_API_KEY` header in every request:</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 35 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 41 | header-dict | md | <code>headers = {"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 47 | header-dict | md | <code>headers: { "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 55 | prose | md | <code>&#124; each::api &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 56 | prose | md | <code>&#124; each::video &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 57 | prose | md | <code>&#124; each::workflows &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 58 | prose | md | <code>&#124; each::sense &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://eachsense-agent.core.eachlabs.run` &#124;</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 82 | prose | md | <code>&#124; Missing header &#124; Add `Authorization: Bearer YOUR_API_KEY` to your request headers &#124;</code> |
| [/changelog](https://docs.eachlabs.ai/changelog.md) | 485 | prose | md | <code>* `Authorization: Bearer YOUR_API_KEY` is now the documented authentication</code> |
| [/errors](https://docs.eachlabs.ai/errors.md) | 64 | prose | md | <code>* `Authorization: Bearer YOUR_API_KEY` header not included</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 46 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 62 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 81 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 61 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 73 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 113 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 148 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 178 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 219 | prose | md | <code>&gt; Supply API keys only as `Authorization: Bearer ...`. Query-string API keys</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 42 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 73 | raw-header | md | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 172 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 206 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 296 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 319 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/models/overview](https://docs.eachlabs.ai/models/overview.md) | 81 | curl-header | md | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [/safety-identifier](https://docs.eachlabs.ai/safety-identifier.md) | 215 | header-dict | md | <code>headers={"Authorization": f"Bearer {os.environ['EACHLABS_API_KEY']}"},</code> |
| [/safety-identifier](https://docs.eachlabs.ai/safety-identifier.md) | 240 | raw-header | md | <code>Authorization: `Bearer ${process.env.EACHLABS_API_KEY}`,</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 72 | header-dict | md | <code>"Authorization": `Bearer ${apiKey}`,</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 128 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 177 | header-dict | md | <code>"Authorization": `Bearer ${API_KEY}`,</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 220 | header-dict | md | <code>"Authorization": `Bearer ${API_KEY}`,</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 74 | header-dict | md | <code>"Authorization": f"Bearer {api_key}"</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 116 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 160 | header-dict | md | <code>"Authorization": f"Bearer {API_KEY}"</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 202 | header-dict | md | <code>"Authorization": f"Bearer {API_KEY}"</code> |
| [/sense/endpoints/chat-completions](https://docs.eachlabs.ai/sense/endpoints/chat-completions.md) | 62 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/sense/endpoints/models](https://docs.eachlabs.ai/sense/endpoints/models.md) | 23 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/sense/endpoints/models](https://docs.eachlabs.ai/sense/endpoints/models.md) | 92 | prose | md | <code>…esponse from this endpoint indicates a missing or invalid API key; verify the `Authorization: Bearer` header before debugging anything else.</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 25 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 34 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 76 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 100 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | 32 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | 46 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | 61 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 62 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 82 | header-dict | md | <code>HEADERS = {"Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 109 | header-dict | md | <code>HEADERS = {"Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 141 | header-dict | md | <code>headers={"Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/sense/overview](https://docs.eachlabs.ai/sense/overview.md) | 36 | curl-header | md | <code>curl -H "Authorization: Bearer YOUR_API_KEY" ...</code> |
| [/sense/overview](https://docs.eachlabs.ai/sense/overview.md) | 74 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/sense/quickstart](https://docs.eachlabs.ai/sense/quickstart.md) | 69 | curl-header | md | <code>-H "Authorization: Bearer YOUR_EACHLABS_API_KEY" \</code> |
| [/sense/quickstart](https://docs.eachlabs.ai/sense/quickstart.md) | 103 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/sense/sessions](https://docs.eachlabs.ai/sense/sessions.md) | 79 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/sense/streaming/implementation](https://docs.eachlabs.ai/sense/streaming/implementation.md) | 19 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/sense/streaming/implementation](https://docs.eachlabs.ai/sense/streaming/implementation.md) | 98 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/sense/streaming/overview](https://docs.eachlabs.ai/sense/streaming/overview.md) | 34 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/sense/workflows](https://docs.eachlabs.ai/sense/workflows.md) | 20 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/storage-api-reference/uploads/create-presigned-upload-url](https://docs.eachlabs.ai/storage-api-reference/uploads/create-presigned-upload-url.md) | 256 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/storage-api-reference/uploads/delete-file](https://docs.eachlabs.ai/storage-api-reference/uploads/delete-file.md) | 213 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/storage/delete-file](https://docs.eachlabs.ai/storage/delete-file.md) | 31 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/storage/delete-file](https://docs.eachlabs.ai/storage/delete-file.md) | 39 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/storage/delete-file](https://docs.eachlabs.ai/storage/delete-file.md) | 49 | header-dict | md | <code>headers: { "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [/storage/overview](https://docs.eachlabs.ai/storage/overview.md) | 19 | prose | md | <code>* **One platform, one key** — uploads use the same `Authorization: Bearer` API key as the rest of each::api.</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 44 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 58 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 74 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 214 | prose | md | <code>…/api.eachlabs.ai/v1/prediction/{id}/cancel` (`Authorization: Bearer` header) — the exact URL is returned on every poll as `urls.cancel`. A c…</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 17 | prose | md | <code>…//api.eachlabs.ai/v1/prediction` with header `Authorization: Bearer YOUR_API_KEY`, body `{"model": "eachlabs-video-api", "safety_identifier"…</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 15 | prose | md | <code>…w.eachlabs.ai/api-keys) under **Settings** &gt; **API Keys**. Every request authenticates with the `Authorization: Bearer YOUR_API_KEY` header.</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 38 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 55 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 74 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 99 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 426 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 9 | prose | md | <code>… in the request body. An `X-API-Key` header works as a fallback when `api_key` is absent; `Authorization: Bearer` is not read on this route.</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 290 | code-other | md | <code>is absent; `Authorization: Bearer` is not read on this route.</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 482 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 559 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 496 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 450 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 550 | code-other | md | <code>description: 'API key passed as `Authorization: Bearer &lt;api_key&gt;`'</code> |
| [/workflows/concepts/versioning](https://docs.eachlabs.ai/workflows/concepts/versioning.md) | 48 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/concepts/versioning](https://docs.eachlabs.ai/workflows/concepts/versioning.md) | 65 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 40 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 59 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 84 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 134 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/create-version](https://docs.eachlabs.ai/workflows/endpoints/create-version.md) | 53 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/endpoints/create-version](https://docs.eachlabs.ai/workflows/endpoints/create-version.md) | 127 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/workflows/endpoints/create-version](https://docs.eachlabs.ai/workflows/endpoints/create-version.md) | 168 | header-dict | md | <code>headers: { "Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | 39 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | 65 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | 93 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 25 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 37 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 60 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 27 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 35 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 45 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 34 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 38 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 47 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 59 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 37 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 46 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 58 | header-dict | md | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 132 | header-dict | md | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [/workflows/endpoints/public-workflows](https://docs.eachlabs.ai/workflows/endpoints/public-workflows.md) | 72 | prose | md | <code>… the request body — this route does not read `Authorization: Bearer`. An `X-API-Key` header is accepted as a fallback when `api_key` is abse…</code> |
| [/workflows/endpoints/trigger-workflow](https://docs.eachlabs.ai/workflows/endpoints/trigger-workflow.md) | 40 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/endpoints/trigger-workflow](https://docs.eachlabs.ai/workflows/endpoints/trigger-workflow.md) | 57 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/trigger-workflow](https://docs.eachlabs.ai/workflows/endpoints/trigger-workflow.md) | 77 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/workflows/endpoints/update-workflow](https://docs.eachlabs.ai/workflows/endpoints/update-workflow.md) | 42 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/endpoints/update-workflow](https://docs.eachlabs.ai/workflows/endpoints/update-workflow.md) | 55 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [/workflows/endpoints/update-workflow](https://docs.eachlabs.ai/workflows/endpoints/update-workflow.md) | 69 | header-dict | md | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 33 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 48 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 62 | header-dict | md | <code>HEADERS = {"Authorization": f"Bearer {API_KEY}"}</code> |
| [/workflows/overview](https://docs.eachlabs.ai/workflows/overview.md) | 87 | curl-header | md | <code>-H "Authorization: Bearer $EACH_API_KEY" -H "Content-Type: application/json" \</code> |
| [/workflows/overview](https://docs.eachlabs.ai/workflows/overview.md) | 92 | curl-header | md | <code>-H "Authorization: Bearer $EACH_API_KEY" -H "Content-Type: application/json" \</code> |
| [/workflows/overview](https://docs.eachlabs.ai/workflows/overview.md) | 97 | curl-header | md | <code>-H "Authorization: Bearer $EACH_API_KEY"</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 17 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 79 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 103 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 20 | curl-header | md | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /api-reference/openai-compatibility/create-chat-completion)](https://docs.eachlabs.ai/llms-full.txt) | 273 | prose | txt | <code>`Authorization: Bearer &lt;API_KEY&gt;` and point an OpenAI-compatible client at</code> |
| [llms-full.txt (§ /api-reference/openai-compatibility/stream-synthesized-speech)](https://docs.eachlabs.ai/llms-full.txt) | 284 | prose | txt | <code>OpenAI-compatible text-to-speech. Use `Authorization: Bearer &lt;API_KEY&gt;`</code> |
| [llms-full.txt (§ /api-reference/openai-compatibility/transcribe-an-audio-file)](https://docs.eachlabs.ai/llms-full.txt) | 304 | prose | txt | <code>OpenAI-compatible bounded file transcription. Use `Authorization: Bearer</code> |
| [llms-full.txt (§ /api/billing/get-balance)](https://docs.eachlabs.ai/llms-full.txt) | 392 | raw-header | txt | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [llms-full.txt (§ /api/billing/get-balance)](https://docs.eachlabs.ai/llms-full.txt) | 406 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/billing/get-balance)](https://docs.eachlabs.ai/llms-full.txt) | 414 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /api/billing/get-balance)](https://docs.eachlabs.ai/llms-full.txt) | 426 | code-other | txt | <code>{ headers: { Authorization: "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /api/billing/get-usage)](https://docs.eachlabs.ai/llms-full.txt) | 513 | raw-header | txt | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [llms-full.txt (§ /api/billing/get-usage)](https://docs.eachlabs.ai/llms-full.txt) | 534 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /api/billing/get-usage)](https://docs.eachlabs.ai/llms-full.txt) | 546 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /api/billing/get-usage)](https://docs.eachlabs.ai/llms-full.txt) | 559 | code-other | txt | <code>headers: { Authorization: "Bearer YOUR_API_KEY" },</code> |
| [llms-full.txt (§ /api/models/get-model)](https://docs.eachlabs.ai/llms-full.txt) | 670 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/models/get-model)](https://docs.eachlabs.ai/llms-full.txt) | 678 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /api/models/get-model)](https://docs.eachlabs.ai/llms-full.txt) | 690 | header-dict | txt | <code>headers: { "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [llms-full.txt (§ /api/nsfw-content)](https://docs.eachlabs.ai/llms-full.txt) | 947 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /api/nsfw-content)](https://docs.eachlabs.ai/llms-full.txt) | 964 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /api/nsfw-content)](https://docs.eachlabs.ai/llms-full.txt) | 982 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /api/overview)](https://docs.eachlabs.ai/llms-full.txt) | 1081 | prose | txt | <code>…odels/{slug}`, `GET /v1/llm-router/model-catalog`) is public; all other endpoints require an API key via the `Authorization: Bearer` header.</code> |
| [llms-full.txt (§ /api/overview)](https://docs.eachlabs.ai/llms-full.txt) | 1085 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/predictions/create-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1159 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /api/predictions/create-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1180 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/predictions/create-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1202 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1280 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1292 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1313 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1414 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1422 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1434 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /api/webhooks/list-webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 1516 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /api/webhooks/list-webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 1525 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /api/webhooks/list-webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 1536 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /api/webhooks/overview)](https://docs.eachlabs.ai/llms-full.txt) | 1620 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 1999 | prose | txt | <code>All each::labs APIs authenticate requests with your API key sent as a Bearer token in the `Authorization` header.</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2003 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2019 | prose | txt | <code>Include the `Authorization: Bearer YOUR_API_KEY` header in every request:</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2023 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2029 | header-dict | txt | <code>headers = {"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2035 | header-dict | txt | <code>headers: { "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2043 | prose | txt | <code>&#124; each::api &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2044 | prose | txt | <code>&#124; each::video &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2045 | prose | txt | <code>&#124; each::workflows &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2046 | prose | txt | <code>&#124; each::sense &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://eachsense-agent.core.eachlabs.run` &#124;</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2070 | prose | txt | <code>&#124; Missing header &#124; Add `Authorization: Bearer YOUR_API_KEY` to your request headers &#124;</code> |
| [llms-full.txt (§ /changelog)](https://docs.eachlabs.ai/llms-full.txt) | 2564 | prose | txt | <code>* `Authorization: Bearer YOUR_API_KEY` is now the documented authentication</code> |
| [llms-full.txt (§ /errors)](https://docs.eachlabs.ai/llms-full.txt) | 3173 | prose | txt | <code>* `Authorization: Bearer YOUR_API_KEY` header not included</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3424 | curl-header | txt | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3440 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3459 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3581 | curl-header | txt | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3593 | curl-header | txt | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3633 | curl-header | txt | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3668 | curl-header | txt | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3698 | curl-header | txt | <code>-H "Authorization: Bearer $EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3739 | prose | txt | <code>&gt; Supply API keys only as `Authorization: Bearer ...`. Query-string API keys</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3781 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3812 | raw-header | txt | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3911 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3945 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 4035 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 4058 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /safety-identifier)](https://docs.eachlabs.ai/llms-full.txt) | 6210 | header-dict | txt | <code>headers={"Authorization": f"Bearer {os.environ['EACHLABS_API_KEY']}"},</code> |
| [llms-full.txt (§ /safety-identifier)](https://docs.eachlabs.ai/llms-full.txt) | 6235 | raw-header | txt | <code>Authorization: `Bearer ${process.env.EACHLABS_API_KEY}`,</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6339 | header-dict | txt | <code>"Authorization": `Bearer ${apiKey}`,</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6395 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6444 | header-dict | txt | <code>"Authorization": `Bearer ${API_KEY}`,</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6487 | header-dict | txt | <code>"Authorization": `Bearer ${API_KEY}`,</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6680 | header-dict | txt | <code>"Authorization": f"Bearer {api_key}"</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6722 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6766 | header-dict | txt | <code>"Authorization": f"Bearer {API_KEY}"</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6808 | header-dict | txt | <code>"Authorization": f"Bearer {API_KEY}"</code> |
| [llms-full.txt (§ /sense/endpoints/chat-completions)](https://docs.eachlabs.ai/llms-full.txt) | 7281 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /sense/endpoints/models)](https://docs.eachlabs.ai/llms-full.txt) | 7403 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/endpoints/models)](https://docs.eachlabs.ai/llms-full.txt) | 7472 | prose | txt | <code>…esponse from this endpoint indicates a missing or invalid API key; verify the `Authorization: Bearer` header before debugging anything else.</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7496 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7505 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7547 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7571 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | 7615 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | 7629 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | 7644 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7755 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7775 | header-dict | txt | <code>HEADERS = {"Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7802 | header-dict | txt | <code>HEADERS = {"Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7834 | header-dict | txt | <code>headers={"Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /sense/overview)](https://docs.eachlabs.ai/llms-full.txt) | 7919 | curl-header | txt | <code>curl -H "Authorization: Bearer YOUR_API_KEY" ...</code> |
| [llms-full.txt (§ /sense/overview)](https://docs.eachlabs.ai/llms-full.txt) | 7957 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /sense/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 8043 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_EACHLABS_API_KEY" \</code> |
| [llms-full.txt (§ /sense/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 8077 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/sessions)](https://docs.eachlabs.ai/llms-full.txt) | 8179 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/streaming/implementation)](https://docs.eachlabs.ai/llms-full.txt) | 8466 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /sense/streaming/implementation)](https://docs.eachlabs.ai/llms-full.txt) | 8545 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /sense/streaming/overview)](https://docs.eachlabs.ai/llms-full.txt) | 8664 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /sense/workflows)](https://docs.eachlabs.ai/llms-full.txt) | 8923 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /storage/delete-file)](https://docs.eachlabs.ai/llms-full.txt) | 9060 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /storage/delete-file)](https://docs.eachlabs.ai/llms-full.txt) | 9068 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /storage/delete-file)](https://docs.eachlabs.ai/llms-full.txt) | 9078 | header-dict | txt | <code>headers: { "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [llms-full.txt (§ /storage/overview)](https://docs.eachlabs.ai/llms-full.txt) | 9117 | prose | txt | <code>* **One platform, one key** — uploads use the same `Authorization: Bearer` API key as the rest of each::api.</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9207 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9221 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9237 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9703 | prose | txt | <code>…/api.eachlabs.ai/v1/prediction/{id}/cancel` (`Authorization: Bearer` header) — the exact URL is returned on every poll as `urls.cancel`. A c…</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 9756 | prose | txt | <code>…//api.eachlabs.ai/v1/prediction` with header `Authorization: Bearer YOUR_API_KEY`, body `{"model": "eachlabs-video-api", "safety_identifier"…</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 14950 | prose | txt | <code>…w.eachlabs.ai/api-keys) under **Settings** &gt; **API Keys**. Every request authenticates with the `Authorization: Bearer YOUR_API_KEY` header.</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 14973 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 14990 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15009 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15034 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows-api-reference/public-workflows/trigger-public-workflow-version)](https://docs.eachlabs.ai/llms-full.txt) | 15183 | prose | txt | <code>… in the request body. An `X-API-Key` header works as a fallback when `api_key` is absent; `Authorization: Bearer` is not read on this route.</code> |
| [llms-full.txt (§ /workflows/concepts/versioning)](https://docs.eachlabs.ai/llms-full.txt) | 15479 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/concepts/versioning)](https://docs.eachlabs.ai/llms-full.txt) | 15496 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16082 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16101 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16126 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16176 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/create-version)](https://docs.eachlabs.ai/llms-full.txt) | 16237 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/endpoints/create-version)](https://docs.eachlabs.ai/llms-full.txt) | 16311 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /workflows/endpoints/create-version)](https://docs.eachlabs.ai/llms-full.txt) | 16352 | header-dict | txt | <code>headers: { "Content-Type": "application/json", "Authorization": "Bearer YOUR_API_KEY" },</code> |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16427 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16453 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"},</code> |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16481 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16571 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16583 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16606 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16726 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16734 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16744 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16881 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16885 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16894 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16906 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17003 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17012 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17024 | header-dict | txt | <code>{ headers: { "Authorization": "Bearer YOUR_API_KEY" } }</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17098 | header-dict | txt | <code>headers={"Authorization": "Bearer YOUR_API_KEY"}</code> |
| [llms-full.txt (§ /workflows/endpoints/public-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17181 | prose | txt | <code>… the request body — this route does not read `Authorization: Bearer`. An `X-API-Key` header is accepted as a fallback when `api_key` is abse…</code> |
| [llms-full.txt (§ /workflows/endpoints/trigger-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17278 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/endpoints/trigger-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17295 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/trigger-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17315 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /workflows/endpoints/update-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17393 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/endpoints/update-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17406 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/endpoints/update-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17420 | header-dict | txt | <code>"Authorization": "Bearer YOUR_API_KEY",</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17492 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17507 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17521 | header-dict | txt | <code>HEADERS = {"Authorization": f"Bearer {API_KEY}"}</code> |
| [llms-full.txt (§ /workflows/overview)](https://docs.eachlabs.ai/llms-full.txt) | 17667 | curl-header | txt | <code>-H "Authorization: Bearer $EACH_API_KEY" -H "Content-Type: application/json" \</code> |
| [llms-full.txt (§ /workflows/overview)](https://docs.eachlabs.ai/llms-full.txt) | 17672 | curl-header | txt | <code>-H "Authorization: Bearer $EACH_API_KEY" -H "Content-Type: application/json" \</code> |
| [llms-full.txt (§ /workflows/overview)](https://docs.eachlabs.ai/llms-full.txt) | 17677 | curl-header | txt | <code>-H "Authorization: Bearer $EACH_API_KEY"</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18325 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18387 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18411 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18464 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 16 | prose | txt | <code>All APIs authenticate with your API key as a Bearer token in the `Authorization` header.</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 19 | raw-header | txt | <code>Authorization: Bearer YOUR_API_KEY</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 69 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 88 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY"</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 114 | curl-header | txt | <code>-H "Authorization: Bearer YOUR_API_KEY" \</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 192 | prose | txt | <code>Authenticate with `Authorization: Bearer YOUR_API_KEY`. The response contains</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1040 | header-dict | txt | <code>headers = {"Authorization": "Bearer YOUR_API_KEY", "Content-Type": "application/json"}</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1101 | header-dict | txt | <code>const headers = { "Authorization": "Bearer YOUR_API_KEY", "Content-Type": "application/json" };</code> |

</details>

<details><summary>X-API-Key: 7 matches on 5 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 9 | prose | md | <code>…API key as `api_key` in the request body. An `X-API-Key` header works as a fallback when `api_key` is absent; `Authorization: Bearer` is not…</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 289 | code-other | md | <code>request body. An `X-API-Key` header works as a fallback when `api_key`</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 375 | code-other | md | <code>body field instead of an `Authorization` header; an `X-API-Key`</code> |
| [/workflows/endpoints/public-workflows](https://docs.eachlabs.ai/workflows/endpoints/public-workflows.md) | 72 | prose | md | <code>… — this route does not read `Authorization: Bearer`. An `X-API-Key` header is accepted as a fallback when `api_key` is absent from the body.</code> |
| [llms-full.txt (§ /workflows-api-reference/public-workflows/trigger-public-workflow-version)](https://docs.eachlabs.ai/llms-full.txt) | 15183 | prose | txt | <code>…API key as `api_key` in the request body. An `X-API-Key` header works as a fallback when `api_key` is absent; `Authorization: Bearer` is not…</code> |
| [llms-full.txt (§ /workflows/endpoints/public-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17181 | prose | txt | <code>… — this route does not read `Authorization: Bearer`. An `X-API-Key` header is accepted as a fallback when `api_key` is absent from the body.</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 290 | prose | txt | <code>…ublic/@{nickname}/workflows/{slug}/versions/{versionID}/trigger` &#124; Trigger public workflow (`api_key` in JSON body, or `X-API-Key` header) &#124;</code> |

</details>

### Status literals (all contexts)

Contexts: comparison, membership, status-collection, switch-case (polling logic); enum, json-field, yaml-field (schemas and examples); prose (text or tables about status).

| Variant | Pages | Matches | of which in code | of which from HTML |
|---|---:|---:|---:|---:|
| <code>completed</code> | 32 | 95 | 80 | 0 |
| <code>success</code> | 32 | 78 | 54 | 0 |
| <code>failed</code> | 36 | 60 | 39 | 0 |
| <code>cancelled</code> | 35 | 57 | 22 | 0 |
| <code>error</code> | 25 | 40 | 22 | 0 |
| <code>active</code> | 20 | 31 | 31 | 0 |
| <code>queued</code> | 16 | 21 | 17 | 0 |
| <code>starting</code> | 12 | 15 | 4 | 0 |
| <code>running</code> | 10 | 15 | 4 | 0 |
| <code>processing</code> | 10 | 14 | 3 | 0 |
| <code>SUCCESS</code> | 6 | 8 | 3 | 0 |
| <code>FAILED</code> | 6 | 8 | 3 | 0 |
| <code>succeeded</code> | 2 | 8 | 6 | 0 |
| <code>ok</code> | 6 | 8 | 8 | 0 |
| <code>archived</code> | 5 | 7 | 7 | 0 |
| <code>deleted</code> | 5 | 7 | 7 | 0 |
| <code>PENDING</code> | 6 | 6 | 1 | 0 |
| <code>ERROR</code> | 3 | 5 | 5 | 0 |
| <code>complete</code> | 3 | 3 | 2 | 0 |
| <code>created</code> | 3 | 3 | 3 | 0 |
| <code>private</code> | 3 | 3 | 3 | 0 |
| <code>unlisted</code> | 3 | 3 | 3 | 0 |
| <code>public</code> | 3 | 3 | 3 | 0 |

<details><summary>completed: 95 matches on 32 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/executions/list-workflow-executions](https://docs.eachlabs.ai/api-reference/executions/list-workflow-executions.md) | 142 | yaml-field | md | <code>status: completed</code> |
| [/api-reference/executions/list-workflow-executions](https://docs.eachlabs.ai/api-reference/executions/list-workflow-executions.md) | 225 | enum | md | <code>- completed</code> |
| [/api-reference/workflows/trigger-workflow-execution](https://docs.eachlabs.ai/api-reference/workflows/trigger-workflow-execution.md) | 11 | prose | md | <code>lifecycle statuses are `running`, `completed`, `failed`, and `cancelled`.</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 242 | comparison | md | <code>if (status.status === "completed") {</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 225 | comparison | md | <code>if status["status"] == "completed":</code> |
| [/sense/streaming/event-types](https://docs.eachlabs.ai/sense/streaming/event-types.md) | 210 | json-field | md | <code>"status": "completed",</code> |
| [/sense/workflows](https://docs.eachlabs.ai/sense/workflows.md) | 73 | json-field | md | <code>data: {"type":"execution_completed","status":"completed","output":"https://..."}</code> |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 95 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 103 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 117 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 151 | comparison | md | <code>if execution["status"] == "completed":</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 98 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 106 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 120 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 154 | comparison | md | <code>if execution["status"] == "completed":</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 96 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 104 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 118 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 152 | comparison | md | <code>if execution["status"] == "completed":</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 90 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 98 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 112 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 146 | comparison | md | <code>if execution["status"] == "completed":</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 90 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 98 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 112 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 146 | comparison | md | <code>if execution["status"] == "completed":</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 92 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 100 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 114 | json-field | md | <code>"status": "completed",</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 148 | comparison | md | <code>if execution["status"] == "completed":</code> |
| [/workflows/concepts/fallback-configuration](https://docs.eachlabs.ai/workflows/concepts/fallback-configuration.md) | 73 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/concepts/workflow-structure](https://docs.eachlabs.ai/workflows/concepts/workflow-structure.md) | 469 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/concepts/workflow-structure](https://docs.eachlabs.ai/workflows/concepts/workflow-structure.md) | 487 | prose | md | <code>&#124; `status` &#124; Execution status: `running`, `completed`, `failed`, `cancelled`, `queued`, `skipped` &#124;</code> |
| [/workflows/concepts/workflow-structure](https://docs.eachlabs.ai/workflows/concepts/workflow-structure.md) | 502 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/concepts/workflow-structure](https://docs.eachlabs.ai/workflows/concepts/workflow-structure.md) | 516 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 41 | membership | md | <code>if data["status"] in ("completed", "failed", "cancelled"):</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 47 | comparison | md | <code>if data["status"] == "completed":</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 64 | membership | md | <code>if (["completed", "failed", "cancelled"].includes(data.status)) {</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 83 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 92 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 109 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 131 | prose | md | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 145 | prose | md | <code>&#124; `completed` &#124; All steps finished successfully &#124;</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 79 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 109 | prose | md | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 113 | membership | md | <code>if result["status"] in ("completed", "failed", "cancelled"):</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 117 | comparison | md | <code>if result["status"] == "completed":</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 99 | prose | md | <code>Poll until `status` is `completed`, `failed` or `cancelled`:</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 112 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 117 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 122 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 54 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 62 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 71 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 108 | json-field | md | <code>"status": "completed",</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 126 | comparison | md | <code>if execution["status"] == "completed":</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 141 | comparison | md | <code>if (execution.status === "completed") {</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 160 | prose | md | <code>* Handle both `completed` and `failed` statuses</code> |
| [llms-full.txt (§ /api-reference/workflows/trigger-workflow-execution)](https://docs.eachlabs.ai/llms-full.txt) | 368 | prose | txt | <code>lifecycle statuses are `running`, `completed`, `failed`, and `cancelled`.</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6509 | comparison | txt | <code>if (status.status === "completed") {</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6831 | comparison | txt | <code>if status["status"] == "completed":</code> |
| [llms-full.txt (§ /sense/streaming/event-types)](https://docs.eachlabs.ai/llms-full.txt) | 8403 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /sense/workflows)](https://docs.eachlabs.ai/llms-full.txt) | 8976 | json-field | txt | <code>data: {"type":"execution_completed","status":"completed","output":"https://..."}</code> |
| [llms-full.txt (§ /workflows/concepts/fallback-configuration)](https://docs.eachlabs.ai/llms-full.txt) | 15307 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/concepts/workflow-structure)](https://docs.eachlabs.ai/llms-full.txt) | 15984 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/concepts/workflow-structure)](https://docs.eachlabs.ai/llms-full.txt) | 16002 | prose | txt | <code>&#124; `status` &#124; Execution status: `running`, `completed`, `failed`, `cancelled`, `queued`, `skipped` &#124;</code> |
| [llms-full.txt (§ /workflows/concepts/workflow-structure)](https://docs.eachlabs.ai/llms-full.txt) | 16017 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/concepts/workflow-structure)](https://docs.eachlabs.ai/llms-full.txt) | 16031 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16587 | membership | txt | <code>if data["status"] in ("completed", "failed", "cancelled"):</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16593 | comparison | txt | <code>if data["status"] == "completed":</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16610 | membership | txt | <code>if (["completed", "failed", "cancelled"].includes(data.status)) {</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16629 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16638 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16655 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16677 | prose | txt | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16691 | prose | txt | <code>&#124; `completed` &#124; All steps finished successfully &#124;</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16926 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16956 | prose | txt | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17572 | membership | txt | <code>if result["status"] in ("completed", "failed", "cancelled"):</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17576 | comparison | txt | <code>if result["status"] == "completed":</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18407 | prose | txt | <code>Poll until `status` is `completed`, `failed` or `cancelled`:</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18420 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18425 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18430 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18498 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18506 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18515 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18552 | json-field | txt | <code>"status": "completed",</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18570 | comparison | txt | <code>if execution["status"] == "completed":</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18585 | comparison | txt | <code>if (execution.status === "completed") {</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18604 | prose | txt | <code>* Handle both `completed` and `failed` statuses</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 457 | json-field | txt | <code>"status": "completed",</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 462 | json-field | txt | <code>"status": "completed",</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 472 | prose | txt | <code>**Execution statuses:** `running`, `completed`, `failed`, `cancelled`</code> |

</details>

<details><summary>success: 78 matches on 32 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/ai-models-prediction/create-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/create-model-prediction.md) | 162 | yaml-field | md | <code>status: success</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 10 | prose | md | <code>Terminal statuses are `success`, `failed`, and `cancelled`.</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 111 | yaml-field | md | <code>status: success</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 157 | enum | md | <code>- success</code> |
| [/api-reference/ai-models-prediction/run-model-prediction-synchronously](https://docs.eachlabs.ai/api-reference/ai-models-prediction/run-model-prediction-synchronously.md) | 109 | yaml-field | md | <code>status: success</code> |
| [/api-reference/ai-models-prediction/run-model-prediction-synchronously](https://docs.eachlabs.ai/api-reference/ai-models-prediction/run-model-prediction-synchronously.md) | 189 | enum | md | <code>- success</code> |
| [/api-reference/executions/list-executions-deprecated](https://docs.eachlabs.ai/api-reference/executions/list-executions-deprecated.md) | 12 | prose | md | <code>Model prediction terminal statuses include `success`, `error`, and `cancelled`;</code> |
| [/api/predictions/create-prediction](https://docs.eachlabs.ai/api/predictions/create-prediction.md) | 132 | json-field | md | <code>"status": "success",</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 41 | membership | md | <code>if data["status"] in ("success", "error", "cancelled"):</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 47 | comparison | md | <code>if data["status"] == "success":</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 62 | membership | md | <code>if (["success", "error", "cancelled"].includes(data.status)) {</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 84 | json-field | md | <code>"status": "success",</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 104 | prose | md | <code>&#124; `status` &#124; string &#124; `created`, `starting`, `processing`, `success`, `error`, or `cancelled` &#124;</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 126 | prose | md | <code>&#124; `success` &#124; Prediction completed successfully &#124;</code> |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 19 | prose | md | <code>…i/predictions/get-prediction.md) if you need the full six-state view (`created`, `starting`, `processing`, `success`, `error`, `cancelled`).</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 344 | prose | md | <code>`webhook_url`, until `status` is `success`. The `output` has the same `answers`,</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 349 | json-field | md | <code>"status": "success",</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 202 | membership | md | <code>if (["success", "error", "cancelled"].includes(prediction.status)) break;</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 206 | comparison | md | <code>if (prediction.status === "success") {</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 182 | membership | md | <code>if prediction["status"] in ("success", "error", "cancelled"):</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 186 | comparison | md | <code>if prediction["status"] == "success":</code> |
| [/video-api-reference/video/cancel-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/cancel-a-prediction.md) | 71 | yaml-field | md | <code>status: success</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 90 | yaml-field | md | <code>status: success</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 181 | yaml-field | md | <code>status: success</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 288 | enum | md | <code>- success</code> |
| [/video-api-reference/video/submit-a-video-job](https://docs.eachlabs.ai/video-api-reference/video/submit-a-video-job.md) | 137 | yaml-field | md | <code>status: success</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 61 | prose | md | <code>…prediction that ends in any status other than `success` settles with `metrics.cost: 0` — including `exec_error`, `billed_seconds_cap`, and `…</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 214 | json-field | md | <code>…s not reached a terminal status and answers `{"status": "success", "message": "Prediction canceled successfully", ...}`; the prediction then…</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1585 | json-field | md | <code>"status": "success",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1596 | json-field | md | <code>"status": "success",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1614 | json-field | md | <code>"status": "success",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1629 | json-field | md | <code>"status": "success",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1643 | json-field | md | <code>"status": "success",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1661 | json-field | md | <code>"status": "success",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1672 | json-field | md | <code>"status": "success",</code> |
| [/video/mcp/tools](https://docs.eachlabs.ai/video/mcp/tools.md) | 2821 | enum | md | <code>"success",</code> |
| [/video/overview](https://docs.eachlabs.ai/video/overview.md) | 42 | prose | md | <code>…/v1/prediction/{id}` until a terminal status (`success`, `error`, or `cancelled`). Successful media jobs return hosted artifact URL(s) in `o…</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 92 | json-field | md | <code>{ "status": "success", "message": "Prediction created successfully", "predictionID": "d63b9b70-..." }</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 102 | prose | md | <code>… typical flow is `created` → `processing` → **`success`**. The complete status set is `created`, `processing`, `success`, `error`, `cancelle…</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 113 | json-field | md | <code>"status": "success",</code> |
| [llms-full.txt (§ /api-reference/ai-models-prediction/get-model-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 183 | prose | txt | <code>Terminal statuses are `success`, `failed`, and `cancelled`.</code> |
| [llms-full.txt (§ /api-reference/executions/list-executions-deprecated)](https://docs.eachlabs.ai/llms-full.txt) | 227 | prose | txt | <code>Model prediction terminal statuses include `success`, `error`, and `cancelled`;</code> |
| [llms-full.txt (§ /api/predictions/create-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1223 | json-field | txt | <code>"status": "success",</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1296 | membership | txt | <code>if data["status"] in ("success", "error", "cancelled"):</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1302 | comparison | txt | <code>if data["status"] == "success":</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1317 | membership | txt | <code>if (["success", "error", "cancelled"].includes(data.status)) {</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1339 | json-field | txt | <code>"status": "success",</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1359 | prose | txt | <code>&#124; `status` &#124; string &#124; `created`, `starting`, `processing`, `success`, `error`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1381 | prose | txt | <code>&#124; `success` &#124; Prediction completed successfully &#124;</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1684 | prose | txt | <code>…/api/predictions/get-prediction) if you need the full six-state view (`created`, `starting`, `processing`, `success`, `error`, `cancelled`).</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 4083 | prose | txt | <code>`webhook_url`, until `status` is `success`. The `output` has the same `answers`,</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 4088 | json-field | txt | <code>"status": "success",</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6469 | membership | txt | <code>if (["success", "error", "cancelled"].includes(prediction.status)) break;</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6473 | comparison | txt | <code>if (prediction.status === "success") {</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6788 | membership | txt | <code>if prediction["status"] in ("success", "error", "cancelled"):</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6792 | comparison | txt | <code>if prediction["status"] == "success":</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9550 | prose | txt | <code>…prediction that ends in any status other than `success` settles with `metrics.cost: 0` — including `exec_error`, `billed_seconds_cap`, and `…</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9703 | json-field | txt | <code>…s not reached a terminal status and answers `{"status": "success", "message": "Prediction canceled successfully", ...}`; the prediction then…</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11324 | json-field | txt | <code>"status": "success",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11335 | json-field | txt | <code>"status": "success",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11353 | json-field | txt | <code>"status": "success",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11368 | json-field | txt | <code>"status": "success",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11382 | json-field | txt | <code>"status": "success",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11400 | json-field | txt | <code>"status": "success",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11411 | json-field | txt | <code>"status": "success",</code> |
| [llms-full.txt (§ /video/mcp/tools)](https://docs.eachlabs.ai/llms-full.txt) | 14482 | enum | txt | <code>"success",</code> |
| [llms-full.txt (§ /video/overview)](https://docs.eachlabs.ai/llms-full.txt) | 14916 | prose | txt | <code>…/v1/prediction/{id}` until a terminal status (`success`, `error`, or `cancelled`). Successful media jobs return hosted artifact URL(s) in `o…</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15027 | json-field | txt | <code>{ "status": "success", "message": "Prediction created successfully", "predictionID": "d63b9b70-..." }</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15037 | prose | txt | <code>… typical flow is `created` → `processing` → **`success`**. The complete status set is `created`, `processing`, `success`, `error`, `cancelle…</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15048 | json-field | txt | <code>"status": "success",</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 82 | json-field | txt | <code>Response: `{"status": "success", "predictionID": "abc123-def456"}`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 186 | json-field | txt | <code>Response (201): `{"status": "success", "message": "Prediction created successfully", "predictionID": "..."}`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 209 | json-field | txt | <code>"status": "success",</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 224 | prose | txt | <code>**Prediction statuses:** `starting` → `processing` → `success` &#124; `failed` &#124; `cancelled`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 226 | prose | txt | <code>Poll every 2 seconds until terminal status (`success`, `failed`, `cancelled`).</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 247 | json-field | txt | <code>"status": "success",</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1055 | membership | txt | <code>if data["status"] in ("success", "failed", "cancelled"):</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1121 | membership | txt | <code>if (["success", "failed", "cancelled"].includes(result.status)) break;</code> |

</details>

<details><summary>failed: 60 matches on 36 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 10 | prose | md | <code>Terminal statuses are `success`, `failed`, and `cancelled`.</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 158 | enum | md | <code>- failed</code> |
| [/api-reference/ai-models-prediction/run-model-prediction-synchronously](https://docs.eachlabs.ai/api-reference/ai-models-prediction/run-model-prediction-synchronously.md) | 190 | enum | md | <code>- failed</code> |
| [/api-reference/executions/list-workflow-executions](https://docs.eachlabs.ai/api-reference/executions/list-workflow-executions.md) | 226 | enum | md | <code>- failed</code> |
| [/api-reference/workflows/bulk-trigger-workflow-executions](https://docs.eachlabs.ai/api-reference/workflows/bulk-trigger-workflow-executions.md) | 163 | yaml-field | md | <code>- status: failed</code> |
| [/api-reference/workflows/trigger-workflow-execution](https://docs.eachlabs.ai/api-reference/workflows/trigger-workflow-execution.md) | 11 | prose | md | <code>lifecycle statuses are `running`, `completed`, `failed`, and `cancelled`.</code> |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 19 | prose | md | <code>…t two-value status vocabulary: `succeeded` or `failed`. This differs from the richer lifecycle you see when polling — use [Get Prediction](h…</code> |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 45 | json-field | md | <code>"status": "failed",</code> |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 75 | comparison | md | <code>elif payload["status"] == "failed":</code> |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 89 | comparison | md | <code>} else if (payload.status === "failed") {</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 245 | comparison | md | <code>} else if (status.status === "failed") {</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 228 | comparison | md | <code>elif status["status"] == "failed":</code> |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 157 | comparison | md | <code>elif execution["status"] == "failed":</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 160 | comparison | md | <code>elif execution["status"] == "failed":</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 158 | comparison | md | <code>elif execution["status"] == "failed":</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 152 | comparison | md | <code>elif execution["status"] == "failed":</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 152 | comparison | md | <code>elif execution["status"] == "failed":</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 154 | comparison | md | <code>elif execution["status"] == "failed":</code> |
| [/workflows/concepts/fallback-configuration](https://docs.eachlabs.ai/workflows/concepts/fallback-configuration.md) | 68 | json-field | md | <code>"status": "failed",</code> |
| [/workflows/concepts/workflow-structure](https://docs.eachlabs.ai/workflows/concepts/workflow-structure.md) | 487 | prose | md | <code>&#124; `status` &#124; Execution status: `running`, `completed`, `failed`, `cancelled`, `queued`, `skipped` &#124;</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 117 | json-field | md | <code>"status": "failed",</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 41 | membership | md | <code>if data["status"] in ("completed", "failed", "cancelled"):</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 64 | membership | md | <code>if (["completed", "failed", "cancelled"].includes(data.status)) {</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 131 | prose | md | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 146 | prose | md | <code>&#124; `failed` &#124; A step encountered an error &#124;</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 109 | prose | md | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 113 | membership | md | <code>if result["status"] in ("completed", "failed", "cancelled"):</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 99 | prose | md | <code>Poll until `status` is `completed`, `failed` or `cancelled`:</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 89 | json-field | md | <code>"status": "failed",</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 130 | comparison | md | <code>elif execution["status"] == "failed":</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 144 | comparison | md | <code>} else if (execution.status === "failed") {</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 160 | prose | md | <code>* Handle both `completed` and `failed` statuses</code> |
| [llms-full.txt (§ /api-reference/ai-models-prediction/get-model-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 183 | prose | txt | <code>Terminal statuses are `success`, `failed`, and `cancelled`.</code> |
| [llms-full.txt (§ /api-reference/workflows/trigger-workflow-execution)](https://docs.eachlabs.ai/llms-full.txt) | 368 | prose | txt | <code>lifecycle statuses are `running`, `completed`, `failed`, and `cancelled`.</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1684 | prose | txt | <code>…t two-value status vocabulary: `succeeded` or `failed`. This differs from the richer lifecycle you see when polling — use [Get Prediction](/…</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1710 | json-field | txt | <code>"status": "failed",</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1740 | comparison | txt | <code>elif payload["status"] == "failed":</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1754 | comparison | txt | <code>} else if (payload.status === "failed") {</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6512 | comparison | txt | <code>} else if (status.status === "failed") {</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6834 | comparison | txt | <code>elif status["status"] == "failed":</code> |
| [llms-full.txt (§ /workflows/concepts/fallback-configuration)](https://docs.eachlabs.ai/llms-full.txt) | 15302 | json-field | txt | <code>"status": "failed",</code> |
| [llms-full.txt (§ /workflows/concepts/workflow-structure)](https://docs.eachlabs.ai/llms-full.txt) | 16002 | prose | txt | <code>&#124; `status` &#124; Execution status: `running`, `completed`, `failed`, `cancelled`, `queued`, `skipped` &#124;</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16159 | json-field | txt | <code>"status": "failed",</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16587 | membership | txt | <code>if data["status"] in ("completed", "failed", "cancelled"):</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16610 | membership | txt | <code>if (["completed", "failed", "cancelled"].includes(data.status)) {</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16677 | prose | txt | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16692 | prose | txt | <code>&#124; `failed` &#124; A step encountered an error &#124;</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16956 | prose | txt | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17572 | membership | txt | <code>if result["status"] in ("completed", "failed", "cancelled"):</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18407 | prose | txt | <code>Poll until `status` is `completed`, `failed` or `cancelled`:</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18533 | json-field | txt | <code>"status": "failed",</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18574 | comparison | txt | <code>elif execution["status"] == "failed":</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18588 | comparison | txt | <code>} else if (execution.status === "failed") {</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18604 | prose | txt | <code>* Handle both `completed` and `failed` statuses</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 224 | prose | txt | <code>**Prediction statuses:** `starting` → `processing` → `success` &#124; `failed` &#124; `cancelled`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 226 | prose | txt | <code>Poll every 2 seconds until terminal status (`success`, `failed`, `cancelled`).</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 258 | json-field | txt | <code>"status": "failed",</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 472 | prose | txt | <code>**Execution statuses:** `running`, `completed`, `failed`, `cancelled`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1055 | membership | txt | <code>if data["status"] in ("success", "failed", "cancelled"):</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1121 | membership | txt | <code>if (["success", "failed", "cancelled"].includes(result.status)) break;</code> |

</details>

<details><summary>cancelled: 57 matches on 35 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/ai-models-prediction/cancel-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/cancel-model-prediction.md) | 111 | yaml-field | md | <code>status: cancelled</code> |
| [/api-reference/ai-models-prediction/cancel-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/cancel-model-prediction.md) | 130 | enum | md | <code>- cancelled</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 10 | prose | md | <code>Terminal statuses are `success`, `failed`, and `cancelled`.</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 159 | enum | md | <code>- cancelled</code> |
| [/api-reference/ai-models-prediction/run-model-prediction-synchronously](https://docs.eachlabs.ai/api-reference/ai-models-prediction/run-model-prediction-synchronously.md) | 191 | enum | md | <code>- cancelled</code> |
| [/api-reference/executions/list-executions-deprecated](https://docs.eachlabs.ai/api-reference/executions/list-executions-deprecated.md) | 12 | prose | md | <code>Model prediction terminal statuses include `success`, `error`, and `cancelled`;</code> |
| [/api-reference/executions/list-workflow-executions](https://docs.eachlabs.ai/api-reference/executions/list-workflow-executions.md) | 227 | enum | md | <code>- cancelled</code> |
| [/api-reference/workflows/trigger-workflow-execution](https://docs.eachlabs.ai/api-reference/workflows/trigger-workflow-execution.md) | 11 | prose | md | <code>lifecycle statuses are `running`, `completed`, `failed`, and `cancelled`.</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 41 | membership | md | <code>if data["status"] in ("success", "error", "cancelled"):</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 62 | membership | md | <code>if (["success", "error", "cancelled"].includes(data.status)) {</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 104 | prose | md | <code>&#124; `status` &#124; string &#124; `created`, `starting`, `processing`, `success`, `error`, or `cancelled` &#124;</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 128 | prose | md | <code>&#124; `cancelled` &#124; Prediction was cancelled &#124;</code> |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 19 | prose | md | <code>…i/predictions/get-prediction.md) if you need the full six-state view (`created`, `starting`, `processing`, `success`, `error`, `cancelled`).</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 202 | membership | md | <code>if (["success", "error", "cancelled"].includes(prediction.status)) break;</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 182 | membership | md | <code>if prediction["status"] in ("success", "error", "cancelled"):</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 290 | enum | md | <code>- cancelled</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 61 | prose | md | <code>…uding `exec_error`, `billed_seconds_cap`, and `cancelled` (verified against production; see the captured `exec_error` example below). The **…</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 198 | prose | md | <code>&#124; — (job cancelled) &#124; Prediction status `cancelled` &#124; \$0 — a cancelled prediction never bills &#124; — &#124; — &#124;</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 214 | prose | md | <code>…ssfully", ...}`; the prediction then polls as `cancelled` with `metrics.cost: 0` — **a cancelled prediction never bills** (verified against …</code> |
| [/video/overview](https://docs.eachlabs.ai/video/overview.md) | 42 | prose | md | <code>…til a terminal status (`success`, `error`, or `cancelled`). Successful media jobs return hosted artifact URL(s) in `output`; analysis jobs r…</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 102 | prose | md | <code>… `created`, `processing`, `success`, `error`, `cancelled` — a failed prediction reports `error`, never `"failed"`. `created` is the first st…</code> |
| [/workflows/concepts/workflow-structure](https://docs.eachlabs.ai/workflows/concepts/workflow-structure.md) | 487 | prose | md | <code>&#124; `status` &#124; Execution status: `running`, `completed`, `failed`, `cancelled`, `queued`, `skipped` &#124;</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 41 | membership | md | <code>if data["status"] in ("completed", "failed", "cancelled"):</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 64 | membership | md | <code>if (["completed", "failed", "cancelled"].includes(data.status)) {</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 131 | prose | md | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 147 | prose | md | <code>&#124; `cancelled` &#124; Execution was cancelled &#124;</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 109 | prose | md | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 113 | membership | md | <code>if result["status"] in ("completed", "failed", "cancelled"):</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 99 | prose | md | <code>Poll until `status` is `completed`, `failed` or `cancelled`:</code> |
| [llms-full.txt (§ /api-reference/ai-models-prediction/get-model-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 183 | prose | txt | <code>Terminal statuses are `success`, `failed`, and `cancelled`.</code> |
| [llms-full.txt (§ /api-reference/executions/list-executions-deprecated)](https://docs.eachlabs.ai/llms-full.txt) | 227 | prose | txt | <code>Model prediction terminal statuses include `success`, `error`, and `cancelled`;</code> |
| [llms-full.txt (§ /api-reference/workflows/trigger-workflow-execution)](https://docs.eachlabs.ai/llms-full.txt) | 368 | prose | txt | <code>lifecycle statuses are `running`, `completed`, `failed`, and `cancelled`.</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1296 | membership | txt | <code>if data["status"] in ("success", "error", "cancelled"):</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1317 | membership | txt | <code>if (["success", "error", "cancelled"].includes(data.status)) {</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1359 | prose | txt | <code>&#124; `status` &#124; string &#124; `created`, `starting`, `processing`, `success`, `error`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1383 | prose | txt | <code>&#124; `cancelled` &#124; Prediction was cancelled &#124;</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1684 | prose | txt | <code>…/api/predictions/get-prediction) if you need the full six-state view (`created`, `starting`, `processing`, `success`, `error`, `cancelled`).</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6469 | membership | txt | <code>if (["success", "error", "cancelled"].includes(prediction.status)) break;</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6788 | membership | txt | <code>if prediction["status"] in ("success", "error", "cancelled"):</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9550 | prose | txt | <code>…uding `exec_error`, `billed_seconds_cap`, and `cancelled` (verified against production; see the captured `exec_error` example below). The **…</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9687 | prose | txt | <code>&#124; — (job cancelled) &#124; Prediction status `cancelled` &#124; \$0 — a cancelled prediction never bills &#124; — &#124; — &#124;</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9703 | prose | txt | <code>…ssfully", ...}`; the prediction then polls as `cancelled` with `metrics.cost: 0` — **a cancelled prediction never bills** (verified against …</code> |
| [llms-full.txt (§ /video/overview)](https://docs.eachlabs.ai/llms-full.txt) | 14916 | prose | txt | <code>…til a terminal status (`success`, `error`, or `cancelled`). Successful media jobs return hosted artifact URL(s) in `output`; analysis jobs r…</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15037 | prose | txt | <code>… `created`, `processing`, `success`, `error`, `cancelled` — a failed prediction reports `error`, never `"failed"`. `created` is the first st…</code> |
| [llms-full.txt (§ /workflows/concepts/workflow-structure)](https://docs.eachlabs.ai/llms-full.txt) | 16002 | prose | txt | <code>&#124; `status` &#124; Execution status: `running`, `completed`, `failed`, `cancelled`, `queued`, `skipped` &#124;</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16587 | membership | txt | <code>if data["status"] in ("completed", "failed", "cancelled"):</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16610 | membership | txt | <code>if (["completed", "failed", "cancelled"].includes(data.status)) {</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16677 | prose | txt | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16693 | prose | txt | <code>&#124; `cancelled` &#124; Execution was cancelled &#124;</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16956 | prose | txt | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17572 | membership | txt | <code>if result["status"] in ("completed", "failed", "cancelled"):</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18407 | prose | txt | <code>Poll until `status` is `completed`, `failed` or `cancelled`:</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 224 | prose | txt | <code>**Prediction statuses:** `starting` → `processing` → `success` &#124; `failed` &#124; `cancelled`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 226 | prose | txt | <code>Poll every 2 seconds until terminal status (`success`, `failed`, `cancelled`).</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 472 | prose | txt | <code>**Execution statuses:** `running`, `completed`, `failed`, `cancelled`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1055 | membership | txt | <code>if data["status"] in ("success", "failed", "cancelled"):</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1121 | membership | txt | <code>if (["success", "failed", "cancelled"].includes(result.status)) break;</code> |

</details>

<details><summary>error: 40 matches on 25 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/executions/list-executions-deprecated](https://docs.eachlabs.ai/api-reference/executions/list-executions-deprecated.md) | 12 | prose | md | <code>Model prediction terminal statuses include `success`, `error`, and `cancelled`;</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 41 | membership | md | <code>if data["status"] in ("success", "error", "cancelled"):</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 62 | membership | md | <code>if (["success", "error", "cancelled"].includes(data.status)) {</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 104 | prose | md | <code>&#124; `status` &#124; string &#124; `created`, `starting`, `processing`, `success`, `error`, or `cancelled` &#124;</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 127 | prose | md | <code>&#124; `error` &#124; Prediction failed &#124;</code> |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 19 | prose | md | <code>…i/predictions/get-prediction.md) if you need the full six-state view (`created`, `starting`, `processing`, `success`, `error`, `cancelled`).</code> |
| [/changelog](https://docs.eachlabs.ai/changelog.md) | 557 | prose | md | <code>production responses, including `error` for failed predictions.</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 110 | switch-case | md | <code>case "error":</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 202 | membership | md | <code>if (["success", "error", "cancelled"].includes(prediction.status)) break;</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 182 | membership | md | <code>if prediction["status"] in ("success", "error", "cancelled"):</code> |
| [/sense/streaming/implementation](https://docs.eachlabs.ai/sense/streaming/implementation.md) | 77 | switch-case | md | <code>case "error":</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 130 | yaml-field | md | <code>status: error</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 289 | enum | md | <code>- error</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 71 | prose | md | <code>…tion below) — except on a dispatch failure at submit, which writes a minimal envelope carrying only `error`, set to the dispatch error text:</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 96 | json-field | md | <code>"status": "error",</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 131 | json-field | md | <code>"status": "error",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1683 | json-field | md | <code>"status": "error",</code> |
| [/video/mcp/tools](https://docs.eachlabs.ai/video/mcp/tools.md) | 2822 | enum | md | <code>"error"</code> |
| [/video/overview](https://docs.eachlabs.ai/video/overview.md) | 42 | prose | md | <code>…ion/{id}` until a terminal status (`success`, `error`, or `cancelled`). Successful media jobs return hosted artifact URL(s) in `output`; ana…</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 102 | prose | md | <code>…us set is `created`, `processing`, `success`, `error`, `cancelled` — a failed prediction reports `error`, never `"failed"`. `created` is the…</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 129 | prose | md | <code>…which writes a minimal envelope carrying only `error`, so guard for their absence before reading them. The field-by-field envelope with two …</code> |
| [llms-full.txt (§ /api-reference/executions/list-executions-deprecated)](https://docs.eachlabs.ai/llms-full.txt) | 227 | prose | txt | <code>Model prediction terminal statuses include `success`, `error`, and `cancelled`;</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1296 | membership | txt | <code>if data["status"] in ("success", "error", "cancelled"):</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1317 | membership | txt | <code>if (["success", "error", "cancelled"].includes(data.status)) {</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1359 | prose | txt | <code>&#124; `status` &#124; string &#124; `created`, `starting`, `processing`, `success`, `error`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1382 | prose | txt | <code>&#124; `error` &#124; Prediction failed &#124;</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1684 | prose | txt | <code>…/api/predictions/get-prediction) if you need the full six-state view (`created`, `starting`, `processing`, `success`, `error`, `cancelled`).</code> |
| [llms-full.txt (§ /changelog)](https://docs.eachlabs.ai/llms-full.txt) | 2636 | prose | txt | <code>production responses, including `error` for failed predictions.</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6377 | switch-case | txt | <code>case "error":</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6469 | membership | txt | <code>if (["success", "error", "cancelled"].includes(prediction.status)) break;</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6788 | membership | txt | <code>if prediction["status"] in ("success", "error", "cancelled"):</code> |
| [llms-full.txt (§ /sense/streaming/implementation)](https://docs.eachlabs.ai/llms-full.txt) | 8524 | switch-case | txt | <code>case "error":</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9560 | prose | txt | <code>…tion below) — except on a dispatch failure at submit, which writes a minimal envelope carrying only `error`, set to the dispatch error text:</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9585 | json-field | txt | <code>"status": "error",</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9620 | json-field | txt | <code>"status": "error",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11422 | json-field | txt | <code>"status": "error",</code> |
| [llms-full.txt (§ /video/mcp/tools)](https://docs.eachlabs.ai/llms-full.txt) | 14483 | enum | txt | <code>"error"</code> |
| [llms-full.txt (§ /video/overview)](https://docs.eachlabs.ai/llms-full.txt) | 14916 | prose | txt | <code>…ion/{id}` until a terminal status (`success`, `error`, or `cancelled`). Successful media jobs return hosted artifact URL(s) in `output`; ana…</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15037 | prose | txt | <code>…us set is `created`, `processing`, `success`, `error`, `cancelled` — a failed prediction reports `error`, never `"failed"`. `created` is the…</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15064 | prose | txt | <code>…which writes a minimal envelope carrying only `error`, so guard for their absence before reading them. The field-by-field envelope with two …</code> |

</details>

<details><summary>active: 31 matches on 20 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/workflows/create-workflow](https://docs.eachlabs.ai/api-reference/workflows/create-workflow.md) | 132 | yaml-field | md | <code>status: active</code> |
| [/api-reference/workflows/create-workflow](https://docs.eachlabs.ai/api-reference/workflows/create-workflow.md) | 152 | yaml-field | md | <code>status: active</code> |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 388 | enum | md | <code>- active</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 478 | enum | md | <code>- active</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 353 | enum | md | <code>- active</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 427 | enum | md | <code>- active</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 396 | enum | md | <code>- active</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 387 | enum | md | <code>- active</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 461 | enum | md | <code>- active</code> |
| [/workflows/endpoints/create-version](https://docs.eachlabs.ai/workflows/endpoints/create-version.md) | 188 | json-field | md | <code>"status": "active",</code> |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | 128 | json-field | md | <code>"status": "active",</code> |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | 147 | json-field | md | <code>"status": "active"</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 61 | json-field | md | <code>"status": "active",</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 77 | json-field | md | <code>"status": "active",</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 92 | json-field | md | <code>"status": "active",</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 76 | json-field | md | <code>"status": "active",</code> |
| [/workflows/endpoints/public-workflows](https://docs.eachlabs.ai/workflows/endpoints/public-workflows.md) | 53 | json-field | md | <code>"status": "active",</code> |
| [/workflows/endpoints/update-workflow](https://docs.eachlabs.ai/workflows/endpoints/update-workflow.md) | 90 | json-field | md | <code>"status": "active",</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 63 | json-field | md | <code>"status": "active",</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 68 | json-field | md | <code>"status": "active"</code> |
| [llms-full.txt (§ /workflows/endpoints/create-version)](https://docs.eachlabs.ai/llms-full.txt) | 16372 | json-field | txt | <code>"status": "active",</code> |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16516 | json-field | txt | <code>"status": "active",</code> |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16535 | json-field | txt | <code>"status": "active"</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16760 | json-field | txt | <code>"status": "active",</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16776 | json-field | txt | <code>"status": "active",</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16791 | json-field | txt | <code>"status": "active",</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17042 | json-field | txt | <code>"status": "active",</code> |
| [llms-full.txt (§ /workflows/endpoints/public-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17162 | json-field | txt | <code>"status": "active",</code> |
| [llms-full.txt (§ /workflows/endpoints/update-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17441 | json-field | txt | <code>"status": "active",</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18371 | json-field | txt | <code>"status": "active",</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18376 | json-field | txt | <code>"status": "active"</code> |

</details>

<details><summary>queued: 21 matches on 16 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/workflows/bulk-trigger-workflow-executions](https://docs.eachlabs.ai/api-reference/workflows/bulk-trigger-workflow-executions.md) | 162 | yaml-field | md | <code>status: queued</code> |
| [/api-reference/workflows/trigger-workflow-execution](https://docs.eachlabs.ai/api-reference/workflows/trigger-workflow-execution.md) | 148 | yaml-field | md | <code>status: queued</code> |
| [/api-reference/workflows/trigger-workflow-execution](https://docs.eachlabs.ai/api-reference/workflows/trigger-workflow-execution.md) | 213 | enum | md | <code>- queued</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 437 | enum | md | <code>- queued</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 444 | yaml-field | md | <code>status: queued</code> |
| [/workflows/concepts/workflow-structure](https://docs.eachlabs.ai/workflows/concepts/workflow-structure.md) | 487 | prose | md | <code>&#124; `status` &#124; Execution status: `running`, `completed`, `failed`, `cancelled`, `queued`, `skipped` &#124;</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 110 | json-field | md | <code>"status": "queued"</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 114 | json-field | md | <code>"status": "queued"</code> |
| [/workflows/endpoints/public-workflows](https://docs.eachlabs.ai/workflows/endpoints/public-workflows.md) | 111 | json-field | md | <code>"status": "queued"</code> |
| [/workflows/endpoints/trigger-workflow](https://docs.eachlabs.ai/workflows/endpoints/trigger-workflow.md) | 97 | json-field | md | <code>"status": "queued"</code> |
| [/workflows/overview](https://docs.eachlabs.ai/workflows/overview.md) | 90 | json-field | md | <code># Run: returns {"execution_id": "...", "status": "queued"}</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 93 | json-field | md | <code>"status": "queued"</code> |
| [llms-full.txt (§ /workflows/concepts/workflow-structure)](https://docs.eachlabs.ai/llms-full.txt) | 16002 | prose | txt | <code>&#124; `status` &#124; Execution status: `running`, `completed`, `failed`, `cancelled`, `queued`, `skipped` &#124;</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16152 | json-field | txt | <code>"status": "queued"</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16156 | json-field | txt | <code>"status": "queued"</code> |
| [llms-full.txt (§ /workflows/endpoints/public-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17220 | json-field | txt | <code>"status": "queued"</code> |
| [llms-full.txt (§ /workflows/endpoints/trigger-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17335 | json-field | txt | <code>"status": "queued"</code> |
| [llms-full.txt (§ /workflows/overview)](https://docs.eachlabs.ai/llms-full.txt) | 17670 | json-field | txt | <code># Run: returns {"execution_id": "...", "status": "queued"}</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18401 | json-field | txt | <code>"status": "queued"</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 119 | json-field | txt | <code>Response: `{"execution_id": "exec-123", "status": "queued"}`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 429 | json-field | txt | <code>Response (202): `{"execution_id": "exec-123", "status": "queued"}`</code> |

</details>

<details><summary>starting: 15 matches on 12 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 9 | prose | md | <code>Prediction statuses are `starting` or `processing` while work is in flight.</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 155 | enum | md | <code>- starting</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 104 | prose | md | <code>&#124; `status` &#124; string &#124; `created`, `starting`, `processing`, `success`, `error`, or `cancelled` &#124;</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 124 | prose | md | <code>&#124; `starting` &#124; Prediction is initializing &#124;</code> |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 19 | prose | md | <code>…i/predictions/get-prediction.md) if you need the full six-state view (`created`, `starting`, `processing`, `success`, `error`, `cancelled`).</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 286 | enum | md | <code>- starting</code> |
| [/video/mcp/tools](https://docs.eachlabs.ai/video/mcp/tools.md) | 2820 | enum | md | <code>"starting",</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 102 | prose | md | <code>…e first status you see; the API never returns `starting`, so do not branch on it. Poll every 3-5 seconds: the platform's own status checks a…</code> |
| [llms-full.txt (§ /api-reference/ai-models-prediction/get-model-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 182 | prose | txt | <code>Prediction statuses are `starting` or `processing` while work is in flight.</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1359 | prose | txt | <code>&#124; `status` &#124; string &#124; `created`, `starting`, `processing`, `success`, `error`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1379 | prose | txt | <code>&#124; `starting` &#124; Prediction is initializing &#124;</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1684 | prose | txt | <code>…/api/predictions/get-prediction) if you need the full six-state view (`created`, `starting`, `processing`, `success`, `error`, `cancelled`).</code> |
| [llms-full.txt (§ /video/mcp/tools)](https://docs.eachlabs.ai/llms-full.txt) | 14481 | enum | txt | <code>"starting",</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15037 | prose | txt | <code>…e first status you see; the API never returns `starting`, so do not branch on it. Poll every 3-5 seconds: the platform's own status checks a…</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 224 | prose | txt | <code>**Prediction statuses:** `starting` → `processing` → `success` &#124; `failed` &#124; `cancelled`</code> |

</details>

<details><summary>running: 15 matches on 10 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/executions/list-workflow-executions](https://docs.eachlabs.ai/api-reference/executions/list-workflow-executions.md) | 151 | yaml-field | md | <code>status: running</code> |
| [/api-reference/executions/list-workflow-executions](https://docs.eachlabs.ai/api-reference/executions/list-workflow-executions.md) | 224 | enum | md | <code>- running</code> |
| [/api-reference/workflows/trigger-workflow-execution](https://docs.eachlabs.ai/api-reference/workflows/trigger-workflow-execution.md) | 11 | prose | md | <code>lifecycle statuses are `running`, `completed`, `failed`, and `cancelled`.</code> |
| [/workflows/concepts/workflow-structure](https://docs.eachlabs.ai/workflows/concepts/workflow-structure.md) | 487 | prose | md | <code>&#124; `status` &#124; Execution status: `running`, `completed`, `failed`, `cancelled`, `queued`, `skipped` &#124;</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 131 | prose | md | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 144 | prose | md | <code>&#124; `running` &#124; Workflow is executing &#124;</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 90 | json-field | md | <code>"status": "running",</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 109 | prose | md | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /api-reference/workflows/trigger-workflow-execution)](https://docs.eachlabs.ai/llms-full.txt) | 368 | prose | txt | <code>lifecycle statuses are `running`, `completed`, `failed`, and `cancelled`.</code> |
| [llms-full.txt (§ /workflows/concepts/workflow-structure)](https://docs.eachlabs.ai/llms-full.txt) | 16002 | prose | txt | <code>&#124; `status` &#124; Execution status: `running`, `completed`, `failed`, `cancelled`, `queued`, `skipped` &#124;</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16677 | prose | txt | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16690 | prose | txt | <code>&#124; `running` &#124; Workflow is executing &#124;</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16937 | json-field | txt | <code>"status": "running",</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16956 | prose | txt | <code>&#124; `status` &#124; string &#124; `running`, `completed`, `failed`, or `cancelled` &#124;</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 472 | prose | txt | <code>**Execution statuses:** `running`, `completed`, `failed`, `cancelled`</code> |

</details>

<details><summary>processing: 14 matches on 10 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 9 | prose | md | <code>Prediction statuses are `starting` or `processing` while work is in flight.</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 156 | enum | md | <code>- processing</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 104 | prose | md | <code>&#124; `status` &#124; string &#124; `created`, `starting`, `processing`, `success`, `error`, or `cancelled` &#124;</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 125 | prose | md | <code>&#124; `processing` &#124; Model is processing the input &#124;</code> |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 19 | prose | md | <code>…i/predictions/get-prediction.md) if you need the full six-state view (`created`, `starting`, `processing`, `success`, `error`, `cancelled`).</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 154 | yaml-field | md | <code>status: processing</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 287 | enum | md | <code>- processing</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 102 | prose | md | <code>The typical flow is `created` → `processing` → **`success`**. The complete status set is `created`, `processing`, `success`, `error`, `cance…</code> |
| [llms-full.txt (§ /api-reference/ai-models-prediction/get-model-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 182 | prose | txt | <code>Prediction statuses are `starting` or `processing` while work is in flight.</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1359 | prose | txt | <code>&#124; `status` &#124; string &#124; `created`, `starting`, `processing`, `success`, `error`, or `cancelled` &#124;</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1380 | prose | txt | <code>&#124; `processing` &#124; Model is processing the input &#124;</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1684 | prose | txt | <code>…/api/predictions/get-prediction) if you need the full six-state view (`created`, `starting`, `processing`, `success`, `error`, `cancelled`).</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15037 | prose | txt | <code>The typical flow is `created` → `processing` → **`success`**. The complete status set is `created`, `processing`, `success`, `error`, `cance…</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 224 | prose | txt | <code>**Prediction statuses:** `starting` → `processing` → `success` &#124; `failed` &#124; `cancelled`</code> |

</details>

<details><summary>SUCCESS: 8 matches on 6 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/webhooks/get-webhook-by-execution-id](https://docs.eachlabs.ai/api-reference/webhooks/get-webhook-by-execution-id.md) | 164 | enum | md | <code>- SUCCESS</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 76 | json-field | md | <code>"status": "SUCCESS",</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 90 | prose | md | <code>&#124; `status` &#124; string &#124; `PENDING`, `SUCCESS`, or `FAILED` &#124;</code> |
| [/api/webhooks/overview](https://docs.eachlabs.ai/api/webhooks/overview.md) | 58 | prose | md | <code>&#124; `SUCCESS` &#124; Delivered successfully (2xx response) &#124;</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1465 | json-field | txt | <code>"status": "SUCCESS",</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1479 | prose | txt | <code>&#124; `status` &#124; string &#124; `PENDING`, `SUCCESS`, or `FAILED` &#124;</code> |
| [llms-full.txt (§ /api/webhooks/overview)](https://docs.eachlabs.ai/llms-full.txt) | 1642 | prose | txt | <code>&#124; `SUCCESS` &#124; Delivered successfully (2xx response) &#124;</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 265 | prose | txt | <code>… retries), roughly 10 seconds apart; all attempts reuse the same signature and timestamp. Delivery statuses: `PENDING`, `SUCCESS`, `FAILED`.</code> |

</details>

<details><summary>FAILED: 8 matches on 6 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/webhooks/get-webhook-by-execution-id](https://docs.eachlabs.ai/api-reference/webhooks/get-webhook-by-execution-id.md) | 165 | enum | md | <code>- FAILED</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 69 | json-field | md | <code>"status": "FAILED",</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 90 | prose | md | <code>&#124; `status` &#124; string &#124; `PENDING`, `SUCCESS`, or `FAILED` &#124;</code> |
| [/api/webhooks/overview](https://docs.eachlabs.ai/api/webhooks/overview.md) | 59 | prose | md | <code>&#124; `FAILED` &#124; Delivery failed (timeout, non-2xx, or connection error) &#124;</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1458 | json-field | txt | <code>"status": "FAILED",</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1479 | prose | txt | <code>&#124; `status` &#124; string &#124; `PENDING`, `SUCCESS`, or `FAILED` &#124;</code> |
| [llms-full.txt (§ /api/webhooks/overview)](https://docs.eachlabs.ai/llms-full.txt) | 1643 | prose | txt | <code>&#124; `FAILED` &#124; Delivery failed (timeout, non-2xx, or connection error) &#124;</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 265 | prose | txt | <code>… retries), roughly 10 seconds apart; all attempts reuse the same signature and timestamp. Delivery statuses: `PENDING`, `SUCCESS`, `FAILED`.</code> |

</details>

<details><summary>succeeded: 8 matches on 2 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 19 | prose | md | <code>…ds use a compact two-value status vocabulary: `succeeded` or `failed`. This differs from the richer lifecycle you see when polling — use [Ge…</code> |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 27 | json-field | md | <code>"status": "succeeded",</code> |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 71 | comparison | md | <code>if payload["status"] == "succeeded":</code> |
| [/api/webhooks/payload-reference](https://docs.eachlabs.ai/api/webhooks/payload-reference.md) | 86 | comparison | md | <code>if (payload.status === "succeeded") {</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1684 | prose | txt | <code>…ds use a compact two-value status vocabulary: `succeeded` or `failed`. This differs from the richer lifecycle you see when polling — use [Ge…</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1692 | json-field | txt | <code>"status": "succeeded",</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1736 | comparison | txt | <code>if payload["status"] == "succeeded":</code> |
| [llms-full.txt (§ /api/webhooks/payload-reference)](https://docs.eachlabs.ai/llms-full.txt) | 1751 | comparison | txt | <code>if (payload.status === "succeeded") {</code> |

</details>

<details><summary>ok: 8 matches on 6 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | 79 | json-field | md | <code>data: {"type":"complete","status":"ok","workflow_id":"wf_abc123"}</code> |
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | 93 | json-field | md | <code>data: {"type":"complete","status":"ok"}</code> |
| [/sense/streaming/event-types](https://docs.eachlabs.ai/sense/streaming/event-types.md) | 227 | json-field | md | <code>"status": "ok",</code> |
| [/sense/workflows](https://docs.eachlabs.ai/sense/workflows.md) | 36 | json-field | md | <code>data: {"type":"complete","status":"ok"}</code> |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | 7662 | json-field | txt | <code>data: {"type":"complete","status":"ok","workflow_id":"wf_abc123"}</code> |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | 7676 | json-field | txt | <code>data: {"type":"complete","status":"ok"}</code> |
| [llms-full.txt (§ /sense/streaming/event-types)](https://docs.eachlabs.ai/llms-full.txt) | 8420 | json-field | txt | <code>"status": "ok",</code> |
| [llms-full.txt (§ /sense/workflows)](https://docs.eachlabs.ai/llms-full.txt) | 8939 | json-field | txt | <code>data: {"type":"complete","status":"ok"}</code> |

</details>

<details><summary>archived: 7 matches on 5 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 389 | enum | md | <code>- archived</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 479 | enum | md | <code>- archived</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 354 | enum | md | <code>- archived</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 428 | enum | md | <code>- archived</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 397 | enum | md | <code>- archived</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 388 | enum | md | <code>- archived</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 462 | enum | md | <code>- archived</code> |

</details>

<details><summary>deleted: 7 matches on 5 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 390 | enum | md | <code>- deleted</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 480 | enum | md | <code>- deleted</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 355 | enum | md | <code>- deleted</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 429 | enum | md | <code>- deleted</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 398 | enum | md | <code>- deleted</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 389 | enum | md | <code>- deleted</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 463 | enum | md | <code>- deleted</code> |

</details>

<details><summary>PENDING: 6 matches on 6 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/webhooks/get-webhook-by-execution-id](https://docs.eachlabs.ai/api-reference/webhooks/get-webhook-by-execution-id.md) | 163 | enum | md | <code>- PENDING</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 90 | prose | md | <code>&#124; `status` &#124; string &#124; `PENDING`, `SUCCESS`, or `FAILED` &#124;</code> |
| [/api/webhooks/overview](https://docs.eachlabs.ai/api/webhooks/overview.md) | 57 | prose | md | <code>&#124; `PENDING` &#124; Delivery is queued &#124;</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1479 | prose | txt | <code>&#124; `status` &#124; string &#124; `PENDING`, `SUCCESS`, or `FAILED` &#124;</code> |
| [llms-full.txt (§ /api/webhooks/overview)](https://docs.eachlabs.ai/llms-full.txt) | 1641 | prose | txt | <code>&#124; `PENDING` &#124; Delivery is queued &#124;</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 265 | prose | txt | <code>… retries), roughly 10 seconds apart; all attempts reuse the same signature and timestamp. Delivery statuses: `PENDING`, `SUCCESS`, `FAILED`.</code> |

</details>

<details><summary>ERROR: 5 matches on 3 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 128 | yaml-field | md | <code>status: ERROR</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 108 | json-field | md | <code>"status": "ERROR",</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 144 | json-field | md | <code>"status": "ERROR",</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9597 | json-field | txt | <code>"status": "ERROR",</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9633 | json-field | txt | <code>"status": "ERROR",</code> |

</details>

<details><summary>complete: 3 matches on 3 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/sense/streaming/implementation](https://docs.eachlabs.ai/sense/streaming/implementation.md) | 80 | switch-case | md | <code>case "complete":</code> |
| [llms-full.txt (§ /sense/streaming/implementation)](https://docs.eachlabs.ai/llms-full.txt) | 8527 | switch-case | txt | <code>case "complete":</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 600 | prose | txt | <code>&#124; Terminal &#124; `complete` &#124; Task finished (`status`: ok/error/clarification_needed, `generations[]`) &#124;</code> |

</details>

<details><summary>created: 3 matches on 3 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 285 | enum | md | <code>- created</code> |
| [/video/mcp/tools](https://docs.eachlabs.ai/video/mcp/tools.md) | 2819 | enum | md | <code>"created",</code> |
| [llms-full.txt (§ /video/mcp/tools)](https://docs.eachlabs.ai/llms-full.txt) | 14480 | enum | txt | <code>"created",</code> |

</details>

<details><summary>private: 3 matches on 3 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 486 | enum | md | <code>- private</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 435 | enum | md | <code>- private</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 469 | enum | md | <code>- private</code> |

</details>

<details><summary>unlisted: 3 matches on 3 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 487 | enum | md | <code>- unlisted</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 436 | enum | md | <code>- unlisted</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 470 | enum | md | <code>- unlisted</code> |

</details>

<details><summary>public: 3 matches on 3 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 488 | enum | md | <code>- public</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 437 | enum | md | <code>- public</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 471 | enum | md | <code>- public</code> |

</details>

### Base URLs

| Variant | Pages | Matches | of which in code | of which from HTML |
|---|---:|---:|---:|---:|
| <code>https://api.eachlabs.ai/v1</code> | 94 | 354 | 326 | 0 |
| <code>https://eachsense-agent.core.eachlabs.run/v1</code> | 23 | 71 | 69 | 0 |
| <code>https://cdn-us.eachlabs.ai</code> | 16 | 59 | 59 | 0 |
| <code>https://mcp.eachlabs.ai</code> | 15 | 53 | 18 | 0 |
| <code>https://api.eachlabs.ai</code> | 35 | 45 | 26 | 0 |
| <code>https://eachsense-agent.core.eachlabs.run</code> | 13 | 32 | 26 | 0 |
| <code>https://storage.eachlabs.ai</code> | 8 | 18 | 18 | 0 |
| <code>https://eachlabs-storage.s3.amazonaws.com</code> | 3 | 4 | 4 | 0 |

<details><summary>https://api.eachlabs.ai/v1: 354 matches on 94 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 119 | code | md | <code>https://api.eachlabs.ai/v1/prediction/abc123-def456-ghi789/cancel</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 120 | code | md | <code>get: https://api.eachlabs.ai/v1/prediction/abc123-def456-ghi789</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 212 | code | md | <code>https://api.eachlabs.ai/v1/prediction/abc123-def456-ghi789/cancel</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 217 | code | md | <code>example: https://api.eachlabs.ai/v1/prediction/abc123-def456-ghi789</code> |
| [/api-reference/openai-compatibility/create-chat-completion](https://docs.eachlabs.ai/api-reference/openai-compatibility/create-chat-completion.md) | 9 | prose | md | <code>`https://api.eachlabs.ai/v1`.</code> |
| [/api-reference/openai-compatibility/create-chat-completion](https://docs.eachlabs.ai/api-reference/openai-compatibility/create-chat-completion.md) | 91 | code | md | <code>`https://api.eachlabs.ai/v1`.</code> |
| [/api/billing/get-balance](https://docs.eachlabs.ai/api/billing/get-balance.md) | 12 | code | md | <code>GET https://api.eachlabs.ai/v1/billing/balance</code> |
| [/api/billing/get-balance](https://docs.eachlabs.ai/api/billing/get-balance.md) | 37 | code | md | <code>curl https://api.eachlabs.ai/v1/billing/balance \</code> |
| [/api/billing/get-balance](https://docs.eachlabs.ai/api/billing/get-balance.md) | 45 | code | md | <code>"https://api.eachlabs.ai/v1/billing/balance",</code> |
| [/api/billing/get-balance](https://docs.eachlabs.ai/api/billing/get-balance.md) | 57 | code | md | <code>"https://api.eachlabs.ai/v1/billing/balance",</code> |
| [/api/billing/get-usage](https://docs.eachlabs.ai/api/billing/get-usage.md) | 12 | code | md | <code>GET https://api.eachlabs.ai/v1/usage</code> |
| [/api/billing/get-usage](https://docs.eachlabs.ai/api/billing/get-usage.md) | 45 | code | md | <code>curl -G https://api.eachlabs.ai/v1/usage \</code> |
| [/api/billing/get-usage](https://docs.eachlabs.ai/api/billing/get-usage.md) | 57 | code | md | <code>"https://api.eachlabs.ai/v1/usage",</code> |
| [/api/billing/get-usage](https://docs.eachlabs.ai/api/billing/get-usage.md) | 70 | code | md | <code>const response = await fetch(`https://api.eachlabs.ai/v1/usage?${params}`, {</code> |
| [/api/models/get-model](https://docs.eachlabs.ai/api/models/get-model.md) | 12 | code | md | <code>GET https://api.eachlabs.ai/v1/models/{slug}</code> |
| [/api/models/get-model](https://docs.eachlabs.ai/api/models/get-model.md) | 28 | code | md | <code>curl "https://api.eachlabs.ai/v1/models/flux-1-1-pro" \</code> |
| [/api/models/get-model](https://docs.eachlabs.ai/api/models/get-model.md) | 36 | code | md | <code>"https://api.eachlabs.ai/v1/models/flux-1-1-pro",</code> |
| [/api/models/get-model](https://docs.eachlabs.ai/api/models/get-model.md) | 47 | code | md | <code>"https://api.eachlabs.ai/v1/models/flux-1-1-pro",</code> |
| [/api/models/list-models](https://docs.eachlabs.ai/api/models/list-models.md) | 12 | code | md | <code>GET https://api.eachlabs.ai/v1/models</code> |
| [/api/models/list-models](https://docs.eachlabs.ai/api/models/list-models.md) | 30 | code | md | <code>curl "https://api.eachlabs.ai/v1/models?name=flux&amp;limit=10"</code> |
| [/api/models/list-models](https://docs.eachlabs.ai/api/models/list-models.md) | 37 | code | md | <code>"https://api.eachlabs.ai/v1/models",</code> |
| [/api/models/list-models](https://docs.eachlabs.ai/api/models/list-models.md) | 48 | code | md | <code>"https://api.eachlabs.ai/v1/models?name=flux&amp;limit=10"</code> |
| [/api/nsfw-content](https://docs.eachlabs.ai/api/nsfw-content.md) | 22 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/prediction \</code> |
| [/api/nsfw-content](https://docs.eachlabs.ai/api/nsfw-content.md) | 40 | code | md | <code>"https://api.eachlabs.ai/v1/prediction",</code> |
| [/api/nsfw-content](https://docs.eachlabs.ai/api/nsfw-content.md) | 55 | code | md | <code>const response = await fetch("https://api.eachlabs.ai/v1/prediction", {</code> |
| [/api/overview](https://docs.eachlabs.ai/api/overview.md) | 52 | code | md | <code>curl https://api.eachlabs.ai/v1/models/flux-1-1-pro \</code> |
| [/api/predictions/create-prediction](https://docs.eachlabs.ai/api/predictions/create-prediction.md) | 12 | code | md | <code>POST https://api.eachlabs.ai/v1/prediction</code> |
| [/api/predictions/create-prediction](https://docs.eachlabs.ai/api/predictions/create-prediction.md) | 66 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/prediction \</code> |
| [/api/predictions/create-prediction](https://docs.eachlabs.ai/api/predictions/create-prediction.md) | 86 | code | md | <code>"https://api.eachlabs.ai/v1/prediction",</code> |
| [/api/predictions/create-prediction](https://docs.eachlabs.ai/api/predictions/create-prediction.md) | 107 | code | md | <code>const response = await fetch("https://api.eachlabs.ai/v1/prediction", {</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 12 | code | md | <code>GET https://api.eachlabs.ai/v1/prediction/{id}</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 24 | code | md | <code>curl https://api.eachlabs.ai/v1/prediction/abc123-def456-ghi789 \</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 36 | code | md | <code>f"https://api.eachlabs.ai/v1/prediction/{prediction_id}",</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 57 | code | md | <code>`https://api.eachlabs.ai/v1/prediction/${predictionId}`,</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 92 | code | md | <code>"cancel": "https://api.eachlabs.ai/v1/prediction/abc123-def456-ghi789/cancel",</code> |
| [/api/predictions/get-prediction](https://docs.eachlabs.ai/api/predictions/get-prediction.md) | 93 | code | md | <code>"get": "https://api.eachlabs.ai/v1/prediction/abc123-def456-ghi789"</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 12 | code | md | <code>GET https://api.eachlabs.ai/v1/webhooks/{execution_id}</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 24 | code | md | <code>curl https://api.eachlabs.ai/v1/webhooks/abc123-def456-ghi789 \</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 32 | code | md | <code>"https://api.eachlabs.ai/v1/webhooks/abc123-def456-ghi789",</code> |
| [/api/webhooks/get-webhook](https://docs.eachlabs.ai/api/webhooks/get-webhook.md) | 44 | code | md | <code>"https://api.eachlabs.ai/v1/webhooks/abc123-def456-ghi789",</code> |
| [/api/webhooks/list-webhooks](https://docs.eachlabs.ai/api/webhooks/list-webhooks.md) | 12 | code | md | <code>GET https://api.eachlabs.ai/v1/webhooks</code> |
| [/api/webhooks/list-webhooks](https://docs.eachlabs.ai/api/webhooks/list-webhooks.md) | 25 | code | md | <code>curl "https://api.eachlabs.ai/v1/webhooks?limit=10" \</code> |
| [/api/webhooks/list-webhooks](https://docs.eachlabs.ai/api/webhooks/list-webhooks.md) | 33 | code | md | <code>"https://api.eachlabs.ai/v1/webhooks",</code> |
| [/api/webhooks/list-webhooks](https://docs.eachlabs.ai/api/webhooks/list-webhooks.md) | 45 | code | md | <code>"https://api.eachlabs.ai/v1/webhooks?limit=10",</code> |
| [/api/webhooks/overview](https://docs.eachlabs.ai/api/webhooks/overview.md) | 34 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/prediction \</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 14 | code | md | <code>curl https://api.eachlabs.ai/v1/models \</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 34 | code | md | <code>curl https://api.eachlabs.ai/v1/models \</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 42 | code | md | <code>response = requests.get("https://api.eachlabs.ai/v1/models", headers=headers)</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 46 | code | md | <code>const response = await fetch("https://api.eachlabs.ai/v1/models", {</code> |
| [/changelog](https://docs.eachlabs.ai/changelog.md) | 418 | prose | md | <code>* `GET https://api.eachlabs.ai/v1/workflows` returns the workflows in your</code> |
| [/changelog](https://docs.eachlabs.ai/changelog.md) | 437 | prose | md | <code>`https://api.eachlabs.ai/v1`, including get workflow, update workflow, and</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 44 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/prediction \</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 61 | code | md | <code>"https://api.eachlabs.ai/v1/prediction",</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 77 | code | md | <code>const response = await fetch("https://api.eachlabs.ai/v1/prediction", {</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 121 | prose | md | <code>&#124; LLM Router &#124; `https://api.eachlabs.ai/v1` &#124; REST + SSE &#124;</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 14 | code | md | <code>https://api.eachlabs.ai/v1</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 46 | code | md | <code>base_url="https://api.eachlabs.ai/v1",</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 60 | code | md | <code>curl https://api.eachlabs.ai/v1/audio/transcriptions \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 72 | code | md | <code>curl https://api.eachlabs.ai/v1/audio/transcriptions \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 112 | code | md | <code>curl --no-buffer https://api.eachlabs.ai/v1/audio/speech \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 133 | code | md | <code>base_url="https://api.eachlabs.ai/v1",</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 147 | code | md | <code>curl --no-buffer https://api.eachlabs.ai/v1/audio/speech \</code> |
| [/llm-router/audio](https://docs.eachlabs.ai/llm-router/audio.md) | 177 | code | md | <code>curl https://api.eachlabs.ai/v1/audio/transcriptions \</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 15 | code | md | <code>https://api.eachlabs.ai/v1</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 41 | code | md | <code>curl https://api.eachlabs.ai/v1/decisions/models \</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 62 | code | md | <code>POST https://api.eachlabs.ai/v1/decisions</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 171 | code | md | <code>curl https://api.eachlabs.ai/v1/decisions \</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 204 | code | md | <code>"https://api.eachlabs.ai/v1/decisions",</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 294 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/prediction \</code> |
| [/llm-router/decisions](https://docs.eachlabs.ai/llm-router/decisions.md) | 317 | code | md | <code>"https://api.eachlabs.ai/v1/prediction",</code> |
| [/llm-router/overview](https://docs.eachlabs.ai/llm-router/overview.md) | 12 | code | md | <code>https://api.eachlabs.ai/v1</code> |
| [/llm-router/overview](https://docs.eachlabs.ai/llm-router/overview.md) | 72 | prose | md | <code>Make an OpenAI-compatible API call to `https://api.eachlabs.ai/v1` with your each::labs API key. That's it.</code> |
| [/llm-router/quickstart](https://docs.eachlabs.ai/llm-router/quickstart.md) | 28 | code | md | <code>base_url="https://api.eachlabs.ai/v1"</code> |
| [/llm-router/quickstart](https://docs.eachlabs.ai/llm-router/quickstart.md) | 37 | code | md | <code>baseURL: "https://api.eachlabs.ai/v1",</code> |
| [/models/overview](https://docs.eachlabs.ai/models/overview.md) | 80 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/prediction \</code> |
| [/safety-identifier](https://docs.eachlabs.ai/safety-identifier.md) | 214 | code | md | <code>"https://api.eachlabs.ai/v1/prediction",</code> |
| [/safety-identifier](https://docs.eachlabs.ai/safety-identifier.md) | 236 | code | md | <code>const response = await fetch("https://api.eachlabs.ai/v1/prediction", {</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 174 | code | md | <code>const BASE = "https://api.eachlabs.ai/v1";</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 217 | code | md | <code>const BASE = "https://api.eachlabs.ai/v1";</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 157 | code | md | <code>BASE = "https://api.eachlabs.ai/v1"</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 199 | code | md | <code>BASE = "https://api.eachlabs.ai/v1"</code> |
| [/storage/delete-file](https://docs.eachlabs.ai/storage/delete-file.md) | 18 | code | md | <code>DELETE https://api.eachlabs.ai/v1/files/{id}</code> |
| [/storage/delete-file](https://docs.eachlabs.ai/storage/delete-file.md) | 30 | code | md | <code>curl -X DELETE https://api.eachlabs.ai/v1/files/[redacted] \</code> |
| [/storage/delete-file](https://docs.eachlabs.ai/storage/delete-file.md) | 38 | code | md | <code>"https://api.eachlabs.ai/v1/files/[redacted]",</code> |
| [/storage/delete-file](https://docs.eachlabs.ai/storage/delete-file.md) | 46 | code | md | <code>"https://api.eachlabs.ai/v1/files/[redacted]",</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 28 | code | md | <code>POST https://api.eachlabs.ai/v1/upload/presign</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 42 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/upload/presign \</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 55 | code | md | <code>"https://api.eachlabs.ai/v1/upload/presign",</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 70 | code | md | <code>const resp = await fetch("https://api.eachlabs.ai/v1/upload/presign", {</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 93 | code | md | <code>https://api.eachlabs.ai/v1/prediction/[redacted]/cancel</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 95 | code | md | <code>https://api.eachlabs.ai/v1/prediction/[redacted]</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 133 | code | md | <code>https://api.eachlabs.ai/v1/prediction/[redacted]/cancel</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 135 | code | md | <code>https://api.eachlabs.ai/v1/prediction/[redacted]</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 157 | code | md | <code>https://api.eachlabs.ai/v1/prediction/[redacted]/cancel</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 159 | code | md | <code>https://api.eachlabs.ai/v1/prediction/[redacted]</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 184 | code | md | <code>https://api.eachlabs.ai/v1/prediction/[redacted]/cancel</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 186 | code | md | <code>https://api.eachlabs.ai/v1/prediction/[redacted]</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 113 | code | md | <code>"cancel": "https://api.eachlabs.ai/v1/prediction/[redacted]/cancel",</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 114 | code | md | <code>"get": "https://api.eachlabs.ai/v1/prediction/[redacted]"</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 149 | code | md | <code>"cancel": "https://api.eachlabs.ai/v1/prediction/[redacted]/cancel",</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 150 | code | md | <code>"get": "https://api.eachlabs.ai/v1/prediction/[redacted]"</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 214 | prose | md | <code>Cancel with `POST https://api.eachlabs.ai/v1/prediction/{id}/cancel` (`Authorization: Bearer` header) — the exact URL is returned on every p…</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 17 | prose | md | <code>…pability job is submitted the same way: `POST https://api.eachlabs.ai/v1/prediction` with header `Authorization: Bearer YOUR_API_KEY`, body …</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 36 | code | md | <code>curl -X POST "https://api.eachlabs.ai/v1/prediction" \</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 54 | code | md | <code>"https://api.eachlabs.ai/v1/prediction",</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 70 | code | md | <code>const resp = await fetch("https://api.eachlabs.ai/v1/prediction", {</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 98 | code | md | <code>curl "https://api.eachlabs.ai/v1/prediction/PREDICTION_ID" \</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 117 | code | md | <code>"get": "https://api.eachlabs.ai/v1/prediction/1f0fdf4d-...",</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 118 | code | md | <code>"cancel": "https://api.eachlabs.ai/v1/prediction/1f0fdf4d-.../cancel"</code> |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 64 | code | md | <code>https://api.eachlabs.ai/v1/workflows/executions/{executionID}`)</code> |
| [/workflows-api-reference/public-workflows/get-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/get-public-workflow-version.md) | 261 | code | md | <code>- url: https://api.eachlabs.ai/v1</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 67 | code | md | <code>https://api.eachlabs.ai/v1/workflows/executions/{executionID}`)</code> |
| [/workflows-api-reference/public-workflows/trigger-public-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/public-workflows/trigger-public-workflow-version.md) | 264 | code | md | <code>- url: https://api.eachlabs.ai/v1</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 65 | code | md | <code>https://api.eachlabs.ai/v1/workflows/executions/{executionID}`)</code> |
| [/workflows-api-reference/workflows/create-or-update-workflow-version](https://docs.eachlabs.ai/workflows-api-reference/workflows/create-or-update-workflow-version.md) | 262 | code | md | <code>- url: https://api.eachlabs.ai/v1</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 59 | code | md | <code>https://api.eachlabs.ai/v1/workflows/executions/{executionID}`)</code> |
| [/workflows-api-reference/workflows/get-workflow-details](https://docs.eachlabs.ai/workflows-api-reference/workflows/get-workflow-details.md) | 256 | code | md | <code>- url: https://api.eachlabs.ai/v1</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 59 | code | md | <code>https://api.eachlabs.ai/v1/workflows/executions/{executionID}`)</code> |
| [/workflows-api-reference/workflows/list-workflows](https://docs.eachlabs.ai/workflows-api-reference/workflows/list-workflows.md) | 256 | code | md | <code>- url: https://api.eachlabs.ai/v1</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 61 | code | md | <code>https://api.eachlabs.ai/v1/workflows/executions/{executionID}`)</code> |
| [/workflows-api-reference/workflows/update-workflow](https://docs.eachlabs.ai/workflows-api-reference/workflows/update-workflow.md) | 258 | code | md | <code>- url: https://api.eachlabs.ai/v1</code> |
| [/workflows/concepts/versioning](https://docs.eachlabs.ai/workflows/concepts/versioning.md) | 46 | code | md | <code>curl -X PUT https://api.eachlabs.ai/v1/workflows/WF_ID/versions/v1 \</code> |
| [/workflows/concepts/versioning](https://docs.eachlabs.ai/workflows/concepts/versioning.md) | 63 | code | md | <code>curl -X PUT https://api.eachlabs.ai/v1/workflows/WF_ID/versions/v2 \</code> |
| [/workflows/concepts/versioning](https://docs.eachlabs.ai/workflows/concepts/versioning.md) | 82 | code | md | <code>POST https://api.eachlabs.ai/v1/workflows/trigger/{workflowID}/{versionID}</code> |
| [/workflows/concepts/versioning](https://docs.eachlabs.ai/workflows/concepts/versioning.md) | 85 | prose | md | <code>For example, trigger `v1` with `POST https://api.eachlabs.ai/v1/workflows/trigger/WF_ID/v1`.</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 12 | code | md | <code>POST https://api.eachlabs.ai/v1/workflows/bulk-trigger/{workflowID}/{versionID}</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 38 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/bulk-trigger/WF_ID/v1 \</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 56 | code | md | <code>"https://api.eachlabs.ai/v1/workflows/bulk-trigger/WF_ID/v1",</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 79 | code | md | <code>"https://api.eachlabs.ai/v1/workflows/bulk-trigger/WF_ID/v1",</code> |
| [/workflows/endpoints/bulk-trigger](https://docs.eachlabs.ai/workflows/endpoints/bulk-trigger.md) | 133 | code | md | <code>curl "https://api.eachlabs.ai/v1/workflows/WF_ID/executions?bulk_id=[redacted]" \</code> |
| [/workflows/endpoints/create-version](https://docs.eachlabs.ai/workflows/endpoints/create-version.md) | 12 | code | md | <code>PUT https://api.eachlabs.ai/v1/workflows/{workflowID}/versions/{versionID}</code> |
| [/workflows/endpoints/create-version](https://docs.eachlabs.ai/workflows/endpoints/create-version.md) | 51 | code | md | <code>curl -X PUT https://api.eachlabs.ai/v1/workflows/WF_ID/versions/v2 \</code> |
| [/workflows/endpoints/create-version](https://docs.eachlabs.ai/workflows/endpoints/create-version.md) | 126 | code | md | <code>"https://api.eachlabs.ai/v1/workflows/WF_ID/versions/v2",</code> |
| [/workflows/endpoints/create-version](https://docs.eachlabs.ai/workflows/endpoints/create-version.md) | 166 | code | md | <code>const response = await fetch("https://api.eachlabs.ai/v1/workflows/WF_ID/versions/v2", {</code> |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | 12 | code | md | <code>POST https://api.eachlabs.ai/v1/workflows</code> |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | 37 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/workflows \</code> |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | 64 | code | md | <code>"https://api.eachlabs.ai/v1/workflows",</code> |
| [/workflows/endpoints/create-workflow](https://docs.eachlabs.ai/workflows/endpoints/create-workflow.md) | 89 | code | md | <code>const response = await fetch("https://api.eachlabs.ai/v1/workflows", {</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 12 | code | md | <code>GET https://api.eachlabs.ai/v1/workflows/executions/{executionID}</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 24 | code | md | <code>curl https://api.eachlabs.ai/v1/workflows/executions/EXEC_ID \</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 36 | code | md | <code>f"https://api.eachlabs.ai/v1/workflows/executions/{execution_id}",</code> |
| [/workflows/endpoints/get-execution](https://docs.eachlabs.ai/workflows/endpoints/get-execution.md) | 59 | code | md | <code>`https://api.eachlabs.ai/v1/workflows/executions/${executionId}`,</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 12 | code | md | <code>GET https://api.eachlabs.ai/v1/workflows/{workflowID}</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 26 | code | md | <code>curl https://api.eachlabs.ai/v1/workflows/[redacted] \</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 34 | code | md | <code>"https://api.eachlabs.ai/v1/workflows/text-to-image-generator",</code> |
| [/workflows/endpoints/get-workflow](https://docs.eachlabs.ai/workflows/endpoints/get-workflow.md) | 44 | code | md | <code>"https://api.eachlabs.ai/v1/workflows/text-to-image-generator",</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 12 | code | md | <code>GET https://api.eachlabs.ai/v1/workflows/{workflowID}/executions</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 33 | code | md | <code>curl "https://api.eachlabs.ai/v1/workflows/WF_ID/executions?limit=10" \</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 37 | code | md | <code>curl "https://api.eachlabs.ai/v1/workflows/WF_ID/executions?bulk_id=BULK_ID" \</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 45 | code | md | <code>"https://api.eachlabs.ai/v1/workflows/WF_ID/executions",</code> |
| [/workflows/endpoints/list-executions](https://docs.eachlabs.ai/workflows/endpoints/list-executions.md) | 58 | code | md | <code>"https://api.eachlabs.ai/v1/workflows/WF_ID/executions?limit=10",</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 12 | code | md | <code>GET https://api.eachlabs.ai/v1/workflows</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 36 | code | md | <code>curl "https://api.eachlabs.ai/v1/workflows?limit=20&amp;category=image-generation" \</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 44 | code | md | <code>"https://api.eachlabs.ai/v1/workflows",</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 57 | code | md | <code>`https://api.eachlabs.ai/v1/workflows?${params}`,</code> |
| [/workflows/endpoints/list-workflows](https://docs.eachlabs.ai/workflows/endpoints/list-workflows.md) | 130 | code | md | <code>"https://api.eachlabs.ai/v1/workflows",</code> |
| [/workflows/endpoints/public-workflows](https://docs.eachlabs.ai/workflows/endpoints/public-workflows.md) | 12 | code | md | <code>GET https://api.eachlabs.ai/v1/public/@{nickname}/workflows/{slug}/versions/{versionID}</code> |
| [/workflows/endpoints/public-workflows](https://docs.eachlabs.ai/workflows/endpoints/public-workflows.md) | 28 | code | md | <code>curl https://api.eachlabs.ai/v1/public/@acme-corp/workflows/my-generator/versions/v1</code> |
| [/workflows/endpoints/public-workflows](https://docs.eachlabs.ai/workflows/endpoints/public-workflows.md) | 35 | code | md | <code>"https://api.eachlabs.ai/v1/public/@acme-corp/workflows/my-generator/versions/v1"</code> |
| [/workflows/endpoints/public-workflows](https://docs.eachlabs.ai/workflows/endpoints/public-workflows.md) | 69 | code | md | <code>POST https://api.eachlabs.ai/v1/public/@{nickname}/workflows/{slug}/versions/{versionID}/trigger</code> |
| [/workflows/endpoints/public-workflows](https://docs.eachlabs.ai/workflows/endpoints/public-workflows.md) | 95 | code | md | <code>curl -X POST "https://api.eachlabs.ai/v1/public/@acme-corp/workflows/my-generator/versions/v1/trigger" \</code> |
| [/workflows/endpoints/trigger-workflow](https://docs.eachlabs.ai/workflows/endpoints/trigger-workflow.md) | 12 | code | md | <code>POST https://api.eachlabs.ai/v1/workflows/trigger/{workflowID}/{versionID}</code> |
| [/workflows/endpoints/trigger-workflow](https://docs.eachlabs.ai/workflows/endpoints/trigger-workflow.md) | 38 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/trigger/WF_ID/v1 \</code> |
| [/workflows/endpoints/trigger-workflow](https://docs.eachlabs.ai/workflows/endpoints/trigger-workflow.md) | 54 | code | md | <code>"https://api.eachlabs.ai/v1/workflows/trigger/WF_ID/v1",</code> |
| [/workflows/endpoints/trigger-workflow](https://docs.eachlabs.ai/workflows/endpoints/trigger-workflow.md) | 72 | code | md | <code>"https://api.eachlabs.ai/v1/workflows/trigger/WF_ID/v1",</code> |
| [/workflows/endpoints/update-workflow](https://docs.eachlabs.ai/workflows/endpoints/update-workflow.md) | 12 | code | md | <code>PUT https://api.eachlabs.ai/v1/workflows/{workflowID}</code> |
| [/workflows/endpoints/update-workflow](https://docs.eachlabs.ai/workflows/endpoints/update-workflow.md) | 40 | code | md | <code>curl -X PUT https://api.eachlabs.ai/v1/workflows/WF_ID \</code> |
| [/workflows/endpoints/update-workflow](https://docs.eachlabs.ai/workflows/endpoints/update-workflow.md) | 52 | code | md | <code>"https://api.eachlabs.ai/v1/workflows/WF_ID",</code> |
| [/workflows/endpoints/update-workflow](https://docs.eachlabs.ai/workflows/endpoints/update-workflow.md) | 64 | code | md | <code>"https://api.eachlabs.ai/v1/workflows/WF_ID",</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 31 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/bulk-trigger/WF_ID/v1 \</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 47 | code | md | <code>curl "https://api.eachlabs.ai/v1/workflows/WF_ID/executions?bulk_id=BULK_ID" \</code> |
| [/workflows/examples](https://docs.eachlabs.ai/workflows/examples.md) | 61 | code | md | <code>BASE_URL = "https://api.eachlabs.ai/v1"</code> |
| [/workflows/overview](https://docs.eachlabs.ai/workflows/overview.md) | 86 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/workflows \</code> |
| [/workflows/overview](https://docs.eachlabs.ai/workflows/overview.md) | 91 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/trigger/$WORKFLOW_ID/v1 \</code> |
| [/workflows/overview](https://docs.eachlabs.ai/workflows/overview.md) | 96 | code | md | <code>curl https://api.eachlabs.ai/v1/workflows/executions/$EXECUTION_ID \</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 15 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/workflows \</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 77 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/trigger/[redacted]/v1 \</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 102 | code | md | <code>curl https://api.eachlabs.ai/v1/workflows/executions/[redacted] \</code> |
| [/workflows/webhooks](https://docs.eachlabs.ai/workflows/webhooks.md) | 18 | code | md | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/trigger/WF_ID/v1 \</code> |
| [llms-full.txt (§ /api-reference/openai-compatibility/create-chat-completion)](https://docs.eachlabs.ai/llms-full.txt) | 274 | prose | txt | <code>`https://api.eachlabs.ai/v1`.</code> |
| [llms-full.txt (§ /api/billing/get-balance)](https://docs.eachlabs.ai/llms-full.txt) | 380 | code | txt | <code>GET https://api.eachlabs.ai/v1/billing/balance</code> |
| [llms-full.txt (§ /api/billing/get-balance)](https://docs.eachlabs.ai/llms-full.txt) | 405 | code | txt | <code>curl https://api.eachlabs.ai/v1/billing/balance \</code> |
| [llms-full.txt (§ /api/billing/get-balance)](https://docs.eachlabs.ai/llms-full.txt) | 413 | code | txt | <code>"https://api.eachlabs.ai/v1/billing/balance",</code> |
| [llms-full.txt (§ /api/billing/get-balance)](https://docs.eachlabs.ai/llms-full.txt) | 425 | code | txt | <code>"https://api.eachlabs.ai/v1/billing/balance",</code> |
| [llms-full.txt (§ /api/billing/get-usage)](https://docs.eachlabs.ai/llms-full.txt) | 500 | code | txt | <code>GET https://api.eachlabs.ai/v1/usage</code> |
| [llms-full.txt (§ /api/billing/get-usage)](https://docs.eachlabs.ai/llms-full.txt) | 533 | code | txt | <code>curl -G https://api.eachlabs.ai/v1/usage \</code> |
| [llms-full.txt (§ /api/billing/get-usage)](https://docs.eachlabs.ai/llms-full.txt) | 545 | code | txt | <code>"https://api.eachlabs.ai/v1/usage",</code> |
| [llms-full.txt (§ /api/billing/get-usage)](https://docs.eachlabs.ai/llms-full.txt) | 558 | code | txt | <code>const response = await fetch(`https://api.eachlabs.ai/v1/usage?${params}`, {</code> |
| [llms-full.txt (§ /api/models/get-model)](https://docs.eachlabs.ai/llms-full.txt) | 653 | code | txt | <code>GET https://api.eachlabs.ai/v1/models/{slug}</code> |
| [llms-full.txt (§ /api/models/get-model)](https://docs.eachlabs.ai/llms-full.txt) | 669 | code | txt | <code>curl "https://api.eachlabs.ai/v1/models/flux-1-1-pro" \</code> |
| [llms-full.txt (§ /api/models/get-model)](https://docs.eachlabs.ai/llms-full.txt) | 677 | code | txt | <code>"https://api.eachlabs.ai/v1/models/flux-1-1-pro",</code> |
| [llms-full.txt (§ /api/models/get-model)](https://docs.eachlabs.ai/llms-full.txt) | 688 | code | txt | <code>"https://api.eachlabs.ai/v1/models/flux-1-1-pro",</code> |
| [llms-full.txt (§ /api/models/list-models)](https://docs.eachlabs.ai/llms-full.txt) | 834 | code | txt | <code>GET https://api.eachlabs.ai/v1/models</code> |
| [llms-full.txt (§ /api/models/list-models)](https://docs.eachlabs.ai/llms-full.txt) | 852 | code | txt | <code>curl "https://api.eachlabs.ai/v1/models?name=flux&amp;limit=10"</code> |
| [llms-full.txt (§ /api/models/list-models)](https://docs.eachlabs.ai/llms-full.txt) | 859 | code | txt | <code>"https://api.eachlabs.ai/v1/models",</code> |
| [llms-full.txt (§ /api/models/list-models)](https://docs.eachlabs.ai/llms-full.txt) | 870 | code | txt | <code>"https://api.eachlabs.ai/v1/models?name=flux&amp;limit=10"</code> |
| [llms-full.txt (§ /api/nsfw-content)](https://docs.eachlabs.ai/llms-full.txt) | 945 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/prediction \</code> |
| [llms-full.txt (§ /api/nsfw-content)](https://docs.eachlabs.ai/llms-full.txt) | 963 | code | txt | <code>"https://api.eachlabs.ai/v1/prediction",</code> |
| [llms-full.txt (§ /api/nsfw-content)](https://docs.eachlabs.ai/llms-full.txt) | 978 | code | txt | <code>const response = await fetch("https://api.eachlabs.ai/v1/prediction", {</code> |
| [llms-full.txt (§ /api/overview)](https://docs.eachlabs.ai/llms-full.txt) | 1084 | code | txt | <code>curl https://api.eachlabs.ai/v1/models/flux-1-1-pro \</code> |
| [llms-full.txt (§ /api/predictions/create-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1103 | code | txt | <code>POST https://api.eachlabs.ai/v1/prediction</code> |
| [llms-full.txt (§ /api/predictions/create-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1157 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/prediction \</code> |
| [llms-full.txt (§ /api/predictions/create-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1177 | code | txt | <code>"https://api.eachlabs.ai/v1/prediction",</code> |
| [llms-full.txt (§ /api/predictions/create-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1198 | code | txt | <code>const response = await fetch("https://api.eachlabs.ai/v1/prediction", {</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1267 | code | txt | <code>GET https://api.eachlabs.ai/v1/prediction/{id}</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1279 | code | txt | <code>curl https://api.eachlabs.ai/v1/prediction/abc123-def456-ghi789 \</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1291 | code | txt | <code>f"https://api.eachlabs.ai/v1/prediction/{prediction_id}",</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1312 | code | txt | <code>`https://api.eachlabs.ai/v1/prediction/${predictionId}`,</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1347 | code | txt | <code>"cancel": "https://api.eachlabs.ai/v1/prediction/abc123-def456-ghi789/cancel",</code> |
| [llms-full.txt (§ /api/predictions/get-prediction)](https://docs.eachlabs.ai/llms-full.txt) | 1348 | code | txt | <code>"get": "https://api.eachlabs.ai/v1/prediction/abc123-def456-ghi789"</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1401 | code | txt | <code>GET https://api.eachlabs.ai/v1/webhooks/{execution_id}</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1413 | code | txt | <code>curl https://api.eachlabs.ai/v1/webhooks/abc123-def456-ghi789 \</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1421 | code | txt | <code>"https://api.eachlabs.ai/v1/webhooks/abc123-def456-ghi789",</code> |
| [llms-full.txt (§ /api/webhooks/get-webhook)](https://docs.eachlabs.ai/llms-full.txt) | 1433 | code | txt | <code>"https://api.eachlabs.ai/v1/webhooks/abc123-def456-ghi789",</code> |
| [llms-full.txt (§ /api/webhooks/list-webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 1502 | code | txt | <code>GET https://api.eachlabs.ai/v1/webhooks</code> |
| [llms-full.txt (§ /api/webhooks/list-webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 1515 | code | txt | <code>curl "https://api.eachlabs.ai/v1/webhooks?limit=10" \</code> |
| [llms-full.txt (§ /api/webhooks/list-webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 1523 | code | txt | <code>"https://api.eachlabs.ai/v1/webhooks",</code> |
| [llms-full.txt (§ /api/webhooks/list-webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 1535 | code | txt | <code>"https://api.eachlabs.ai/v1/webhooks?limit=10",</code> |
| [llms-full.txt (§ /api/webhooks/overview)](https://docs.eachlabs.ai/llms-full.txt) | 1618 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/prediction \</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2002 | code | txt | <code>curl https://api.eachlabs.ai/v1/models \</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2022 | code | txt | <code>curl https://api.eachlabs.ai/v1/models \</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2030 | code | txt | <code>response = requests.get("https://api.eachlabs.ai/v1/models", headers=headers)</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2034 | code | txt | <code>const response = await fetch("https://api.eachlabs.ai/v1/models", {</code> |
| [llms-full.txt (§ /changelog)](https://docs.eachlabs.ai/llms-full.txt) | 2497 | prose | txt | <code>* `GET https://api.eachlabs.ai/v1/workflows` returns the workflows in your</code> |
| [llms-full.txt (§ /changelog)](https://docs.eachlabs.ai/llms-full.txt) | 2516 | prose | txt | <code>`https://api.eachlabs.ai/v1`, including get workflow, update workflow, and</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3422 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/prediction \</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3439 | code | txt | <code>"https://api.eachlabs.ai/v1/prediction",</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3455 | code | txt | <code>const response = await fetch("https://api.eachlabs.ai/v1/prediction", {</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3499 | prose | txt | <code>&#124; LLM Router &#124; `https://api.eachlabs.ai/v1` &#124; REST + SSE &#124;</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3534 | code | txt | <code>https://api.eachlabs.ai/v1</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3566 | code | txt | <code>base_url="https://api.eachlabs.ai/v1",</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3580 | code | txt | <code>curl https://api.eachlabs.ai/v1/audio/transcriptions \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3592 | code | txt | <code>curl https://api.eachlabs.ai/v1/audio/transcriptions \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3632 | code | txt | <code>curl --no-buffer https://api.eachlabs.ai/v1/audio/speech \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3653 | code | txt | <code>base_url="https://api.eachlabs.ai/v1",</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3667 | code | txt | <code>curl --no-buffer https://api.eachlabs.ai/v1/audio/speech \</code> |
| [llms-full.txt (§ /llm-router/audio)](https://docs.eachlabs.ai/llms-full.txt) | 3697 | code | txt | <code>curl https://api.eachlabs.ai/v1/audio/transcriptions \</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3754 | code | txt | <code>https://api.eachlabs.ai/v1</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3780 | code | txt | <code>curl https://api.eachlabs.ai/v1/decisions/models \</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3801 | code | txt | <code>POST https://api.eachlabs.ai/v1/decisions</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3910 | code | txt | <code>curl https://api.eachlabs.ai/v1/decisions \</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 3943 | code | txt | <code>"https://api.eachlabs.ai/v1/decisions",</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 4033 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/prediction \</code> |
| [llms-full.txt (§ /llm-router/decisions)](https://docs.eachlabs.ai/llms-full.txt) | 4056 | code | txt | <code>"https://api.eachlabs.ai/v1/prediction",</code> |
| [llms-full.txt (§ /llm-router/overview)](https://docs.eachlabs.ai/llms-full.txt) | 5020 | code | txt | <code>https://api.eachlabs.ai/v1</code> |
| [llms-full.txt (§ /llm-router/overview)](https://docs.eachlabs.ai/llms-full.txt) | 5080 | prose | txt | <code>Make an OpenAI-compatible API call to `https://api.eachlabs.ai/v1` with your each::labs API key. That's it.</code> |
| [llms-full.txt (§ /llm-router/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 5137 | code | txt | <code>base_url="https://api.eachlabs.ai/v1"</code> |
| [llms-full.txt (§ /llm-router/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 5146 | code | txt | <code>baseURL: "https://api.eachlabs.ai/v1",</code> |
| [llms-full.txt (§ /safety-identifier)](https://docs.eachlabs.ai/llms-full.txt) | 6209 | code | txt | <code>"https://api.eachlabs.ai/v1/prediction",</code> |
| [llms-full.txt (§ /safety-identifier)](https://docs.eachlabs.ai/llms-full.txt) | 6231 | code | txt | <code>const response = await fetch("https://api.eachlabs.ai/v1/prediction", {</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6441 | code | txt | <code>const BASE = "https://api.eachlabs.ai/v1";</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6484 | code | txt | <code>const BASE = "https://api.eachlabs.ai/v1";</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6763 | code | txt | <code>BASE = "https://api.eachlabs.ai/v1"</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6805 | code | txt | <code>BASE = "https://api.eachlabs.ai/v1"</code> |
| [llms-full.txt (§ /storage/delete-file)](https://docs.eachlabs.ai/llms-full.txt) | 9047 | code | txt | <code>DELETE https://api.eachlabs.ai/v1/files/{id}</code> |
| [llms-full.txt (§ /storage/delete-file)](https://docs.eachlabs.ai/llms-full.txt) | 9059 | code | txt | <code>curl -X DELETE https://api.eachlabs.ai/v1/files/[redacted] \</code> |
| [llms-full.txt (§ /storage/delete-file)](https://docs.eachlabs.ai/llms-full.txt) | 9067 | code | txt | <code>"https://api.eachlabs.ai/v1/files/[redacted]",</code> |
| [llms-full.txt (§ /storage/delete-file)](https://docs.eachlabs.ai/llms-full.txt) | 9075 | code | txt | <code>"https://api.eachlabs.ai/v1/files/[redacted]",</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9191 | code | txt | <code>POST https://api.eachlabs.ai/v1/upload/presign</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9205 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/upload/presign \</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9218 | code | txt | <code>"https://api.eachlabs.ai/v1/upload/presign",</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9233 | code | txt | <code>const resp = await fetch("https://api.eachlabs.ai/v1/upload/presign", {</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9602 | code | txt | <code>"cancel": "https://api.eachlabs.ai/v1/prediction/[redacted]/cancel",</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9603 | code | txt | <code>"get": "https://api.eachlabs.ai/v1/prediction/[redacted]"</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9638 | code | txt | <code>"cancel": "https://api.eachlabs.ai/v1/prediction/[redacted]/cancel",</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9639 | code | txt | <code>"get": "https://api.eachlabs.ai/v1/prediction/[redacted]"</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9703 | prose | txt | <code>Cancel with `POST https://api.eachlabs.ai/v1/prediction/{id}/cancel` (`Authorization: Bearer` header) — the exact URL is returned on every p…</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 9756 | prose | txt | <code>…pability job is submitted the same way: `POST https://api.eachlabs.ai/v1/prediction` with header `Authorization: Bearer YOUR_API_KEY`, body …</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 14971 | code | txt | <code>curl -X POST "https://api.eachlabs.ai/v1/prediction" \</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 14989 | code | txt | <code>"https://api.eachlabs.ai/v1/prediction",</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15005 | code | txt | <code>const resp = await fetch("https://api.eachlabs.ai/v1/prediction", {</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15033 | code | txt | <code>curl "https://api.eachlabs.ai/v1/prediction/PREDICTION_ID" \</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15052 | code | txt | <code>"get": "https://api.eachlabs.ai/v1/prediction/1f0fdf4d-...",</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15053 | code | txt | <code>"cancel": "https://api.eachlabs.ai/v1/prediction/1f0fdf4d-.../cancel"</code> |
| [llms-full.txt (§ /workflows/concepts/versioning)](https://docs.eachlabs.ai/llms-full.txt) | 15477 | code | txt | <code>curl -X PUT https://api.eachlabs.ai/v1/workflows/WF_ID/versions/v1 \</code> |
| [llms-full.txt (§ /workflows/concepts/versioning)](https://docs.eachlabs.ai/llms-full.txt) | 15494 | code | txt | <code>curl -X PUT https://api.eachlabs.ai/v1/workflows/WF_ID/versions/v2 \</code> |
| [llms-full.txt (§ /workflows/concepts/versioning)](https://docs.eachlabs.ai/llms-full.txt) | 15513 | code | txt | <code>POST https://api.eachlabs.ai/v1/workflows/trigger/{workflowID}/{versionID}</code> |
| [llms-full.txt (§ /workflows/concepts/versioning)](https://docs.eachlabs.ai/llms-full.txt) | 15516 | prose | txt | <code>For example, trigger `v1` with `POST https://api.eachlabs.ai/v1/workflows/trigger/WF_ID/v1`.</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16054 | code | txt | <code>POST https://api.eachlabs.ai/v1/workflows/bulk-trigger/{workflowID}/{versionID}</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16080 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/bulk-trigger/WF_ID/v1 \</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16098 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows/bulk-trigger/WF_ID/v1",</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16121 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows/bulk-trigger/WF_ID/v1",</code> |
| [llms-full.txt (§ /workflows/endpoints/bulk-trigger)](https://docs.eachlabs.ai/llms-full.txt) | 16175 | code | txt | <code>curl "https://api.eachlabs.ai/v1/workflows/WF_ID/executions?bulk_id=[redacted]" \</code> |
| [llms-full.txt (§ /workflows/endpoints/create-version)](https://docs.eachlabs.ai/llms-full.txt) | 16196 | code | txt | <code>PUT https://api.eachlabs.ai/v1/workflows/{workflowID}/versions/{versionID}</code> |
| [llms-full.txt (§ /workflows/endpoints/create-version)](https://docs.eachlabs.ai/llms-full.txt) | 16235 | code | txt | <code>curl -X PUT https://api.eachlabs.ai/v1/workflows/WF_ID/versions/v2 \</code> |
| [llms-full.txt (§ /workflows/endpoints/create-version)](https://docs.eachlabs.ai/llms-full.txt) | 16310 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows/WF_ID/versions/v2",</code> |
| [llms-full.txt (§ /workflows/endpoints/create-version)](https://docs.eachlabs.ai/llms-full.txt) | 16350 | code | txt | <code>const response = await fetch("https://api.eachlabs.ai/v1/workflows/WF_ID/versions/v2", {</code> |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16400 | code | txt | <code>POST https://api.eachlabs.ai/v1/workflows</code> |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16425 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/workflows \</code> |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16452 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows",</code> |
| [llms-full.txt (§ /workflows/endpoints/create-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16477 | code | txt | <code>const response = await fetch("https://api.eachlabs.ai/v1/workflows", {</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16558 | code | txt | <code>GET https://api.eachlabs.ai/v1/workflows/executions/{executionID}</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16570 | code | txt | <code>curl https://api.eachlabs.ai/v1/workflows/executions/EXEC_ID \</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16582 | code | txt | <code>f"https://api.eachlabs.ai/v1/workflows/executions/{execution_id}",</code> |
| [llms-full.txt (§ /workflows/endpoints/get-execution)](https://docs.eachlabs.ai/llms-full.txt) | 16605 | code | txt | <code>`https://api.eachlabs.ai/v1/workflows/executions/${executionId}`,</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16711 | code | txt | <code>GET https://api.eachlabs.ai/v1/workflows/{workflowID}</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16725 | code | txt | <code>curl https://api.eachlabs.ai/v1/workflows/[redacted] \</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16733 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows/text-to-image-generator",</code> |
| [llms-full.txt (§ /workflows/endpoints/get-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 16743 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows/text-to-image-generator",</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16859 | code | txt | <code>GET https://api.eachlabs.ai/v1/workflows/{workflowID}/executions</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16880 | code | txt | <code>curl "https://api.eachlabs.ai/v1/workflows/WF_ID/executions?limit=10" \</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16884 | code | txt | <code>curl "https://api.eachlabs.ai/v1/workflows/WF_ID/executions?bulk_id=BULK_ID" \</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16892 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows/WF_ID/executions",</code> |
| [llms-full.txt (§ /workflows/endpoints/list-executions)](https://docs.eachlabs.ai/llms-full.txt) | 16905 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows/WF_ID/executions?limit=10",</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 16978 | code | txt | <code>GET https://api.eachlabs.ai/v1/workflows</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17002 | code | txt | <code>curl "https://api.eachlabs.ai/v1/workflows?limit=20&amp;category=image-generation" \</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17010 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows",</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17023 | code | txt | <code>`https://api.eachlabs.ai/v1/workflows?${params}`,</code> |
| [llms-full.txt (§ /workflows/endpoints/list-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17096 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows",</code> |
| [llms-full.txt (§ /workflows/endpoints/public-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17121 | code | txt | <code>GET https://api.eachlabs.ai/v1/public/@{nickname}/workflows/{slug}/versions/{versionID}</code> |
| [llms-full.txt (§ /workflows/endpoints/public-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17137 | code | txt | <code>curl https://api.eachlabs.ai/v1/public/@acme-corp/workflows/my-generator/versions/v1</code> |
| [llms-full.txt (§ /workflows/endpoints/public-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17144 | code | txt | <code>"https://api.eachlabs.ai/v1/public/@acme-corp/workflows/my-generator/versions/v1"</code> |
| [llms-full.txt (§ /workflows/endpoints/public-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17178 | code | txt | <code>POST https://api.eachlabs.ai/v1/public/@{nickname}/workflows/{slug}/versions/{versionID}/trigger</code> |
| [llms-full.txt (§ /workflows/endpoints/public-workflows)](https://docs.eachlabs.ai/llms-full.txt) | 17204 | code | txt | <code>curl -X POST "https://api.eachlabs.ai/v1/public/@acme-corp/workflows/my-generator/versions/v1/trigger" \</code> |
| [llms-full.txt (§ /workflows/endpoints/trigger-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17250 | code | txt | <code>POST https://api.eachlabs.ai/v1/workflows/trigger/{workflowID}/{versionID}</code> |
| [llms-full.txt (§ /workflows/endpoints/trigger-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17276 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/trigger/WF_ID/v1 \</code> |
| [llms-full.txt (§ /workflows/endpoints/trigger-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17292 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows/trigger/WF_ID/v1",</code> |
| [llms-full.txt (§ /workflows/endpoints/trigger-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17310 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows/trigger/WF_ID/v1",</code> |
| [llms-full.txt (§ /workflows/endpoints/update-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17363 | code | txt | <code>PUT https://api.eachlabs.ai/v1/workflows/{workflowID}</code> |
| [llms-full.txt (§ /workflows/endpoints/update-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17391 | code | txt | <code>curl -X PUT https://api.eachlabs.ai/v1/workflows/WF_ID \</code> |
| [llms-full.txt (§ /workflows/endpoints/update-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17403 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows/WF_ID",</code> |
| [llms-full.txt (§ /workflows/endpoints/update-workflow)](https://docs.eachlabs.ai/llms-full.txt) | 17415 | code | txt | <code>"https://api.eachlabs.ai/v1/workflows/WF_ID",</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17490 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/bulk-trigger/WF_ID/v1 \</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17506 | code | txt | <code>curl "https://api.eachlabs.ai/v1/workflows/WF_ID/executions?bulk_id=BULK_ID" \</code> |
| [llms-full.txt (§ /workflows/examples)](https://docs.eachlabs.ai/llms-full.txt) | 17520 | code | txt | <code>BASE_URL = "https://api.eachlabs.ai/v1"</code> |
| [llms-full.txt (§ /workflows/overview)](https://docs.eachlabs.ai/llms-full.txt) | 17666 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/workflows \</code> |
| [llms-full.txt (§ /workflows/overview)](https://docs.eachlabs.ai/llms-full.txt) | 17671 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/trigger/$WORKFLOW_ID/v1 \</code> |
| [llms-full.txt (§ /workflows/overview)](https://docs.eachlabs.ai/llms-full.txt) | 17676 | code | txt | <code>curl https://api.eachlabs.ai/v1/workflows/executions/$EXECUTION_ID \</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18323 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/workflows \</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18385 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/trigger/[redacted]/v1 \</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18410 | code | txt | <code>curl https://api.eachlabs.ai/v1/workflows/executions/[redacted] \</code> |
| [llms-full.txt (§ /workflows/webhooks)](https://docs.eachlabs.ai/llms-full.txt) | 18462 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/trigger/WF_ID/v1 \</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 23 | prose | txt | <code>- `GET https://api.eachlabs.ai/v1/models` (list models)</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 68 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/prediction \</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 87 | code | txt | <code>curl https://api.eachlabs.ai/v1/prediction/abc123-def456 \</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 113 | code | txt | <code>curl -X POST https://api.eachlabs.ai/v1/workflows/trigger/WORKFLOW_ID/v1 \</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 141 | prose | txt | <code>`GET https://api.eachlabs.ai/v1/models`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 155 | prose | txt | <code>`GET https://api.eachlabs.ai/v1/models/{slug}`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 161 | prose | txt | <code>`POST https://api.eachlabs.ai/v1/prediction`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 190 | prose | txt | <code>`GET https://api.eachlabs.ai/v1/billing/balance`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 203 | prose | txt | <code>`GET https://api.eachlabs.ai/v1/prediction/{id}`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 218 | code | txt | <code>"cancel": "https://api.eachlabs.ai/v1/prediction/pred-123/cancel",</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 219 | code | txt | <code>"get": "https://api.eachlabs.ai/v1/prediction/pred-123"</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 417 | prose | txt | <code>`POST https://api.eachlabs.ai/v1/workflows/trigger/{workflowID}/{versionID}`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 433 | prose | txt | <code>`POST https://api.eachlabs.ai/v1/workflows/bulk-trigger/{workflowID}/{versionID}`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 451 | prose | txt | <code>`GET https://api.eachlabs.ai/v1/workflows/executions/{executionID}`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 485 | prose | txt | <code>…ions for every chat model on OpenRouter. Use the official OpenAI SDK with base URL `https://api.eachlabs.ai/v1` and your each::labs API key.</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 487 | prose | txt | <code>- `POST https://api.eachlabs.ai/v1/chat/completions`. Buffered or `stream: true`.</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 489 | prose | txt | <code>- Featured models (reviewed, with pages): `GET https://api.eachlabs.ai/v1/llm-router/model-catalog`.</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 661 | code | txt | <code>POST https://api.eachlabs.ai/v1/prediction</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1043 | code | txt | <code>r = requests.post("https://api.eachlabs.ai/v1/prediction", headers=headers, json={</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1053 | code | txt | <code>r = requests.get(f"https://api.eachlabs.ai/v1/prediction/{prediction_id}", headers=headers)</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1104 | code | txt | <code>const res = await fetch("https://api.eachlabs.ai/v1/prediction", {</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1119 | code | txt | <code>const r = await fetch(`https://api.eachlabs.ai/v1/prediction/${predictionID}`, { headers });</code> |

</details>

<details><summary>https://eachsense-agent.core.eachlabs.run/v1: 71 matches on 23 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 105 | code | md | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 131 | code | md | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 24 | code | md | <code>baseURL: "https://eachsense-agent.core.eachlabs.run/v1",</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 67 | code | md | <code>"https://eachsense-agent.core.eachlabs.run/v1/chat/completions",</code> |
| [/sdks/javascript](https://docs.eachlabs.ai/sdks/javascript.md) | 125 | code | md | <code>const URL = "https://eachsense-agent.core.eachlabs.run/v1/chat/completions";</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 24 | code | md | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 71 | code | md | <code>"https://eachsense-agent.core.eachlabs.run/v1/chat/completions",</code> |
| [/sdks/python](https://docs.eachlabs.ai/sdks/python.md) | 113 | code | md | <code>URL = "https://eachsense-agent.core.eachlabs.run/v1/chat/completions"</code> |
| [/sense/endpoints/chat-completions](https://docs.eachlabs.ai/sense/endpoints/chat-completions.md) | 12 | code | md | <code>POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions</code> |
| [/sense/endpoints/chat-completions](https://docs.eachlabs.ai/sense/endpoints/chat-completions.md) | 60 | code | md | <code>curl -X POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions \</code> |
| [/sense/endpoints/chat-completions](https://docs.eachlabs.ai/sense/endpoints/chat-completions.md) | 76 | code | md | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [/sense/endpoints/chat-completions](https://docs.eachlabs.ai/sense/endpoints/chat-completions.md) | 93 | code | md | <code>baseURL: "https://eachsense-agent.core.eachlabs.run/v1",</code> |
| [/sense/endpoints/models](https://docs.eachlabs.ai/sense/endpoints/models.md) | 12 | code | md | <code>GET https://eachsense-agent.core.eachlabs.run/v1/models</code> |
| [/sense/endpoints/models](https://docs.eachlabs.ai/sense/endpoints/models.md) | 22 | code | md | <code>curl https://eachsense-agent.core.eachlabs.run/v1/models \</code> |
| [/sense/endpoints/models](https://docs.eachlabs.ai/sense/endpoints/models.md) | 31 | code | md | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [/sense/endpoints/models](https://docs.eachlabs.ai/sense/endpoints/models.md) | 44 | code | md | <code>baseURL: "https://eachsense-agent.core.eachlabs.run/v1",</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 16 | code | md | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 38 | code | md | <code>baseURL: "https://eachsense-agent.core.eachlabs.run/v1",</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 59 | code | md | <code>"https://eachsense-agent.core.eachlabs.run/v1/chat/completions",</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 81 | code | md | <code>URL = "https://eachsense-agent.core.eachlabs.run/v1/chat/completions"</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 108 | code | md | <code>URL = "https://eachsense-agent.core.eachlabs.run/v1/chat/completions"</code> |
| [/sense/examples](https://docs.eachlabs.ai/sense/examples.md) | 140 | code | md | <code>"https://eachsense-agent.core.eachlabs.run/v1/chat/completions",</code> |
| [/sense/overview](https://docs.eachlabs.ai/sense/overview.md) | 57 | code | md | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [/sense/overview](https://docs.eachlabs.ai/sense/overview.md) | 72 | code | md | <code>curl -X POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions \</code> |
| [/sense/quickstart](https://docs.eachlabs.ai/sense/quickstart.md) | 26 | code | md | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [/sense/quickstart](https://docs.eachlabs.ai/sense/quickstart.md) | 48 | code | md | <code>baseURL: "https://eachsense-agent.core.eachlabs.run/v1",</code> |
| [/sense/quickstart](https://docs.eachlabs.ai/sense/quickstart.md) | 67 | code | md | <code>curl -X POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions \</code> |
| [/sense/quickstart](https://docs.eachlabs.ai/sense/quickstart.md) | 105 | code | md | <code>URL = "https://eachsense-agent.core.eachlabs.run/v1/chat/completions"</code> |
| [/sense/streaming/implementation](https://docs.eachlabs.ai/sense/streaming/implementation.md) | 14 | code | md | <code>"https://eachsense-agent.core.eachlabs.run/v1/chat/completions",</code> |
| [/sense/streaming/implementation](https://docs.eachlabs.ai/sense/streaming/implementation.md) | 95 | code | md | <code>"https://eachsense-agent.core.eachlabs.run/v1/chat/completions",</code> |
| [/sense/streaming/implementation](https://docs.eachlabs.ai/sense/streaming/implementation.md) | 137 | code | md | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [/sense/streaming/overview](https://docs.eachlabs.ai/sense/streaming/overview.md) | 32 | code | md | <code>curl -N -X POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions \</code> |
| [/sense/workflows](https://docs.eachlabs.ai/sense/workflows.md) | 18 | code | md | <code>curl -X POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions \</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3483 | code | txt | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3509 | code | txt | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6291 | code | txt | <code>baseURL: "https://eachsense-agent.core.eachlabs.run/v1",</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6334 | code | txt | <code>"https://eachsense-agent.core.eachlabs.run/v1/chat/completions",</code> |
| [llms-full.txt (§ /sdks/javascript)](https://docs.eachlabs.ai/llms-full.txt) | 6392 | code | txt | <code>const URL = "https://eachsense-agent.core.eachlabs.run/v1/chat/completions";</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6630 | code | txt | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6677 | code | txt | <code>"https://eachsense-agent.core.eachlabs.run/v1/chat/completions",</code> |
| [llms-full.txt (§ /sdks/python)](https://docs.eachlabs.ai/llms-full.txt) | 6719 | code | txt | <code>URL = "https://eachsense-agent.core.eachlabs.run/v1/chat/completions"</code> |
| [llms-full.txt (§ /sense/endpoints/chat-completions)](https://docs.eachlabs.ai/llms-full.txt) | 7231 | code | txt | <code>POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions</code> |
| [llms-full.txt (§ /sense/endpoints/chat-completions)](https://docs.eachlabs.ai/llms-full.txt) | 7279 | code | txt | <code>curl -X POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions \</code> |
| [llms-full.txt (§ /sense/endpoints/chat-completions)](https://docs.eachlabs.ai/llms-full.txt) | 7295 | code | txt | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [llms-full.txt (§ /sense/endpoints/chat-completions)](https://docs.eachlabs.ai/llms-full.txt) | 7312 | code | txt | <code>baseURL: "https://eachsense-agent.core.eachlabs.run/v1",</code> |
| [llms-full.txt (§ /sense/endpoints/models)](https://docs.eachlabs.ai/llms-full.txt) | 7392 | code | txt | <code>GET https://eachsense-agent.core.eachlabs.run/v1/models</code> |
| [llms-full.txt (§ /sense/endpoints/models)](https://docs.eachlabs.ai/llms-full.txt) | 7402 | code | txt | <code>curl https://eachsense-agent.core.eachlabs.run/v1/models \</code> |
| [llms-full.txt (§ /sense/endpoints/models)](https://docs.eachlabs.ai/llms-full.txt) | 7411 | code | txt | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [llms-full.txt (§ /sense/endpoints/models)](https://docs.eachlabs.ai/llms-full.txt) | 7424 | code | txt | <code>baseURL: "https://eachsense-agent.core.eachlabs.run/v1",</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7709 | code | txt | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7731 | code | txt | <code>baseURL: "https://eachsense-agent.core.eachlabs.run/v1",</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7752 | code | txt | <code>"https://eachsense-agent.core.eachlabs.run/v1/chat/completions",</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7774 | code | txt | <code>URL = "https://eachsense-agent.core.eachlabs.run/v1/chat/completions"</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7801 | code | txt | <code>URL = "https://eachsense-agent.core.eachlabs.run/v1/chat/completions"</code> |
| [llms-full.txt (§ /sense/examples)](https://docs.eachlabs.ai/llms-full.txt) | 7833 | code | txt | <code>"https://eachsense-agent.core.eachlabs.run/v1/chat/completions",</code> |
| [llms-full.txt (§ /sense/overview)](https://docs.eachlabs.ai/llms-full.txt) | 7940 | code | txt | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [llms-full.txt (§ /sense/overview)](https://docs.eachlabs.ai/llms-full.txt) | 7955 | code | txt | <code>curl -X POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions \</code> |
| [llms-full.txt (§ /sense/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 8000 | code | txt | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [llms-full.txt (§ /sense/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 8022 | code | txt | <code>baseURL: "https://eachsense-agent.core.eachlabs.run/v1",</code> |
| [llms-full.txt (§ /sense/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 8041 | code | txt | <code>curl -X POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions \</code> |
| [llms-full.txt (§ /sense/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 8079 | code | txt | <code>URL = "https://eachsense-agent.core.eachlabs.run/v1/chat/completions"</code> |
| [llms-full.txt (§ /sense/streaming/implementation)](https://docs.eachlabs.ai/llms-full.txt) | 8461 | code | txt | <code>"https://eachsense-agent.core.eachlabs.run/v1/chat/completions",</code> |
| [llms-full.txt (§ /sense/streaming/implementation)](https://docs.eachlabs.ai/llms-full.txt) | 8542 | code | txt | <code>"https://eachsense-agent.core.eachlabs.run/v1/chat/completions",</code> |
| [llms-full.txt (§ /sense/streaming/implementation)](https://docs.eachlabs.ai/llms-full.txt) | 8584 | code | txt | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [llms-full.txt (§ /sense/streaming/overview)](https://docs.eachlabs.ai/llms-full.txt) | 8662 | code | txt | <code>curl -N -X POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions \</code> |
| [llms-full.txt (§ /sense/workflows)](https://docs.eachlabs.ai/llms-full.txt) | 8921 | code | txt | <code>curl -X POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions \</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 24 | prose | txt | <code>- `GET https://eachsense-agent.core.eachlabs.run/v1/models` (sense models)</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 98 | code | txt | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 512 | prose | txt | <code>`POST https://eachsense-agent.core.eachlabs.run/v1/chat/completions`</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 995 | code | txt | <code>base_url="https://eachsense-agent.core.eachlabs.run/v1"</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 1074 | code | txt | <code>baseURL: "https://eachsense-agent.core.eachlabs.run/v1"</code> |

</details>

<details><summary>https://cdn-us.eachlabs.ai: 59 matches on 16 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/storage-api-reference/uploads/create-presigned-upload-url](https://docs.eachlabs.ai/storage-api-reference/uploads/create-presigned-upload-url.md) | 111 | code | md | <code>https://cdn-us.eachlabs.ai/uploads/[redacted].png</code> |
| [/storage-api-reference/uploads/create-presigned-upload-url](https://docs.eachlabs.ai/storage-api-reference/uploads/create-presigned-upload-url.md) | 172 | code | md | <code>https://cdn-us.eachlabs.ai/uploads/[redacted].png</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 90 | code | md | <code>"public_url": "https://cdn-us.eachlabs.ai/uploads/[redacted].png",</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 149 | code | md | <code>"image": "https://cdn-us.eachlabs.ai/uploads/[redacted].png",</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 180 | code | md | <code>https://cdn-us.eachlabs.ai/uploads/[redacted].mp4</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 91 | code | md | <code>"input_url": "https://cdn-us.eachlabs.ai/uploads/[redacted].mp4",</code> |
| [/video/billing-limits](https://docs.eachlabs.ai/video/billing-limits.md) | 126 | code | md | <code>"input_url": "https://cdn-us.eachlabs.ai/uploads/[redacted].mp4",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1586 | code | md | <code>"output": ["https://cdn-us.eachlabs.ai/uploads/9b967c93-....mp4"],</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1598 | code | md | <code>"https://cdn-us.eachlabs.ai/uploads/9b06c633-....mp4",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1599 | code | md | <code>"https://cdn-us.eachlabs.ai/uploads/37d85e14-....jpg",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1600 | code | md | <code>"https://cdn-us.eachlabs.ai/uploads/733a985a-....mp4",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1601 | code | md | <code>"https://cdn-us.eachlabs.ai/uploads/cc2a0a1c-....jpg",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1602 | code | md | <code>"https://cdn-us.eachlabs.ai/uploads/1d899cd7-....mp4",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1603 | code | md | <code>"https://cdn-us.eachlabs.ai/uploads/ee35a903-....jpg"</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1616 | code | md | <code>"https://cdn-us.eachlabs.ai/uploads/....-seg_000.mp4",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1617 | code | md | <code>"https://cdn-us.eachlabs.ai/uploads/....-seg_001.mp4",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1618 | code | md | <code>"https://cdn-us.eachlabs.ai/uploads/....-seg_002.mp4"</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1631 | code | md | <code>"video": "https://cdn-us.eachlabs.ai/uploads/....mp4",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1632 | code | md | <code>"thumbnail": "https://cdn-us.eachlabs.ai/uploads/....jpg"</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1645 | code | md | <code>"primary": "https://cdn-us.eachlabs.ai/uploads/....-master.m3u8",</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1647 | code | md | <code>{ "name": "master.m3u8", "url": "https://cdn-us.eachlabs.ai/uploads/....-master.m3u8", "role": "playlist" },</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1648 | code | md | <code>{ "name": "seg_000.ts", "url": "https://cdn-us.eachlabs.ai/uploads/....-seg_000.ts", "role": "segment" },</code> |
| [/video/capabilities](https://docs.eachlabs.ai/video/capabilities.md) | 1649 | code | md | <code>{ "name": "stream_0.m3u8", "url": "https://cdn-us.eachlabs.ai/uploads/....-stream_0.m3u8", "role": "playlist" }</code> |
| [/video/quickstart](https://docs.eachlabs.ai/video/quickstart.md) | 114 | code | md | <code>"output": ["https://cdn-us.eachlabs.ai/uploads/9b967c93-....mp4"],</code> |
| [/workflows/concepts/fallback-configuration](https://docs.eachlabs.ai/workflows/concepts/fallback-configuration.md) | 74 | code | md | <code>"primary": "https://cdn-us.eachlabs.ai/uploads/7c1e.png",</code> |
| [/workflows/concepts/workflow-structure](https://docs.eachlabs.ai/workflows/concepts/workflow-structure.md) | 504 | code | md | <code>"output": "https://cdn-us.eachlabs.ai/uploads/450d34d7.png",</code> |
| [/workflows/concepts/workflow-structure](https://docs.eachlabs.ai/workflows/concepts/workflow-structure.md) | 505 | code | md | <code>"primary": "https://cdn-us.eachlabs.ai/uploads/450d34d7.png"</code> |
| [/workflows/concepts/workflow-structure](https://docs.eachlabs.ai/workflows/concepts/workflow-structure.md) | 521 | code | md | <code>"primary": "https://cdn-us.eachlabs.ai/uploads/7c1e.png",</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 113 | code | md | <code>"output": "https://cdn-us.eachlabs.ai/uploads/3334048f.png",</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 123 | code | md | <code>"output": "https://cdn-us.eachlabs.ai/uploads/3334048f.png",</code> |
| [/workflows/quickstart](https://docs.eachlabs.ai/workflows/quickstart.md) | 124 | code | md | <code>"primary": "https://cdn-us.eachlabs.ai/uploads/3334048f.png"</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9253 | code | txt | <code>"public_url": "https://cdn-us.eachlabs.ai/uploads/[redacted].png",</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9312 | code | txt | <code>"image": "https://cdn-us.eachlabs.ai/uploads/[redacted].png",</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9580 | code | txt | <code>"input_url": "https://cdn-us.eachlabs.ai/uploads/[redacted].mp4",</code> |
| [llms-full.txt (§ /video/billing-limits)](https://docs.eachlabs.ai/llms-full.txt) | 9615 | code | txt | <code>"input_url": "https://cdn-us.eachlabs.ai/uploads/[redacted].mp4",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11325 | code | txt | <code>"output": ["https://cdn-us.eachlabs.ai/uploads/9b967c93-....mp4"],</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11337 | code | txt | <code>"https://cdn-us.eachlabs.ai/uploads/9b06c633-....mp4",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11338 | code | txt | <code>"https://cdn-us.eachlabs.ai/uploads/37d85e14-....jpg",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11339 | code | txt | <code>"https://cdn-us.eachlabs.ai/uploads/733a985a-....mp4",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11340 | code | txt | <code>"https://cdn-us.eachlabs.ai/uploads/cc2a0a1c-....jpg",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11341 | code | txt | <code>"https://cdn-us.eachlabs.ai/uploads/1d899cd7-....mp4",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11342 | code | txt | <code>"https://cdn-us.eachlabs.ai/uploads/ee35a903-....jpg"</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11355 | code | txt | <code>"https://cdn-us.eachlabs.ai/uploads/....-seg_000.mp4",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11356 | code | txt | <code>"https://cdn-us.eachlabs.ai/uploads/....-seg_001.mp4",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11357 | code | txt | <code>"https://cdn-us.eachlabs.ai/uploads/....-seg_002.mp4"</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11370 | code | txt | <code>"video": "https://cdn-us.eachlabs.ai/uploads/....mp4",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11371 | code | txt | <code>"thumbnail": "https://cdn-us.eachlabs.ai/uploads/....jpg"</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11384 | code | txt | <code>"primary": "https://cdn-us.eachlabs.ai/uploads/....-master.m3u8",</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11386 | code | txt | <code>{ "name": "master.m3u8", "url": "https://cdn-us.eachlabs.ai/uploads/....-master.m3u8", "role": "playlist" },</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11387 | code | txt | <code>{ "name": "seg_000.ts", "url": "https://cdn-us.eachlabs.ai/uploads/....-seg_000.ts", "role": "segment" },</code> |
| [llms-full.txt (§ /video/capabilities)](https://docs.eachlabs.ai/llms-full.txt) | 11388 | code | txt | <code>{ "name": "stream_0.m3u8", "url": "https://cdn-us.eachlabs.ai/uploads/....-stream_0.m3u8", "role": "playlist" }</code> |
| [llms-full.txt (§ /video/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 15049 | code | txt | <code>"output": ["https://cdn-us.eachlabs.ai/uploads/9b967c93-....mp4"],</code> |
| [llms-full.txt (§ /workflows/concepts/fallback-configuration)](https://docs.eachlabs.ai/llms-full.txt) | 15308 | code | txt | <code>"primary": "https://cdn-us.eachlabs.ai/uploads/7c1e.png",</code> |
| [llms-full.txt (§ /workflows/concepts/workflow-structure)](https://docs.eachlabs.ai/llms-full.txt) | 16019 | code | txt | <code>"output": "https://cdn-us.eachlabs.ai/uploads/450d34d7.png",</code> |
| [llms-full.txt (§ /workflows/concepts/workflow-structure)](https://docs.eachlabs.ai/llms-full.txt) | 16020 | code | txt | <code>"primary": "https://cdn-us.eachlabs.ai/uploads/450d34d7.png"</code> |
| [llms-full.txt (§ /workflows/concepts/workflow-structure)](https://docs.eachlabs.ai/llms-full.txt) | 16036 | code | txt | <code>"primary": "https://cdn-us.eachlabs.ai/uploads/7c1e.png",</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18421 | code | txt | <code>"output": "https://cdn-us.eachlabs.ai/uploads/3334048f.png",</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18431 | code | txt | <code>"output": "https://cdn-us.eachlabs.ai/uploads/3334048f.png",</code> |
| [llms-full.txt (§ /workflows/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 18432 | code | txt | <code>"primary": "https://cdn-us.eachlabs.ai/uploads/3334048f.png"</code> |

</details>

<details><summary>https://mcp.eachlabs.ai: 53 matches on 15 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/agent-setup](https://docs.eachlabs.ai/agent-setup.md) | 11 | prose | md | <code>…API. You will add the each::labs MCP server (`https://mcp.eachlabs.ai/mcp`, streamable HTTP, OAuth) and, where your client supports them, th…</code> |
| [/agent-setup](https://docs.eachlabs.ai/agent-setup.md) | 27 | code | md | <code>claude mcp add --transport http eachlabs https://mcp.eachlabs.ai/mcp</code> |
| [/agent-setup](https://docs.eachlabs.ai/agent-setup.md) | 36 | code | md | <code>codex mcp add eachlabs --url https://mcp.eachlabs.ai/mcp</code> |
| [/agent-setup](https://docs.eachlabs.ai/agent-setup.md) | 45 | code | md | <code>url = "https://mcp.eachlabs.ai/mcp"</code> |
| [/agent-setup](https://docs.eachlabs.ai/agent-setup.md) | 55 | code | md | <code>"eachlabs": { "url": "https://mcp.eachlabs.ai/mcp" }</code> |
| [/agent-setup](https://docs.eachlabs.ai/agent-setup.md) | 69 | code | md | <code>"eachlabs": { "type": "http", "url": "https://mcp.eachlabs.ai/mcp" }</code> |
| [/agent-setup](https://docs.eachlabs.ai/agent-setup.md) | 84 | code | md | <code>"eachlabs": { "type": "remote", "url": "https://mcp.eachlabs.ai/mcp" }</code> |
| [/agent-setup](https://docs.eachlabs.ai/agent-setup.md) | 93 | prose | md | <code>…r**, enter the name `each::labs` and the URL `https://mcp.eachlabs.ai/mcp`, and finish. On Team and Enterprise plans an organization Owner a…</code> |
| [/agent-setup](https://docs.eachlabs.ai/agent-setup.md) | 97 | prose | md | <code>…servers over streamable HTTP with OAuth, add `https://mcp.eachlabs.ai/mcp` using its own method. If it does not support OAuth for remote ser…</code> |
| [/agent-setup](https://docs.eachlabs.ai/agent-setup.md) | 116 | code | md | <code>- MCP server added: &lt;yes/no&gt; (https://mcp.eachlabs.ai/mcp)</code> |
| [/mcp-server](https://docs.eachlabs.ai/mcp-server.md) | 12 | code | md | <code>https://mcp.eachlabs.ai/mcp</code> |
| [/mcp-server](https://docs.eachlabs.ai/mcp-server.md) | 17 | prose | md | <code>Add `https://mcp.eachlabs.ai/mcp` as a remote MCP server, with the Streamable HTTP transport, in any app that supports MCP. The app opens th…</code> |
| [/mcp-server/claude-chat](https://docs.eachlabs.ai/mcp-server/claude-chat.md) | 13 | prose | md | <code>You add the hosted each::labs MCP server at `https://mcp.eachlabs.ai/mcp` to Claude as a connector. It lets Claude use each::labs tools: the…</code> |
| [/mcp-server/claude-chat](https://docs.eachlabs.ai/mcp-server/claude-chat.md) | 141 | prose | md | <code>&gt; Enter `https://mcp.eachlabs.ai/mcp`. Leave the OAuth client ID and secret empty; each::labs sets them up for you.</code> |
| [/mcp-server/claude-chat](https://docs.eachlabs.ai/mcp-server/claude-chat.md) | 154 | prose | md | <code>&gt; claude mcp add --transport http eachlabs https://mcp.eachlabs.ai/mcp</code> |
| [/mcp-server/claude-chat](https://docs.eachlabs.ai/mcp-server/claude-chat.md) | 179 | prose | md | <code>&gt; Enter `https://mcp.eachlabs.ai/mcp`. Leave the OAuth client ID and secret empty.</code> |
| [/plugin](https://docs.eachlabs.ai/plugin.md) | 13 | prose | md | <code>…nector &#124; The hosted each::labs MCP server at `https://mcp.eachlabs.ai/mcp`, with the model catalog, `run_model`, the workflow tools, the vid…</code> |
| [/plugin/claude](https://docs.eachlabs.ai/plugin/claude.md) | 61 | prose | md | <code>An Owner can add the connector `https://mcp.eachlabs.ai/mcp` once for the whole organization, as [Team and Enterprise plans](https://docs.ea…</code> |
| [/plugin/hermes](https://docs.eachlabs.ai/plugin/hermes.md) | 26 | code | md | <code>hermes mcp add eachlabs --url https://mcp.eachlabs.ai/mcp --auth oauth --connect-timeout 300</code> |
| [/plugin/hermes](https://docs.eachlabs.ai/plugin/hermes.md) | 33 | prose | md | <code>&#124; `hermes mcp add eachlabs …` &#124; Adds the each::labs MCP server at `https://mcp.eachlabs.ai/mcp` and opens the sign-in page in your browser &#124;</code> |
| [/video/mcp/quickstart](https://docs.eachlabs.ai/video/mcp/quickstart.md) | 24 | prose | md | <code>&gt; claude mcp add --transport http eachlabs https://mcp.eachlabs.ai/mcp</code> |
| [/video/mcp/quickstart](https://docs.eachlabs.ai/video/mcp/quickstart.md) | 32 | prose | md | <code>&gt; codex mcp add eachlabs --url https://mcp.eachlabs.ai/mcp --oauth-resource https://mcp.eachlabs.ai/mcp</code> |
| [/video/mcp/quickstart](https://docs.eachlabs.ai/video/mcp/quickstart.md) | 32 | prose | md | <code>&gt; codex mcp add eachlabs --url https://mcp.eachlabs.ai/mcp --oauth-resource https://mcp.eachlabs.ai/mcp</code> |
| [/video/mcp/quickstart](https://docs.eachlabs.ai/video/mcp/quickstart.md) | 48 | prose | md | <code>&gt; "eachlabs": { "url": "https://mcp.eachlabs.ai/mcp" }</code> |
| [/video/mcp/quickstart](https://docs.eachlabs.ai/video/mcp/quickstart.md) | 55 | prose | md | <code>… → Connectors → Add custom connector**, set the URL to `https://mcp.eachlabs.ai/mcp`, then connect and approve with your each::labs account.</code> |
| [/video/mcp/quickstart](https://docs.eachlabs.ai/video/mcp/quickstart.md) | 64 | prose | md | <code>&gt; "eachlabs": { "url": "https://mcp.eachlabs.ai/mcp" }</code> |
| [llms-full.txt (§ /agent-setup)](https://docs.eachlabs.ai/llms-full.txt) | 12 | prose | txt | <code>…API. You will add the each::labs MCP server (`https://mcp.eachlabs.ai/mcp`, streamable HTTP, OAuth) and, where your client supports them, th…</code> |
| [llms-full.txt (§ /agent-setup)](https://docs.eachlabs.ai/llms-full.txt) | 28 | code | txt | <code>claude mcp add --transport http eachlabs https://mcp.eachlabs.ai/mcp</code> |
| [llms-full.txt (§ /agent-setup)](https://docs.eachlabs.ai/llms-full.txt) | 37 | code | txt | <code>codex mcp add eachlabs --url https://mcp.eachlabs.ai/mcp</code> |
| [llms-full.txt (§ /agent-setup)](https://docs.eachlabs.ai/llms-full.txt) | 46 | code | txt | <code>url = "https://mcp.eachlabs.ai/mcp"</code> |
| [llms-full.txt (§ /agent-setup)](https://docs.eachlabs.ai/llms-full.txt) | 56 | code | txt | <code>"eachlabs": { "url": "https://mcp.eachlabs.ai/mcp" }</code> |
| [llms-full.txt (§ /agent-setup)](https://docs.eachlabs.ai/llms-full.txt) | 70 | code | txt | <code>"eachlabs": { "type": "http", "url": "https://mcp.eachlabs.ai/mcp" }</code> |
| [llms-full.txt (§ /agent-setup)](https://docs.eachlabs.ai/llms-full.txt) | 85 | code | txt | <code>"eachlabs": { "type": "remote", "url": "https://mcp.eachlabs.ai/mcp" }</code> |
| [llms-full.txt (§ /agent-setup)](https://docs.eachlabs.ai/llms-full.txt) | 94 | prose | txt | <code>…r**, enter the name `each::labs` and the URL `https://mcp.eachlabs.ai/mcp`, and finish. On Team and Enterprise plans an organization Owner a…</code> |
| [llms-full.txt (§ /agent-setup)](https://docs.eachlabs.ai/llms-full.txt) | 98 | prose | txt | <code>…servers over streamable HTTP with OAuth, add `https://mcp.eachlabs.ai/mcp` using its own method. If it does not support OAuth for remote ser…</code> |
| [llms-full.txt (§ /agent-setup)](https://docs.eachlabs.ai/llms-full.txt) | 117 | code | txt | <code>- MCP server added: &lt;yes/no&gt; (https://mcp.eachlabs.ai/mcp)</code> |
| [llms-full.txt (§ /mcp-server)](https://docs.eachlabs.ai/llms-full.txt) | 5288 | code | txt | <code>https://mcp.eachlabs.ai/mcp</code> |
| [llms-full.txt (§ /mcp-server)](https://docs.eachlabs.ai/llms-full.txt) | 5293 | prose | txt | <code>Add `https://mcp.eachlabs.ai/mcp` as a remote MCP server, with the Streamable HTTP transport, in any app that supports MCP. The app opens th…</code> |
| [llms-full.txt (§ /mcp-server/claude-chat)](https://docs.eachlabs.ai/llms-full.txt) | 5471 | prose | txt | <code>You add the hosted each::labs MCP server at `https://mcp.eachlabs.ai/mcp` to Claude as a connector. It lets Claude use each::labs tools: the…</code> |
| [llms-full.txt (§ /mcp-server/claude-chat)](https://docs.eachlabs.ai/llms-full.txt) | 5599 | prose | txt | <code>&gt; Enter `https://mcp.eachlabs.ai/mcp`. Leave the OAuth client ID and secret empty; each::labs sets them up for you.</code> |
| [llms-full.txt (§ /mcp-server/claude-chat)](https://docs.eachlabs.ai/llms-full.txt) | 5612 | prose | txt | <code>&gt; claude mcp add --transport http eachlabs https://mcp.eachlabs.ai/mcp</code> |
| [llms-full.txt (§ /mcp-server/claude-chat)](https://docs.eachlabs.ai/llms-full.txt) | 5637 | prose | txt | <code>&gt; Enter `https://mcp.eachlabs.ai/mcp`. Leave the OAuth client ID and secret empty.</code> |
| [llms-full.txt (§ /plugin)](https://docs.eachlabs.ai/llms-full.txt) | 5750 | prose | txt | <code>…nector &#124; The hosted each::labs MCP server at `https://mcp.eachlabs.ai/mcp`, with the model catalog, `run_model`, the workflow tools, the vid…</code> |
| [llms-full.txt (§ /plugin/claude)](https://docs.eachlabs.ai/llms-full.txt) | 5852 | prose | txt | <code>An Owner can add the connector `https://mcp.eachlabs.ai/mcp` once for the whole organization, as [Team and Enterprise plans](/mcp-server/cla…</code> |
| [llms-full.txt (§ /plugin/hermes)](https://docs.eachlabs.ai/llms-full.txt) | 5938 | code | txt | <code>hermes mcp add eachlabs --url https://mcp.eachlabs.ai/mcp --auth oauth --connect-timeout 300</code> |
| [llms-full.txt (§ /plugin/hermes)](https://docs.eachlabs.ai/llms-full.txt) | 5945 | prose | txt | <code>&#124; `hermes mcp add eachlabs …` &#124; Adds the each::labs MCP server at `https://mcp.eachlabs.ai/mcp` and opens the sign-in page in your browser &#124;</code> |
| [llms-full.txt (§ /video/mcp/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 11565 | prose | txt | <code>&gt; claude mcp add --transport http eachlabs https://mcp.eachlabs.ai/mcp</code> |
| [llms-full.txt (§ /video/mcp/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 11573 | prose | txt | <code>&gt; codex mcp add eachlabs --url https://mcp.eachlabs.ai/mcp --oauth-resource https://mcp.eachlabs.ai/mcp</code> |
| [llms-full.txt (§ /video/mcp/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 11573 | prose | txt | <code>&gt; codex mcp add eachlabs --url https://mcp.eachlabs.ai/mcp --oauth-resource https://mcp.eachlabs.ai/mcp</code> |
| [llms-full.txt (§ /video/mcp/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 11589 | prose | txt | <code>&gt; "eachlabs": { "url": "https://mcp.eachlabs.ai/mcp" }</code> |
| [llms-full.txt (§ /video/mcp/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 11596 | prose | txt | <code>… → Connectors → Add custom connector**, set the URL to `https://mcp.eachlabs.ai/mcp`, then connect and approve with your each::labs account.</code> |
| [llms-full.txt (§ /video/mcp/quickstart)](https://docs.eachlabs.ai/llms-full.txt) | 11605 | prose | txt | <code>&gt; "eachlabs": { "url": "https://mcp.eachlabs.ai/mcp" }</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 10 | prose | txt | <code>MCP server: https://mcp.eachlabs.ai/mcp (streamable HTTP, OAuth sign-in, no API key)</code> |

</details>

<details><summary>https://api.eachlabs.ai: 45 matches on 35 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/api-reference/ai-models-prediction/cancel-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/cancel-model-prediction.md) | 50 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/ai-models-prediction/create-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/create-model-prediction.md) | 67 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/ai-models-prediction/get-model-prediction](https://docs.eachlabs.ai/api-reference/ai-models-prediction/get-model-prediction.md) | 50 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/ai-models-prediction/run-model-prediction-synchronously](https://docs.eachlabs.ai/api-reference/ai-models-prediction/run-model-prediction-synchronously.md) | 48 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/ai-models/get-model-details](https://docs.eachlabs.ai/api-reference/ai-models/get-model-details.md) | 47 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/ai-models/list-ai-models](https://docs.eachlabs.ai/api-reference/ai-models/list-ai-models.md) | 46 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/executions/get-workflow-execution](https://docs.eachlabs.ai/api-reference/executions/get-workflow-execution.md) | 51 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/executions/list-executions-deprecated](https://docs.eachlabs.ai/api-reference/executions/list-executions-deprecated.md) | 66 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/executions/list-executions-with-cursor-pagination](https://docs.eachlabs.ai/api-reference/executions/list-executions-with-cursor-pagination.md) | 53 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/executions/list-workflow-executions](https://docs.eachlabs.ai/api-reference/executions/list-workflow-executions.md) | 51 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/openai-compatibility/create-chat-completion](https://docs.eachlabs.ai/api-reference/openai-compatibility/create-chat-completion.md) | 52 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/openai-compatibility/stream-synthesized-speech](https://docs.eachlabs.ai/api-reference/openai-compatibility/stream-synthesized-speech.md) | 60 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/openai-compatibility/transcribe-an-audio-file](https://docs.eachlabs.ai/api-reference/openai-compatibility/transcribe-an-audio-file.md) | 59 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/webhooks/get-webhook-by-execution-id](https://docs.eachlabs.ai/api-reference/webhooks/get-webhook-by-execution-id.md) | 46 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/webhooks/list-webhooks](https://docs.eachlabs.ai/api-reference/webhooks/list-webhooks.md) | 46 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/workflows/bulk-trigger-workflow-executions](https://docs.eachlabs.ai/api-reference/workflows/bulk-trigger-workflow-executions.md) | 55 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/workflows/create-workflow](https://docs.eachlabs.ai/api-reference/workflows/create-workflow.md) | 54 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api-reference/workflows/trigger-workflow-execution](https://docs.eachlabs.ai/api-reference/workflows/trigger-workflow-execution.md) | 52 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/api/overview](https://docs.eachlabs.ai/api/overview.md) | 30 | code | md | <code>https://api.eachlabs.ai</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 55 | prose | md | <code>&#124; each::api &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 56 | prose | md | <code>&#124; each::video &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 57 | prose | md | <code>&#124; each::workflows &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [/changelog](https://docs.eachlabs.ai/changelog.md) | 461 | prose | md | <code>* The API is in beta. It runs on `https://api.eachlabs.ai` as model</code> |
| [/changelog](https://docs.eachlabs.ai/changelog.md) | 488 | prose | md | <code>documented on `https://api.eachlabs.ai`. `workflows.eachlabs.run` remains</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 118 | prose | md | <code>&#124; each::api &#124; `https://api.eachlabs.ai` &#124; REST &#124;</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 119 | prose | md | <code>&#124; each::workflows &#124; `https://api.eachlabs.ai` &#124; REST &#124;</code> |
| [/llm-router/model-catalog](https://docs.eachlabs.ai/llm-router/model-catalog.md) | 47 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/storage-api-reference/uploads/create-presigned-upload-url](https://docs.eachlabs.ai/storage-api-reference/uploads/create-presigned-upload-url.md) | 49 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/storage-api-reference/uploads/delete-file](https://docs.eachlabs.ai/storage-api-reference/uploads/delete-file.md) | 50 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/video-api-reference/video/cancel-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/cancel-a-prediction.md) | 35 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/video-api-reference/video/poll-a-prediction](https://docs.eachlabs.ai/video-api-reference/video/poll-a-prediction.md) | 35 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/video-api-reference/video/submit-a-video-job](https://docs.eachlabs.ai/video-api-reference/video/submit-a-video-job.md) | 35 | code | md | <code>- url: https://api.eachlabs.ai</code> |
| [/workflows/overview](https://docs.eachlabs.ai/workflows/overview.md) | 712 | prose | md | <code>All paths are relative to `https://api.eachlabs.ai`.</code> |
| [llms-full.txt (§ /api/overview)](https://docs.eachlabs.ai/llms-full.txt) | 1062 | code | txt | <code>https://api.eachlabs.ai</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2043 | prose | txt | <code>&#124; each::api &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2044 | prose | txt | <code>&#124; each::video &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2045 | prose | txt | <code>&#124; each::workflows &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://api.eachlabs.ai` &#124;</code> |
| [llms-full.txt (§ /changelog)](https://docs.eachlabs.ai/llms-full.txt) | 2540 | prose | txt | <code>* The API is in beta. It runs on `https://api.eachlabs.ai` as model</code> |
| [llms-full.txt (§ /changelog)](https://docs.eachlabs.ai/llms-full.txt) | 2567 | prose | txt | <code>documented on `https://api.eachlabs.ai`. `workflows.eachlabs.run` remains</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3496 | prose | txt | <code>&#124; each::api &#124; `https://api.eachlabs.ai` &#124; REST &#124;</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3497 | prose | txt | <code>&#124; each::workflows &#124; `https://api.eachlabs.ai` &#124; REST &#124;</code> |
| [llms-full.txt (§ /workflows/overview)](https://docs.eachlabs.ai/llms-full.txt) | 18292 | prose | txt | <code>All paths are relative to `https://api.eachlabs.ai`.</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 57 | prose | txt | <code>&#124; each::api &#124; `https://api.eachlabs.ai` &#124; REST &#124;</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 58 | prose | txt | <code>&#124; each::workflows &#124; `https://api.eachlabs.ai` &#124; REST &#124;</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 277 | prose | txt | <code>On `https://api.eachlabs.ai`:</code> |

</details>

<details><summary>https://eachsense-agent.core.eachlabs.run: 32 matches on 13 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/authentication](https://docs.eachlabs.ai/authentication.md) | 58 | prose | md | <code>&#124; each::sense &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://eachsense-agent.core.eachlabs.run` &#124;</code> |
| [/introduction](https://docs.eachlabs.ai/introduction.md) | 120 | prose | md | <code>&#124; each::sense &#124; `https://eachsense-agent.core.eachlabs.run` &#124; REST + SSE &#124;</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 12 | code | md | <code>GET https://eachsense-agent.core.eachlabs.run/memory</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 24 | code | md | <code>curl "https://eachsense-agent.core.eachlabs.run/memory?session_id=my-session" \</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 32 | code | md | <code>"https://eachsense-agent.core.eachlabs.run/memory",</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 63 | code | md | <code>DELETE https://eachsense-agent.core.eachlabs.run/memory</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 75 | code | md | <code>curl -X DELETE "https://eachsense-agent.core.eachlabs.run/memory?session_id=my-session" \</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 93 | code | md | <code>GET https://eachsense-agent.core.eachlabs.run/sessions</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 99 | code | md | <code>curl https://eachsense-agent.core.eachlabs.run/sessions \</code> |
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | 12 | code | md | <code>POST https://eachsense-agent.core.eachlabs.run/workflow</code> |
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | 30 | code | md | <code>curl -X POST https://eachsense-agent.core.eachlabs.run/workflow \</code> |
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | 43 | code | md | <code>"https://eachsense-agent.core.eachlabs.run/workflow",</code> |
| [/sense/endpoints/workflow-builder](https://docs.eachlabs.ai/sense/endpoints/workflow-builder.md) | 59 | code | md | <code>curl -X POST https://eachsense-agent.core.eachlabs.run/workflow \</code> |
| [/sense/overview](https://docs.eachlabs.ai/sense/overview.md) | 30 | code | md | <code>https://eachsense-agent.core.eachlabs.run</code> |
| [/sense/sessions](https://docs.eachlabs.ai/sense/sessions.md) | 78 | code | md | <code>curl -X DELETE "https://eachsense-agent.core.eachlabs.run/memory?session_id=my-session" \</code> |
| [llms-full.txt (§ /authentication)](https://docs.eachlabs.ai/llms-full.txt) | 2046 | prose | txt | <code>&#124; each::sense &#124; `Authorization: Bearer YOUR_API_KEY` &#124; `https://eachsense-agent.core.eachlabs.run` &#124;</code> |
| [llms-full.txt (§ /introduction)](https://docs.eachlabs.ai/llms-full.txt) | 3498 | prose | txt | <code>&#124; each::sense &#124; `https://eachsense-agent.core.eachlabs.run` &#124; REST + SSE &#124;</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7483 | code | txt | <code>GET https://eachsense-agent.core.eachlabs.run/memory</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7495 | code | txt | <code>curl "https://eachsense-agent.core.eachlabs.run/memory?session_id=my-session" \</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7503 | code | txt | <code>"https://eachsense-agent.core.eachlabs.run/memory",</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7534 | code | txt | <code>DELETE https://eachsense-agent.core.eachlabs.run/memory</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7546 | code | txt | <code>curl -X DELETE "https://eachsense-agent.core.eachlabs.run/memory?session_id=my-session" \</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7564 | code | txt | <code>GET https://eachsense-agent.core.eachlabs.run/sessions</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7570 | code | txt | <code>curl https://eachsense-agent.core.eachlabs.run/sessions \</code> |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | 7595 | code | txt | <code>POST https://eachsense-agent.core.eachlabs.run/workflow</code> |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | 7613 | code | txt | <code>curl -X POST https://eachsense-agent.core.eachlabs.run/workflow \</code> |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | 7626 | code | txt | <code>"https://eachsense-agent.core.eachlabs.run/workflow",</code> |
| [llms-full.txt (§ /sense/endpoints/workflow-builder)](https://docs.eachlabs.ai/llms-full.txt) | 7642 | code | txt | <code>curl -X POST https://eachsense-agent.core.eachlabs.run/workflow \</code> |
| [llms-full.txt (§ /sense/overview)](https://docs.eachlabs.ai/llms-full.txt) | 7913 | code | txt | <code>https://eachsense-agent.core.eachlabs.run</code> |
| [llms-full.txt (§ /sense/sessions)](https://docs.eachlabs.ai/llms-full.txt) | 8178 | code | txt | <code>curl -X DELETE "https://eachsense-agent.core.eachlabs.run/memory?session_id=my-session" \</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 59 | prose | txt | <code>&#124; each::sense &#124; `https://eachsense-agent.core.eachlabs.run` &#124; REST + SSE &#124;</code> |
| [llms.txt](https://docs.eachlabs.ai/llms.txt) | 626 | prose | txt | <code>`POST https://eachsense-agent.core.eachlabs.run/workflow`</code> |

</details>

<details><summary>https://storage.eachlabs.ai: 18 matches on 8 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/sense/endpoints/chat-completions](https://docs.eachlabs.ai/sense/endpoints/chat-completions.md) | 128 | code | md | <code>"generations": ["https://storage.eachlabs.ai/xxx.png"],</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 50 | code | md | <code>"generated_media_urls": ["https://storage.eachlabs.ai/xxx.png"]</code> |
| [/sense/endpoints/sessions-memory](https://docs.eachlabs.ai/sense/endpoints/sessions-memory.md) | 54 | code | md | <code>"generated_media_urls": ["https://storage.eachlabs.ai/xxx.png"]</code> |
| [/sense/streaming/event-types](https://docs.eachlabs.ai/sense/streaming/event-types.md) | 95 | code | md | <code>"url": "https://storage.eachlabs.ai/abc123.png",</code> |
| [/sense/streaming/event-types](https://docs.eachlabs.ai/sense/streaming/event-types.md) | 96 | code | md | <code>"generations": ["https://storage.eachlabs.ai/abc123.png"],</code> |
| [/sense/streaming/event-types](https://docs.eachlabs.ai/sense/streaming/event-types.md) | 197 | code | md | <code>"output": "https://storage.eachlabs.ai/video.mp4",</code> |
| [/sense/streaming/event-types](https://docs.eachlabs.ai/sense/streaming/event-types.md) | 211 | code | md | <code>"output": "https://storage.eachlabs.ai/final.mp4",</code> |
| [/sense/streaming/event-types](https://docs.eachlabs.ai/sense/streaming/event-types.md) | 228 | code | md | <code>"generations": ["https://storage.eachlabs.ai/portrait.png"],</code> |
| [/sense/tools](https://docs.eachlabs.ai/sense/tools.md) | 100 | code | md | <code>"generations": ["https://storage.eachlabs.ai/portrait.png"],</code> |
| [llms-full.txt (§ /sense/endpoints/chat-completions)](https://docs.eachlabs.ai/llms-full.txt) | 7347 | code | txt | <code>"generations": ["https://storage.eachlabs.ai/xxx.png"],</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7521 | code | txt | <code>"generated_media_urls": ["https://storage.eachlabs.ai/xxx.png"]</code> |
| [llms-full.txt (§ /sense/endpoints/sessions-memory)](https://docs.eachlabs.ai/llms-full.txt) | 7525 | code | txt | <code>"generated_media_urls": ["https://storage.eachlabs.ai/xxx.png"]</code> |
| [llms-full.txt (§ /sense/streaming/event-types)](https://docs.eachlabs.ai/llms-full.txt) | 8288 | code | txt | <code>"url": "https://storage.eachlabs.ai/abc123.png",</code> |
| [llms-full.txt (§ /sense/streaming/event-types)](https://docs.eachlabs.ai/llms-full.txt) | 8289 | code | txt | <code>"generations": ["https://storage.eachlabs.ai/abc123.png"],</code> |
| [llms-full.txt (§ /sense/streaming/event-types)](https://docs.eachlabs.ai/llms-full.txt) | 8390 | code | txt | <code>"output": "https://storage.eachlabs.ai/video.mp4",</code> |
| [llms-full.txt (§ /sense/streaming/event-types)](https://docs.eachlabs.ai/llms-full.txt) | 8404 | code | txt | <code>"output": "https://storage.eachlabs.ai/final.mp4",</code> |
| [llms-full.txt (§ /sense/streaming/event-types)](https://docs.eachlabs.ai/llms-full.txt) | 8421 | code | txt | <code>"generations": ["https://storage.eachlabs.ai/portrait.png"],</code> |
| [llms-full.txt (§ /sense/tools)](https://docs.eachlabs.ai/llms-full.txt) | 8824 | code | txt | <code>"generations": ["https://storage.eachlabs.ai/portrait.png"],</code> |

</details>

<details><summary>https://eachlabs-storage.s3.amazonaws.com: 4 matches on 3 pages</summary>

| Page | Line | Context | Source | Excerpt |
|---|---:|---|---|---|
| [/storage-api-reference/uploads/create-presigned-upload-url](https://docs.eachlabs.ai/storage-api-reference/uploads/create-presigned-upload-url.md) | 109 | code | md | <code>https://eachlabs-storage.s3.amazonaws.com/uploads/...?X-Amz-Signature=...</code> |
| [/storage-api-reference/uploads/create-presigned-upload-url](https://docs.eachlabs.ai/storage-api-reference/uploads/create-presigned-upload-url.md) | 166 | code | md | <code>https://eachlabs-storage.s3.amazonaws.com/uploads/...?X-Amz-Signature=...</code> |
| [/storage/upload-file](https://docs.eachlabs.ai/storage/upload-file.md) | 89 | code | md | <code>"presigned_url": "https://eachlabs-storage.s3.amazonaws.com/uploads/...?X-Amz-Algorithm=...&amp;X-Amz-Signature=...",</code> |
| [llms-full.txt (§ /storage/upload-file)](https://docs.eachlabs.ai/llms-full.txt) | 9252 | code | txt | <code>"presigned_url": "https://eachlabs-storage.s3.amazonaws.com/uploads/...?X-Amz-Algorithm=...&amp;X-Amz-Signature=...",</code> |

</details>

## Pages

| Page | Listed in | Read from | Result |
|---|---|---|---|
| <code>/agent-setup</code> | llms.txt, sitemap | md | 138 lines |
| <code>/api-reference/ai-models-prediction/cancel-model-prediction</code> | sitemap | md | 212 lines |
| <code>/api-reference/ai-models-prediction/create-model-prediction</code> | sitemap | md | 304 lines |
| <code>/api-reference/ai-models-prediction/get-model-prediction</code> | sitemap | md | 267 lines |
| <code>/api-reference/ai-models-prediction/run-model-prediction-synchronously</code> | sitemap | md | 295 lines |
| <code>/api-reference/ai-models/get-model-details</code> | sitemap | md | 328 lines |
| <code>/api-reference/ai-models/list-ai-models</code> | sitemap | md | 214 lines |
| <code>/api-reference/executions/get-workflow-execution</code> | sitemap | md | 231 lines |
| <code>/api-reference/executions/list-executions-deprecated</code> | sitemap | md | 479 lines |
| <code>/api-reference/executions/list-executions-with-cursor-pagination</code> | sitemap | md | 365 lines |
| <code>/api-reference/executions/list-workflow-executions</code> | sitemap | md | 378 lines |
| <code>/api-reference/openai-compatibility/create-chat-completion</code> | sitemap | md | 305 lines |
| <code>/api-reference/openai-compatibility/stream-synthesized-speech</code> | sitemap | md | 286 lines |
| <code>/api-reference/openai-compatibility/transcribe-an-audio-file</code> | sitemap | md | 302 lines |
| <code>/api-reference/webhooks/get-webhook-by-execution-id</code> | sitemap | md | 262 lines |
| <code>/api-reference/webhooks/list-webhooks</code> | sitemap | md | 236 lines |
| <code>/api-reference/workflows/bulk-trigger-workflow-executions</code> | sitemap | md | 394 lines |
| <code>/api-reference/workflows/create-workflow</code> | sitemap | md | 388 lines |
| <code>/api-reference/workflows/trigger-workflow-execution</code> | sitemap | md | 353 lines |
| <code>/api/billing/get-balance</code> | sitemap | md | 124 lines |
| <code>/api/billing/get-usage</code> | sitemap | md | 157 lines |
| <code>/api/models/get-model</code> | llms.txt, sitemap | md | 185 lines |
| <code>/api/models/list-models</code> | llms.txt, sitemap | md | 105 lines |
| <code>/api/nsfw-content</code> | llms.txt, sitemap | md | 113 lines |
| <code>/api/overview</code> | llms.txt, sitemap | md | 63 lines |
| <code>/api/predictions/create-prediction</code> | llms.txt, sitemap | md | 168 lines |
| <code>/api/predictions/get-prediction</code> | llms.txt, sitemap | md | 138 lines |
| <code>/api/webhooks/get-webhook</code> | llms.txt, sitemap | md | 105 lines |
| <code>/api/webhooks/list-webhooks</code> | llms.txt, sitemap | md | 98 lines |
| <code>/api/webhooks/overview</code> | llms.txt, sitemap | md | 85 lines |
| <code>/api/webhooks/payload-reference</code> | llms.txt, sitemap | md | 128 lines |
| <code>/api/webhooks/verifying-signatures</code> | llms.txt, sitemap | md | 203 lines |
| <code>/authentication</code> | llms.txt, sitemap | md | 95 lines |
| <code>/changelog</code> | sitemap | md | 888 lines |
| <code>/end-users-and-safety</code> | llms.txt, sitemap | md | 150 lines |
| <code>/errors</code> | llms.txt, sitemap | md | 273 lines |
| <code>/introduction</code> | llms.txt, sitemap | md | 146 lines |
| <code>/llm-router/audio</code> | sitemap | md | 223 lines |
| <code>/llm-router/decisions</code> | sitemap | md | 410 lines |
| <code>/llm-router/model-catalog</code> | llms.txt, sitemap | md | 211 lines |
| <code>/llm-router/models</code> | llms.txt, sitemap | md | 858 lines |
| <code>/llm-router/overview</code> | llms.txt, sitemap | md | 105 lines |
| <code>/llm-router/quickstart</code> | llms.txt, sitemap | md | 171 lines |
| <code>/mcp-server</code> | sitemap | md | 186 lines |
| <code>/mcp-server/claude-chat</code> | sitemap | md | 278 lines |
| <code>/models/audio-music</code> | llms.txt | md | 42 lines |
| <code>/models/image-editing</code> | llms.txt | md | 54 lines |
| <code>/models/image-generation</code> | llms.txt | md | 64 lines |
| <code>/models/overview</code> | llms.txt | md | 96 lines |
| <code>/models/video-generation</code> | llms.txt | md | 70 lines |
| <code>/plugin</code> | sitemap | md | 58 lines |
| <code>/plugin/claude</code> | sitemap | md | 73 lines |
| <code>/plugin/codex</code> | sitemap | md | 56 lines |
| <code>/plugin/hermes</code> | sitemap | md | 87 lines |
| <code>/safety-identifier</code> | llms.txt, sitemap | md | 276 lines |
| <code>/sdks/javascript</code> | llms.txt, sitemap | md | 343 lines |
| <code>/sdks/python</code> | llms.txt, sitemap | md | 260 lines |
| <code>/sense/behavior-modes</code> | llms.txt, sitemap | md | 110 lines |
| <code>/sense/clarifications</code> | llms.txt, sitemap | md | 101 lines |
| <code>/sense/edge-cases</code> | llms.txt, sitemap | md | 158 lines |
| <code>/sense/endpoints/chat-completions</code> | llms.txt, sitemap | md | 165 lines |
| <code>/sense/endpoints/models</code> | llms.txt, sitemap | md | 95 lines |
| <code>/sense/endpoints/sessions-memory</code> | llms.txt, sitemap | md | 116 lines |
| <code>/sense/endpoints/workflow-builder</code> | llms.txt, sitemap | md | 114 lines |
| <code>/sense/examples</code> | llms.txt, sitemap | md | 194 lines |
| <code>/sense/overview</code> | llms.txt, sitemap | md | 95 lines |
| <code>/sense/quickstart</code> | llms.txt, sitemap | md | 130 lines |
| <code>/sense/sessions</code> | llms.txt, sitemap | md | 97 lines |
| <code>/sense/streaming/event-types</code> | llms.txt, sitemap | md | 258 lines |
| <code>/sense/streaming/implementation</code> | llms.txt, sitemap | md | 187 lines |
| <code>/sense/streaming/overview</code> | llms.txt, sitemap | md | 98 lines |
| <code>/sense/tools</code> | llms.txt, sitemap | md | 183 lines |
| <code>/sense/workflows</code> | llms.txt, sitemap | md | 111 lines |
| <code>/storage-api-reference/uploads/create-presigned-upload-url</code> | sitemap | md | 260 lines |
| <code>/storage-api-reference/uploads/delete-file</code> | sitemap | md | 217 lines |
| <code>/storage/delete-file</code> | sitemap | md | 73 lines |
| <code>/storage/overview</code> | sitemap | md | 69 lines |
| <code>/storage/upload-file</code> | sitemap | md | 177 lines |
| <code>/video-api-reference/video/cancel-a-prediction</code> | sitemap | md | 137 lines |
| <code>/video-api-reference/video/poll-a-prediction</code> | sitemap | md | 5889 lines |
| <code>/video-api-reference/video/submit-a-video-job</code> | sitemap | md | 5669 lines |
| <code>/video/abuse-and-takedown</code> | sitemap | md | 73 lines |
| <code>/video/acceptable-use</code> | sitemap | md | 70 lines |
| <code>/video/billing-limits</code> | sitemap | md | 254 lines |
| <code>/video/capabilities</code> | sitemap | md | 1806 lines |
| <code>/video/mcp/quickstart</code> | sitemap | md | 124 lines |
| <code>/video/mcp/tools</code> | sitemap | md | 3217 lines |
| <code>/video/overview</code> | sitemap | md | 65 lines |
| <code>/video/quickstart</code> | sitemap | md | 149 lines |
| <code>/video/versioning</code> | sitemap | md | 83 lines |
| <code>/workflows-api-reference/public-workflows/get-public-workflow-version</code> | sitemap | md | 430 lines |
| <code>/workflows-api-reference/public-workflows/trigger-public-workflow-version</code> | sitemap | md | 486 lines |
| <code>/workflows-api-reference/workflows/create-or-update-workflow-version</code> | sitemap | md | 563 lines |
| <code>/workflows-api-reference/workflows/get-workflow-details</code> | sitemap | md | 500 lines |
| <code>/workflows-api-reference/workflows/list-workflows</code> | sitemap | md | 454 lines |
| <code>/workflows-api-reference/workflows/update-workflow</code> | sitemap | md | 554 lines |
| <code>/workflows/concepts/fallback-configuration</code> | llms.txt, sitemap | md | 91 lines |
| <code>/workflows/concepts/parameter-references</code> | llms.txt, sitemap | md | 114 lines |
| <code>/workflows/concepts/versioning</code> | llms.txt, sitemap | md | 88 lines |
| <code>/workflows/concepts/workflow-structure</code> | llms.txt, sitemap | md | 531 lines |
| <code>/workflows/endpoints/bulk-trigger</code> | llms.txt, sitemap | md | 146 lines |
| <code>/workflows/endpoints/create-version</code> | llms.txt, sitemap | md | 208 lines |
| <code>/workflows/endpoints/create-workflow</code> | llms.txt, sitemap | md | 162 lines |
| <code>/workflows/endpoints/get-execution</code> | llms.txt, sitemap | md | 157 lines |
| <code>/workflows/endpoints/get-workflow</code> | llms.txt, sitemap | md | 152 lines |
| <code>/workflows/endpoints/list-executions</code> | llms.txt, sitemap | md | 123 lines |
| <code>/workflows/endpoints/list-workflows</code> | sitemap | md | 147 lines |
| <code>/workflows/endpoints/public-workflows</code> | llms.txt, sitemap | md | 133 lines |
| <code>/workflows/endpoints/trigger-workflow</code> | llms.txt, sitemap | md | 117 lines |
| <code>/workflows/endpoints/update-workflow</code> | llms.txt, sitemap | md | 112 lines |
| <code>/workflows/examples</code> | llms.txt, sitemap | md | 125 lines |
| <code>/workflows/overview</code> | llms.txt, sitemap | md | 732 lines |
| <code>/workflows/quickstart</code> | llms.txt, sitemap | md | 140 lines |
| <code>/workflows/webhooks</code> | llms.txt, sitemap | md | 165 lines |

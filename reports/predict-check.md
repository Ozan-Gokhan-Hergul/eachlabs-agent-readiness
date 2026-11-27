# Prediction check (F-030, insufficient balance)

**Requests sent (UTC):** 2026-11-27T12:55:54.278Z to 2026-11-27T12:55:59.762Z  
**Tool:** `npm run predict:check` (`src/predict-check/`). Raw, redacted responses: [`evidence/predict-check/`](../evidence/predict-check/).

Approved by Ozan for Session 03: two `POST /v1/prediction` calls, sent only after `GET /v1/billing/balance` returned exactly 0, so neither could spend money. A prediction ID in a response is recorded but never polled.

| ID | Request | Body sent | Status | Response body |
|---|---|---|---|---|
| balance-before | `GET /v1/billing/balance` | – | 200 | `{"balance_usd":0} ` |
| a-composer-snippet | `POST /v1/prediction` | `{"model":"minimax-h3-image-image-to-image","version":"0.0.1","input":{"size":"auto"}}` | 402 | `{"status":402,"error":"payment required","details":"Insufficient balance or billing disabled, please check your billing configuration on console!"} ` |
| b-valid-zero-balance | `POST /v1/prediction` | `{"model":"flux-schnell","version":"0.0.1","input":{"prompt":"A red bicycle leaning against a white wall"}}` | 402 | `{"status":402,"error":"payment required","details":"Insufficient balance or billing disabled, please check your billing configuration on console!"} ` |
| balance-after | `GET /v1/billing/balance` | – | 200 | `{"balance_usd":0} ` |

## Error bodies: mechanical checks

| ID | Status | Message | Names the missing fields (prompt, images) | Mentions balance | Points to a next step | Link | Request ID | Prediction ID returned |
|---|---|---|---|---|---|---|---|---|
| a-composer-snippet | 402 | `payment required` | none | yes | yes | no | yes | – |
| b-valid-zero-balance | 402 | `payment required` | none | yes | yes | no | yes | – |

"Points to a next step" is a keyword check (top up, billing, required, missing, a link). The rating is in `docs/FINDINGS.md`.

# Budget and paid-call ledger

Every paid call must be approved by Ozan in the session where it is made (see `CLAUDE.md`). This ledger is also the raw data for Part D (cost reconciliation), so fill every column.

## Balance

| Date | Event | Amount (USD) | Balance after (USD) | Note |
|---|---|---|---|---|
| 2026-11-27 | Account created | 0.00 | 0.00 | No free credits. Minimum top-up is $10. |
| 2026-11-27 | Calls 0a, 0b (402) | 0.00 | 0.00 | Balance read before and after. |

## Paid calls

Calls to paid endpoints that could not spend (balance checked to be exactly $0 first; approved by Ozan in Session 03):

| # | Date/time (UTC) | Model slug | Inputs (short) | Planned cost (USD) | `metrics.cost` (USD) | Balance before | Balance after | Dashboard cost | Prediction ID | Approved by |
|---|---|---|---|---|---|---|---|---|---|---|
| 0a | 2026-11-27 12:55:56 | minimax-h3-image-image-to-image | composer snippet body (a14): `{"size":"auto"}` only | 0.00 (balance $0) | – (402, no execution) | 0.00 | 0.00 | not checked | none returned | Ozan, Session 03 |
| 0b | 2026-11-27 12:55:58 | flux-schnell | `{"prompt":"A red bicycle leaning against a white wall"}` | 0.00 (balance $0; list price $0.003) | – (402, no execution) | 0.00 | 0.00 | not checked | none returned | Ozan, Session 03 |

Balance checks: `GET /v1/billing/balance` at 12:55:54 and 12:55:59 UTC, both `{"balance_usd":0}` ([evidence](../evidence/predict-check/)).

No call has spent money yet.

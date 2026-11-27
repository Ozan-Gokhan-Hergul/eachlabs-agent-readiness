# Findings

Status values:

- **verified**: evidence attached.
- **hypothesis**: observed but not confirmed, or the interpretation is not yet checked.
- **positive**: something that works well, worth keeping.

Severity: high / medium / low / note.

Never delete a finding. Change its status and add a dated note instead.

| ID | Area | Observation | Status | Severity | Evidence | Next step or proposed fix |
|---|---|---|---|---|---|---|
| F-001 | Signup | GitHub sign-in to a ready dashboard took about 2 minutes (GitHub's own 2FA excluded). | positive | note | Screen recording, 2026-11-27 | Keep. |
| F-002 | Signup / billing | A new account has $0.00 and no free credits. The first generation requires a top-up of at least $10 through Stripe. | verified | medium | `evidence/` dashboard and billing screenshots | Product decision, but it sets time-to-first-generation. Consider a few cents of trial credit, or say "minimum $10" before signup. |
| F-003 | Onboarding | Onboarding answer "Video generation" was selected, but the home composer opened on the Image tab. | hypothesis | low | Onboarding and home screenshots | Check whether onboarding answers personalise anything. |
| F-004 | First generation | The default image model in the composer (Minimax H3 Image) shows "Reference Images: Required", while the prompt box says "Describe the image you want to generate…". A text-only first attempt may fail. | hypothesis | medium | Home screenshot | Confirm from the model's `request_schema`. If confirmed, default to a text-to-image model. |
| F-005 | Cost display | The composer shows an image model's price as "$1.50–$3.80 per million tokens". The cost of one image is not visible. | verified (display) / hypothesis (impact) | medium | Home screenshot | Show an estimated per-image cost next to Generate. |
| F-006 | API keys | Creating a key requires copying it before "I've saved my key" is enabled. The key is masked afterwards and cannot be shown again. | positive | note | API key screenshots | Keep. |
| F-007 | API keys | The API Keys page says keys are for the "Management API". It is unclear to a newcomer whether the same key runs predictions. | hypothesis | low | API key screenshot | Check the docs' wording; suggest one sentence: "Use this key for all API calls, including predictions." |
| F-008 | Billing | The low-balance threshold field showed $6 by default, while the explanation said alerts fire below $5 and reset above $6. After setting $5.01, the explanation updated to match. | hypothesis | low | Billing screenshot | Check whether the displayed default equals the stored value. |
| F-009 | Alerts | The "Create spending alert" dialog shows the validation error "Enter a dollar amount…" before anything is typed. | verified | low | Alerts screenshot | Validate on blur or submit. |
| F-010 | Cost control | Spending alerts only send email (rolling window: last hour or last 24 hours). No hard spending cap was found in the dashboard. This matters because agents can spend through MCP. | hypothesis | high | Alerts screenshot | Check the docs for a hard cap or a per-connection budget. If none exists, propose one. |
| F-011 | MCP setup | For Claude, the dashboard MCP page says "Customize > Plugins > Add marketplace" (`eachlabs/plugin`), while `docs.eachlabs.ai/agent-setup.md` says "Customize > Connectors". | verified (texts differ) | medium | MCP page screenshot; agent-setup.md | Find which path works today; align both. |
| F-012 | Docs | The auth header differs across docs pages: `X-API-Key` on some, `Authorization: Bearer` on others. | verified (docs) / hypothesis (API behaviour) | medium | e.g. docs.eachlabs.ai/api-reference/models/get-prediction vs docs.eachlabs.ai/api/predictions/get-prediction | Session 01 maps all pages; Session 02 tests which headers the API accepts. |
| F-013 | Docs | Polling examples disagree on the terminal failure status: one waits for `"failed"`, another for `"error"`. Code built from the wrong example could poll forever. | verified (docs) / hypothesis (API behaviour) | high | docs.eachlabs.ai/api/predictions/get-prediction.md vs docs.eachlabs.ai/api/predictions/get-prediction | Session 01 maps all pages; confirm real statuses during Part D. |

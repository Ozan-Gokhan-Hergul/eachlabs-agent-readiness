---
client: Claude for Windows Claude 6.28899.6 (2f5fc5) 2026-11-20T22:01:14.000Z
model: claude-sonnet-5.5 
effort: medium 
permission mode: manual
settings: "extended thinking off; memory off; no project; no custom instructions"
date: 2026-11-28
server: eachlabs-find-models-proto 0.1.0
server_config: "local plugin find-models-proto@eachlabs-agent-readiness (Customize > Plugins > Add marketplace, local folder)"
plugin_off: "yes"
same_as_plugin_runs: "yes"
---

# Run setup: prototype server

Recorded once, before the C1 and X1 prototype runs. See `evals/RUN_GUIDE_PROTO.md`.

## Client defaults switched on

(Same list as `evals/runs/_setup.md`. Say if anything changed.)
On X1, ToolSearch load irrelevant tools such as WebSearch, Google Drive.

## Server registration

- `npm run proto:smoke` ended with OK: OK
- What was typed in Add marketplace (folder path or GitHub repo): D:\OzanHergulWS\demos\eachlabs-agent-readiness
- `/mcp` output in a new chat (server name and status): eachlabs-find-models-proto, it runs on your computer or cloud session
- Tools visible in a new chat (names): mcp__plugin_find-models-proto_eachlabs-find-models-proto__find_models, mcp__plugin_find-models-proto_eachlabs-find-models-proto__get_model_details
- each::labs plugin tools or skills visible in a new chat (should be none): none

## Tool list (verbatim)
1. mcp__plugin_find-models-proto_eachlabs-find-models-proto__find_models
Description:

Find each::labs models that meet hard constraints, cheapest first, with an estimated price for the output you describe.

Use it first, whenever the user needs a model for a task: “cheapest 5 s vertical video from text”, “a Turkish text-to-speech voice”, “image to 3D”. Filters combine with AND. Leave out any filter the user didn’t ask for.

What it returns: compact rows (slug, title, category, the filters each row matched, price) and paging fields: total_matches, returned, has_more, next_offset. If nothing matches, it says so in no_match and lists up to 3 nearest_misses, each with the filters it failed. Report that to the user; don’t silently pick a near miss.

Price, in USD: usd_from is the price at the model’s cheapest listed setting and usd_to at its most expensive. usd_at_requested is set only when a filter you passed (min_resolution) identifies the matching cost row. Never quote usd_from as the price at a higher resolution. Per-second models need duration_seconds for a total (otherwise status “rate_only”). Models priced per token, per megapixel, per processing second, per character, or without a unit come back as “unpriceable”, with the reason.

What it does NOT do: run or reserve a model, check your balance, or read the live catalog. It reads a dated snapshot (2026-11-27, 676 models); a model added since is missing. Capabilities are read from each model’s input schema; call get_model_details before you rely on a specific option. p50 runtimes (sort “p50”) come from the catalog, which doesn’t document their unit.

Tasks (categories): ai-models, image-to-3d, image-to-image, image-to-text, image-to-video, music-generation, pdf-to-text, reference-to-video, text-to-image, text-to-text, text-to-video, text-to-voice, training, utilities, video-to-image, video-to-text, video-to-video, voice-to-text, voice-to-video, voice-to-voice.

Input schema:
```json
{"$schema": "http://json-schema.org/draft-07/schema#", "properties": {"aspect_ratio": {"description": "Output aspect ratio as width:height, e.g. \"9:16\" (vertical), \"16:9\", \"1:1\". Matches models that offer this exact option.", "type": "string"}, "duration_seconds": {"description": "Clip length in seconds (video/audio). Matches models that accept exactly this length, and turns per-second prices into a total.", "type": "number"}, "inputs": {"description": "What the user can provide, e.g. [\"text\"] or [\"text\",\"image\"]. A model matches only if every input it requires is in this list. Values: text, image, video, audio.", "items": {"type": "string"}, "type": "array"}, "language": {"description": "Spoken or output language, as an ISO 639-1 code (\"tr\") or English name (\"Turkish\"). Matches voice and language options.", "type": "string"}, "limit": {"description": "Rows per page, 1–50, default 10. Over 50 is an error, never a silent cap.", "type": "number"}, "max_price_usd": {"description": "Upper limit in USD for one output (1 image, or 1 clip of duration_seconds). Compared with usd_at_requested if known, else usd_from. Unpriceable models are excluded.", "type": "number"}, "min_resolution": {"description": "Minimum output resolution (short edge), one of: 360p, 480p, 540p, 720p, 1080p, 1440p, 2160p, 4k. \"4k\" = 2160p. Models whose schema states no resolution are excluded. Also selects the price row at that resolution.", "type": "string"}, "offset": {"description": "Rows to skip. Use next_offset from the previous page.", "type": "number"}, "output_type": {"description": "What the model returns, one of: array, audio, code, image, object, text, video. 3D models report \"object\".", "type": "string"}, "sort": {"description": "\"price\" (default): cheapest first. \"p50\": fastest typical runtime first, then price; the p50 unit is undocumented, so compare models with it, not with wall-clock time.", "type": "string"}, "task": {"description": "Model category, exactly one of: ai-models, image-to-3d, image-to-image, image-to-text, image-to-video, music-generation, pdf-to-text, reference-to-video, text-to-image, text-to-text, text-to-video, text-to-voice, training, utilities, video-to-image, video-to-text, video-to-video, voice-to-text, voice-to-video, voice-to-voice. There is no text-to-3d category.", "type": "string"}}, "type": "object"}
```

2. mcp__plugin_find-models-proto_eachlabs-find-models-proto__get_model_details
Description:

Get one model’s details from the catalog snapshot: required inputs, media inputs, the options that matter (aspect ratio, duration, resolution, voice/language, with valid values and defaults), and every cost row with its unit.

Use it after find_models, before you recommend or call a model, to confirm an option exists and to see what each setting costs. Rates are in USD per the stated unit (image, second, execution, million_tokens, ...). Rows starting with “+” are add-ons charged on top.

What it does NOT do: run the model, return the full JSON schema, or read the live catalog. An unknown slug returns an error with the closest slugs; don’t guess slugs, search with find_models.

Input schema:
```json
{"$schema": "http://json-schema.org/draft-07/schema#", "properties": {"slug": {"description": "Exact model slug from find_models, e.g. \"flux-2-pro-text-to-image\".", "type": "string"}}, "required": ["slug"], "type": "object"}
```

The server also sent this instruction text alongside the tools:
Prototype each::labs model-discovery tools (an outside proposal, not the official each::labs server). Use find_models to choose a model under constraints and get_model_details to confirm options and cost rows. Read-only: they never run a model or spend money, and they read a dated catalog snapshot, not the live catalog.
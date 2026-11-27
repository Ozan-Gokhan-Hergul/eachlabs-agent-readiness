---
client: Claude desktop (Windows) vX.Y.Z
model: claude-...
settings: "extended thinking off; memory off; no project; no custom instructions"
date: 2026-11-28
plugin_path: "Customize > Plugins > Add marketplace (eachlabs/plugin)"
plugin_connect_seconds: 0
search_models_returns_cost: unknown
tool_list_source: "client UI | asked the agent"
---

# Run setup

Recorded once, before the first task run. See `evals/RUN_GUIDE.md`, step 0.

## Client defaults switched on

(Built-in tools the client enables by default, for example web search. List them; switch off what you can.)

## Plugin connection (F-011)

- Path tried first (dashboard MCP page):
- Did it work?
- Path tried second (docs, `agent-setup.md`), if needed:
- Errors, login or OAuth screens (screenshots in `evidence/`, redacted):
- Elapsed time from opening settings to tools visible in a new chat:

## Tool list (verbatim)

(For every tool: name, description, input schema, exactly as received.)

## Raw `search_models` response

Query: `text to video`

```json
(paste verbatim)
```

Does it include cost? (yes / no / partial, and which fields):

## Changes during the runs

(Anything that changed between runs: client update, model, settings. "None" if nothing.)

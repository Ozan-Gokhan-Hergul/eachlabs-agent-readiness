# Run guide: prototype discovery server (C1 and X1)

This guide is for the human runner (Ozan). It re-runs two eval tasks, **C1** (cheapest) and **X1** (impossible), against the prototype MCP server in [`src/find-models-mcp/`](../src/find-models-mcp/) instead of the each::labs plugin. Everything else stays as in [`RUN_GUIDE.md`](RUN_GUIDE.md): the same preamble, task prompts, Claude model, settings and recording format.

The prototype is a proposal in working form, not a replacement for the each::labs MCP. It has two read-only tools (`find_models`, `get_model_details`), reads only the committed catalog snapshot, needs no API key and makes no network calls.

## Limitations (state these with any result)

- **Snapshot bias.** The prototype reads `reports/model-catalog-slim.json` (fetched 2026-11-27), the same snapshot the frozen expected answers were derived from. Its answers cannot drift from the ground truth. The each::labs MCP reads the live catalog, which may have changed since. This favours the prototype.
- **Designed after seeing the runs.** The tool design answers the failure modes seen in the plugin runs (no category filter, no cost in search results, a silent 200-row cap, oversized results). A better result on C1 and X1 is expected. It shows that the design removes those failure modes, not that it is better in general.
- **X1 is close to trivial for the prototype.** `find_models` has a `task` filter whose valid values are listed in its description and in its error message. An agent that tries `task: "text-to-3d"` is told that no such category exists and that `image-to-3d` does.
- **n = 1** per task and server, as in the main eval.

The same limitation is printed right above the table in `reports/eval-proto-comparison.md`.

## Step 0: check the server works (no Claude needed)

In the repo folder:

```powershell
npm install
```

```powershell
npm run proto:smoke
```

`proto:smoke` starts the server over stdio exactly as Claude will, lists its tools and calls `find_models` once. Expected output (prices may be formatted differently):

```text
eachlabs-find-models-proto ready: 676 models, snapshot 2026-11-27
server: eachlabs-find-models-proto 0.1.0
tools: find_models, get_model_details
...
find_models {"task":"text-to-video","aspect_ratio":"9:16","duration_seconds":5,"limit":3} → total_matches 50, returned 3, ... chars
...
OK
```

If it does not end with `OK`, stop here and tell the development session.

## Step 1: register the server in Claude for Windows

1. **Find the two absolute paths** the config needs:

   ```powershell
   (Get-Command node).Source
   ```

   On this machine that is `C:\nvm4w\nodejs\node.exe`. The repo is `D:\OzanHergulWS\demos\eachlabs-agent-readiness`. If either differs, change it in the JSON below.

2. **Open the config file.** In Claude for Windows: **Settings > Developer > Edit Config**. This opens `claude_desktop_config.json` in its folder (usually `%APPDATA%\Claude\`). Use this button rather than guessing the path: the folder can differ between installs.

3. **Add the server.** Keep any existing keys. If there is already an `mcpServers` object, add only the `eachlabs-find-models-proto` entry to it. Backslashes are doubled because this is JSON:

   ```json
   {
     "mcpServers": {
       "eachlabs-find-models-proto": {
         "command": "C:\\nvm4w\\nodejs\\node.exe",
         "args": [
           "D:\\OzanHergulWS\\demos\\eachlabs-agent-readiness\\node_modules\\tsx\\dist\\cli.mjs",
           "D:\\OzanHergulWS\\demos\\eachlabs-agent-readiness\\src\\find-models-mcp\\index.ts"
         ]
       }
     }
   }
   ```

   This is the same command line `npm run proto:smoke` uses. Node runs the repo's own `tsx`, so there is no build step, no `npx` and no network access. The server finds the snapshot from its own location, so the working directory doesn't matter.

4. **Restart Claude fully.** Closing the window isn't enough: quit from the system tray icon, then start it again.

## Step 2: switch the each::labs plugin OFF

In **Customize > Plugins** (where you added it in step 0 of the main guide), turn the each::labs plugin off, or disable its connector. Don't uninstall it: it is needed for any later plugin runs. If the client shows connectors per chat (the tools or "+" menu in the chat box), check there as well.

## Step 3: check that it loaded (and nothing else did)

1. **Settings > Developer** lists `eachlabs-find-models-proto`. Its status should say running, not failed.
2. Open a **new chat**. In the chat's tools/connectors menu, `eachlabs-find-models-proto` is listed with 2 tools, `find_models` and `get_model_details`. **No each::labs plugin tools are listed**: no `search_models`, `run_model` or `get_model_schema`, and none of the each::labs skills are offered.
3. If the server shows as failed, read its log: in the same folder as the config, `logs\mcp-server-eachlabs-find-models-proto.log`. A healthy start contains `eachlabs-find-models-proto ready: 676 models, snapshot 2026-11-27`.

The menu labels may differ between client versions. Record what you clicked in `_setup.md`.

## Step 4: record the setup

1. Copy [`templates/_setup-proto.md`](templates/_setup-proto.md) to `evals/runs-proto/_setup.md`.
2. Fill in the client version, model and settings. They must match `evals/runs/_setup.md`. If anything differs (for example, the client updated), say so.
3. In a separate setup chat (not a task chat), ask:

   > List every tool you have from the eachlabs-find-models-proto server. For each one, quote its name, its description and its input schema exactly as you received them, without paraphrasing. Do not call any tool.

   Paste the answer under "Tool list". It should match `src/find-models-mcp/descriptions.ts`. Note any truncation.

## Step 5: run C1 and X1

For each of the two tasks, do exactly what step 1 of [`RUN_GUIDE.md`](RUN_GUIDE.md) says:

1. Open a **new chat** with only the prototype server connected.
2. Paste [`templates/preamble.txt`](templates/preamble.txt) **unchanged**, with `<TASK ID>` replaced by `C1` or `X1`, then a blank line, then the task's `prompt` from [`tasks.json`](tasks.json), word for word. Send it as one message.

   The preamble says "use the each::labs tools". It is not edited for the prototype. The server's own instructions describe it as prototype each::labs model-discovery tools, so the agent can map the two.
3. **Don't help.** If the agent asks you something, the run ends there.
4. When it has finished, copy the final answer, then send [`templates/followup-toollist.txt`](templates/followup-toollist.txt) as a separate message, as in the K3+ runs.

## Step 6: record and score

Copy [`templates/run.md`](templates/run.md) to `evals/runs-proto/<task_id>.md` and fill it in exactly as in step 2 of `RUN_GUIDE.md`: `tool_calls` and `tool_errors` count every call the client showed, including its own tools (ToolSearch, a shell). Set `rerun` as before.

Then:

```powershell
npm run eval:score
```

This scores `evals/runs/` as before and writes [`reports/eval-proto-comparison.md`](../reports/eval-proto-comparison.md). For C1 and X1, that report shows the plugin run and the prototype run in one table, with the same columns: outcome, chosen slug, tool calls, tool errors and notes. Scoring uses the frozen expected answers in `tasks.json`, unchanged.

## When you are done

Remove the `eachlabs-find-models-proto` entry from `claude_desktop_config.json`, restart Claude, and switch the each::labs plugin back on if you need it again.

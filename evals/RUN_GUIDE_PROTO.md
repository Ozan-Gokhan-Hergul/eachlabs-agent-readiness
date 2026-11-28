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

## Step 1: add the prototype as a local plugin

Chats in Claude for Windows (checked with 6.28899.6, installed from the Microsoft Store) run on the Claude Code engine: they take plugins from **Customize > Plugins**, support `/mcp`, and keep their state under `%USERPROFILE%\.claude\`. This client has no **Settings > Developer** menu and no `claude_desktop_config.json` to edit, so the prototype ships the same way each::labs ships its MCP: as a plugin in a marketplace.

The repo already holds what is needed:

| File | What it does |
|---|---|
| [`.claude-plugin/marketplace.json`](../.claude-plugin/marketplace.json) | Marketplace `eachlabs-agent-readiness` with one plugin, `find-models-proto`. |
| [`plugins/find-models-proto/.claude-plugin/plugin.json`](../plugins/find-models-proto/.claude-plugin/plugin.json) | The plugin manifest. |
| [`plugins/find-models-proto/.mcp.json`](../plugins/find-models-proto/.mcp.json) | Registers the stdio server `eachlabs-find-models-proto`. |

`.mcp.json` runs the same command line as `npm run proto:smoke`, with absolute paths:

```text
<NODE_PATH>
  <REPO_PATH>\node_modules\tsx\dist\cli.mjs
  <REPO_PATH>\src\find-models-mcp\index.ts
```

**Fill in the placeholders before adding the marketplace.** The committed `.mcp.json` holds placeholders, not paths, so it doesn't work until they are replaced:

- `<NODE_PATH>`: the full path to `node.exe`. Find it with `(Get-Command node).Source`.
- `<REPO_PATH>`: the full path to this repo checkout (the folder that contains `.claude-plugin\`). In JSON, write each backslash twice, for example `C:\\work\\eachlabs-agent-readiness`.

Don't commit the filled-in file: run `git update-index --skip-worktree plugins/find-models-proto/.mcp.json` once, or restore it with `git checkout -- plugins/find-models-proto/.mcp.json` after the runs.

The paths are absolute on purpose: installing a plugin copies its folder into `%USERPROFILE%\.claude\plugins\cache\`, so a relative path would point into the copy, which has no `node_modules`. The server still runs from this repo checkout, so `npm install` (step 0) must have been run here.

1. In Claude for Windows, open **Customize > Plugins > Add marketplace**.
2. Type the repo folder (the folder that contains `.claude-plugin\`):

   ```text
   <REPO_PATH>
   ```

   **Fallback**, only if the client refuses a local folder: `Ozan-Gokhan-Hergul/eachlabs-agent-readiness`. The repo is private, so this works only if the client can use your GitHub sign-in (git credentials) to clone it. It installs the same files; the server still runs from the local checkout above.
3. The marketplace `eachlabs-agent-readiness` appears with one plugin, **find-models-proto**. Install it and make sure it is enabled.
4. Start a **new chat** (plugins and their MCP servers load when a chat starts). If the client offers to restart or reload plugins, do that.

If you change a file in `plugins/` later, update the marketplace in the same Plugins screen (or remove and add it again): the installed copy does not follow the repo.

## Step 2: switch the each::labs plugin OFF

In **Customize > Plugins**, turn the each::labs plugin off. Don't uninstall it: it is needed for any later plugin runs. Make sure **find-models-proto** stays on. Then start a **new chat** again, so that neither change is half-applied.

## Step 3: check that it loaded (and nothing else did)

Plugin OFF, prototype ON, check the tool list:

1. In a new chat, type `/mcp`. It lists `eachlabs-find-models-proto` (from the plugin `find-models-proto`) as connected, not failed. It does **not** list the each::labs server (`plugin:eachlabs:eachlabs`).
2. The prototype's tools are `find_models` and `get_model_details`. In this client their full names carry the plugin prefix, for example `mcp__plugin_find-models-proto_eachlabs-find-models-proto__find_models`. **No each::labs plugin tools are listed**: no `search_models`, `run_model` or `get_model_schema`, and none of the each::labs skills are offered.
3. If the server shows as failed, run `npm run proto:smoke` again in the repo. If that ends with `OK`, the problem is the path in `.mcp.json` or the installed copy is stale (update the marketplace, step 1). A healthy start prints `eachlabs-find-models-proto ready: 676 models, snapshot 2026-11-27` on stderr.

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

In **Customize > Plugins**, turn **find-models-proto** off (or uninstall it and remove the `eachlabs-agent-readiness` marketplace), switch the each::labs plugin back on if you need it again, and start a new chat.

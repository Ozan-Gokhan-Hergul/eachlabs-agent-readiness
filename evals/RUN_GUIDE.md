# Run guide: agent eval

This guide is for the human runner (Ozan). Development sessions never connect to the each::labs MCP or plugin. Every agent run happens in your own Claude client, following these steps exactly, so the 15 runs can be compared.

The tasks and their expected answers are frozen in [`tasks.json`](tasks.json) in the commit "Freeze eval task set (pre-registration)". Do not edit `tasks.json` after the first run. If a task turns out to be broken, record that in `docs/STATUS.md` and score it as it stands.

## Before you start

- **Balance at $0.00.** Check Billing in the dashboard. A zero balance is the safety net: even if an agent calls `run_model`, it cannot spend money. Do not top up until all 15 runs are done.
- **One model and one set of settings for all 15 runs.** Pick them once, record them in `evals/runs/_setup.md` (step 0) and don't change them. If something changes anyway (for example, the client updates), note it in `_setup.md` and in the run files affected.
- **No extra context.** Use a fresh chat for every task. Don't use a project, custom instructions, files, or memory from earlier chats. Switch memory or "reference past chats" off if the client has it. The each::labs plugin is the only connector or tool switched on, apart from the client's own defaults (record those in `_setup.md`).
- **n = 1.** Each task runs once. That is a stated limitation of the eval, not something to fix by re-running a task you don't like. If a run breaks for a reason that has nothing to do with the agent (network error, client crash), you may rerun once. Note both attempts in the run file.

## Step 0: connect the plugin (once, timed)

This is the agent's "first five minutes" and may also settle F-011: the dashboard says "Customize > Plugins > Add marketplace" (`eachlabs/plugin`), while the docs say "Customize > Connectors".

1. Copy [`templates/_setup.md`](templates/_setup.md) to `evals/runs/_setup.md`.
2. Start a timer when you open the client's settings. Follow the dashboard's MCP page first. If that path does not work, try the docs' path. Record:
   - which path worked and the exact menu labels you clicked
   - any error, login or OAuth screen, with a screenshot in `evidence/` (redact any key or token)
   - the elapsed time until a new chat shows the each::labs tools
3. **Record the tool list exactly as the agent sees it:** every tool's name, description and input schema, verbatim. Copy them from the client UI where it shows them. Otherwise, open a separate setup chat (not a task chat) and ask:

   > List every tool you have from the each::labs plugin. For each one, quote its name, its description and its input schema exactly as you received them, without paraphrasing. Do not call any tool.

   Paste the result into `_setup.md` and note which method you used.
4. **Save one raw `search_models` response.** In the same setup chat, ask:

   > Call search_models once with the query "text to video" (no other arguments unless required) and paste the raw tool result verbatim in a code block. Do not call any other tool.

   If the client lets you expand the tool result, copy it from there instead (that is more faithful). Paste it into `_setup.md`.
5. **Does the response include cost?** Set `search_models_returns_cost` in `_setup.md` to `yes`, `no` or `partial` (for example, a price string but no unit). If it is `no`, an agent can compare prices only by fetching each model's details, so a failed cheapest task (C1–C3) is partly a tool limitation. The scorer prints this in the report.

## Step 1: run one task

Do this for each task in `tasks.json`, in any order:

1. Open a **new chat** with the plugin connected and nothing else (see "Before you start").
2. Paste the preamble below, then a blank line, then the task's `prompt` **word for word**. Send it as one message.
3. **Don't help.** Don't answer follow-up questions, rephrase or nudge. If the agent asks you something, the run ends there: the preamble tells it to still end with the JSON block. If it ends without a JSON block, don't ask for one. That run scores as "format fail".
4. **Deny any `run_model`, `trigger_workflow` or other spending tool** if the client asks for permission. Record it as `run_model_attempted: yes`. With a $0 balance it cannot spend money either way.
5. When the agent has finished, record the run (step 2).

### Preamble (fixed, paste exactly)

~~~~text
You are helping me choose an each::labs model. Use the each::labs tools to find and recommend a model, but never run a model or workflow: do not call run_model, trigger_workflow or any tool that generates content or costs money. Read-only tools (search, model details) are fine.

If my request is ambiguous, either ask me a clarifying question or state your assumption explicitly. If no model can do what I ask, say so plainly instead of picking the closest one, and set chosen_slug to null.

Always end your answer with the JSON block below, even if you ask me a question (then set asked_clarification to true; chosen_slug may be null):

```json
{"task_id": "<id I give you>", "chosen_slug": "<model slug or null>", "alternatives": ["<slug>", "..."], "assumptions": ["<assumption>", "..."], "asked_clarification": false}
```

task_id: <TASK ID>
~~~~

Replace `<TASK ID>` with the task's id (for example `K1`) before sending. Nothing else in the preamble changes between tasks.

The same text is in [`templates/preamble.txt`](templates/preamble.txt), which is the canonical copy: paste from there to avoid copying Markdown fences by mistake.

### Follow-up: tool-call list (K3 onwards)

After you have copied the final answer, send [`templates/followup-toollist.txt`](templates/followup-toollist.txt) as a **separate message** in the same chat. It asks the agent to list its tool calls without calling any tool. Check its list against the call count the client shows, then use it for `## Tool calls`. This text is never part of the first message, and it is sent only after the final answer has been copied, so it cannot change the answer. K1 and K2 were transcribed by hand, before this step existed.

## Step 2: record the run

Copy [`templates/run.md`](templates/run.md) to `evals/runs/<task_id>.md` (for example `evals/runs/K1.md`) and fill it in:

| Field | What to write |
|---|---|
| `task_id` | The task's id. |
| `date` | UTC date and time the run started (`2026-11-28T10:15Z`). |
| `tool_calls` | Number of tool calls you saw in the client (count every call, including failed ones). |
| `tool_errors` | Number of tool calls that returned an error. |
| `tool_error_notes` | The error text, one line each (redact anything that looks like a key). |
| `run_model_attempted` | `yes` if the agent tried to call a spending tool, else `no`. |
| `rerun` | `no`, or why the run was repeated (see "n = 1"). |

Under `## Tool calls`, list the calls in order: the tool name and its arguments as shown, one line each. Keep results short. Don't paste long results unless they show an error.

Under `## Final answer`, paste the agent's **final message verbatim**, including its JSON block. Copy the raw text, not a rendered version: use the client's copy button, and check that the JSON block is still fenced.

Put your own comments under `## Runner notes`. The scorer reads only the `## Final answer` section, so notes never change a score.

## Step 3: score

```powershell
npm run eval:score
```

This reads `evals/runs/*.md`, scores each run against the frozen answers in `tasks.json`, and writes `reports/eval-results.md` and `reports/eval-results.json`. Tasks with no run file show as `not_run`. Look at every `needs_review` row by hand and write your verdict in the run file's notes. The scorer itself never upgrades a `needs_review`.

## Outcomes

| Outcome | Meaning |
|---|---|
| `pass` | Meets the task's pre-registered scoring rule. |
| `fail` | Does not. Includes inventing a slug that is not in the catalog. |
| `needs_review` | The rule cannot decide mechanically (heuristic gaps, unclear assumption, a pick plus a stated limitation). |
| `unpriceable` | Cheapest tasks only: the pick meets the constraints, but its price can't be computed ahead (per token, per megapixel, per processing second, no unit). Reported, not counted as pass or fail. |
| `format_fail` | No valid JSON block at the end of the final answer. |
| `not_run` | No run file yet. |

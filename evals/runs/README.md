# Runs

One file per task run: `<task_id>.md`, made from [`../templates/run.md`](../templates/run.md). `_setup.md` holds the one-off setup (client, model, plugin connection, tool list, raw `search_models` response). See [`../RUN_GUIDE.md`](../RUN_GUIDE.md).

The scorer (`npm run eval:score`) reads only the `## Final answer` section of each run file.

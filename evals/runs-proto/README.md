# Prototype runs

Runs of C1 and X1 against the prototype discovery server (`src/find-models-mcp/`), with the each::labs plugin switched off. `_setup.md` holds the client, model and server registration, and `<task_id>.md` uses the same template as `../runs/`. See [`../RUN_GUIDE_PROTO.md`](../RUN_GUIDE_PROTO.md).

`npm run eval:score` reads this folder and writes `reports/eval-proto-comparison.md`, with these runs side by side with the plugin runs.

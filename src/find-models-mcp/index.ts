/**
 * eachlabs-find-models-proto: a prototype MCP server (stdio) for model discovery over the committed
 * each::labs catalog snapshot. Read-only, no API key, no network.
 *
 *   npm run proto:mcp        (normally started by an MCP client, see evals/RUN_GUIDE_PROTO.md)
 *
 * stdout carries the MCP protocol; anything else goes to stderr.
 */
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadCatalog } from "./catalog";
import { createServer } from "./server";

async function main() {
  const cat = loadCatalog();
  const server = createServer(cat);
  await server.connect(new StdioServerTransport());
  console.error(`eachlabs-find-models-proto ready: ${cat.models.length} models, snapshot ${cat.snapshotDate}`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.stack ?? err.message : err);
  process.exit(1);
});

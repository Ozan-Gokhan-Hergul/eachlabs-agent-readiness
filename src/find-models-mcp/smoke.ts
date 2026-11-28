/**
 * proto:smoke: start the prototype server over stdio exactly as an MCP client would, list its
 * tools, and call find_models once. Confirms the server works before connecting Claude.
 *
 *   npm run proto:smoke
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const tsxCli = path.join(repo, "node_modules", "tsx", "dist", "cli.mjs");
const entry = path.join(here, "index.ts");

async function main() {
  // Same command line as the Claude for Windows config in evals/RUN_GUIDE_PROTO.md.
  const transport = new StdioClientTransport({ command: process.execPath, args: [tsxCli, entry], stderr: "inherit" });
  const client = new Client({ name: "proto-smoke", version: "0.1.0" });
  await client.connect(transport);
  try {
    const info = client.getServerVersion();
    console.log(`server: ${info?.name} ${info?.version}`);
    const { tools } = await client.listTools();
    console.log(`tools: ${tools.map((t) => t.name).join(", ")}`);
    for (const t of tools) console.log(`  ${t.name}: ${t.description?.length ?? 0} chars of description, params: ${Object.keys((t.inputSchema as { properties?: object }).properties ?? {}).join(", ")}`);

    const args = { task: "text-to-video", aspect_ratio: "9:16", duration_seconds: 5, limit: 3 };
    const res = (await client.callTool({ name: "find_models", arguments: args })) as { content: Array<{ type: string; text?: string }>; isError?: boolean };
    const text = res.content.find((c) => c.type === "text")?.text ?? "";
    const body = JSON.parse(text) as { total_matches: number; returned: number; results: Array<{ slug: string; price: unknown }> };
    console.log(`find_models ${JSON.stringify(args)} → total_matches ${body.total_matches}, returned ${body.returned}, ${text.length} chars`);
    for (const r of body.results) console.log(`  ${r.slug}  ${JSON.stringify(r.price)}`);
    if (res.isError || !tools.some((t) => t.name === "find_models") || !tools.some((t) => t.name === "get_model_details")) throw new Error("smoke check failed");
    console.log("OK");
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

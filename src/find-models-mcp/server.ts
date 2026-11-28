/**
 * The MCP server: two read-only tools over the catalog snapshot. Arguments are typed loosely in
 * the input schema (plain strings rather than enums) so that a bad value reaches our own
 * validation, which answers with the valid values instead of a generic schema error.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import type { Catalog } from "./catalog";
import { findModelsDescription, findModelsParams, GET_DETAILS_DESCRIPTION, GET_DETAILS_SLUG } from "./descriptions";
import { getModelDetails } from "./details";
import { ToolInputError } from "./errors";
import { findModels } from "./find";

export const SERVER_NAME = "eachlabs-find-models-proto";

/** Shown to the agent once per session. Says what this server is, so "use the each::labs tools" maps to it. */
export const SERVER_INSTRUCTIONS =
  "Prototype each::labs model-discovery tools (an outside proposal, not the official each::labs server). " +
  "Use find_models to choose a model under constraints and get_model_details to confirm options and cost rows. " +
  "Read-only: they never run a model or spend money, and they read a dated catalog snapshot, not the live catalog.";
export const SERVER_VERSION = "0.1.0";

type ToolResult = { content: Array<{ type: "text"; text: string }>; isError?: boolean };

/** Run a tool body; argument errors become tool errors the agent can read and act on. */
export function respond(fn: () => unknown): ToolResult {
  try {
    return { content: [{ type: "text", text: JSON.stringify(fn()) }] };
  } catch (err) {
    if (err instanceof ToolInputError) return { content: [{ type: "text", text: `Error: ${err.message}` }], isError: true };
    throw err;
  }
}

export function createServer(cat: Catalog): McpServer {
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION }, { instructions: SERVER_INSTRUCTIONS });
  const p = findModelsParams(cat.categories, cat.outputTypes);

  server.registerTool(
    "find_models",
    {
      title: "Find models",
      description: findModelsDescription(cat.categories, cat.snapshotDate, cat.models.length),
      inputSchema: {
        task: z.string().optional().describe(p.task),
        output_type: z.string().optional().describe(p.output_type),
        inputs: z.array(z.string()).optional().describe(p.inputs),
        aspect_ratio: z.string().optional().describe(p.aspect_ratio),
        duration_seconds: z.number().optional().describe(p.duration_seconds),
        min_resolution: z.string().optional().describe(p.min_resolution),
        language: z.string().optional().describe(p.language),
        max_price_usd: z.number().optional().describe(p.max_price_usd),
        sort: z.string().optional().describe(p.sort),
        limit: z.number().optional().describe(p.limit),
        offset: z.number().optional().describe(p.offset),
      },
      annotations: { readOnlyHint: true, openWorldHint: false, idempotentHint: true },
    },
    async (args) => respond(() => findModels(cat, args)),
  );

  server.registerTool(
    "get_model_details",
    {
      title: "Get model details",
      description: GET_DETAILS_DESCRIPTION,
      inputSchema: { slug: z.string().describe(GET_DETAILS_SLUG) },
      annotations: { readOnlyHint: true, openWorldHint: false, idempotentHint: true },
    },
    async ({ slug }) => respond(() => getModelDetails(cat, slug)),
  );

  return server;
}

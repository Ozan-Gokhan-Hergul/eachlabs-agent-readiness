/**
 * Loads the committed catalog snapshot (reports/model-catalog-slim.json). The path is resolved
 * from this file, not from the working directory, because MCP clients start the server from a
 * folder of their own choosing. No network access: the snapshot is the only data source.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { SlimModel } from "../eval-truth/rules";

export interface Catalog {
  models: SlimModel[];
  /** UTC date the snapshot finished fetching (YYYY-MM-DD). */
  snapshotDate: string;
  categories: string[];
  outputTypes: string[];
}

export const DEFAULT_SNAPSHOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../reports/model-catalog-slim.json");

export function loadCatalog(file: string = DEFAULT_SNAPSHOT): Catalog {
  const raw = JSON.parse(readFileSync(file, "utf8")) as { snapshot: { fetchedTo?: string; generatedAt?: string }; models: SlimModel[] };
  return fromModels(raw.models, (raw.snapshot.fetchedTo ?? raw.snapshot.generatedAt ?? "").slice(0, 10));
}

export function fromModels(models: SlimModel[], snapshotDate: string): Catalog {
  const uniq = (xs: Array<string | null>) => [...new Set(xs.filter((x): x is string => !!x))].sort();
  return { models, snapshotDate, categories: uniq(models.map((m) => m.category)), outputTypes: uniq(models.map((m) => m.output_type)) };
}

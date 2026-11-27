/**
 * Reads EACHLABS_API_KEY from .env without printing it.
 * A tiny parser instead of a dependency: KEY=value lines, optional quotes, # comments.
 */
import { readFileSync } from "node:fs";

export function readApiKey(envPath = ".env"): string {
  let text: string;
  try {
    text = readFileSync(envPath, "utf8");
  } catch {
    throw new Error(`No ${envPath} file. Copy .env.example to .env and set EACHLABS_API_KEY.`);
  }
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const m = /^EACHLABS_API_KEY\s*=\s*(.*)$/.exec(line);
    if (!m) continue;
    const value = (m[1] ?? "").trim().replace(/^(['"])(.*)\1$/, "$2");
    if (!value) break;
    return value;
  }
  throw new Error(`EACHLABS_API_KEY is empty or missing in ${envPath}.`);
}

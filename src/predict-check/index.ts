/**
 * predict:check — two POST /v1/prediction calls that cannot spend money, approved by Ozan for
 * Session 03 (F-030 and the insufficient-balance error).
 *
 *   1. GET  /v1/billing/balance           must return exactly 0, or nothing is sent
 *   2. POST /v1/prediction  (a)           the composer's API snippet body from evidence/a14 (model + "size":"auto")
 *   3. POST /v1/prediction  (b)           a valid text-to-image body (prompt only) on a cheap model
 *   4. GET  /v1/billing/balance           confirms the balance is still 0
 *
 * One shot: if evidence/predict-check/ already holds results, the tool only rebuilds the report and
 * sends nothing. No retries. Responses are saved with every key redacted; a write fails if any part of
 * the key is still present. A prediction ID in a response is recorded but never polled.
 *
 * Usage: npm run predict:check
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { readApiKey } from "../lib/env";
import { assertNoSecrets, redactHeaders, redactSecrets, type Secret } from "../lib/redact";

const API = "https://api.eachlabs.ai";
const DIR = "evidence/predict-check";
const DELAY_MS = 1500;
const USER_AGENT = "eachlabs-agent-readiness/0.1";
const SECRETS: Secret[] = [];

/** Exactly what the composer's API view showed for Minimax H3 Image (evidence/a14-composer-api-slug.png). */
export const BODY_A = { model: "minimax-h3-image-image-to-image", version: "0.0.1", input: { size: "auto" } };
/** flux-schnell: required = ["prompt"], fixed $0.003 per execution (slim snapshot, 2026-11-27). */
export const BODY_B = { model: "flux-schnell", version: "0.0.1", input: { prompt: "A red bicycle leaning against a white wall" } };

interface Evidence {
  id: string;
  label: string;
  request: { method: string; url: string; headers: Record<string, string>; body: unknown };
  sentAt: string;
  durationMs: number;
  response: { status: number; statusText: string; headers: Record<string, string>; bodyText: string; bodyJson: unknown };
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function send(id: string, label: string, method: "GET" | "POST", p: string, key: string, body?: unknown): Promise<Evidence> {
  const url = API + p;
  const headers: Record<string, string> = { "User-Agent": USER_AGENT, Accept: "application/json", Authorization: `Bearer ${key}` };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const shown = { ...headers, Authorization: "Bearer [REDACTED: valid key]" };
  const t0 = Date.now();
  const res = await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), redirect: "manual" });
  const bodyText = redactSecrets(await res.text(), SECRETS);
  let bodyJson: unknown = null;
  try {
    bodyJson = JSON.parse(bodyText);
  } catch {
    // kept as text
  }
  const e: Evidence = {
    id,
    label,
    request: { method, url, headers: shown, body: body ?? null },
    sentAt: new Date(t0).toISOString(),
    durationMs: Date.now() - t0,
    response: { status: res.status, statusText: res.statusText, headers: redactHeaders(res.headers, SECRETS), bodyText, bodyJson },
  };
  const text = JSON.stringify(e, null, 2) + "\n";
  assertNoSecrets(text, SECRETS);
  await writeFile(path.join(DIR, `${id}.json`), text, "utf8");
  return e;
}

/** Balance in USD from `{"balance_usd": n}`, or null if the body has another shape. */
export function balanceOf(e: Evidence): number | null {
  const j = e.response.bodyJson as Record<string, unknown> | null;
  return e.response.status === 200 && j && typeof j.balance_usd === "number" ? j.balance_usd : null;
}

/** Any prediction ID in a response body (the call was accepted). */
export function predictionId(e: Evidence): string | null {
  const j = e.response.bodyJson as Record<string, unknown> | null;
  if (!j || typeof j !== "object") return null;
  for (const k of ["predictionID", "prediction_id", "predictionId", "id"]) if (typeof j[k] === "string") return j[k] as string;
  return null;
}

// ---------- mechanical checks for the error-body rating (the judgement is in docs/FINDINGS.md)

export interface ErrorChecks {
  message: string | null;
  namesField: string[];
  mentionsBalance: boolean;
  nextStep: boolean;
  hasLink: boolean;
  hasRequestId: boolean;
}

export function checkError(e: Evidence, fields: string[]): ErrorChecks {
  const j = e.response.bodyJson as Record<string, unknown> | null;
  const msg = j && typeof j === "object" ? (j.error ?? j.message ?? j.detail ?? null) : null;
  const text = e.response.bodyText;
  return {
    message: typeof msg === "string" ? msg : msg != null ? JSON.stringify(msg) : null,
    namesField: fields.filter((f) => new RegExp(`\\b${f}\\b`, "i").test(text)),
    mentionsBalance: /balance|credit|insufficient|top.?up|fund|payment/i.test(text),
    nextStep: /top.?up|add (funds|credit)|billing|provide|required|must|missing|https?:\/\//i.test(text),
    hasLink: /https?:\/\//i.test(text),
    hasRequestId: Object.keys(e.response.headers).some((k) => /request-?id/i.test(k)) || /request_?id/i.test(text),
  };
}

function report(evs: Evidence[], aborted: string | null): string {
  const esc = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");
  const yn = (b: boolean) => (b ? "yes" : "no");
  const L: string[] = ["# Prediction check (F-030, insufficient balance)", ""];
  L.push(`**Requests sent (UTC):** ${evs[0]?.sentAt ?? "–"} to ${evs[evs.length - 1]?.sentAt ?? "–"}  `);
  L.push("**Tool:** `npm run predict:check` (`src/predict-check/`). Raw, redacted responses: [`evidence/predict-check/`](../evidence/predict-check/).", "");
  L.push("Approved by Ozan for Session 03: two `POST /v1/prediction` calls, sent only after `GET /v1/billing/balance` returned exactly 0, so neither could spend money. A prediction ID in a response is recorded but never polled.", "");
  if (aborted) L.push(`**Aborted before any POST:** ${aborted}`, "");
  L.push("| ID | Request | Body sent | Status | Response body |", "|---|---|---|---|---|");
  for (const e of evs) {
    const b = e.response.bodyText.length > 300 ? e.response.bodyText.slice(0, 300) + "…" : e.response.bodyText;
    L.push(`| ${e.id} | \`${e.request.method} ${new URL(e.request.url).pathname}\` | ${e.request.body ? "`" + esc(JSON.stringify(e.request.body)) + "`" : "–"} | ${e.response.status} | \`${esc(b)}\` |`);
  }
  L.push("");
  const posts = evs.filter((e) => e.request.method === "POST");
  if (posts.length) {
    L.push("## Error bodies: mechanical checks", "");
    L.push("| ID | Status | Message | Names the missing fields (prompt, images) | Mentions balance | Points to a next step | Link | Request ID | Prediction ID returned |", "|---|---|---|---|---|---|---|---|---|");
    for (const e of posts) {
      const c = checkError(e, ["prompt", "images"]);
      L.push(`| ${e.id} | ${e.response.status} | ${c.message ? "`" + esc(c.message) + "`" : "–"} | ${c.namesField.join(", ") || "none"} | ${yn(c.mentionsBalance)} | ${yn(c.nextStep)} | ${yn(c.hasLink)} | ${yn(c.hasRequestId)} | ${predictionId(e) ?? "–"} |`);
    }
    L.push("", "\"Points to a next step\" is a keyword check (top up, billing, required, missing, a link). The rating is in `docs/FINDINGS.md`.", "");
  }
  return L.join("\n");
}

async function main() {
  await mkdir(DIR, { recursive: true });
  const ids = ["balance-before", "a-composer-snippet", "b-valid-zero-balance", "balance-after"];
  if (existsSync(path.join(DIR, "balance-before.json"))) {
    const evs: Evidence[] = [];
    for (const id of ids) if (existsSync(path.join(DIR, `${id}.json`))) evs.push(JSON.parse(await readFile(path.join(DIR, `${id}.json`), "utf8")) as Evidence);
    await writeFile("reports/predict-check.md", report(evs, null), "utf8");
    console.log("Evidence exists: nothing sent. Rebuilt reports/predict-check.md.");
    return;
  }
  const key = readApiKey();
  SECRETS.push({ value: key, label: "[REDACTED: valid key]" });

  const evs: Evidence[] = [];
  const before = await send("balance-before", "balance before the POSTs", "GET", "/v1/billing/balance", key);
  evs.push(before);
  const bal = balanceOf(before);
  console.log(`balance-before: ${before.response.status}, balance_usd=${bal}`);
  if (bal !== 0) {
    const why = `balance is ${bal === null ? "unreadable" : bal}, not exactly 0`;
    await writeFile("reports/predict-check.md", report(evs, why), "utf8");
    console.error(`STOP: ${why}. No POST sent.`);
    process.exit(2);
  }
  await sleep(DELAY_MS);
  const a = await send("a-composer-snippet", "composer snippet body (a14)", "POST", "/v1/prediction", key, BODY_A);
  evs.push(a);
  console.log(`a: ${a.response.status}${predictionId(a) ? " (prediction ID returned!)" : ""}`);
  await sleep(DELAY_MS);
  const b = await send("b-valid-zero-balance", "valid text-to-image body, balance 0", "POST", "/v1/prediction", key, BODY_B);
  evs.push(b);
  console.log(`b: ${b.response.status}${predictionId(b) ? " (prediction ID returned!)" : ""}`);
  await sleep(DELAY_MS);
  const after = await send("balance-after", "balance after the POSTs", "GET", "/v1/billing/balance", key);
  evs.push(after);
  console.log(`balance-after: ${after.response.status}, balance_usd=${balanceOf(after)}`);
  const md = report(evs, null);
  assertNoSecrets(md, SECRETS);
  await writeFile("reports/predict-check.md", md, "utf8");
  console.log("wrote reports/predict-check.md");
}

main().catch((err) => {
  console.error(redactSecrets(err instanceof Error ? err.message : String(err), SECRETS));
  process.exit(1);
});

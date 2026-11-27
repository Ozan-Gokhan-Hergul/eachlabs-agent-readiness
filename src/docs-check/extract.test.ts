import { describe, expect, it } from "vitest";
import { excerpt, extractAuth, extractBaseUrls, extractStatuses, htmlToMarkdownish, toLines, type Match } from "./extract";

// Small hand-written fixtures. They mimic the shapes found in API docs; they are not copies of any page.

const md = (s: string) => toLines(s.replace(/^\n/, ""));
const variants = (ms: Match[], pattern: Match["pattern"]) =>
  ms.filter((m) => m.pattern === pattern).map((m) => m.variant).sort();
const statusesWithContext = (ms: Match[]) => ms.map((m) => `${m.variant}:${m.context}`).sort();

describe("toLines", () => {
  it("marks lines inside fenced code blocks and keeps the fence language", () => {
    const lines = md("text\n```python\nx = 1\n```\nafter");
    expect(lines.map((l) => l.inCode)).toEqual([false, false, true, false, false]);
    expect(lines[2]!.lang).toBe("python");
    expect(lines[4]!.n).toBe(5);
  });

  it("does not close a ``` fence on a ~~~ line", () => {
    const lines = md("```\na\n~~~\nb\n```\nc");
    expect(lines.map((l) => l.inCode)).toEqual([false, true, true, true, false, false]);
  });
});

describe("extractAuth", () => {
  it("curl -H with X-API-Key", () => {
    const ms = extractAuth(md('```bash\ncurl https://x.test -H "X-API-Key: $KEY"\n```'));
    expect(variants(ms, "auth-scheme")).toEqual(["api-key-header"]);
    expect(variants(ms, "auth-header-casing")).toEqual(["X-API-Key"]);
    expect(ms[0]!.context).toBe("curl-header");
    expect(ms[0]!.line).toBe(2);
  });

  it("curl --header with single quotes and upper-case X-API-KEY", () => {
    const ms = extractAuth(md("```\ncurl --header 'X-API-KEY: <api-key>' https://x.test\n```"));
    expect(variants(ms, "auth-header-casing")).toEqual(["X-API-KEY"]);
    expect(ms[0]!.context).toBe("curl-header");
  });

  it("Python header dict with X-API-Key", () => {
    const ms = extractAuth(md('```python\nheaders = {"X-API-Key": api_key}\n```'));
    expect(variants(ms, "auth-scheme")).toEqual(["api-key-header"]);
    expect(ms[0]!.context).toBe("header-dict");
  });

  it("JS header object with Authorization: Bearer", () => {
    const ms = extractAuth(md('```js\nconst headers = { "Authorization": `Bearer ${key}` };\n```'));
    expect(variants(ms, "auth-scheme")).toEqual(["bearer"]);
    expect(variants(ms, "auth-header-casing")).toEqual(["Authorization"]);
    expect(ms[0]!.context).toBe("header-dict");
  });

  it("raw header line Authorization: Bearer", () => {
    const ms = extractAuth(md("```\nAuthorization: Bearer YOUR_API_KEY\n```"));
    expect(variants(ms, "auth-scheme")).toEqual(["bearer"]);
    expect(ms[0]!.context).toBe("raw-header");
  });

  it("OpenAPI securitySchemes: apiKey in header (YAML)", () => {
    const yaml = "```yaml\ncomponents:\n  securitySchemes:\n    ApiKeyAuth:\n      type: apiKey\n      in: header\n      name: X-API-Key\n```";
    const ms = extractAuth(md(yaml));
    expect(variants(ms, "auth-scheme")).toEqual(["api-key-header"]);
    expect(ms[0]!.context).toBe("openapi-securityScheme");
    expect(ms[0]!.line).toBe(7);
  });

  it("OpenAPI securitySchemes: http bearer (JSON)", () => {
    const json = '```json\n"securitySchemes": {\n  "bearerAuth": {\n    "type": "http",\n    "scheme": "bearer"\n  }\n}\n```';
    const ms = extractAuth(md(json));
    expect(variants(ms, "auth-scheme")).toEqual(["bearer"]);
    expect(ms[0]!.context).toBe("openapi-securityScheme");
  });

  it("prose that names the Bearer scheme", () => {
    const ms = extractAuth(md("All APIs authenticate with a Bearer token in the `Authorization` header."));
    expect(variants(ms, "auth-scheme")).toEqual(["bearer"]);
    expect(ms[0]!.context).toBe("prose");
    expect(ms[0]!.inCode).toBe(false);
  });

  it("reports header casing separately from scheme, and ignores lines with neither", () => {
    const ms = extractAuth(md("```\nx-api-key: abc\nContent-Type: application/json\n```"));
    expect(variants(ms, "auth-header-casing")).toEqual(["x-api-key"]);
    expect(variants(ms, "auth-scheme")).toEqual(["api-key-header"]);
    expect(ms.every((m) => m.line === 2)).toBe(true);
  });
});

describe("extractStatuses", () => {
  it('JS membership: ["success", "error", "cancelled"].includes(data.status)', () => {
    const ms = extractStatuses(md('```js\nif (["success", "error", "cancelled"].includes(data.status)) break;\n```'));
    expect(statusesWithContext(ms)).toEqual(["cancelled:membership", "error:membership", "success:membership"]);
  });

  it('Python membership: if data["status"] in ("success", "failed", "cancelled"):', () => {
    const ms = extractStatuses(md('```python\nif data["status"] in ("success", "failed", "cancelled"):\n    break\n```'));
    expect(statusesWithContext(ms)).toEqual(["cancelled:membership", "failed:membership", "success:membership"]);
  });

  it('comparison: status === "failed"', () => {
    const ms = extractStatuses(md('```js\nif (status === "failed") throw new Error(msg);\n```'));
    expect(statusesWithContext(ms)).toEqual(["failed:comparison"]);
  });

  it("comparison: status == 'error' (single quotes, attribute access)", () => {
    const ms = extractStatuses(md("```python\nif result.status == 'error':\n    raise RuntimeError()\n```"));
    expect(statusesWithContext(ms)).toEqual(["error:comparison"]);
  });

  it('comparison: data["status"] != "success" and reversed operands', () => {
    const ms = extractStatuses(md('```python\nwhile data["status"] != "success" and "failed" != data["status"]:\n```'));
    expect(statusesWithContext(ms)).toEqual(["failed:comparison", "success:comparison"]);
  });

  it('JSON field: "status": "success"', () => {
    const ms = extractStatuses(md('```json\n{ "id": "abc", "status": "success", "output": "https://x.test/o.png" }\n```'));
    expect(statusesWithContext(ms)).toEqual(["success:json-field"]);
  });

  it("OpenAPI enum inline: status: { type: string, enum: [ ... ] }", () => {
    const yaml = "```yaml\nstatus:\n  type: string\n  enum: [queued, processing, success, failed]\n```";
    const ms = extractStatuses(md(yaml));
    expect(statusesWithContext(ms)).toEqual(["failed:enum", "processing:enum", "queued:enum", "success:enum"]);
  });

  it("OpenAPI enum multi-line YAML list", () => {
    const yaml = "```yaml\nstatus:\n  type: string\n  description: Prediction state\n  enum:\n    - success\n    - error\n  example: success\n```";
    const ms = extractStatuses(md(yaml));
    expect(statusesWithContext(ms)).toEqual(["error:enum", "success:enum"]);
  });

  it("JSON Schema enum multi-line array", () => {
    const json = '```json\n"status": {\n  "type": "string",\n  "enum": [\n    "success",\n    "canceled"\n  ]\n}\n```';
    const ms = extractStatuses(md(json));
    expect(statusesWithContext(ms)).toEqual(["canceled:enum", "success:enum"]);
  });

  it("ignores enums that are not about status", () => {
    const yaml = "```yaml\naspect_ratio:\n  type: string\n  enum: [square, portrait, landscape]\n```";
    expect(extractStatuses(md(yaml))).toEqual([]);
  });

  it("status collection defined once and used later", () => {
    const ms = extractStatuses(md('```python\nTERMINAL_STATUSES = {"success", "failed", "canceled"}\nif s in TERMINAL_STATUSES: break\n```'));
    expect(statusesWithContext(ms)).toEqual(["canceled:status-collection", "failed:status-collection", "success:status-collection"]);
  });

  it("switch cases on known statuses", () => {
    const ms = extractStatuses(md('```ts\nswitch (p.status) {\n  case "succeeded": return p;\n  case "error": throw x;\n}\n```'));
    expect(statusesWithContext(ms)).toEqual(["error:switch-case", "succeeded:switch-case"]);
  });

  it("prose and tables under a status heading", () => {
    const text = "## Prediction status\n\n| Value | Meaning |\n|---|---|\n| `success` | Done |\n| `failed` | Something broke |\n\n## Output\n\n| `error` | unrelated table |";
    const ms = extractStatuses(md(text));
    expect(statusesWithContext(ms)).toEqual(["failed:prose", "success:prose"]);
  });

  it("does not count unrelated quoted words or type names", () => {
    const ms = extractStatuses(md('```python\nif mode in ("fast", "error"):\n    pass\nstatus: string\n```'));
    expect(ms).toEqual([]);
  });

  it("does not treat field names in a prose JSON body as a membership check", () => {
    const ms = extractStatuses(md('Poll the status: send `{"model": "m", "input": {"capability": "x"}}` in the request.'));
    expect(ms).toEqual([]);
  });

  it("membership via new Set([...]).has(status) and Python result.get(\"status\") not in [...]", () => {
    const ms = extractStatuses(md('```\nif (new Set(["success", "failed"]).has(p.status)) {}\nwhile result.get("status") not in ["success", "error"]:\n```'));
    expect(statusesWithContext(ms)).toEqual(["error:membership", "failed:membership", "success:membership", "success:membership"]);
  });

  it("reports each literal once per line, with the first matching context", () => {
    const ms = extractStatuses(md('```js\nif (status === "failed" || ["failed"].includes(status)) {}\n```'));
    expect(statusesWithContext(ms)).toEqual(["failed:comparison"]);
  });
});

describe("extractBaseUrls", () => {
  it("collects each::labs API origins with version prefix and skips docs/site links", () => {
    const text = [
      "```bash",
      "curl https://api.eachlabs.ai/v1/prediction/abc",
      "curl https://eachsense-agent.core.eachlabs.run/v1/chat/completions",
      "```",
      "See https://docs.eachlabs.ai/errors and https://www.eachlabs.ai/api-keys",
      "BASE = \"https://api.eachlabs.ai\"",
    ].join("\n");
    const ms = extractBaseUrls(md(text));
    expect(ms.map((m) => `${m.variant}@${m.line}`)).toEqual([
      "https://api.eachlabs.ai/v1@2",
      "https://eachsense-agent.core.eachlabs.run/v1@3",
      "https://api.eachlabs.ai@6",
    ]);
    expect(ms[0]!.context).toBe("code");
  });
});

describe("htmlToMarkdownish", () => {
  it("turns <pre> into fenced code so extractors see it as code", () => {
    const html = '<html><script>var a="X-API-Key"</script><p>Intro</p><pre><code>status == &quot;failed&quot;</code></pre></html>';
    const lines = toLines(htmlToMarkdownish(html));
    const code = lines.filter((l) => l.inCode).map((l) => l.text);
    expect(code).toEqual(['status == "failed"']);
    expect(lines.some((l) => l.text.includes("X-API-Key"))).toBe(false);
  });
});

describe("excerpt", () => {
  it("collapses whitespace and redacts long key-like tokens but keeps CONSTANT_NAMES", () => {
    const e = excerpt('   -H "X-API-Key: sk1234567890abcdefghijklmnopqrstuvwxyz"   YOUR_EACHLABS_API_KEY_PLACEHOLDER_VALUE_X1');
    expect(e).toBe('-H "X-API-Key: [redacted]" YOUR_EACHLABS_API_KEY_PLACEHOLDER_VALUE_X1');
  });

  it("caps the length", () => {
    expect(excerpt("a ".repeat(300)).length).toBeLessThanOrEqual(142);
  });
});

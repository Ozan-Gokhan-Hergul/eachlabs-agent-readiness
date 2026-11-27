/**
 * Redaction helpers. The each::labs API key must never reach a file, log or report.
 *
 * - `redactSecrets` replaces every occurrence of each secret with a label.
 * - `assertNoSecrets` throws if any secret (or a long-enough fragment of one) is still present.
 *   Writers call it on the final serialized text, so a bug in redaction stops the write.
 */

export interface Secret {
  value: string;
  label: string; // e.g. "[REDACTED: valid key]"
}

/** Headers whose values are never written, whatever they contain. */
export const SENSITIVE_HEADERS = new Set(["authorization", "x-api-key", "cookie", "set-cookie", "proxy-authorization"]);

export function redactSecrets(text: string, secrets: Secret[]): string {
  let out = text;
  // Longest first, so a secret that contains another is replaced whole.
  for (const s of [...secrets].sort((a, b) => b.value.length - a.value.length)) {
    if (!s.value) continue;
    out = out.split(s.value).join(s.label);
  }
  return out;
}

/** Minimum fragment length checked by assertNoSecrets. Short enough to catch partial leaks. */
export const FRAGMENT_LEN = 12;

export function findSecretLeak(text: string, secrets: Secret[]): string | null {
  for (const s of secrets) {
    const v = s.value;
    if (!v) continue;
    if (v.length <= FRAGMENT_LEN) {
      if (text.includes(v)) return s.label;
      continue;
    }
    for (let i = 0; i + FRAGMENT_LEN <= v.length; i++) {
      if (text.includes(v.slice(i, i + FRAGMENT_LEN))) return s.label;
    }
  }
  return null;
}

export function assertNoSecrets(text: string, secrets: Secret[]): void {
  const leak = findSecretLeak(text, secrets);
  // The message names the label only, never the value.
  if (leak) throw new Error(`Refusing to write: output contains (part of) ${leak}`);
}

/** Copy response headers, replacing sensitive header values and any secret inside other values. */
export function redactHeaders(headers: Headers, secrets: Secret[]): Record<string, string> {
  const out: Record<string, string> = {};
  headers.forEach((value, name) => {
    const n = name.toLowerCase();
    out[n] = SENSITIVE_HEADERS.has(n) ? "[REDACTED]" : redactSecrets(value, secrets);
  });
  return out;
}

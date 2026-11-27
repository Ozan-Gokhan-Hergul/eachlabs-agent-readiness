import { describe, expect, it } from "vitest";
import { assertNoSecrets, findSecretLeak, redactHeaders, redactSecrets, type Secret } from "./redact";

const KEY = "fake_test_key_0123456789abcdefABCDEF";
const secrets: Secret[] = [{ value: KEY, label: "[REDACTED: valid key]" }];

describe("redactSecrets", () => {
  it("replaces every occurrence", () => {
    const s = redactSecrets(`Bearer ${KEY} and again ${KEY}`, secrets);
    expect(s).toBe("Bearer [REDACTED: valid key] and again [REDACTED: valid key]");
    expect(findSecretLeak(s, secrets)).toBeNull();
  });

  it("replaces the longer secret first when one contains another", () => {
    const s = redactSecrets("abcdef-123456", [
      { value: "abcdef", label: "[A]" },
      { value: "abcdef-123456", label: "[B]" },
    ]);
    expect(s).toBe("[B]");
  });
});

describe("assertNoSecrets", () => {
  it("throws on the full key", () => {
    expect(() => assertNoSecrets(`{"k":"${KEY}"}`, secrets)).toThrow(/valid key/);
  });

  it("throws on a partial key (fragment)", () => {
    expect(() => assertNoSecrets(`...${KEY.slice(5, 20)}...`, secrets)).toThrow();
  });

  it("does not put the key in the error message", () => {
    try {
      assertNoSecrets(KEY, secrets);
    } catch (e) {
      expect(String(e)).not.toContain(KEY.slice(0, 12));
    }
  });

  it("passes clean text", () => {
    expect(() => assertNoSecrets('{"error":"Invalid or missing API key"}', secrets)).not.toThrow();
  });
});

describe("redactHeaders", () => {
  it("redacts sensitive headers and secrets inside other headers", () => {
    const h = new Headers({
      "Set-Cookie": "session=abc",
      "X-Debug": `key=${KEY}`,
      "Content-Type": "application/json",
    });
    const out = redactHeaders(h, secrets);
    expect(out["set-cookie"]).toBe("[REDACTED]");
    expect(out["x-debug"]).toBe("key=[REDACTED: valid key]");
    expect(out["content-type"]).toBe("application/json");
  });
});

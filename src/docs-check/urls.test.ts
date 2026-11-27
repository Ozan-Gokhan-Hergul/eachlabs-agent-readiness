import { describe, expect, it } from "vitest";
import { extractLinks, normalizeUrl, parseSitemap } from "./urls";

describe("normalizeUrl", () => {
  it("treats .md, trailing slash, fragment and host case as the same page", () => {
    const forms = [
      "https://docs.eachlabs.ai/agent-setup.md",
      "https://DOCS.eachlabs.ai/agent-setup/",
      "https://docs.eachlabs.ai/agent-setup#steps",
      "/agent-setup",
      "agent-setup.md",
    ];
    expect(new Set(forms.map((f) => normalizeUrl(f, "https://docs.eachlabs.ai/llms.txt")))).toEqual(
      new Set(["https://docs.eachlabs.ai/agent-setup"]),
    );
  });

  it("keeps the query string and normalizes the root", () => {
    expect(normalizeUrl("https://docs.eachlabs.ai/?a=1")).toBe("https://docs.eachlabs.ai?a=1");
    expect(normalizeUrl("https://docs.eachlabs.ai/")).toBe("https://docs.eachlabs.ai");
  });

  it("rejects non-http links", () => {
    expect(normalizeUrl("mailto:x@example.com")).toBeNull();
  });
});

describe("extractLinks", () => {
  it("finds relative markdown links and bare URLs with line numbers, without double counting", () => {
    const text = [
      "# Title",
      "- [Overview](/api/overview) and [Errors](/errors#codes)",
      "Agent setup: https://docs.eachlabs.ai/agent-setup.md (for agents).",
      "API: `https://api.eachlabs.ai/v1/models`",
      "[Home](https://docs.eachlabs.ai/introduction)",
    ].join("\n");
    const links = extractLinks(text, "https://docs.eachlabs.ai/llms.txt");
    expect(links.map((l) => `${l.line}:${l.kind}:${l.normalized}`)).toEqual([
      "2:markdown-link:https://docs.eachlabs.ai/api/overview",
      "2:markdown-link:https://docs.eachlabs.ai/errors",
      "3:bare-url:https://docs.eachlabs.ai/agent-setup",
      "4:bare-url:https://api.eachlabs.ai/v1/models",
      "5:markdown-link:https://docs.eachlabs.ai/introduction",
    ]);
  });
});

describe("parseSitemap", () => {
  it("returns loc values", () => {
    const xml = "<urlset><url><loc>https://docs.eachlabs.ai/a</loc></url><url><loc> https://docs.eachlabs.ai/b?x=1&amp;y=2 </loc></url></urlset>";
    expect(parseSitemap(xml)).toEqual(["https://docs.eachlabs.ai/a", "https://docs.eachlabs.ai/b?x=1&y=2"]);
  });
});

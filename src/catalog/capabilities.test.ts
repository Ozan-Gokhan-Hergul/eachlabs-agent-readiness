import { describe, expect, it } from "vitest";
import { extractCapabilities, fmtMedia, fmtOptions, is9x16, mediaKind } from "./capabilities";

describe("is9x16", () => {
  it("matches ratios and portrait pixel sizes", () => {
    expect(is9x16("9:16")).toBe(true);
    expect(is9x16("1080x1920")).toBe(true);
    expect(is9x16("720x1280")).toBe(true);
    expect(is9x16("16:9")).toBe(false);
    expect(is9x16("768x1536")).toBe(false); // 1:2
  });
});

describe("mediaKind", () => {
  it("classifies by field name and title", () => {
    expect(mediaKind("first_frame_url", {})).toBe("image");
    expect(mediaKind("video_url", {})).toBe("video");
    expect(mediaKind("audio", {})).toBe("audio");
    expect(mediaKind("file", {})).toBe("file");
  });
});

describe("extractCapabilities", () => {
  // Shapes taken from real catalog entries (magi-2, minimax-h3-image-image-to-image style), trimmed.
  const video = {
    type: "object",
    required: ["prompt", "image_url"],
    properties: {
      prompt: { type: "string" },
      image_url: { type: "string", format: "uri", title: "Start Frame" },
      aspect_ratio: { type: "string", enum: ["16:9", "1:1", "9:16"], default: "16:9" },
      duration: { type: "integer", enum: [4, 5, 6] },
      resolution: { type: "string", enum: ["720p", "1080p"] },
      output_format: { type: "string", enum: ["mp4"] },
      seed: { type: "integer" },
    },
  };

  it("extracts aspect, duration, resolution and a required image input", () => {
    const c = extractCapabilities(video, "video");
    expect(c.supports9x16).toBe("yes");
    expect(c.duration[0]?.values).toEqual([4, 5, 6]);
    expect(c.resolution[0]?.values).toEqual(["720p", "1080p"]);
    expect(c.mediaInputs).toEqual([{ field: "image_url", kind: "image", required: true, multiple: false }]);
    expect(c.textOnlyPossible).toBe(false);
    expect(fmtMedia(c.mediaInputs)).toBe("image_url (image, required)");
  });

  it("treats an array of URIs as a multiple media input and drops null enum values", () => {
    const c = extractCapabilities(
      {
        required: ["prompt"],
        properties: {
          prompt: { type: "string" },
          reference_image_urls: { type: "array", items: { type: "string", format: "uri" }, maxItems: 9 },
          quality: { type: ["string", "null"], enum: ["low", "high", null] },
        },
      },
      "video",
    );
    expect(c.mediaInputs[0]).toMatchObject({ field: "reference_image_urls", multiple: true, maxItems: 9, required: false });
    expect(c.textOnlyPossible).toBe(true);
    expect(c.resolution[0]?.values).toEqual(["low", "high"]);
    expect(c.supports9x16).toBe("no"); // visual output, no aspect field, no width/height
  });

  it("reports unknown 9:16 support for free-form sizes and n/a for audio", () => {
    expect(extractCapabilities({ properties: { size: { type: "string" } } }, "image").supports9x16).toBe("unknown");
    const audio = extractCapabilities(
      { properties: { text: { type: "string" }, voice: { type: "string", enum: ["a", "b"] }, language: { type: "string" } } },
      "audio",
    );
    expect(audio.supports9x16).toBe("n/a");
    expect(fmtOptions(audio.voiceLanguage)).toBe("voice: a, b; language: free-form");
  });

  it("does not treat enum fields or output_format as media inputs", () => {
    const c = extractCapabilities({ properties: { image_format: { type: "string", enum: ["png"] }, output_format: { type: "string" } } }, "image");
    expect(c.mediaInputs).toEqual([]);
  });

  it("flags conditional schemas", () => {
    expect(extractCapabilities({ properties: {}, allOf: [] }, "image").conditionalSchema).toBe(true);
  });
});

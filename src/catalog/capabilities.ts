/**
 * Flat "capabilities" an agent would match on, extracted from a model's request_schema.
 * Heuristic by property name and JSON Schema shape; the raw schema is kept next to it in the
 * JSON report so every value can be checked against the source.
 */

type Json = Record<string, unknown>;

export interface Options {
  field: string;
  values?: Array<string | number | boolean>; // enum values (null dropped)
  min?: number;
  max?: number;
  default?: unknown;
  freeForm?: boolean; // no enum and no bounds: any value the provider accepts
}

export type MediaKind = "image" | "video" | "audio" | "file";

export interface MediaInput {
  field: string;
  kind: MediaKind;
  required: boolean;
  multiple: boolean;
  maxItems?: number;
}

export interface Capabilities {
  aspect: Options[];
  supports9x16: "yes" | "no" | "unknown" | "n/a";
  duration: Options[];
  resolution: Options[];
  voiceLanguage: Options[];
  mediaInputs: MediaInput[];
  textOnlyPossible: boolean; // no required media input
  conditionalSchema: boolean; // if/then/allOf/not present: `required` may change with inputs
}

const ASPECT = /^(aspect_ratio|ratio|size|image_size|output_size|dimensions)$/i;
const DURATION = /(^|_)(duration|length|seconds|num_frames|frame_count)($|_)/i;
const RESOLUTION = /^(resolution|quality|output_quality|video_quality|upscale_factor|megapixels)$/i;
const VOICE_LANG = /^(voice|voice_id|voice_ids|language|language_code|language_boost|output_language|lang|speaker\d*_voice|accent)$/i;
const MEDIA_NAME = /(image|video|audio|mask|frame|photo|voice_sample|speech|music|file|_url$|_urls$|^url$|^urls$)/i;

function typesOf(p: Json): string[] {
  const t = p.type;
  if (Array.isArray(t)) return t.map(String);
  if (typeof t === "string") return [t];
  const alts = (p.anyOf ?? p.oneOf) as Json[] | undefined;
  return Array.isArray(alts) ? alts.flatMap((a) => typesOf(a)) : [];
}

function enumOf(p: Json): Array<string | number | boolean> | undefined {
  const e = (p.enum ?? (p.items as Json | undefined)?.enum) as unknown[] | undefined;
  if (Array.isArray(e)) return e.filter((v): v is string | number | boolean => v !== null);
  const alts = (p.anyOf ?? p.oneOf) as Json[] | undefined;
  if (Array.isArray(alts)) {
    const vals = alts.flatMap((a) => enumOf(a) ?? (a.const !== undefined && a.const !== null ? [a.const as string] : []));
    return vals.length ? vals : undefined;
  }
  return undefined;
}

function options(field: string, p: Json): Options {
  const o: Options = { field };
  const values = enumOf(p);
  if (values) o.values = values;
  if (typeof p.minimum === "number") o.min = p.minimum;
  if (typeof p.maximum === "number") o.max = p.maximum;
  if (p.default !== undefined) o.default = p.default;
  if (!values && o.min === undefined && o.max === undefined) o.freeForm = true;
  return o;
}

function isUri(p: Json): boolean {
  if (p.format === "uri" || p.format === "url") return true;
  const items = p.items as Json | undefined;
  if (items && (items.format === "uri" || items.format === "url")) return true;
  const alts = (p.anyOf ?? p.oneOf) as Json[] | undefined;
  return Array.isArray(alts) && alts.some((a) => isUri(a));
}

export function mediaKind(field: string, p: Json): MediaKind {
  const text = `${field} ${String(p.title ?? "")}`.toLowerCase();
  if (/video/.test(text)) return "video";
  if (/audio|voice_sample|speech|music|sound|\bvoice\b/.test(text)) return "audio";
  if (/image|frame|mask|photo|picture/.test(text)) return "image";
  return "file";
}

function isMediaInput(field: string, p: Json): boolean {
  const types = typesOf(p);
  const stringish = types.includes("string") || types.includes("array");
  if (!stringish) return false;
  if (enumOf(p)) return false; // an enum of choices, not an upload
  if (isUri(p)) return true;
  // Name-based fallback for URL fields declared without `format`. Excludes formats/settings.
  return MEDIA_NAME.test(field) && !/(format|size|count|num_|resolution|quality|_type$|mode$|strength|scale|ratio)/i.test(field);
}

/** "9:16" or a WxH that is portrait 9:16 within 2%. */
export function is9x16(v: string): boolean {
  if (/^9\s*:\s*16$/.test(v)) return true;
  const m = /^(\d+)\s*[x×*]\s*(\d+)$/i.exec(v);
  if (!m) return false;
  const w = Number(m[1]);
  const h = Number(m[2]);
  return w > 0 && Math.abs(h / w - 16 / 9) / (16 / 9) < 0.02;
}

export function extractCapabilities(schema: unknown, outputType: string): Capabilities {
  const s = (schema ?? {}) as Json;
  const props = (s.properties ?? {}) as Record<string, Json>;
  const required = new Set(Array.isArray(s.required) ? (s.required as string[]) : []);
  const caps: Capabilities = {
    aspect: [],
    supports9x16: "n/a",
    duration: [],
    resolution: [],
    voiceLanguage: [],
    mediaInputs: [],
    textOnlyPossible: true,
    conditionalSchema: ["if", "then", "allOf", "anyOf", "oneOf", "not"].some((k) => k in s),
  };
  for (const [field, p] of Object.entries(props)) {
    if (ASPECT.test(field)) caps.aspect.push(options(field, p));
    else if (DURATION.test(field) && !isMediaInput(field, p)) caps.duration.push(options(field, p));
    else if (RESOLUTION.test(field)) caps.resolution.push(options(field, p));
    else if (VOICE_LANG.test(field)) caps.voiceLanguage.push(options(field, p));
    else if (isMediaInput(field, p)) {
      const multiple = typesOf(p).includes("array");
      const mi: MediaInput = { field, kind: mediaKind(field, p), required: required.has(field), multiple };
      if (multiple && typeof p.maxItems === "number") mi.maxItems = p.maxItems;
      caps.mediaInputs.push(mi);
    }
  }
  caps.textOnlyPossible = !caps.mediaInputs.some((m) => m.required);

  const visual = outputType === "image" || outputType === "video" || outputType === "array";
  if (caps.aspect.length) {
    const vals = caps.aspect.flatMap((a) => (a.values ?? []).map(String));
    if (vals.some(is9x16)) caps.supports9x16 = "yes";
    else if (caps.aspect.some((a) => a.freeForm || a.values?.some((v) => /custom|auto/i.test(String(v)))))
      caps.supports9x16 = "unknown";
    else caps.supports9x16 = "no";
  } else if (visual) {
    caps.supports9x16 = ("width" in props && "height" in props) ? "unknown" : "no";
  }
  return caps;
}

/** One-line rendering of Options for the Markdown table. */
export function fmtOptions(list: Options[], maxValues = 8): string {
  return list
    .map((o) => {
      let v: string;
      if (o.values) {
        const shown = o.values.slice(0, maxValues).map(String);
        v = shown.join(", ") + (o.values.length > maxValues ? `, … (${o.values.length})` : "");
      } else if (o.min !== undefined || o.max !== undefined) v = `${o.min ?? ""}–${o.max ?? ""}`;
      else v = "free-form";
      return `${o.field}: ${v}`;
    })
    .join("; ");
}

export function fmtMedia(list: MediaInput[]): string {
  return list
    .map((m) => `${m.field} (${m.kind}${m.multiple ? `[]${m.maxItems ? "≤" + m.maxItems : ""}` : ""}${m.required ? ", required" : ""})`)
    .join("; ");
}

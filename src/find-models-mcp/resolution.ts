/**
 * Resolution as a single number: the short edge in pixels. The catalog's resolution options are
 * free-form strings (720p, 1080P, 4k, 2K, 1440x2560, 1MP, hd …) or quality words (low, high)
 * that say nothing about pixels. This is a heuristic, and the tool description says so.
 */
import type { SlimModel } from "../eval-truth/rules";

/** Values a caller may pass as `min_resolution`, with their short edge in pixels. */
export const MIN_RESOLUTION_VALUES: Record<string, number> = {
  "360p": 360,
  "480p": 480,
  "540p": 540,
  "720p": 720,
  "1080p": 1080,
  "1440p": 1440,
  "2160p": 2160,
  "4k": 2160,
};

const NAMED: Record<string, number> = { sd: 480, hd: 720, fhd: 1080, qhd: 1440, uhd: 2160 };

/**
 * Short edge in pixels for one option value, or null if the value doesn't name a size.
 * "Nk": images are taken as square (N × 1024); video and others as 16:9 UHD-style (N × 540, so 4k → 2160).
 */
export function shortEdge(value: string | number | boolean, outputType = "video"): number | null {
  if (typeof value === "boolean") return null;
  if (typeof value === "number") return value >= 100 ? value : null;
  const v = value.trim().toLowerCase();
  let m = /^(\d{3,4})p$/.exec(v);
  if (m) return Number(m[1]);
  m = /^(\d{3,4})\s*[x×*]\s*(\d{3,4})$/.exec(v);
  if (m) return Math.min(Number(m[1]), Number(m[2]));
  m = /^(\d+(?:\.\d+)?)k$/.exec(v);
  if (m) return Math.round(Number(m[1]) * (outputType === "image" ? 1024 : 540));
  m = /^(\d+(?:\.\d+)?)\s*mp$/.exec(v);
  if (m) return Math.round(Math.sqrt(Number(m[1]) * 1e6));
  if (/^\d{3,4}$/.test(v)) return Number(v);
  return NAMED[v] ?? null;
}

/** First size-like token in a free-text label such as "1080p · with audio" or "3840x2160 or 2160x3840 · high". */
export function shortEdgeInLabel(label: string, outputType = "video"): number | null {
  for (const part of label.split(/\s*(?:·|,|\bor\b|\(|\))\s*/i)) {
    for (const tok of part.split(/\s+/)) {
      const e = shortEdge(tok, outputType);
      if (e !== null) return e;
    }
  }
  return null;
}

/** Largest short edge among the model's resolution and size options, or null if none names a size. */
export function maxShortEdge(m: SlimModel): number | null {
  const edges = [...m.capabilities.resolution, ...m.capabilities.aspect]
    .flatMap((o) => o.values ?? [])
    .map((v) => shortEdge(v, m.output_type))
    .filter((e): e is number => e !== null);
  return edges.length ? Math.max(...edges) : null;
}

export function formatEdge(px: number): string {
  return px === 2160 ? "2160p (4K)" : `${px}p`;
}

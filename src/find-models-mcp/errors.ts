/** An argument problem the caller can fix. The message says what was wrong and what is valid. */
export class ToolInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ToolInputError";
  }
}

/** Edit distance, for "did you mean" suggestions. */
export function levenshtein(a: string, b: string): number {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0]!;
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j]!;
      prev[j] = Math.min(prev[j]! + 1, prev[j - 1]! + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = tmp;
    }
  }
  return prev[b.length]!;
}

/** Up to `n` candidates closest to `input`: shared tokens first, then edit distance. */
export function closest(input: string, candidates: string[], n = 5): string[] {
  const q = input.toLowerCase();
  const qTokens = new Set(q.split(/[^a-z0-9.]+/).filter(Boolean));
  return candidates
    .map((c) => {
      const t = c.toLowerCase().split(/[^a-z0-9.]+/);
      const shared = t.filter((x) => qTokens.has(x)).length;
      return { c, shared, d: levenshtein(q, c.toLowerCase()) };
    })
    .sort((a, b) => b.shared - a.shared || a.d - b.d || a.c.localeCompare(b.c))
    .slice(0, n)
    .map((x) => x.c);
}

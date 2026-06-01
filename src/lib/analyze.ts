import type { Locale } from "./locales";
import { MARKERS, RULES_VERSION, type Marker } from "./rules";

export interface Finding {
  markerId: string;
  category: Marker["category"];
  start: number;
  end: number;
  text: string; // matched surface form, as it appears in the input
  why: string;
  replacement: string | null; // null = drop / rewrite by hand
}

export interface AnalysisResult {
  rulesVersion: string;
  source: Locale;
  dest: Locale;
  findings: Finding[];
  // Input split into segments for highlighting. `finding` is set on flagged spans.
  segments: { text: string; finding?: Finding }[];
  tropicalized: string;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Whole-word matcher with Unicode-aware boundaries (so accented forms like
// "vení" or "fijáte" are matched cleanly, which a plain \b cannot do).
function buildMatcher(forms: string[]): RegExp {
  const sorted = [...forms].sort((a, b) => b.length - a.length).map(escapeRegExp);
  return new RegExp(
    `(?<![\\p{L}\\p{N}])(?:${sorted.join("|")})(?![\\p{L}\\p{N}])`,
    "giu",
  );
}

const MATCHERS = new Map<string, RegExp>(
  MARKERS.map((m) => [m.id, buildMatcher(m.forms)]),
);

// A marker fires when the source locale uses it natively but the destination
// does not. Same source and destination means nothing is foreign.
function fires(marker: Marker, source: Locale, dest: Locale): boolean {
  return marker.origin.includes(source) && !marker.origin.includes(dest);
}

// Lowercased word immediately before `index`, or "" if none. Used by the
// skipPrev context guard.
const PREV_WORD = /([\p{L}\p{N}]+)[^\p{L}\p{N}]*$/u;
function prevWord(text: string, index: number): string {
  const m = PREV_WORD.exec(text.slice(0, index));
  return m ? m[1].toLowerCase() : "";
}

function applyCase(original: string, replacement: string): string {
  if (original.length === 0) return replacement;
  const first = original[0];
  if (first === first.toUpperCase() && first !== first.toLowerCase()) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

export function analyze(
  text: string,
  source: Locale,
  dest: Locale,
): AnalysisResult {
  const raw: Finding[] = [];

  if (source !== dest) {
    for (const marker of MARKERS) {
      if (!fires(marker, source, dest)) continue;
      const re = MATCHERS.get(marker.id)!;
      re.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = re.exec(text)) !== null) {
        if (m[0].length === 0) {
          re.lastIndex++; // safety against zero-width
          continue;
        }
        if (marker.skipPrev && marker.skipPrev.includes(prevWord(text, m.index))) {
          continue;
        }
        const why = marker.whyByDest?.[dest] ?? marker.why;
        const replacement = marker.replace[dest] ?? null;
        raw.push({
          markerId: marker.id,
          category: marker.category,
          start: m.index,
          end: m.index + m[0].length,
          text: m[0],
          why,
          replacement,
        });
      }
    }
  }

  // Resolve overlaps: earliest start wins, ties broken by longer match.
  raw.sort((a, b) => a.start - b.start || b.end - a.end);
  const findings: Finding[] = [];
  let cursor = -1;
  for (const f of raw) {
    if (f.start >= cursor) {
      findings.push(f);
      cursor = f.end;
    }
  }

  // Build highlight segments and the tropicalized rewrite in one pass.
  const segments: AnalysisResult["segments"] = [];
  let pos = 0;
  let out = "";
  for (const f of findings) {
    if (f.start > pos) {
      const plain = text.slice(pos, f.start);
      segments.push({ text: plain });
      out += plain;
    }
    segments.push({ text: f.text, finding: f });
    out +=
      f.replacement === null ? f.text : applyCase(f.text, f.replacement);
    pos = f.end;
  }
  if (pos < text.length) {
    const tail = text.slice(pos);
    segments.push({ text: tail });
    out += tail;
  }

  return {
    rulesVersion: RULES_VERSION,
    source,
    dest,
    findings,
    segments,
    tropicalized: out,
  };
}

// Markdown export of a result, ready to paste into a changelog or PR.
export function toMarkdown(r: AnalysisResult, original: string): string {
  const lines: string[] = [];
  lines.push(`# Tropicaliza · ${r.source} → ${r.dest}`);
  lines.push("");
  lines.push(`Reglas: \`${r.rulesVersion}\` · Hallazgos: ${r.findings.length}`);
  lines.push("");
  lines.push("## Hallazgos");
  lines.push("");
  if (r.findings.length === 0) {
    lines.push("Sin marcadores regionales. El copy viaja limpio.");
  } else {
    lines.push("| término | categoría | por qué no pega | sugerencia |");
    lines.push("| --- | --- | --- | --- |");
    for (const f of r.findings) {
      const sug = f.replacement === null ? "(sacar / reescribir)" : f.replacement;
      lines.push(
        `| \`${f.text}\` | ${f.category} | ${f.why.replace(/\|/g, "\\|")} | ${sug} |`,
      );
    }
  }
  lines.push("");
  lines.push("## Original");
  lines.push("");
  lines.push("> " + original.replace(/\n/g, "\n> "));
  lines.push("");
  lines.push("## Versión tropicalizada");
  lines.push("");
  lines.push("> " + r.tropicalized.replace(/\n/g, "\n> "));
  lines.push("");
  return lines.join("\n");
}

import type { ScoreEntry, Confidence, Source } from "./types";

// スコアを簡潔に書くためのファクトリ。返り値は ScoreEntry そのものなので、
// 実データ連携後は value/sources/lastUpdated を差し替えるだけでよい。
export function score(
  value: number,
  confidence: Confidence,
  evidenceSummary: string,
  lastUpdated = "2026-06-15",
  sources: Source[] = []
): ScoreEntry {
  return { value, confidence, evidenceSummary, sources, lastUpdated };
}

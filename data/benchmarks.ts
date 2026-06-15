import type { BenchmarkRow } from "./types";

// ---------------------------------------------------------------------------
// ベンチマーク「Model View」用の具体モデル行。
//
// コーディング軸は SWE-bench Verified の実測値（出典付き）。
//   出典: llm-stats.com（SWE-bench Verified、2026-06-15 時点）
//   https://llm-stats.com/benchmarks/swe-bench-verified
//   ※リーダーボードはフロンティアモデルで汚染(contamination)の指摘があるため、
//     confidence は medium とし、未掲載モデルは編集部推定にフォールバックする。
//
// 他の5軸（推論/マルチモーダル/長文脈/エージェント/コスト効率）は現状すべて
// 編集部推定のプレースホルダ。実データが入り次第、行単位で差し替え可能。
// ---------------------------------------------------------------------------

const SWE = {
  metric: "SWE-bench Verified",
  source: "llm-stats.com",
  url: "https://llm-stats.com/benchmarks/swe-bench-verified",
  date: "2026-06-15",
} as const;

export const benchmarkRows: BenchmarkRow[] = [
  {
    model: "Claude Fable 5",
    seriesSlug: "claude",
    companySlug: "anthropic",
    scores: { reasoning: 94, coding: 95, multimodal: 86, longContext: 93, toolUse: 95, costEfficiency: 78 },
    coding: { ...SWE, value: 95.0, confidence: "medium" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "SWE-bench Verified 首位（出荷最上位）。上位プレビュー Mythos は記録上最強クラスだが一般提供は見送り。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "Gemini 3.1 Pro",
    seriesSlug: "gemini",
    companySlug: "google-deepmind",
    scores: { reasoning: 92, coding: 81, multimodal: 96, longContext: 96, toolUse: 90, costEfficiency: 83 },
    coding: { ...SWE, value: 80.6, confidence: "medium" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "マルチモーダル・長文脈に強み。SWE-bench も上位。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "GPT-5.5",
    seriesSlug: "gpt",
    companySlug: "openai",
    scores: { reasoning: 95, coding: 85, multimodal: 94, longContext: 89, toolUse: 94, costEfficiency: 75 },
    // GPT-5.5（2026-04-23公開）は SWE-bench Verified 未掲載。公表値は別ベンチ
    // （SWE-bench Pro 58.6% / Terminal-Bench 2.0 82.7%、出典 OpenAI）。
    // 列の比較可能性を保つため Verified は null とし、編集部推定にフォールバック。
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "現行最上位（2026-04-23公開）。SWE-bench Verified 未掲載のため推定表示。公表コーディング: SWE-bench Pro 58.6% / Terminal-Bench 2.0 82.7%。前世代 GPT-5.2 の Verified は 80.0%。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "DeepSeek V4 Pro Max",
    seriesSlug: "deepseek",
    companySlug: "deepseek",
    scores: { reasoning: 89, coding: 81, multimodal: 71, longContext: 85, toolUse: 79, costEfficiency: 96 },
    coding: { ...SWE, value: 80.6, confidence: "medium" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "コスト対性能が突出。コーディングも上位水準。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "Mistral Medium 3.5",
    seriesSlug: "mistral",
    companySlug: "mistral",
    scores: { reasoning: 83, coding: 78, multimodal: 76, longContext: 81, toolUse: 79, costEfficiency: 90 },
    coding: { ...SWE, value: 77.6, confidence: "medium" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "効率と欧州主権。中位フロンティア。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "Llama 4",
    seriesSlug: "llama",
    companySlug: "meta-ai",
    scores: { reasoning: 85, coding: 84, multimodal: 81, longContext: 83, toolUse: 81, costEfficiency: 93 },
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定",
    confidence: "low",
    notes: "SWE-bench Verified 未掲載。オープンウェイト、自前ホスティング前提。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "Grok 4",
    seriesSlug: "grok",
    companySlug: "xai",
    scores: { reasoning: 88, coding: 85, multimodal: 83, longContext: 85, toolUse: 81, costEfficiency: 80 },
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定",
    confidence: "low",
    notes: "SWE-bench Verified 未掲載。リアルタイム情報に強み。",
    lastUpdated: "2026-06-15",
  },
];

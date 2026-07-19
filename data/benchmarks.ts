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
    coding: { ...SWE, value: 95.0, confidence: "high" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "SWE-bench Verified 首位。史上初のAIモデル輸出規制による停止（6/12〜19日間）を経て 7/1 に提供再開。Opus 4.8（88.6%）がフォールバック。Mythos は未提供。",
    lastUpdated: "2026-07-07",
  },
  {
    model: "Gemini 3.1 Pro",
    seriesSlug: "gemini",
    companySlug: "google-deepmind",
    scores: { reasoning: 92, coding: 81, multimodal: 96, longContext: 96, toolUse: 86, costEfficiency: 83 },
    coding: { ...SWE, value: 80.6, confidence: "high" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "マルチモーダル・長文脈に強み。コーディング（SWE 80.6%）は Claude・GPT-5.5 に次ぐ3番手。",
    lastUpdated: "2026-07-07",
  },
  {
    model: "GPT-5.5",
    seriesSlug: "gpt",
    companySlug: "openai",
    scores: { reasoning: 95, coding: 85, multimodal: 94, longContext: 89, toolUse: 94, costEfficiency: 75 },
    coding: { ...SWE, value: 82.6, confidence: "high" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "現行最上位（2026-04-23公開）。SWE-bench Verified 82.6%（公式LBで確認済）。前世代 GPT-5.2 は 80.0%。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "DeepSeek V4 Pro Max",
    seriesSlug: "deepseek",
    companySlug: "deepseek",
    scores: { reasoning: 89, coding: 81, multimodal: 71, longContext: 85, toolUse: 79, costEfficiency: 96 },
    coding: { ...SWE, value: 80.6, confidence: "high" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "コスト対性能が突出。コーディングも上位水準（公式LBで確認済）。",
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
    model: "GLM-5.2",
    seriesSlug: "glm",
    companySlug: "zhipu-ai",
    scores: { reasoning: 86, coding: 88, multimodal: 62, longContext: 90, toolUse: 84, costEfficiency: 96 },
    // SWE-bench Verified は未掲載（公表は別ベンチの SWE-bench Pro 62.1% で GPT-5.5 超え）。
    // 列の比較可能性を保つため Verified は null とし、編集部推定にフォールバック。
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "オープン初のGPT-5.5超え（SWE-bench Pro 62.1%、Verified は未掲載のため推定表示）。約753B MoE・MIT・1M。コスパは DeepSeek と並ぶ最強クラス。",
    lastUpdated: "2026-07-07",
  },
  {
    model: "Kimi K2.7 Code",
    seriesSlug: "kimi",
    companySlug: "moonshot-ai",
    scores: { reasoning: 84, coding: 86, multimodal: 72, longContext: 86, toolUse: 84, costEfficiency: 95 },
    // ベンダー報告は SWE-bench Verified 60.4% だが独立LB未掲載のため null（推定表示）。
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定（コーディング除く）",
    confidence: "low",
    notes: "総1T・アクティブ32B MoE・256K。ベンダー報告 SWE Verified 60.4%（第三者未検証のため推定表示）。12時間超の無人稼働を実証。",
    lastUpdated: "2026-07-07",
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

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
    model: "Claude Opus 5.6",
    seriesSlug: "claude",
    companySlug: "anthropic",
    scores: { reasoning: 97, coding: 97, multimodal: 90, longContext: 93, toolUse: 98, costEfficiency: 87 },
    coding: { ...SWE, value: null, confidence: "medium" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "12/21 公開。AA Index v5.1 65 で首位、1タスク $11.56。Terminal-Bench 4.1 73.0%。$4/$20。",
    lastUpdated: "2026-12-22",
  },
  {
    model: "Gemini 4 Neon",
    seriesSlug: "gemini",
    companySlug: "google-deepmind",
    scores: { reasoning: 93, coding: 88, multimodal: 96, longContext: 97, toolUse: 88, costEfficiency: 90 },
    // Gemini 4 の SWE-bench Verified は未掲載。前世代 3.1 Pro は 80.6%。
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "11/18 公開の中位モデル。AA Intelligence Index 62（xhigh）で2位グループ、最上位 Carbon は 60（high）で Terminal-Bench 4.0 65.2%。Neon は $3/$15。Verified 未掲載のため推定表示（前世代 3.1 Pro は 80.6%）。",
    lastUpdated: "2026-11-25",
  },
  {
    model: "GPT-6.3 Astra",
    seriesSlug: "gpt",
    companySlug: "openai",
    scores: { reasoning: 95, coding: 94, multimodal: 96, longContext: 92, toolUse: 95, costEfficiency: 86 },
    // GPT-6 系は SWE-bench Verified 未掲載。前世代 GPT-5.5 の 82.6% は掲載済み。
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "12/11 公開。OpenAI 公表で AA Index 64.0（Fable 5.2 64.8）、Terminal-Bench 4.1 67.3%（首位）、Vals Index 71.7%。音声・動画をネイティブ知覚、Persistent モード。$8/$40 据え置き。Verified 未掲載のため推定表示。",
    lastUpdated: "2026-12-12",
  },
  {
    model: "DeepSeek V4.1 Flash 1214",
    seriesSlug: "deepseek",
    companySlug: "deepseek",
    scores: { reasoning: 84, coding: 84, multimodal: 71, longContext: 85, toolUse: 82, costEfficiency: 96 },
    coding: { ...SWE, value: null, confidence: "high" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "12/14 更新。AA Index v5.1 38、1タスク $0.97。MIT ライセンス。",
    lastUpdated: "2026-12-22",
  },
  {
    model: "Mistral 5 Flash",
    seriesSlug: "mistral",
    companySlug: "mistral",
    scores: { reasoning: 81, coding: 85, multimodal: 77, longContext: 88, toolUse: 83, costEfficiency: 94 },
    // Large 4 は SWE-bench Verified 未掲載。前世代 Medium 3.5 は 77.6%。
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定",
    confidence: "low",
    notes: "12/17 プレビュー公開のオープンウェイト。AA Index v5.1 37、1タスク $0.99。Large 4 は 24。",
    lastUpdated: "2026-12-22",
  },
  {
    model: "Muse Wonder",
    seriesSlug: "muse",
    companySlug: "meta-ai",
    scores: { reasoning: 86, coding: 91, multimodal: 87, longContext: 93, toolUse: 94, costEfficiency: 89 },
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定",
    confidence: "low",
    notes: "10/12 公開のクローズド旗艦（$4/$20・1M）。エージェント能力がトップ級：AA のコーディングエージェント指数 68（Wonder Full、Claude Code＋Sonnet 5.5 と同点）、GDPval-AA 1857（2位）。総合の AA Index v4.3 は 52（Full 56）。SWE-bench Verified 未掲載。",
    lastUpdated: "2026-11-28",
  },
  {
    model: "Muse Spark Open",
    seriesSlug: "muse",
    companySlug: "meta-ai",
    scores: { reasoning: 82, coding: 88, multimodal: 86, longContext: 92, toolUse: 88, costEfficiency: 84 },
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定",
    confidence: "low",
    notes: "10/15 公開のオープンウェイト版（Muse Spark 1.3 と同じ基盤）。総816B・アクティブ42B の MoE、1M、テキスト・画像・音声・動画入力。独自ライセンス、VRAM 700GB 以上が目安。Meta 公表の Spark 1.3 は AA v4.3 で 48。SWE-bench Verified 未掲載。",
    lastUpdated: "2026-11-28",
  },
  {
    model: "GLM-5.4",
    seriesSlug: "glm",
    companySlug: "zhipu-ai",
    scores: { reasoning: 83, coding: 87, multimodal: 62, longContext: 90, toolUse: 84, costEfficiency: 86 },
    // SWE-bench Verified は未掲載（公表は別ベンチの SWE-bench Pro 62.1% で GPT-5.5 超え）。
    // 列の比較可能性を保つため Verified は null とし、編集部推定にフォールバック。
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "11/23 公開。AA Index v5.1 37、1タスク $6.62。",
    lastUpdated: "2026-12-22",
  },
  {
    model: "Kimi K3.1 Pro",
    seriesSlug: "kimi",
    companySlug: "moonshot-ai",
    scores: { reasoning: 88, coding: 90, multimodal: 74, longContext: 90, toolUse: 87, costEfficiency: 88 },
    // K3.1 Pro の Verified は未掲載（前世代 K3 は 76.8%）。行のモデル名と値を一致させるため null。
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定（コーディング除く）",
    confidence: "medium",
    notes: "10/23 公開、11/6 重み公開（独自ライセンス）。AA Intelligence Index 47 でオープンウェイト首位。1M・マルチモーダル入力。Verified 未掲載のため推定表示（K3 は 76.8%）。",
    lastUpdated: "2026-11-25",
  },
  {
    model: "Grok 4.7",
    seriesSlug: "grok",
    companySlug: "xai",
    scores: { reasoning: 80, coding: 82, multimodal: 83, longContext: 84, toolUse: 80, costEfficiency: 70 },
    coding: { ...SWE, value: null, confidence: "low" },
    source: "編集部推定",
    confidence: "low",
    notes: "9/21 公開、500K コンテキスト。AA Index v5.1 34、1タスク $14.89。",
    lastUpdated: "2026-12-22",
  },
];

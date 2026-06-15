import type { BenchmarkRow } from "./types";

// ---------------------------------------------------------------------------
// ベンチマーク「Model View」用の具体モデル行。
//
// ★ 現状はすべて編集部推定のプレースホルダです。実ベンチマークが入ったら
//   scores / source / confidence / lastUpdated を行単位で差し替えてください。
//   構造は実データをそのまま受け止められるよう設計しています。
//
// 6軸: reasoning / coding / multimodal / longContext / toolUse / costEfficiency
// ---------------------------------------------------------------------------

export const benchmarkRows: BenchmarkRow[] = [
  {
    model: "GPT-5.5",
    seriesSlug: "gpt",
    companySlug: "openai",
    scores: { reasoning: 95, coding: 93, multimodal: 94, longContext: 89, toolUse: 93, costEfficiency: 75 },
    source: "編集部推定（プレースホルダ）",
    confidence: "medium",
    notes: "総合バランス型。最新世代の想定値。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "Claude Fable 5",
    seriesSlug: "claude",
    companySlug: "anthropic",
    scores: { reasoning: 94, coding: 96, multimodal: 86, longContext: 93, toolUse: 95, costEfficiency: 78 },
    source: "編集部推定（プレースホルダ）",
    confidence: "medium",
    notes: "コーディング・エージェントで最上位想定。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "Gemini 3.0 Pro",
    seriesSlug: "gemini",
    companySlug: "google-deepmind",
    scores: { reasoning: 93, coding: 91, multimodal: 96, longContext: 96, toolUse: 90, costEfficiency: 83 },
    source: "編集部推定（プレースホルダ）",
    confidence: "medium",
    notes: "マルチモーダル・長文脈に強み。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "Llama 4",
    seriesSlug: "llama",
    companySlug: "meta-ai",
    scores: { reasoning: 85, coding: 84, multimodal: 81, longContext: 83, toolUse: 81, costEfficiency: 93 },
    source: "編集部推定（プレースホルダ）",
    confidence: "low",
    notes: "オープンウェイト。自前ホスティング前提。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "Grok 4",
    seriesSlug: "grok",
    companySlug: "xai",
    scores: { reasoning: 88, coding: 85, multimodal: 83, longContext: 85, toolUse: 81, costEfficiency: 80 },
    source: "編集部推定（プレースホルダ）",
    confidence: "low",
    notes: "リアルタイム情報に強み。検証は限定的。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "DeepSeek V3",
    seriesSlug: "deepseek",
    companySlug: "deepseek",
    scores: { reasoning: 89, coding: 87, multimodal: 71, longContext: 85, toolUse: 79, costEfficiency: 96 },
    source: "編集部推定（プレースホルダ）",
    confidence: "medium",
    notes: "コスト対性能が突出。マルチモーダルは弱い。",
    lastUpdated: "2026-06-15",
  },
  {
    model: "Mistral Large 3",
    seriesSlug: "mistral",
    companySlug: "mistral",
    scores: { reasoning: 83, coding: 82, multimodal: 76, longContext: 81, toolUse: 79, costEfficiency: 90 },
    source: "編集部推定（プレースホルダ）",
    confidence: "low",
    notes: "効率と欧州主権。中位フロンティア。",
    lastUpdated: "2026-06-15",
  },
];

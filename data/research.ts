import type { Confidence } from "./types";

// ---------------------------------------------------------------------------
// 研究グレードの実測データ層。
//
// すべて公開ソースからの実値で、value/source/url/date を保持する。編集部スコア
// （companies.ts / models.ts）とは独立。未掲載は null（UI上は「—」）とし、
// 推測で埋めない。ベンチマークは飽和・汚染の指摘があるため確信度は控えめ。
//
// 主要出典:
//   - llm-stats.com（GPQA Diamond / SWE-bench Verified / 価格・コンテキスト）
//   - Artificial Analysis Intelligence Index（補助指標、各種報道経由）
// ---------------------------------------------------------------------------

export interface MetricRef {
  value: number | null; // 未掲載は null
  /** 実際に測定されたモデル名（系列内でベストや代表）。 */
  model?: string;
  source: string;
  url: string;
  date: string;
  confidence: Confidence;
  note?: string;
  /** 前回の値（変動表示用）。null→数値 は「新規掲載」。 */
  prev?: number | null;
}

export interface ResearchModel {
  seriesSlug: string;
  /** 代表フラッグシップの表示名。 */
  flagship: string;
  companySlug: string;
  weights: "open" | "closed" | "hybrid";
  /** 実コンテキスト長（公称）。 */
  contextWindow: string;
  /** API価格（$/100万トークン）。自前ホスティング中心の場合は null。 */
  priceIn: number | null;
  priceOut: number | null;
  priceNote?: string;
  /** GPQA Diamond（PhD級科学QA, %）。 */
  gpqaDiamond: MetricRef;
  /** SWE-bench Verified（実コーディング, %）。 */
  sweBenchVerified: MetricRef;
  /** LMArena Arena Elo（人間選好、ブラインド対戦）。 */
  arenaElo: MetricRef;
  /** Artificial Analysis Intelligence Index（総合知能指数）。 */
  aaIndex: MetricRef;
  specSource: { source: string; url: string; date: string };
}

const GPQA = {
  source: "llm-stats.com",
  url: "https://llm-stats.com/benchmarks/gpqa",
  date: "2026-06-16",
};
const SWE = {
  source: "llm-stats.com",
  url: "https://llm-stats.com/benchmarks/swe-bench-verified",
  date: "2026-06-15",
};
const SPEC = {
  source: "llm-stats.com",
  url: "https://llm-stats.com/leaderboards/llm-leaderboard",
  date: "2026-06-16",
};
const ARENA = {
  source: "LMArena (arena.ai)",
  url: "https://arena.ai/leaderboard/text",
  date: "2026-06-10",
};
// AA Intelligence Index は 2026-12-18 に v5.1 へ改版。全行を同じ版に揃える。以前の
// 値とはスケールが異なる。変動矢印（prev）は付けず、旧値は注記にだけ残す。
const AA = {
  source: "Artificial Analysis v5.1",
  url: "https://artificialanalysis.ai/leaderboards/models",
  date: "2026-12-22",
};

export const researchModels: ResearchModel[] = [
  {
    seriesSlug: "claude",
    flagship: "Claude Opus 5.6",
    companySlug: "anthropic",
    weights: "closed",
    contextWindow: "1M",
    priceIn: 4.0,
    priceOut: 20.0,
    priceNote: "Opus 5.6。Sonnet 5.6 は $2/$10、Fable 5.2 は $8/$40",
    gpqaDiamond: {
      value: 93.6,
      model: "Claude Opus 4.8",
      ...GPQA,
      confidence: "high",
      note: "Fable 5.1／5.2 は GPQA 未公表。Mythos（旧）は 94.6% で記録上最高",
    },
    sweBenchVerified: {
      value: 95.0,
      model: "Claude Fable 5（第三者LB値）",
      ...SWE,
      confidence: "medium",
      note: "重要: Anthropic は Fable 5／5.1／5.2 の Verified を公表していない。95.0% は第三者LB由来。Anthropic 公表値は SWE-bench Pro 81.2%（システムカード）",
    },
    arenaElo: { value: 1510, model: "Claude Fable 5", ...ARENA, confidence: "medium", note: "Fable 5.2 のテキスト総合の Arena 値は未確認" },
    aaIndex: { value: 65, model: "Claude Opus 5.6", ...AA, confidence: "high", note: "首位。Fable 5.2 62、Sonnet 5.6 59" },
    specSource: SPEC,
  },
  {
    seriesSlug: "gpt",
    flagship: "GPT-6.3 Astra（2026-12-11）",
    companySlug: "openai",
    weights: "closed",
    contextWindow: "1M",
    priceIn: 8.0,
    priceOut: 40.0,
    priceNote: "GPT-6.3 Astra（6.2 から据え置き、キャッシュ入力 $0.40）",
    gpqaDiamond: {
      value: 93.6,
      model: "GPT-5.5（GPT-6 系は未掲載）",
      ...GPQA,
      confidence: "medium",
      note: "GPT-6 系は GPQA 未掲載",
    },
    sweBenchVerified: {
      value: 82.6,
      model: "GPT-5.5（GPT-6 系は未掲載）",
      ...SWE,
      confidence: "medium",
      note: "Astra の Verified は未掲載。自社公表のコーディング系は BenchCAD 95.9%",
      prev: null,
    },
    arenaElo: { value: 1481, model: "GPT-5.5 Pro（GPT-6 系は未確認）", ...ARENA, confidence: "medium", note: "GPT-6 系の Arena 値は未確認" },
    aaIndex: { value: 61, model: "GPT-6.3 Astra", ...AA, confidence: "high", note: "GPT-6.2 Sol 54、GPT-6.1 Terra 47" },
    specSource: SPEC,
  },
  {
    seriesSlug: "gemini",
    flagship: "Gemini 4 Neon／Helium",
    companySlug: "google-deepmind",
    weights: "closed",
    contextWindow: "1M",
    priceIn: 3.0,
    priceOut: 15.0,
    priceNote: "Neon。最上位 Carbon は $2/$10（11/30 までの導入価格、12/1 から $4/$20）、Hydrogen は $1.50/$7.50",
    gpqaDiamond: { value: 94.3, model: "Gemini 3.1 Pro", ...GPQA, confidence: "high", note: "複数ソースで 94.1–94.3% 確認済" },
    sweBenchVerified: { value: 80.6, model: "Gemini 3.1 Pro", ...SWE, confidence: "high", note: "SWE-bench 公式LBで一致" },
    arenaElo: { value: 1487, model: "Gemini 3.1 Pro", ...ARENA, confidence: "medium" },
    aaIndex: { value: 59, model: "Gemini 4 Neon", ...AA, confidence: "high", note: "Carbon 55、Helium 55" },
    specSource: SPEC,
  },
  {
    seriesSlug: "deepseek",
    flagship: "DeepSeek V4.1 Flash 1214",
    companySlug: "deepseek",
    weights: "open",
    contextWindow: "1M",
    priceIn: 0.3,
    priceOut: 1.2,
    priceNote: "混雑時間帯の価格",
    gpqaDiamond: {
      value: null,
      ...GPQA,
      confidence: "low",
      note: "GPQA 上位表に未掲載",
    },
    sweBenchVerified: { value: 80.6, model: "DeepSeek V4 Pro Max", ...SWE, confidence: "high", note: "SWE-bench 公式LBで一致" },
    arenaElo: { value: 1457, model: "DeepSeek V4 Pro", ...ARENA, confidence: "medium" },
    aaIndex: { value: 38, model: "DeepSeek V4.1 Flash 1214", ...AA, confidence: "high" },
    specSource: SPEC,
  },
  {
    seriesSlug: "glm",
    flagship: "GLM-5.4",
    companySlug: "zhipu-ai",
    weights: "open",
    contextWindow: "1M",
    priceIn: null,
    priceOut: null,
    priceNote: "GLM-5.4 の価格は未確認",
    gpqaDiamond: {
      value: null,
      ...GPQA,
      confidence: "low",
      note: "GPQA 上位表に未掲載（報道値は 89.5〜91.2%）",
    },
    sweBenchVerified: {
      value: null,
      ...SWE,
      confidence: "low",
      note: "Verified 未掲載。公表は SWE-bench Pro 62.1%（GPT-5.5 の 58.6% を上回る）",
    },
    arenaElo: { value: null, ...ARENA, confidence: "low", note: "Arena 上位表に未掲載" },
    aaIndex: { value: 37, model: "GLM-5.4", ...AA, confidence: "high" },
    specSource: SPEC,
  },
  {
    seriesSlug: "kimi",
    flagship: "Kimi K3.1 Pro",
    companySlug: "moonshot-ai",
    weights: "open",
    contextWindow: "1M",
    priceIn: null,
    priceOut: 8.4,
    priceNote: "K3.1 Pro の出力単価（集計値）。重みは独自ライセンス",
    gpqaDiamond: {
      value: null,
      ...GPQA,
      confidence: "low",
      note: "GPQA 上位表に未掲載（オープン勢では最高との報）",
    },
    sweBenchVerified: {
      value: 76.8,
      model: "Kimi K3",
      ...SWE,
      confidence: "medium",
      note: "オープンウェイト最高。Frontend Code Arena でも首位",
    },
    arenaElo: { value: null, ...ARENA, confidence: "low", note: "Arena 総合の上位表に未掲載" },
    aaIndex: { value: 43, model: "Kimi K3.1 Pro", ...AA, confidence: "high", note: "追跡対象のオープンウェイトで首位" },
    specSource: SPEC,
  },
  {
    seriesSlug: "mistral",
    flagship: "Mistral 5 Flash／Large 4",
    companySlug: "mistral",
    weights: "open",
    contextWindow: "1M",
    priceIn: 0.21,
    priceOut: 0.6,
    priceNote: "Mistral 5 Flash プレビュー。媒体により差がある",
    gpqaDiamond: { value: null, ...GPQA, confidence: "low", note: "上位表に未掲載" },
    sweBenchVerified: { value: 77.6, model: "Mistral Medium 3.5", ...SWE, confidence: "medium" },
    arenaElo: { value: null, ...ARENA, confidence: "low", note: "Arena 上位表に未掲載" },
    aaIndex: { value: 37, model: "Mistral 5 Flash", ...AA, confidence: "high", note: "Large 4 は 24" },
    specSource: SPEC,
  },
  {
    seriesSlug: "muse",
    flagship: "Muse Wonder ／ Muse Spark Open",
    companySlug: "meta-ai",
    weights: "hybrid",
    contextWindow: "1M",
    priceIn: 4.0,
    priceOut: 20.0,
    priceNote: "Muse Wonder（Meta Model API）。Muse Spark Open は独自ライセンスのオープンウェイト",
    gpqaDiamond: { value: null, ...GPQA, confidence: "low", note: "GPQA 上位表に未掲載" },
    sweBenchVerified: {
      value: null,
      ...SWE,
      confidence: "low",
      note: "Verified 未掲載。公表は DeepSWE 1.1 75.4%／Terminal-Bench 2.1 88.8%（別ベンチ）",
    },
    arenaElo: { value: null, ...ARENA, confidence: "low", note: "Arena 上位表に未掲載" },
    aaIndex: { value: 46, model: "Muse Wonder Full", ...AA, confidence: "high", note: "API 版の Wonder は 40" },
    specSource: SPEC,
  },
  {
    seriesSlug: "grok",
    flagship: "Grok 4.7",
    companySlug: "xai",
    weights: "closed",
    contextWindow: "500K",
    priceIn: null,
    priceOut: null,
    gpqaDiamond: { value: null, ...GPQA, confidence: "low", note: "上位表に未掲載" },
    sweBenchVerified: {
      value: null,
      ...SWE,
      confidence: "low",
      note: "Verified 未掲載",
    },
    arenaElo: { value: 1460, model: "Grok 4.1", ...ARENA, confidence: "medium", note: "Grok 4.20 beta は 1474" },
    aaIndex: { value: 34, model: "Grok 4.7", ...AA, confidence: "high", note: "以前の報道値 46 から修正" },
    specSource: SPEC,
  },
];

export const RESEARCH_SOURCES = [
  {
    label: "GPQA Diamond / SWE-bench Verified / 価格・コンテキスト",
    source: "llm-stats.com",
    url: "https://llm-stats.com/",
    date: "2026-06-16",
  },
  {
    label: "Arena Elo（人間選好・ブラインド対戦）",
    source: "LMArena (arena.ai)",
    url: "https://arena.ai/leaderboard/text",
    date: "2026-06-10",
  },
  {
    label: "Intelligence Index v5.1（総合知能指数）",
    source: "Artificial Analysis",
    url: "https://artificialanalysis.ai/leaderboards/models",
    date: "2026-12-22",
  },
];

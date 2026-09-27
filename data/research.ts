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
const AA = {
  source: "Artificial Analysis",
  url: "https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index",
  date: "2026-06-18",
};

export const researchModels: ResearchModel[] = [
  {
    seriesSlug: "claude",
    flagship: "Claude Fable 5.1 ／ Opus 5.5",
    companySlug: "anthropic",
    weights: "closed",
    contextWindow: "1M",
    priceIn: 4.0,
    priceOut: 20.0,
    priceNote: "Opus 5.5（キャッシュ読取 $0.20）。Fable 5.1 は $10/$50",
    gpqaDiamond: {
      value: 93.6,
      model: "Claude Opus 4.8",
      ...GPQA,
      confidence: "high",
      note: "Fable 5.1 は GPQA 未公表。Mythos（旧）は 94.6% で記録上最高",
    },
    sweBenchVerified: {
      value: 95.0,
      model: "Claude Fable 5（第三者LB値）",
      ...SWE,
      confidence: "medium",
      note: "重要: Anthropic は Fable 5／5.1 の Verified を公表していない。95.0% は第三者LB由来。Anthropic 公表値は SWE-bench Pro 81.2%（システムカード）",
    },
    arenaElo: { value: 1510, model: "Claude Fable 5", ...ARENA, confidence: "medium", note: "Fable 5.1 の Arena 掲載は待ち" },
    aaIndex: { value: 65.7, model: "Claude Fable 5.1", ...AA, confidence: "high", note: "AA Index 首位。2位 GPT-6 Astra（61.2）に4.5ポイント差" },
    specSource: SPEC,
  },
  {
    seriesSlug: "gpt",
    flagship: "GPT-6 Astra（2026-09-03）",
    companySlug: "openai",
    weights: "closed",
    contextWindow: "1.05M",
    priceIn: 10.0,
    priceOut: 50.0,
    priceNote: "GPT-6 Astra。キャッシュ入力 $1.00",
    gpqaDiamond: {
      value: 93.6,
      model: "GPT-5.5（Astra は未掲載）",
      ...GPQA,
      confidence: "medium",
      note: "Astra は GPQA 未公表。自社公表は ARC-AGI-3 99.9%／FrontierMath Tier 4 97.6%",
    },
    sweBenchVerified: {
      value: 82.6,
      model: "GPT-5.5（Astra は未掲載）",
      ...SWE,
      confidence: "medium",
      note: "Astra の Verified は未掲載。自社公表のコーディング系は BenchCAD 95.9%",
      prev: null,
    },
    arenaElo: { value: 1481, model: "GPT-5.5 Pro（Astra は未掲載）", ...ARENA, confidence: "medium", note: "Astra の Arena 掲載は待ち" },
    aaIndex: { value: 61.2, model: "GPT-6 Astra", ...AA, confidence: "high", note: "AA Index v4.1.1 で2位。コーディングエージェント指数は 62 で Fable 5.1 と同点だが、GDPval-AA v2 は前世代比 約45 Elo 低下" },
    specSource: SPEC,
  },
  {
    seriesSlug: "gemini",
    flagship: "Gemini 3.1 Pro",
    companySlug: "google-deepmind",
    weights: "closed",
    contextWindow: "1M",
    priceIn: 2.5,
    priceOut: 15.0,
    gpqaDiamond: { value: 94.3, model: "Gemini 3.1 Pro", ...GPQA, confidence: "high", note: "複数ソースで 94.1–94.3% 確認済" },
    sweBenchVerified: { value: 80.6, model: "Gemini 3.1 Pro", ...SWE, confidence: "high", note: "SWE-bench 公式LBで一致" },
    arenaElo: { value: 1487, model: "Gemini 3.1 Pro", ...ARENA, confidence: "medium" },
    aaIndex: { value: 57, model: "Gemini 3.1 Pro", ...AA, confidence: "medium" },
    specSource: SPEC,
  },
  {
    seriesSlug: "deepseek",
    flagship: "DeepSeek V4 Pro Max",
    companySlug: "deepseek",
    weights: "open",
    contextWindow: "1M",
    priceIn: 1.74,
    priceOut: 3.48,
    gpqaDiamond: {
      value: null,
      ...GPQA,
      confidence: "low",
      note: "GPQA 上位表に未掲載",
    },
    sweBenchVerified: { value: 80.6, model: "DeepSeek V4 Pro Max", ...SWE, confidence: "high", note: "SWE-bench 公式LBで一致" },
    arenaElo: { value: 1457, model: "DeepSeek V4 Pro", ...ARENA, confidence: "medium" },
    aaIndex: { value: 52, model: "DeepSeek V4 Pro Max", ...AA, confidence: "medium" },
    specSource: SPEC,
  },
  {
    seriesSlug: "glm",
    flagship: "GLM-5.3",
    companySlug: "zhipu-ai",
    weights: "open",
    contextWindow: "1M",
    priceIn: 0.95,
    priceOut: 3.0,
    priceNote: "DeepInfra経由（Z.ai公式は 1.40/4.40）",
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
    aaIndex: {
      value: 49,
      model: "GLM-5.3",
      ...AA,
      confidence: "high",
      note: "AA Index v4.2 でオープンウェイト2位（Kimi K3 は 50）",
    },
    specSource: SPEC,
  },
  {
    seriesSlug: "kimi",
    flagship: "Kimi K3",
    companySlug: "moonshot-ai",
    weights: "open",
    contextWindow: "256K",
    priceIn: 1.14,
    priceOut: 4.8,
    priceNote: "K2.7 系の公表価格（K3 の価格は未確認）",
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
    aaIndex: { value: 50, model: "Kimi K3", ...AA, confidence: "high", note: "AA Index v4.2 でオープンウェイト首位（GLM-5.3 は 49）" },
    specSource: SPEC,
  },
  {
    seriesSlug: "mistral",
    flagship: "Mistral Medium 3.5",
    companySlug: "mistral",
    weights: "hybrid",
    contextWindow: "—",
    priceIn: null,
    priceOut: null,
    priceNote: "オープン＋商用",
    gpqaDiamond: { value: null, ...GPQA, confidence: "low", note: "上位表に未掲載" },
    sweBenchVerified: { value: 77.6, model: "Mistral Medium 3.5", ...SWE, confidence: "medium" },
    arenaElo: { value: null, ...ARENA, confidence: "low", note: "Arena 上位表に未掲載" },
    aaIndex: { value: 39, model: "Mistral Medium 3.5", ...AA, confidence: "medium" },
    specSource: SPEC,
  },
  {
    seriesSlug: "llama",
    flagship: "Muse Spark 1.3（Llama はオープン継続）",
    companySlug: "meta-ai",
    weights: "hybrid",
    contextWindow: "1M",
    priceIn: null,
    priceOut: null,
    priceNote: "Muse Spark はクローズドAPI（価格未確認）／Llama はオープン",
    gpqaDiamond: { value: null, ...GPQA, confidence: "low", note: "GPQA 上位表に未掲載" },
    sweBenchVerified: {
      value: null,
      ...SWE,
      confidence: "low",
      note: "Verified 未掲載。公表は DeepSWE 1.1 75.4%／Terminal-Bench 2.1 88.8%（別ベンチ）",
    },
    arenaElo: { value: null, ...ARENA, confidence: "low", note: "Arena 上位表に未掲載" },
    aaIndex: {
      value: null,
      ...AA,
      confidence: "low",
      note: "AA Index 未掲載。ただし AA のコーディングエージェント観測では GPT-6 Astra を上回るとされる",
    },
    specSource: SPEC,
  },
  {
    seriesSlug: "grok",
    flagship: "Grok 4",
    companySlug: "xai",
    weights: "closed",
    contextWindow: "—",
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
    aaIndex: { value: 53, model: "Grok 4.3 (high)", ...AA, confidence: "medium", note: "medium版は49" },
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
    label: "Intelligence Index（総合知能指数）",
    source: "Artificial Analysis",
    url: "https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index",
    date: "2026-06-16",
  },
];

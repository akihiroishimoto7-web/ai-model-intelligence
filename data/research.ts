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
// 2026-11 時点の AA Intelligence Index。指数の版が改まり（v5 系）、9月以前の
// 値とはスケールが異なる。変動矢印（prev）は付けず、旧値は注記にだけ残す。
const AA = {
  source: "Artificial Analysis",
  url: "https://artificialanalysis.ai/leaderboards/models",
  date: "2026-11-24",
};

export const researchModels: ResearchModel[] = [
  {
    seriesSlug: "claude",
    flagship: "Claude Fable 5.2 ／ Opus 5.5",
    companySlug: "anthropic",
    weights: "closed",
    contextWindow: "1M",
    priceIn: 8.0,
    priceOut: 40.0,
    priceNote: "Fable 5.2（前版比20%減、ファストモード $16/$80）。Opus 5.5 は $4/$20",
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
    aaIndex: { value: 65, model: "Claude Fable 5.2 (Max)", ...AA, confidence: "high", note: "首位（v5.0.2 で 64.8）。12/11 の GPT-6.3 Astra が 64.0 で0.8差に迫る。Gemini 4 Neon は 61.5" },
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
    aaIndex: { value: 64, model: "GPT-6.3 Astra (Max)", ...AA, confidence: "medium", note: "v5.0.2 で 64.0、首位 Fable 5.2（64.8）に0.8差。OpenAI の 12/11 公表表に基づく値で、AA 側の掲載確認はこれから。6.2 Astra は 62" },
    specSource: SPEC,
  },
  {
    seriesSlug: "gemini",
    flagship: "Gemini 4 Carbon ／ Neon",
    companySlug: "google-deepmind",
    weights: "closed",
    contextWindow: "1M",
    priceIn: 3.0,
    priceOut: 15.0,
    priceNote: "Neon。最上位 Carbon は $2/$10（11/30 までの導入価格、12/1 から $4/$20）、Hydrogen は $1.50/$7.50",
    gpqaDiamond: { value: 94.3, model: "Gemini 3.1 Pro", ...GPQA, confidence: "high", note: "複数ソースで 94.1–94.3% 確認済" },
    sweBenchVerified: { value: 80.6, model: "Gemini 3.1 Pro", ...SWE, confidence: "high", note: "SWE-bench 公式LBで一致" },
    arenaElo: { value: 1487, model: "Gemini 3.1 Pro", ...ARENA, confidence: "medium" },
    aaIndex: { value: 62, model: "Gemini 4 Neon (xhigh)", ...AA, confidence: "high", note: "3位（Fable 5.2 65、GPT-6.3 Astra 64）。最上位モデルの Carbon (high) は 60。旧版の 57 は Gemini 3.1 Pro" },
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
    aaIndex: { value: 32, model: "DeepSeek V4.1 Flash 1017", ...AA, confidence: "medium", note: "新版スケールでの値。旧版の 52（V4 Pro Max）とは直接比較できない。V4 Pro 0813 は 23" },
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
      value: null,
      ...AA,
      confidence: "low",
      note: "GLM-5.3 本体は11月集計に未掲載（旧版 v4.2 では 49）。軽量版 GLM 5.3 Flash は 28",
    },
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
    aaIndex: { value: 47, model: "Kimi K3.1 Pro", ...AA, confidence: "high", note: "オープンウェイト首位。旧版 v4.2 の 50 は K3" },
    specSource: SPEC,
  },
  {
    seriesSlug: "mistral",
    flagship: "Mistral Large 4",
    companySlug: "mistral",
    weights: "open",
    contextWindow: "1M",
    priceIn: 0.7,
    priceOut: 2.1,
    priceNote: "Large 4（第三者ガイド掲載値）。MaaS 提供は別途商用ライセンス",
    gpqaDiamond: { value: null, ...GPQA, confidence: "low", note: "上位表に未掲載" },
    sweBenchVerified: { value: 77.6, model: "Mistral Medium 3.5", ...SWE, confidence: "medium" },
    arenaElo: { value: null, ...ARENA, confidence: "low", note: "Arena 上位表に未掲載" },
    aaIndex: { value: null, ...AA, confidence: "low", note: "Large 4 は11月集計に未掲載（旧版では Medium 3.5 が 39）" },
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
    aaIndex: {
      value: 44,
      model: "Muse Wonder (Max)",
      ...AA,
      confidence: "low",
      note: "v5.0.2 で Wonder 43.6／Wonder Full 50.1（OpenAI の 12/11 公表表に掲載）。v4.3 では 52／56。エージェント系では上位（モデルページ参照）",
      prev: null,
    },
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
    aaIndex: { value: 46, model: "Grok 4.7", ...AA, source: "報道（MindStudio 等）", url: "https://www.mindstudio.ai/blog/grok-5-vs-gpt6-gemini-benchmarks", confidence: "low", note: "集計表で未確認の報道値。旧版の 53 は Grok 4.3 (high)" },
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
    url: "https://artificialanalysis.ai/leaderboards/models",
    date: "2026-11-24",
  },
];

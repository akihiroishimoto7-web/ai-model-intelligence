// ---------------------------------------------------------------------------
// Core domain types for AI Model Intelligence.
// Scores are editorial estimates on a 0–100 scale unless noted otherwise.
// The shape is intentionally verbose so future data sources (benchmarks, API
// pricing, latency telemetry, adoption signals) can attach to the same records.
// ---------------------------------------------------------------------------

/** The seven dimensions used to score a *company*. */
export type CompanyMetricKey =
  | "modelCapability"
  | "productDistribution"
  | "enterpriseAdoption"
  | "researchOutput"
  | "computeInfrastructure"
  | "safetyGovernance"
  | "ecosystemStrength";

/** The eight dimensions used to score a *model*. */
export type ModelMetricKey =
  | "reasoning"
  | "coding"
  | "multimodal"
  | "longContext"
  | "toolUse"
  | "latency"
  | "costEfficiency"
  | "reliability";

// ---------------------------------------------------------------------------
// スコアは単なる数値ではなく、信頼度・根拠・出典・更新日を持つオブジェクト。
// 将来、公開ベンチマークやAPI価格などの実データへ各フィールドを差し替えられる。
// ---------------------------------------------------------------------------

/** スコアの確からしさ。 */
export type Confidence = "high" | "medium" | "low";

/** 根拠となる出典。url は任意（未連携時はラベルのみ）。 */
export interface Source {
  label: string;
  url?: string;
}

/** 1つのスコア。value は 0–100。 */
export interface ScoreEntry {
  value: number;
  confidence: Confidence;
  /** このスコアの根拠の要約（1行）。 */
  evidenceSummary: string;
  /** 出典。空配列は「実データ未連携（編集部評価）」を意味する。 */
  sources: Source[];
  /** ISO 日付（YYYY-MM-DD）。 */
  lastUpdated: string;
}

export type CompanyScores = Record<CompanyMetricKey, ScoreEntry>;
export type ModelScores = Record<ModelMetricKey, ScoreEntry>;

/** 企業評価の根拠カテゴリー（カードのバッジに使用）。 */
export type EvidenceKey =
  | "publicBenchmarks"
  | "productDistribution"
  | "enterpriseAdoption"
  | "apiPricing"
  | "latencyThroughput"
  | "developerEcosystem";

/** Human-readable metadata for each metric, used by charts and tables. */
export interface MetricDefinition<K extends string> {
  key: K;
  label: string;
  short: string;
  description: string;
  /**
   * 総合スコアの重み（省略時は 1）。
   * 「実現された成果」を重く、「潜在能力」を軽く配分する。
   */
  weight?: number;
  /** 重みの根拠（評価手法ページに表示）。 */
  weightNote?: string;
}

/** 経営陣・主要幹部の一人分。 */
export interface Leader {
  name: string;
  role: string;
  /** 補足（在任状況・組織再編など、必要に応じて）。 */
  note?: string;
}

export interface Company {
  slug: string;
  name: string;
  shortName: string;
  headquarters: string;
  founded: number;
  /** One-line positioning statement. */
  tagline: string;
  /** 2–3 sentence overview. */
  overview: string;
  /** トップ・主要幹部。 */
  leadership: Leader[];
  /** 組織の思想・理念。 */
  philosophy: string;
  /** 総合評価が依拠する根拠カテゴリー（カードのバッジに表示）。 */
  evidence: EvidenceKey[];
  scores: CompanyScores;
  strengths: string[];
  risks: string[];
  /** Narrative evaluation across three lenses. */
  assessment: {
    research: string;
    product: string;
    ecosystem: string;
  };
  /** Slugs of the model series this company ships. */
  modelSlugs: string[];
  /** Most recent editorial note. */
  latestComment: {
    date: string; // ISO date
    text: string;
  };
  /** Why the headline scores look the way they do. */
  scoreRationale: string;
}

export interface BenchmarkRef {
  name: string;
  detail: string;
}

/** モデル系列の注目すべき提供状態（バッジ表示用）。通常時は付与しない。 */
export type ModelStatusKind = "suspended" | "preview" | "new";

export interface ModelStatus {
  kind: ModelStatusKind;
  /** バッジの短いラベル（例: "最上位 提供停止中"）。 */
  label: string;
  /** ツールチップ／補足に使う一文（任意）。 */
  note?: string;
}

// ---------------------------------------------------------------------------
// ベンチマーク「Model View」用の具体モデル行。Series View が編集部の系列評価
// であるのに対し、こちらは個別モデル単位で、出典・更新日・注記を持つ。
// 実ベンチマークデータが入ったら scores / source / lastUpdated を差し替える。
// ---------------------------------------------------------------------------

/** Model View で横並び比較する6軸。 */
export type BenchAxisKey =
  | "reasoning"
  | "coding"
  | "multimodal"
  | "longContext"
  | "toolUse"
  | "costEfficiency";

export interface BenchmarkRow {
  /** 具体的なモデル名。例: "GPT-5.2"。 */
  model: string;
  /** 紐づくモデル系列の slug（/models/[slug] へのリンク）。 */
  seriesSlug: string;
  companySlug: string;
  /** 編集部推定の6軸（コーディングは下記の実測で上書き表示）。 */
  scores: Record<BenchAxisKey, number>;
  /**
   * コーディング軸の実ベンチマーク（SWE-bench Verified 等）。
   * value が null の場合はリーダーボード未掲載 → 編集部推定にフォールバック。
   */
  coding: {
    metric: string;
    value: number | null;
    source: string;
    url: string;
    date: string;
    confidence: Confidence;
  };
  /** 非コーディング軸の出典ラベル（現状は編集部推定）。 */
  source: string;
  confidence: Confidence;
  notes: string;
  lastUpdated: string;
}

/** 更新履歴・ニュースの分類。 */
export type NewsCategory =
  | "model" // モデル
  | "product" // プロダクト
  | "research" // 研究
  | "safety" // 安全性
  | "market" // 市場・競争
  | "company"; // 企業

/**
 * 更新履歴の一件分。毎日の更新はこの配列に追記していく想定。
 * companySlugs / modelSlugs を付けると、該当する企業・モデルのページにも表示される。
 */
export interface NewsItem {
  /** ISO 日付（YYYY-MM-DD）。 */
  date: string;
  title: string;
  summary: string;
  category: NewsCategory;
  companySlugs?: string[];
  modelSlugs?: string[];
  /** 出典ラベル（任意）。 */
  source?: string;
  /** 出典の個別URL（任意）。指定すると更新履歴で一次情報へのリンクとして表示する。 */
  sourceLinks?: Source[];
}

/** 能力ハイライト（特定の強みを競合と横棒で比べるパネル）の1指標。 */
export interface ShowcaseMetric {
  name: string;
  /** 何を測っているかの一文。 */
  what: string;
  /** 出典の性質。independent＝第三者の独立評価、vendor＝開発元の公表値。 */
  kind: "independent" | "vendor";
  source: string;
  url?: string;
  unit?: string;
  /** 棒の描画範囲（Elo のように0始まりでない指標用）。省略時は [0, 100]。 */
  domain?: [number, number];
  rows: { label: string; value: number; companySlug: string; self?: boolean }[];
  note?: string;
}

export interface CapabilityShowcase {
  eyebrow: string;
  title: string;
  lead: string;
  metrics: ShowcaseMetric[];
  /** 公平のために併記する弱点・留保。 */
  caveat: string;
}

export interface Model {
  slug: string;
  /** Series name, e.g. "Claude". */
  series: string;
  /** Current flagship reference point, e.g. "Claude Opus 4.x". */
  flagship: string;
  companySlug: string;
  modality: string;
  releasedAround: string;
  /** 注目すべき提供状態（提供停止・予告・新着など）。通常時は未設定。 */
  status?: ModelStatus;
  overview: string;
  scores: ModelScores;
  strengths: string[];
  weaknesses: string[];
  useCases: string[];
  /** Slugs of directly competing series. */
  competitors: string[];
  benchmarks: BenchmarkRef[];
  practitionerNote: string;
  /** 系列の際立った強みを示すパネル（任意）。 */
  showcase?: CapabilityShowcase;
}

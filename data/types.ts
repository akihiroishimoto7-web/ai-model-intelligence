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

export type CompanyScores = Record<CompanyMetricKey, number>;
export type ModelScores = Record<ModelMetricKey, number>;

/** Human-readable metadata for each metric, used by charts and tables. */
export interface MetricDefinition<K extends string> {
  key: K;
  label: string;
  short: string;
  description: string;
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
  overview: string;
  scores: ModelScores;
  strengths: string[];
  weaknesses: string[];
  useCases: string[];
  /** Slugs of directly competing series. */
  competitors: string[];
  benchmarks: BenchmarkRef[];
  practitionerNote: string;
}

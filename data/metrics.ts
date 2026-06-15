import type {
  CompanyMetricKey,
  ModelMetricKey,
  MetricDefinition,
  ScoreEntry,
  Confidence,
  EvidenceKey,
} from "./types";

export const COMPANY_METRICS: MetricDefinition<CompanyMetricKey>[] = [
  {
    key: "modelCapability",
    label: "モデル性能",
    short: "性能",
    description:
      "推論・コーディング・マルチモーダルにおける、その企業の最上位モデルのフロンティア性能。",
  },
  {
    key: "productDistribution",
    label: "プロダクト配布力",
    short: "配布力",
    description:
      "プロダクトと提供面の到達範囲。消費者向けアプリ、API、そしてSearch/OS/オフィス等の既存巨大サーフェスへの既定組み込みを含む構造的リーチ。",
  },
  {
    key: "enterpriseAdoption",
    label: "企業導入",
    short: "企業導入",
    description:
      "有償の企業導入の深さ。契約、コンプライアンス体制、リファレンス顧客の状況。",
  },
  {
    key: "researchOutput",
    label: "研究開発力",
    short: "研究",
    description:
      "公開論文・技術レポートの量と影響力、フロンティアを形作る研究の存在感。",
  },
  {
    key: "computeInfrastructure",
    label: "計算資源",
    short: "計算資源",
    description:
      "学習・推論向け計算資源へのアクセスと支配力。資本力と供給の安定性を含む。",
  },
  {
    key: "safetyGovernance",
    label: "安全性・ガバナンス",
    short: "安全性",
    description:
      "安全性研究・評価の成熟度、政策関与、責任あるリリース運用の水準。",
  },
  {
    key: "ecosystemStrength",
    label: "エコシステム",
    short: "エコシステム",
    description:
      "AI・開発者エコシステムの強さ。開発者の支持、ツール、第三者統合、APIを軸とした周辺の勢い。OS/ストア等の広範なプラットフォーム到達は『配布力』で評価する。",
  },
];

export const MODEL_METRICS: MetricDefinition<ModelMetricKey>[] = [
  {
    key: "reasoning",
    label: "推論",
    short: "推論",
    description:
      "難度の高いタスクにおける多段推論・数学・問題分解の能力。",
  },
  {
    key: "coding",
    label: "コーディング",
    short: "コーディング",
    description:
      "コード生成・デバッグ・エージェント的なソフトウェア開発の品質。",
  },
  {
    key: "multimodal",
    label: "マルチモーダル",
    short: "マルチモーダル",
    description: "テキストに加え、画像・音声・動画の理解能力。",
  },
  {
    key: "longContext",
    label: "ロングコンテキスト",
    short: "長文脈",
    description:
      "大きなコンテキスト窓を、想起精度を落とさず実用的に使える度合い。",
  },
  {
    key: "toolUse",
    label: "ツール利用・エージェント",
    short: "エージェント",
    description:
      "関数呼び出し、ツール連携、多段エージェントワークフローの信頼性。",
  },
  {
    key: "latency",
    label: "レイテンシ",
    short: "レイテンシ",
    description:
      "本番環境での応答性とスループット。数値が高いほど高速・低遅延。",
  },
  {
    key: "costEfficiency",
    label: "コスト効率",
    short: "コスト効率",
    description:
      "コストあたりの性能。数値が高いほどトークンあたりの価値が高い。",
  },
  {
    key: "reliability",
    label: "信頼性",
    short: "信頼性",
    description:
      "一貫性、指示追従、拒否の適切さ、ハルシネーションの少なさ。",
  },
];

export function companyOverall(
  scores: Record<CompanyMetricKey, ScoreEntry>
): number {
  const vals = COMPANY_METRICS.map((m) => scores[m.key].value);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

export function modelOverall(
  scores: Record<ModelMetricKey, ScoreEntry>
): number {
  const vals = MODEL_METRICS.map((m) => scores[m.key].value);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

// --- Confidence ------------------------------------------------------------

const CONF_WEIGHT: Record<Confidence, number> = { high: 3, medium: 2, low: 1 };

export const CONFIDENCE_LABEL: Record<Confidence, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

export const CONFIDENCE_LABEL_JA: Record<Confidence, string> = {
  high: "高",
  medium: "中",
  low: "低",
};

export const CONFIDENCE_DEFINITION: Record<Confidence, string> = {
  high: "観測可能・検証可能な信号に強く裏付けられる（例：公開ベンチマーク、公表価格）。",
  medium: "公開情報で部分的に裏付けられるが、編集部の判断が残る。",
  low: "主に定性評価。実データ連携で大きく動きうる。",
};

/** 複数スコアの信頼度を重み平均し、代表的な1段階に丸める。 */
export function aggregateConfidence(entries: ScoreEntry[]): Confidence {
  if (entries.length === 0) return "low";
  const avg =
    entries.reduce((a, e) => a + CONF_WEIGHT[e.confidence], 0) / entries.length;
  if (avg >= 2.5) return "high";
  if (avg >= 1.75) return "medium";
  return "low";
}

/** ISO 日付配列のうち最も新しいものを返す。 */
export function latestDate(dates: string[]): string {
  return dates.reduce((a, b) => (a > b ? a : b), dates[0] ?? "");
}

// --- Evidence taxonomy -----------------------------------------------------

export const EVIDENCE_TYPES: { key: EvidenceKey; label: string }[] = [
  { key: "publicBenchmarks", label: "Public benchmarks" },
  { key: "productDistribution", label: "Product distribution" },
  { key: "enterpriseAdoption", label: "Enterprise adoption" },
  { key: "apiPricing", label: "API pricing" },
  { key: "latencyThroughput", label: "Latency / throughput" },
  { key: "developerEcosystem", label: "Developer ecosystem" },
];

export const EVIDENCE_LABEL: Record<EvidenceKey, string> = Object.fromEntries(
  EVIDENCE_TYPES.map((e) => [e.key, e.label])
) as Record<EvidenceKey, string>;

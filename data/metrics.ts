import type {
  CompanyMetricKey,
  ModelMetricKey,
  MetricDefinition,
  ScoreEntry,
  Confidence,
  EvidenceKey,
} from "./types";

// 重み配分の思想:
//   「いま実現できている成果」を重く、「いずれ効くかもしれない潜在能力」を軽く。
//   計算資源や配布力は勝つための"入力"であって、勝っている"証拠"ではない。
export const COMPANY_METRICS: MetricDefinition<CompanyMetricKey>[] = [
  {
    key: "modelCapability",
    label: "モデル性能",
    short: "性能",
    description:
      "推論・コーディング・マルチモーダルにおける、その企業の最上位モデルのフロンティア性能。",
    weight: 3,
    weightNote: "実現された成果の中核。実際に出荷されたモデルの強さ。",
  },
  {
    key: "productDistribution",
    label: "プロダクト配布力",
    short: "配布力",
    description:
      "プロダクトと提供面の到達範囲。消費者向けアプリ、API、そしてSearch/OS/オフィス等の既存巨大サーフェスへの既定組み込みを含む構造的リーチ。",
    weight: 1,
    weightNote: "到達しうる範囲。実際の採用に変換されて初めて効く。",
  },
  {
    key: "enterpriseAdoption",
    label: "企業導入",
    short: "企業導入",
    description:
      "有償の企業導入の深さ。契約、コンプライアンス体制、リファレンス顧客の状況。",
    weight: 1.5,
    weightNote: "対価を払って使われているか＝需要が実現した証拠。",
  },
  {
    key: "researchOutput",
    label: "研究開発力",
    short: "研究",
    description:
      "公開論文・技術レポートの量と影響力、フロンティアを形作る研究の存在感。",
    weight: 1,
    weightNote: "次世代の性能を生む源泉だが、成果は将来に現れる。",
  },
  {
    key: "computeInfrastructure",
    label: "計算資源",
    short: "計算資源",
    description:
      "学習・推論向け計算資源へのアクセスと支配力。資本力と供給の安定性を含む。",
    weight: 0.75,
    weightNote: "最も純粋な入力資源。潤沢でも成果に結びつくとは限らない。",
  },
  {
    key: "safetyGovernance",
    label: "安全性・ガバナンス",
    short: "安全性",
    description:
      "安全性研究・評価の成熟度、政策関与、責任あるリリース運用の水準。",
    weight: 1,
    weightNote: "提供を継続できるかを左右する規律。",
  },
  {
    key: "ecosystemStrength",
    label: "エコシステム",
    short: "エコシステム",
    description:
      "プラットフォーム・エコシステムの強さ。OS・ストア・クラウド・オフィス基盤、開発者の支持、第三者統合、APIまでを含む広義の周辺の勢い。",
    weight: 1,
    weightNote: "周辺の勢い。構造的な優位だが単独では性能を代替しない。",
  },
];

/** 企業指標の重みの合計。評価手法ページで割合表示に使う。 */
export const COMPANY_WEIGHT_TOTAL = COMPANY_METRICS.reduce(
  (a, m) => a + (m.weight ?? 1),
  0
);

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

/**
 * 企業の総合スコア。指標ごとの重み付き平均。
 * 「実現された成果」（モデル性能・企業導入）を重く、
 * 「潜在能力」（計算資源など）を軽く配分している。重みは COMPANY_METRICS 参照。
 */
export function companyOverall(
  scores: Record<CompanyMetricKey, ScoreEntry>
): number {
  return Math.round(companyOverallRaw(scores));
}

/**
 * 丸める前の総合スコア。並べ替えに使う。
 * 表示値（整数）で並べ替えると、同点に丸められた企業の順序が
 * 配列の定義順という無意味な要因で決まってしまうため。
 */
export function companyOverallRaw(
  scores: Record<CompanyMetricKey, ScoreEntry>
): number {
  const { sum, total } = COMPANY_METRICS.reduce(
    (acc, m) => {
      const w = m.weight ?? 1;
      return { sum: acc.sum + scores[m.key].value * w, total: acc.total + w };
    },
    { sum: 0, total: 0 }
  );
  return sum / total;
}

export function modelOverall(
  scores: Record<ModelMetricKey, ScoreEntry>
): number {
  return Math.round(modelOverallRaw(scores));
}

/** 丸める前のモデル総合スコア。並べ替えに使う。 */
export function modelOverallRaw(
  scores: Record<ModelMetricKey, ScoreEntry>
): number {
  const vals = MODEL_METRICS.map((m) => scores[m.key].value);
  return vals.reduce((a, b) => a + b, 0) / vals.length;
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

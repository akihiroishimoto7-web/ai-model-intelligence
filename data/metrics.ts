import type {
  CompanyMetricKey,
  ModelMetricKey,
  MetricDefinition,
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
      "自社プロダクトと提供面の到達範囲。消費者向けアプリ、API、組み込み配置を含む。",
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
      "開発者の支持、ツール、統合、プラットフォームを取り巻く第三者の勢い。",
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

export function companyOverall(scores: Record<CompanyMetricKey, number>): number {
  const vals = COMPANY_METRICS.map((m) => scores[m.key]);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

export function modelOverall(scores: Record<ModelMetricKey, number>): number {
  const vals = MODEL_METRICS.map((m) => scores[m.key]);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

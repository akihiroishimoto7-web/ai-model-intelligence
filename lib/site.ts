// ダッシュボード全体で参照する編集メタデータ。
export const SITE = {
  name: "AI Model Intelligence",
  nameJa: "AIモデル・インテリジェンス",
  tagline:
    "フロンティアAIモデル・企業・エコシステムの動向を、研究水準のダッシュボードに集約する。",
  taglineEn:
    "Frontier AI models, companies, and ecosystem signals in one research-grade dashboard.",
  // データのスナップショット日。スコア更新時に変更する。
  asOf: "2026-07-07",
};

export function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

// ダッシュボード全体で参照する編集メタデータ。
import { news } from "@/data/news";

// 基準日は更新履歴の最新日から自動で決める（手作業の更新漏れで食い違わないように）。
const latestNewsDate = news.reduce((a, n) => (n.date > a ? n.date : a), "");
export const SITE = {
  name: "AI Model Intelligence",
  nameJa: "AIモデル・インテリジェンス",
  tagline:
    "フロンティアAIモデル・企業・エコシステムの動向を、研究水準のダッシュボードに集約する。",
  taglineEn:
    "Frontier AI models, companies, and ecosystem signals in one research-grade dashboard.",
  // データのスナップショット日。更新履歴（data/news.ts）の最新日に連動する。
  asOf: latestNewsDate,
};

export function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

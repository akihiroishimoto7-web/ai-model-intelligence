import type { Metadata } from "next";
import { sortedNews } from "@/data/news";
import { UpdatesTimeline } from "@/components/UpdatesTimeline";
import { Section } from "@/components/Section";
import { formatDate } from "@/lib/site";

export const metadata: Metadata = {
  title: "更新履歴",
  description:
    "主要AI企業と基盤モデルを巡る競争動向の更新履歴。編集部による観測・要約のタイムライン。",
};

export default function UpdatesPage() {
  const items = sortedNews();
  const latest = items[0]?.date;

  // 月ごとに区切り、新しい順に並べる。
  const months = Array.from(new Set(items.map((n) => n.date.slice(0, 7))));

  return (
    <div className="wrap pt-14 sm:pt-20">
      <h1 className="text-[clamp(2rem,6vw,3.75rem)] font-black leading-tight tracking-tight">動向の記録</h1>
      <p className="mt-5 max-w-[40em] text-[16px] leading-[2] text-ink-muted">
        主要なAI企業とモデルの動きを、日付とともに残しています。どれも編集部による観測と要約で、各社の発表そのものではありません。最終更新は{latest && formatDate(latest)}です。
      </p>
      <div className="mt-14 space-y-16">
        {months.map((m, i) => (
          <Section key={m} title={`${m.slice(0, 4)}年${+m.slice(5)}月`}>
            <UpdatesTimeline items={items.filter((n) => n.date.startsWith(m))} fold={i > 0} />
          </Section>
        ))}
      </div>
    </div>
  );
}

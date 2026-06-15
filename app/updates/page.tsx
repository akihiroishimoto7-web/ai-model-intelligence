import type { Metadata } from "next";
import { sortedNews } from "@/data/news";
import { UpdatesTimeline } from "@/components/UpdatesTimeline";
import { SITE, formatDate } from "@/lib/site";

export const metadata: Metadata = {
  title: "更新履歴",
  description:
    "主要AI企業と基盤モデルを巡る競争動向の更新履歴。編集部による観測・要約のタイムライン。",
};

export default function UpdatesPage() {
  const items = sortedNews();
  const latest = items[0]?.date;

  return (
    <div className="space-y-10">
      <header>
        <p className="label-eyebrow">
          更新履歴{latest ? ` ・ 最終更新 ${formatDate(latest)}` : ""}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight2 text-ink sm:text-4xl">
          競争動向のタイムライン
        </h1>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted">
          主要AIラボとモデルを巡る動きを、日付つきで記録しています。各エントリは編集部による観測・要約であり、各社の公式発表そのものではありません。基準日は{" "}
          {formatDate(SITE.asOf)} 時点です。
        </p>
      </header>

      <div className="panel p-7 sm:p-9">
        <UpdatesTimeline items={items} />
      </div>
    </div>
  );
}

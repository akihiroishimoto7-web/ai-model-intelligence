import Link from "next/link";
import { companies } from "@/data/companies";
import { models } from "@/data/models";
import { companyOverall, companyOverallRaw, modelOverall, modelOverallRaw, COMPANY_METRICS } from "@/data/metrics";
import { HISTORY_DATES, capabilityHistory, historyEvents } from "@/data/history";
import { HEADLINE } from "@/data/headline";
import { AA_META } from "@/data/aa";
import { sortedNews } from "@/data/news";
import { getCompany } from "@/data/companies";
import { TrendChart } from "@/components/TrendChart";
import { Lanes } from "@/components/Lanes";
import { CostChart } from "@/components/CostChart";
import { FrontierRecords } from "@/components/FrontierRecords";
import { companyColor } from "@/lib/colors";
import { SITE, formatDate } from "@/lib/site";

export default function HomePage() {
  const seriesOf = (slug: string) => models.filter((m) => m.companySlug === slug).map((m) => m.series).join("・");
  const lanes = companies.map((c) => ({
    slug: c.slug,
    name: c.shortName,
    series: seriesOf(c.slug),
    raw: companyOverallRaw(c.scores),
    values: {
      overall: companyOverall(c.scores),
      ...Object.fromEntries(COMPANY_METRICS.map((m) => [m.key, c.scores[m.key].value])),
    } as Record<string, number>,
  }));
  const metrics = [
    { key: "overall", label: "総合", note: "7つの指標の重み付き平均。実際に出荷されたモデルの強さを、いちばん重く見ています。" },
    ...COMPANY_METRICS.map((m) => ({ key: m.key as string, label: m.label, note: m.description })),
  ];
  const trend = companies.filter((c) => capabilityHistory[c.slug]).map((c) => ({ slug: c.slug, name: c.shortName, values: capabilityHistory[c.slug] }));
  const events = historyEvents.map((e) => ({ dateIndex: HISTORY_DATES.indexOf(e.date), slug: e.slug, label: e.label }));
  const rankedModels = [...models].sort((a, b) => modelOverallRaw(b.scores) - modelOverallRaw(a.scores));
  const news = sortedNews();
  // 大きく見せるのは、いちばん新しいモデルの話題。残りは日付順に並べる。
  const lead = news.find((n) => n.category === "model") ?? news[0];
  const rest = news.filter((n) => n !== lead).slice(0, 6);

  return (
    <>
      {/* 今日の結論と、半年の軌跡 */}
      <section className="on-dark bg-night text-white">
        <div className="wrap pb-10 pt-12 sm:pb-14 sm:pt-20">
          <p className="text-[14px] text-night-muted">
            <time dateTime={SITE.asOf}>{formatDate(SITE.asOf)}</time>の見取り図
          </p>
          <h1 className="mt-4 text-[clamp(1.85rem,5.6vw,4.25rem)] font-black leading-[1.28] tracking-tight">
            {HEADLINE.title.map((t) => <span key={t} className="block">{t}</span>)}
          </h1>
          <p className="mt-6 max-w-[38em] text-[16px] leading-[2] text-night-muted sm:text-[17px]">{HEADLINE.lede}</p>

          <h2 className="mt-14 text-[17px] font-bold sm:mt-20">モデル性能の軌跡、6月から今日まで</h2>
          <div className="mt-3"><TrendChart dates={HISTORY_DATES} series={trend} events={events} /></div>
        </div>
      </section>

      <div className="wrap space-y-24 pt-20 sm:space-y-36 sm:pt-28">
        <section>
          <h2 className="h-section">9社の現在地</h2>
          <div className="mt-6"><Lanes lanes={lanes} metrics={metrics} /></div>
        </section>

        <section>
          <h2 className="h-section">賢さは、いくらするか</h2>
          <p className="mt-4 max-w-[40em] text-[16px] text-ink-muted">
            第三者機関 Artificial Analysis の実測です。上ほど賢く、左ほど安い。塗りつぶした丸は、その費用以下でいちばん賢いモデルで、点線がその境目になります。
          </p>
          <div className="mt-8"><CostChart /></div>
          <p className="mt-4 text-[13px] text-ink-faint">
            出典：<a href={AA_META.url} target="_blank" rel="noopener noreferrer" className="link">Artificial Analysis Intelligence Index {AA_META.version}</a>
            （{formatDate(AA_META.date)}取得）。横軸は対数。費用が公表されていない Muse Wonder Full（46）は載せていません。
          </p>
        </section>

        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className="h-section">最近の動き</h2>
            <Link href="/updates" className="link text-[15px]">すべての記録を読む</Link>
          </div>
          <div className="mt-8 grid gap-x-14 gap-y-10 lg:grid-cols-[1.15fr_1fr]">
            <article className="border-t-[3px] border-ink pt-5">
              <time className="text-[14px] text-ink-faint">{formatDate(lead.date)}</time>
              <h3 className="mt-2 text-[21px] font-black leading-snug sm:text-[26px]">{lead.title}</h3>
              <p className="mt-4 text-[16px] leading-[2] text-ink-muted">{lead.summary}</p>
            </article>
            <ol className="border-t border-line-strong">
              {rest.map((n) => (
                <li key={n.title} className="border-b border-line-strong">
                  <Link href="/updates" className="group grid grid-cols-[3.4rem_1fr] gap-3 py-4">
                    <time className="mono-num pt-0.5 text-[16px] leading-snug text-ink-faint">{+n.date.slice(5, 7)}/{+n.date.slice(8)}</time>
                    <span className="text-[15.5px] font-bold leading-relaxed underline-offset-4 group-hover:underline">{n.title}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className="h-section">モデルから見る</h2>
            <Link href="/benchmarks" className="link text-[15px]">数値で細かく比べる</Link>
          </div>
          <ul className="mt-8 grid gap-px bg-line-strong sm:grid-cols-2 lg:grid-cols-3">
            {rankedModels.map((m) => (
              <li key={m.slug} className="bg-canvas">
                <Link href={`/models/${m.slug}`} className="group flex h-full items-start justify-between gap-5 py-6 transition-colors hover:bg-paper sm:px-6">
                  <span>
                    <span className="block text-[23px] font-black leading-tight">{m.series}</span>
                    <span className="mt-1 block text-[13px] text-ink-faint">{getCompany(m.companySlug)?.name}</span>
                    <span className="mt-3 block text-[14px] leading-relaxed text-ink-muted">{m.flagship}</span>
                  </span>
                  <span className="mono-num shrink-0 text-[44px] font-semibold leading-none" style={{ color: companyColor(m.companySlug) }}>{modelOverall(m.scores)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="frontiers">
          <h2 className="h-section">点数にならない到達点</h2>
          <p className="mt-4 max-w-[40em] text-[16px] text-ink-muted">
            未解決の数学とサイバーの記録です。誰が確かめたのかを必ず添え、企業の点数には入れていません。
          </p>
          <div className="mt-10"><FrontierRecords /></div>
        </section>
      </div>
    </>
  );
}

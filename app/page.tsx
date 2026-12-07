import Link from "next/link";
import { companies } from "@/data/companies";
import { models } from "@/data/models";
import {
  companyOverall,
  companyOverallRaw,
  modelOverall,
  modelOverallRaw,
  COMPANY_METRICS,
  MODEL_METRICS,
} from "@/data/metrics";
import { CompanyScoreCard } from "@/components/CompanyScoreCard";
import { ModelScoreTable } from "@/components/ModelScoreTable";
import { ScoreHeatmap, type HeatRow } from "@/components/ScoreHeatmap";
import { HeatmapLegend } from "@/components/HeatmapLegend";
import { PositioningMap, type MapPoint } from "@/components/PositioningMap";
import { HeroMotif } from "@/components/HeroMotif";
import {
  FrontierMap,
  type FrontierNode,
  type FrontierAxis,
} from "@/components/FrontierMap";
import { Reveal } from "@/components/Reveal";
import {
  CapabilityTrend,
  type TrendSeries,
  type TrendEvent,
} from "@/components/CapabilityTrend";
import { HISTORY_DATES, capabilityHistory, historyEvents } from "@/data/history";
import { companyColor } from "@/lib/colors";
import { CountUp } from "@/components/CountUp";
import { getCompany } from "@/data/companies";
import { UpdatesTimeline } from "@/components/UpdatesTimeline";
import { FrontierRecords } from "@/components/FrontierRecords";
import { sortedNews } from "@/data/news";
import { SITE, formatDate } from "@/lib/site";

function buildMapPoints(): MapPoint[] {
  return models.map((m) => ({
    slug: m.slug,
    series: m.series,
    companyName: getCompany(m.companySlug)?.name ?? m.companySlug,
    companySlug: m.companySlug,
    scores: Object.fromEntries(
      MODEL_METRICS.map((mt) => [mt.key, m.scores[mt.key].value])
    ) as MapPoint["scores"],
    overall: modelOverall(m.scores),
  }));
}

export default function HomePage() {
  // 並べ替えは丸める前の値で（同点表示でも実際の序列を保つ）。
  const rankedCompanies = [...companies].sort(
    (a, b) => companyOverallRaw(b.scores) - companyOverallRaw(a.scores)
  );
  const rankedModels = [...models].sort(
    (a, b) => modelOverallRaw(b.scores) - modelOverallRaw(a.scores)
  );

  const latestNews = sortedNews().slice(0, 5);
  const mapPoints = buildMapPoints();

  // 勢力図（Frontier Map）用のノード。
  const frontierNodes: FrontierNode[] = companies.map((c) => {
    const series = c.modelSlugs
      .map((s) => models.find((m) => m.slug === s)?.series)
      .filter((s): s is string => Boolean(s));
    return {
      slug: c.slug,
      name: c.name,
      shortName: c.shortName,
      overall: companyOverall(c.scores),
      metrics: Object.fromEntries(
        COMPANY_METRICS.map((m) => [m.key, c.scores[m.key].value])
      ),
      modelCount: Math.max(series.length, 1),
      modelLabel: series.length ? `${series.join("・")} 系列` : "—",
    };
  });

  // モデル性能の推移。期間中に値が動いた企業だけに色を割り当てる。
  const trendSeries: TrendSeries[] = companies
    .filter((c) => capabilityHistory[c.slug])
    .map((c) => {
      const values = capabilityHistory[c.slug];
      const present = values.filter((v): v is number => v !== null);
      const moved = present.some((v) => v !== present[0]);
      return {
        slug: c.slug,
        name: c.shortName,
        color: moved ? companyColor(c.slug) : null,
        values,
      };
    });
  const trendEvents: TrendEvent[] = historyEvents.map((e) => ({
    dateIndex: HISTORY_DATES.indexOf(e.date),
    slug: e.slug,
    label: e.label,
  }));

  // 半径に割り当てられる指標（総合＋企業7指標）。
  const frontierAxes: FrontierAxis[] = [
    { key: "overall", label: "総合スコア" },
    ...COMPANY_METRICS.map((m) => ({ key: m.key, label: m.label })),
  ];

  // 全企業 × 7指標のヒートマップ行（総合スコア降順）。
  const heatmapRows: HeatRow[] = rankedCompanies.map((c) => ({
    label: c.name,
    href: `/companies/${c.slug}`,
    cells: COMPANY_METRICS.map((m) => ({
      value: c.scores[m.key].value,
      confidence: c.scores[m.key].confidence,
    })),
  }));

  const stats = [
    { label: "対象企業", value: companies.length },
    { label: "モデル系列", value: models.length },
    { label: "評価指標", value: "7 + 8" },
  ];

  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[28px] border border-line/70 bg-canvas-mist px-7 py-20 sm:px-14 sm:py-28">
        <div
          aria-hidden
          className="glow-clay animate-aurora absolute inset-0 will-change-transform"
        />
        <div
          aria-hidden
          className="animate-aurora-2 absolute inset-0 will-change-transform"
          style={{
            background:
              "radial-gradient(45% 55% at 65% 75%, rgba(224,138,92,0.12), transparent 60%)",
          }}
        />
        <HeroMotif />
        <div className="relative">
          <p className="label-eyebrow animate-fade-up">
            インテリジェンス・ダッシュボード ・ 基準日 {formatDate(SITE.asOf)}
          </p>
          <h1 className="font-display mt-6 max-w-4xl text-[2.9rem] font-medium leading-[0.98] tracking-[-0.025em] text-ink animate-fade-up sm:text-[5.5rem]">
            AI Model
            <br className="hidden sm:block" />{" "}
            <span className="text-shimmer italic">Intelligence</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-muted animate-fade-up sm:text-[1.35rem] sm:leading-relaxed">
            {SITE.tagline}
          </p>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-faint animate-fade-up">
            主要なAIラボと、その代表的なモデル系列の現在地を——性能・配布力・企業導入・研究開発・計算資源・安全性・エコシステムの観点から定点観測します。
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/benchmarks"
              className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-paper shadow-soft transition-all hover:bg-accent-dim hover:shadow-card-hover"
            >
              ベンチマークを比較
            </Link>
            <Link
              href="/methodology"
              className="rounded-full border border-line-strong bg-paper/70 px-6 py-2.5 text-sm font-medium text-ink backdrop-blur transition-colors hover:bg-paper"
            >
              スコアの算出方法
            </Link>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-line-strong/60 pt-8 sm:max-w-lg">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xs text-ink-faint">{s.label}</dt>
                <dd className="font-display mt-1.5 text-3xl text-ink">
                  {typeof s.value === "number" ? (
                    <CountUp value={s.value} />
                  ) : (
                    s.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Frontier map — the signature graphic */}
      <Reveal as="section">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <p className="label-eyebrow">勢力図</p>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tightish text-ink sm:text-3xl">
              フロンティアまでの距離
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-xs leading-relaxed text-ink-faint sm:block">
            全{companies.length}社を1枚に。中心に近いほど総合が高く、角度は陣営を示します。
          </p>
        </div>
        <FrontierMap nodes={frontierNodes} axes={frontierAxes} />
      </Reveal>

      {/* Capability trend — how the map moved */}
      <Reveal as="section">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <p className="label-eyebrow">勢力の推移</p>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tightish text-ink sm:text-3xl">
              5か月で、何が動いたか
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-xs leading-relaxed text-ink-faint sm:block">
            各社のモデル性能スコアの推移。値は本サイトの更新履歴から再構成しています。
          </p>
        </div>
        <CapabilityTrend dates={HISTORY_DATES} series={trendSeries} events={trendEvents} />
      </Reveal>

      {/* Positioning map (featured) */}
      <Reveal as="section">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <p className="label-eyebrow">ポジショニングマップ</p>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tightish text-ink sm:text-3xl">
              性能 × コスト効率
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-xs leading-relaxed text-ink-faint sm:block">
            軸は自由に切替可能。各モデルの相対的な立ち位置を一望できます。
          </p>
        </div>
        <PositioningMap points={mapPoints} />
      </Reveal>

      {/* Latest updates */}
      <Reveal as="section">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <p className="label-eyebrow">更新履歴</p>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tightish text-ink sm:text-3xl">
              最近の動向
            </h2>
          </div>
          <Link
            href="/updates"
            className="whitespace-nowrap text-sm font-medium text-accent hover:underline"
          >
            すべての更新を見る →
          </Link>
        </div>
        <div className="panel p-7 sm:p-9">
          <UpdatesTimeline items={latestNews} clamp />
        </div>
      </Reveal>

      {/* Frontier records — unsolved math and cybersecurity */}
      <Reveal as="section">
        <div id="frontiers" className="mb-7 scroll-mt-24">
          <p className="label-eyebrow">到達点の記録</p>
          <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tightish text-ink sm:text-3xl">
            未解決問題とサイバー
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
            点数では見えにくい到達点を、誰が確かめたかと一緒に記録します。ここに載せた内容は、企業スコアには反映していません。
          </p>
        </div>
        <FrontierRecords />
      </Reveal>

      {/* Company ranking */}
      <section>
        <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <p className="label-eyebrow">企業スコア</p>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tightish text-ink sm:text-3xl">
              企業 総合ランキング
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-xs leading-relaxed text-ink-faint sm:block">
            7つの企業指標の重み付き平均（モデル性能を最重視）による総合スコア。各社をクリックすると内訳を表示します。
          </p>
        </Reveal>
        <div className="grid gap-4 lg:grid-cols-2">
          {rankedCompanies.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 2) * 80 + Math.floor(i / 2) * 60}>
              <CompanyScoreCard company={c} rank={i + 1} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Heatmap */}
      <Reveal as="section">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <p className="label-eyebrow">指標ヒートマップ</p>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tightish text-ink sm:text-3xl">
              全企業 × 7指標
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-xs leading-relaxed text-ink-faint sm:block">
            濃いほど高スコア。セル下のドットは信頼度（緑=高/橙=中/灰=低）。
          </p>
        </div>
        <ScoreHeatmap
          rowHeader="企業"
          columns={COMPANY_METRICS.map((m) => m.short)}
          columnTitles={COMPANY_METRICS.map((m) => m.description)}
          rows={heatmapRows}
        />
        <HeatmapLegend />
      </Reveal>

      {/* Model comparison */}
      <Reveal as="section">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <p className="label-eyebrow">モデルスコア</p>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tightish text-ink sm:text-3xl">
              フラッグシップ モデル比較
            </h2>
          </div>
          <Link
            href="/benchmarks"
            className="whitespace-nowrap text-sm font-medium text-accent hover:underline"
          >
            ベンチマーク全体を見る →
          </Link>
        </div>
        <ModelScoreTable models={rankedModels} />
        <p className="mt-4 text-xs leading-relaxed text-ink-faint">
          スコアは、公開ベンチマーク・実務評価・プロダクト展開状況を総合した編集部評価であり、各社の公式数値ではありません。詳しくは
          <Link href="/methodology" className="text-accent hover:underline">
            評価手法
          </Link>
          をご覧ください。
        </p>
      </Reveal>
    </div>
  );
}

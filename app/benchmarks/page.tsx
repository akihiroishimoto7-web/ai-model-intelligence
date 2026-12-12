import type { Metadata } from "next";
import Link from "next/link";
import { models } from "@/data/models";
import { companies, getCompany } from "@/data/companies";
import { benchmarkRows } from "@/data/benchmarks";
import {
  MODEL_METRICS,
  modelOverall,
  modelOverallRaw,
  aggregateConfidence,
  latestDate,
} from "@/data/metrics";
import {
  BenchmarkExplorer,
  type SeriesRow,
  type ModelRow,
} from "@/components/BenchmarkExplorer";
import { ScoreHeatmap, type HeatRow } from "@/components/ScoreHeatmap";
import { HeatmapLegend } from "@/components/HeatmapLegend";
import { PositioningMap, type MapPoint } from "@/components/PositioningMap";
import { ResearchPanel } from "@/components/ResearchPanel";
import { Reveal } from "@/components/Reveal";
import { SITE, formatDate } from "@/lib/site";

export const metadata: Metadata = {
  title: "ベンチマーク比較",
  description:
    "フロンティアモデルを、推論・コーディング・マルチモーダル・長文脈・エージェント・コスト効率の観点で横並び比較。出典・信頼度・更新日つき。",
};

const AXIS_KEYS = [
  "reasoning",
  "coding",
  "multimodal",
  "longContext",
  "toolUse",
  "costEfficiency",
] as const;

export default function BenchmarksPage() {
  const companyName = (slug: string) => getCompany(slug)?.name ?? slug;

  // Series View: 系列の編集部評価から、6軸の値と集計信頼度・最終更新日を作る。
  const seriesRows: SeriesRow[] = models.map((m) => {
    const scores = Object.fromEntries(
      AXIS_KEYS.map((k) => [k, m.scores[k].value])
    ) as SeriesRow["scores"];
    const overall = Math.round(
      AXIS_KEYS.reduce((a, k) => a + m.scores[k].value, 0) / AXIS_KEYS.length
    );
    return {
      slug: m.slug,
      series: m.series,
      companyName: companyName(m.companySlug),
      scores,
      overall,
      confidence: aggregateConfidence(AXIS_KEYS.map((k) => m.scores[k])),
      lastUpdated: latestDate(AXIS_KEYS.map((k) => m.scores[k].lastUpdated)),
    };
  });

  // Model View: 具体モデル行。コーディング軸は実測値（あれば）で上書き。
  const modelRows: ModelRow[] = benchmarkRows.map((r) => {
    const scores = {
      ...r.scores,
      coding: r.coding.value ?? r.scores.coding,
    };
    const overall = Math.round(
      AXIS_KEYS.reduce((a, k) => a + scores[k], 0) / AXIS_KEYS.length
    );
    return {
      model: r.model,
      seriesSlug: r.seriesSlug,
      companyName: companyName(r.companySlug),
      scores,
      overall,
      source: r.source,
      confidence: r.confidence,
      notes: r.notes,
      lastUpdated: r.lastUpdated,
      coding: {
        metric: r.coding.metric,
        value: r.coding.value,
        source: r.coding.source,
        url: r.coding.url,
        date: r.coding.date,
      },
    };
  });

  // 全モデル系列 × 8指標のヒートマップ（総合降順）。
  const heatmapRows: HeatRow[] = [...models]
    .sort((a, b) => modelOverallRaw(b.scores) - modelOverallRaw(a.scores))
    .map((m) => ({
      label: m.series,
      sublabel: companyName(m.companySlug),
      href: `/models/${m.slug}`,
      cells: MODEL_METRICS.map((mt) => ({
        value: m.scores[mt.key].value,
        confidence: m.scores[mt.key].confidence,
      })),
    }));

  // ポジショニングマップ用の点（全モデル系列）。
  const mapPoints: MapPoint[] = models.map((m) => ({
    slug: m.slug,
    series: m.series,
    companyName: companyName(m.companySlug),
    companySlug: m.companySlug,
    scores: Object.fromEntries(
      MODEL_METRICS.map((mt) => [mt.key, m.scores[mt.key].value])
    ) as MapPoint["scores"],
    overall: modelOverall(m.scores),
  }));

  return (
    <div className="space-y-10">
      <header>
        <p className="label-eyebrow">ベンチマーク ・ 基準日 {formatDate(SITE.asOf)}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight2 text-ink sm:text-4xl">
          モデル ベンチマーク比較
        </h1>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted">
          フロンティアモデルを横並びで比較します。各列の見出しをクリックで並べ替え、右上のトグルで「系列単位（Series）」と「具体モデル単位（Model）」を切り替えられます。スコアは、公開ベンチマーク・実務評価・プロダクト展開状況を総合した編集部評価であり、各社の公式数値ではありません。
        </p>
      </header>

      {/* positioning map */}
      <Reveal as="section">
        <div className="mb-5">
          <p className="label-eyebrow">ポジショニングマップ</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tightish text-ink sm:text-2xl">
            2軸で相対位置を見る
          </h2>
        </div>
        <PositioningMap points={mapPoints} />
      </Reveal>

      {/* research-grade real benchmarks */}
      <Reveal as="section">
        <div className="mb-5">
          <p className="label-eyebrow">実測ベンチマーク（出典付き）</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tightish text-ink sm:text-2xl">
            研究グレード・データ
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
            編集部スコアとは独立した、公開ソースの実測値のみのパネルです。重み・コンテキスト長・API価格に加え、GPQA Diamond（PhD級科学QA）と SWE-bench Verified（実コーディング）を出典・取得日つきで掲載します。
          </p>
        </div>
        <ResearchPanel />
      </Reveal>

      {/* editorial composite views */}
      <Reveal as="section">
        <div className="mb-5">
          <p className="label-eyebrow">編集部評価ビュー</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tightish text-ink sm:text-2xl">
            総合スコア（Series / Model）
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
            以下は上記の実測に実務評価・展開状況を加味した編集部の合成スコアです（暫定）。
          </p>
        </div>
        <BenchmarkExplorer seriesRows={seriesRows} modelRows={modelRows} />
      </Reveal>

      {/* heatmap: all series × 8 model metrics */}
      <Reveal as="section">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <p className="label-eyebrow">指標ヒートマップ</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tightish text-ink sm:text-2xl">
              全モデル系列 × 8指標
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-xs leading-relaxed text-ink-faint sm:block">
            濃いほど高スコア。セル下のドットは信頼度。
          </p>
        </div>
        <ScoreHeatmap
          rowHeader="モデル系列"
          columns={MODEL_METRICS.map((m) => m.short)}
          columnTitles={MODEL_METRICS.map((m) => m.description)}
          rows={heatmapRows}
        />
        <HeatmapLegend />
      </Reveal>

      <Reveal className="panel p-6">
        <p className="label-eyebrow mb-2">スコアと出典について</p>
        <p className="text-xs leading-relaxed text-ink-muted">
          これらの列は、モデルを評価する8指標フレームワークのうち6軸を抜粋したものです。総合は表示軸の平均です。各行には信頼度（High / Medium / Low）と更新日を併記しています。
          <span className="text-ink">
            Model View のコーディング列は SWE-bench Verified の実測値
          </span>
          で、各セルの「SWE」リンクから出典に飛べます（出典:{" "}
          <a
            href="https://llm-stats.com/benchmarks/swe-bench-verified"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            llm-stats.com
          </a>
          、一致セルは公式LBと突き合わせ済み）。SWE-bench Verified 未掲載のモデル（GPT-6.3 Astra・Gemini 4 Neon・Muse Wonder・Muse Spark Open・Mistral Large 4・GLM-5.3・Kimi K3.1 Pro・Grok 4.7）は「推定」と表示し、編集部推定にフォールバックしています。新世代の Verified 掲載が追いついていないため、行のモデル名と別モデルの値が混ざらないよう、前世代の値は注記にだけ残しています。例外は Claude 行で、比較の基準点として Fable 5 の 95.0% を残しています。これは
          <span className="text-ink">第三者リーダーボード値</span>
          で、Anthropic 自身は Fable 系の Verified を公表していません（出典:{" "}
          <a
            href="https://llm-stats.com/benchmarks/swe-bench-verified"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            llm-stats.com
          </a>
          ）。その他の5軸は引き続き編集部推定で、実フィードが入り次第ひも付けます。各指標の定義と信頼度の意味は
          <Link href="/methodology" className="text-accent hover:underline">
            評価手法
          </Link>
          に記載しています。
        </p>
      </Reveal>

      {/* metric legend */}
      <Reveal className="panel p-6">
        <p className="label-eyebrow mb-4">指標の定義</p>
        <dl className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
          {MODEL_METRICS.map((m) => (
            <div key={m.key} className="flex gap-3">
              <dt className="w-28 shrink-0 text-xs font-semibold text-ink">
                {m.short}
              </dt>
              <dd className="text-xs leading-relaxed text-ink-faint">
                {m.description}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  );
}

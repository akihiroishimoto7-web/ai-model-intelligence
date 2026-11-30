import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { models, getModel } from "@/data/models";
import { getCompany } from "@/data/companies";
import { MODEL_METRICS, modelOverall, aggregateConfidence } from "@/data/metrics";
import { ScoreBar } from "@/components/ScoreBar";
import { ScoreChart } from "@/components/ScoreChart";
import { ConfidenceBadge } from "@/components/ConfidenceBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { UpdatesTimeline } from "@/components/UpdatesTimeline";
import { Reveal } from "@/components/Reveal";
import { CapabilityShowcase } from "@/components/CapabilityShowcase";
import { newsForModel } from "@/data/news";
import { researchModels } from "@/data/research";

const WEIGHTS_LABEL: Record<string, string> = {
  open: "オープン",
  closed: "クローズド",
  hybrid: "ハイブリッド",
};

export function generateStaticParams() {
  return models.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const model = getModel(params.slug);
  if (!model) return { title: "モデルが見つかりません" };
  return {
    title: `${model.series}（${model.flagship}）`,
    description: model.overview,
  };
}

export default function ModelPage({ params }: { params: { slug: string } }) {
  const model = getModel(params.slug);
  if (!model) notFound();

  const company = getCompany(model.companySlug);
  const overall = modelOverall(model.scores);
  const competitors = model.competitors
    .map((s) => getModel(s))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const axes = MODEL_METRICS.map((m) => ({
    label: m.short,
    value: model.scores[m.key].value,
  }));

  const relatedNews = newsForModel(model.slug);
  const overallConfidence = aggregateConfidence(
    MODEL_METRICS.map((m) => model.scores[m.key])
  );
  const research = researchModels.find((r) => r.seriesSlug === model.slug);

  return (
    <div className="space-y-14">
      <nav className="text-xs text-ink-faint">
        <Link href="/" className="hover:text-ink">
          概要
        </Link>
        <span className="px-2">/</span>
        {company && (
          <>
            <Link href={`/companies/${company.slug}`} className="hover:text-ink">
              {company.name}
            </Link>
            <span className="px-2">/</span>
          </>
        )}
        <span className="text-ink-muted">{model.series}</span>
      </nav>

      {/* header */}
      <header className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="label-eyebrow">{model.flagship}</p>
            {model.status && <StatusBadge status={model.status} size="sm" />}
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight2 text-ink sm:text-5xl">
            {model.series} 系列
          </h1>
          {model.status?.note && (
            <p
              className={`mt-4 rounded-xl border p-3.5 text-[13px] leading-relaxed ${
                model.status.kind === "suspended"
                  ? "border-signal-neg/25 bg-signal-neg/5 text-ink-muted"
                  : "border-line bg-canvas-mist text-ink-muted"
              }`}
            >
              {model.status.note}
            </p>
          )}
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
            {model.overview}
          </p>
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs text-ink-faint">
            <div>
              <dt className="inline">開発元: </dt>
              <dd className="inline text-ink-muted">
                {company ? (
                  <Link
                    href={`/companies/${company.slug}`}
                    className="text-accent hover:underline"
                  >
                    {company.name}
                  </Link>
                ) : (
                  "—"
                )}
              </dd>
            </div>
            <div>
              <dt className="inline">モダリティ: </dt>
              <dd className="inline text-ink-muted">{model.modality}</dd>
            </div>
            <div>
              <dt className="inline">世代: </dt>
              <dd className="inline text-ink-muted">{model.releasedAround}</dd>
            </div>
          </dl>
        </div>
        <div className="panel flex flex-col items-center justify-center gap-2 bg-canvas-mist p-7 lg:w-44">
          <div className="mono-num text-5xl font-semibold text-accent">
            {overall}
          </div>
          <div className="label-eyebrow">スコア</div>
          <ConfidenceBadge confidence={overallConfidence} prefix="Confidence" />
        </div>
      </header>

      {/* 系列の際立った強み（任意） */}
      {model.showcase && (
        <Reveal as="section">
          <CapabilityShowcase showcase={model.showcase} />
        </Reveal>
      )}

      {/* scores + radar */}
      <Reveal as="section" className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="panel p-7">
          <p className="label-eyebrow mb-5">モデルスコア内訳</p>
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {MODEL_METRICS.map((m) => (
              <ScoreBar
                key={m.key}
                label={m.label}
                entry={model.scores[m.key]}
                description={m.description}
              />
            ))}
          </div>
        </div>
        <div className="panel flex items-center justify-center p-7">
          <ScoreChart axes={axes} />
        </div>
      </Reveal>

      {/* strengths / weaknesses */}
      <Reveal as="section" className="grid gap-6 md:grid-cols-2">
        <div className="panel p-7">
          <p className="label-eyebrow mb-4 text-signal-pos">得意領域</p>
          <ul className="space-y-3 text-sm text-ink-muted">
            {model.strengths.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-pos" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel p-7">
          <p className="label-eyebrow mb-4 text-signal-warn">苦手領域</p>
          <ul className="space-y-3 text-sm text-ink-muted">
            {model.weaknesses.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-warn" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* use cases */}
      <Reveal as="section" className="panel p-7">
        <p className="label-eyebrow mb-4">想定ユースケース</p>
        <div className="flex flex-wrap gap-2.5">
          {model.useCases.map((u, i) => (
            <span
              key={i}
              className="rounded-full border border-line bg-canvas-mist px-4 py-1.5 text-xs text-ink-muted"
            >
              {u}
            </span>
          ))}
        </div>
      </Reveal>

      {/* spec + real benchmarks (sourced) */}
      {research && (
        <Reveal as="section" className="panel p-7">
          <p className="label-eyebrow mb-5">スペック・実測（出典付き）</p>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-ink-faint">代表モデル</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">
                {research.flagship}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">重み</dt>
              <dd className="mt-0.5 text-sm text-ink">
                {WEIGHTS_LABEL[research.weights]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">コンテキスト</dt>
              <dd className="mono-num mt-0.5 text-sm text-ink">
                {research.contextWindow}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">API価格 $/Mtok (in/out)</dt>
              <dd className="mono-num mt-0.5 text-sm text-ink">
                {research.priceIn !== null && research.priceOut !== null
                  ? `${research.priceIn} / ${research.priceOut}`
                  : "—"}
                {research.priceNote && (
                  <span className="ml-1 text-[11px] font-normal text-ink-faint">
                    （{research.priceNote}）
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">Arena Elo（人間選好）</dt>
              <dd className="mono-num mt-0.5 text-sm text-ink">
                {research.arenaElo.value !== null ? (
                  <a
                    href={research.arenaElo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-ink hover:text-accent hover:underline"
                  >
                    {research.arenaElo.value}
                  </a>
                ) : (
                  <span className="text-ink-faint">—</span>
                )}
                {research.arenaElo.model && research.arenaElo.value !== null && (
                  <span className="ml-1 text-[11px] font-normal text-ink-faint">
                    {research.arenaElo.model}
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">GPQA Diamond</dt>
              <dd className="mono-num mt-0.5 text-sm text-ink">
                {research.gpqaDiamond.value !== null ? (
                  <a
                    href={research.gpqaDiamond.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-ink hover:text-accent hover:underline"
                  >
                    {research.gpqaDiamond.value}%
                  </a>
                ) : (
                  <span className="text-ink-faint">—</span>
                )}
                {research.gpqaDiamond.model && research.gpqaDiamond.value !== null && (
                  <span className="ml-1 text-[11px] font-normal text-ink-faint">
                    {research.gpqaDiamond.model}
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">SWE-bench Verified</dt>
              <dd className="mono-num mt-0.5 text-sm text-ink">
                {research.sweBenchVerified.value !== null ? (
                  <a
                    href={research.sweBenchVerified.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-ink hover:text-accent hover:underline"
                  >
                    {research.sweBenchVerified.value}%
                  </a>
                ) : (
                  <span className="text-ink-faint">—</span>
                )}
                {research.sweBenchVerified.model && research.sweBenchVerified.value !== null && (
                  <span className="ml-1 text-[11px] font-normal text-ink-faint">
                    {research.sweBenchVerified.model}
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">AA Intelligence Index</dt>
              <dd className="mono-num mt-0.5 text-sm text-ink">
                {research.aaIndex.value !== null ? (
                  <a
                    href={research.aaIndex.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-ink hover:text-accent hover:underline"
                  >
                    {research.aaIndex.value}
                  </a>
                ) : (
                  <span className="text-ink-faint">—</span>
                )}
                {research.aaIndex.model && research.aaIndex.value !== null && (
                  <span className="ml-1 text-[11px] font-normal text-ink-faint">
                    {research.aaIndex.model}
                  </span>
                )}
              </dd>
            </div>
          </dl>
          <p className="mt-5 border-t border-line pt-3.5 text-xs leading-relaxed text-ink-faint">
            実測値（出典: GPQA・SWE-bench・価格は llm-stats.com / Arena Elo は LMArena arena.ai, 2026-06）。数値をクリックで出典へ。「—」は主要リーダーボード未掲載。
            {research.gpqaDiamond.note && <> GPQA: {research.gpqaDiamond.note}。</>}
            {research.sweBenchVerified.note && <> SWE-bench: {research.sweBenchVerified.note}。</>}
          </p>
        </Reveal>
      )}

      {/* benchmarks */}
      <Reveal as="section" className="panel p-7">
        <p className="label-eyebrow mb-5">編集部ベンチマーク注記</p>
        <div className="divide-y divide-line">
          {model.benchmarks.map((b, i) => (
            <div
              key={i}
              className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <span className="text-sm font-semibold text-ink">{b.name}</span>
              <span className="text-xs leading-relaxed text-ink-muted sm:max-w-md sm:text-right">
                {b.detail}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-ink-faint">
          ベンチマーク欄は、定量的な公開ベンチマークフィードの統合を待つ間の定性的な要約です。詳しくは
          <Link href="/methodology" className="text-accent hover:underline">
            評価手法
          </Link>
          をご覧ください。
        </p>
      </Reveal>

      {/* competitors */}
      {competitors.length > 0 && (
        <Reveal as="section">
          <p className="label-eyebrow mb-5">競合系列との比較</p>
          <div className="panel overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-b border-line bg-canvas-mist/60 text-left">
                    <th className="px-5 py-3.5 font-medium text-ink-muted">系列</th>
                    <th className="px-3 py-3.5 text-right font-medium text-ink-faint">
                      総合
                    </th>
                    <th className="px-3 py-3.5 text-right font-medium text-ink-faint">
                      推論
                    </th>
                    <th className="px-3 py-3.5 text-right font-medium text-ink-faint">
                      コーディング
                    </th>
                    <th className="px-3 py-3.5 text-right font-medium text-ink-faint">
                      コスト効率
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[model, ...competitors].map((m) => (
                    <tr
                      key={m.slug}
                      className={`border-b border-line/70 last:border-0 ${
                        m.slug === model.slug ? "bg-accent-soft/60" : ""
                      }`}
                    >
                      <td className="px-5 py-3.5">
                        <Link
                          href={`/models/${m.slug}`}
                          className="font-semibold text-ink hover:text-accent"
                        >
                          {m.series}
                        </Link>
                        {m.slug === model.slug && (
                          <span className="ml-2 text-[10px] font-medium tracking-wider text-accent">
                            本モデル
                          </span>
                        )}
                      </td>
                      <td className="mono-num px-3 py-3.5 text-right font-semibold text-ink">
                        {modelOverall(m.scores)}
                      </td>
                      <td className="mono-num px-3 py-3.5 text-right text-ink-muted">
                        {m.scores.reasoning.value}
                      </td>
                      <td className="mono-num px-3 py-3.5 text-right text-ink-muted">
                        {m.scores.coding.value}
                      </td>
                      <td className="mono-num px-3 py-3.5 text-right text-ink-muted">
                        {m.scores.costEfficiency.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      )}

      {/* practitioner note */}
      <Reveal as="section" className="panel border-l-[3px] border-l-accent p-7">
        <p className="label-eyebrow mb-2">実務利用上のコメント</p>
        <p className="text-sm leading-relaxed text-ink-muted">
          {model.practitionerNote}
        </p>
      </Reveal>

      {/* related updates */}
      {relatedNews.length > 0 && (
        <Reveal as="section">
          <p className="label-eyebrow mb-5">関連する更新</p>
          <div className="panel p-7">
            <UpdatesTimeline items={relatedNews} limit={6} clamp />
          </div>
        </Reveal>
      )}
    </div>
  );
}

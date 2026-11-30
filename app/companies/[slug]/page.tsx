import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { companies, getCompany } from "@/data/companies";
import { getModel } from "@/data/models";
import { COMPANY_METRICS, companyOverall, aggregateConfidence } from "@/data/metrics";
import { ScoreBar } from "@/components/ScoreBar";
import { ScoreChart } from "@/components/ScoreChart";
import { ConfidenceBadge } from "@/components/ConfidenceBadge";
import { EvidenceBadges } from "@/components/EvidenceBadges";
import { ModelScoreCard } from "@/components/ModelScoreCard";
import { UpdatesTimeline } from "@/components/UpdatesTimeline";
import { Reveal } from "@/components/Reveal";
import { newsForCompany } from "@/data/news";
import { formatDate } from "@/lib/site";

export function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const company = getCompany(params.slug);
  if (!company) return { title: "企業が見つかりません" };
  return {
    title: company.name,
    description: company.overview,
  };
}

export default function CompanyPage({ params }: { params: { slug: string } }) {
  const company = getCompany(params.slug);
  if (!company) notFound();

  const overall = companyOverall(company.scores);
  const models = company.modelSlugs
    .map((s) => getModel(s))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const axes = COMPANY_METRICS.map((m) => ({
    label: m.short,
    value: company.scores[m.key].value,
  }));

  const relatedNews = newsForCompany(company.slug);
  const overallConfidence = aggregateConfidence(
    COMPANY_METRICS.map((m) => company.scores[m.key])
  );

  return (
    <div className="space-y-14">
      {/* breadcrumb */}
      <nav className="text-xs text-ink-faint">
        <Link href="/" className="hover:text-ink">
          概要
        </Link>
        <span className="px-2">/</span>
        <span className="text-ink-muted">{company.name}</span>
      </nav>

      {/* header */}
      <header className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
        <div>
          <p className="label-eyebrow">{company.tagline}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight2 text-ink sm:text-5xl">
            {company.name}
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
            {company.overview}
          </p>
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs text-ink-faint">
            <div>
              <dt className="inline">本社: </dt>
              <dd className="inline text-ink-muted">{company.headquarters}</dd>
            </div>
            <div>
              <dt className="inline">設立: </dt>
              <dd className="mono-num inline text-ink-muted">{company.founded}年</dd>
            </div>
          </dl>
        </div>
        <div className="panel flex flex-col items-center justify-center gap-2 bg-canvas-mist p-7 lg:w-44">
          <div className="mono-num text-5xl font-semibold text-accent">
            {overall}
          </div>
          <div className="label-eyebrow">総合スコア</div>
          <ConfidenceBadge confidence={overallConfidence} prefix="Confidence" />
        </div>
      </header>

      {/* evidence basis */}
      <Reveal as="section" className="panel flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="label-eyebrow mb-2">評価の根拠カテゴリー（Evidence）</p>
          <EvidenceBadges evidence={company.evidence} />
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-ink-faint">
          下表の各スコアには、根拠の要約・信頼度・更新日を併記しています。空欄の出典は実データ未連携（編集部評価）を意味します。
        </p>
      </Reveal>

      {/* leadership + philosophy */}
      <Reveal as="section" className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-start">
        <div className="panel p-7 lg:w-80">
          <p className="label-eyebrow mb-5">経営陣・主要幹部</p>
          <ul className="space-y-4">
            {company.leadership.map((l) => (
              <li key={l.name} className="flex flex-col">
                <span className="text-sm font-semibold text-ink">{l.name}</span>
                <span className="text-xs text-ink-muted">{l.role}</span>
                {l.note && (
                  <span className="mt-0.5 text-[11px] text-ink-faint">
                    {l.note}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel p-7">
          <p className="label-eyebrow mb-4">思想・理念</p>
          <p className="text-[15px] leading-relaxed text-ink-muted">
            {company.philosophy}
          </p>
        </div>
      </Reveal>

      {/* score breakdown + radar */}
      <Reveal as="section" className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="panel p-7">
          <p className="label-eyebrow mb-5">スコア内訳</p>
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {COMPANY_METRICS.map((m) => (
              <ScoreBar
                key={m.key}
                label={m.label}
                entry={company.scores[m.key]}
                description={m.description}
              />
            ))}
          </div>
        </div>
        <div className="panel flex items-center justify-center p-7">
          <ScoreChart axes={axes} />
        </div>
      </Reveal>

      {/* strengths / risks */}
      <Reveal as="section" className="grid gap-6 md:grid-cols-2">
        <div className="panel p-7">
          <p className="label-eyebrow mb-4 text-signal-pos">強み</p>
          <ul className="space-y-3 text-sm text-ink-muted">
            {company.strengths.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-pos" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel p-7">
          <p className="label-eyebrow mb-4 text-signal-warn">リスク</p>
          <ul className="space-y-3 text-sm text-ink-muted">
            {company.risks.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-warn" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* assessment */}
      <Reveal as="section">
        <p className="label-eyebrow mb-5">評価</p>
        <div className="grid gap-4 md:grid-cols-3">
          {(
            [
              ["研究", company.assessment.research],
              ["プロダクト", company.assessment.product],
              ["エコシステム", company.assessment.ecosystem],
            ] as const
          ).map(([label, text]) => (
            <div key={label} className="panel p-6">
              <h3 className="text-sm font-semibold text-ink">{label}</h3>
              <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">{text}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* models */}
      {models.length > 0 && (
        <Reveal as="section">
          <p className="label-eyebrow mb-5">主要モデル</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {models.map((m) => (
              <ModelScoreCard key={m.slug} model={m} />
            ))}
          </div>
        </Reveal>
      )}

      {/* latest comment + rationale */}
      <Reveal as="section" className="grid gap-6 md:grid-cols-2">
        <div className="panel p-7">
          <p className="label-eyebrow mb-2">直近の評価コメント</p>
          <p className="mono-num text-xs text-ink-faint">
            {formatDate(company.latestComment.date)}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {company.latestComment.text}
          </p>
        </div>
        <div className="panel p-7">
          <p className="label-eyebrow mb-3">スコア根拠</p>
          <p className="text-sm leading-relaxed text-ink-muted">
            {company.scoreRationale}
          </p>
        </div>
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

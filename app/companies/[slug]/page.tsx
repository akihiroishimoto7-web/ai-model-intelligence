import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { companies, getCompany } from "@/data/companies";
import { getModel } from "@/data/models";
import { COMPANY_METRICS, companyOverall, modelOverall } from "@/data/metrics";
import { ProfileBand, ProsCons } from "@/components/ProfileBand";
import { ScoreBar } from "@/components/ScoreBar";
import { Section } from "@/components/Section";
import { UpdatesTimeline } from "@/components/UpdatesTimeline";
import { newsForCompany } from "@/data/news";
import { companyColor } from "@/lib/colors";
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
  const c = getCompany(params.slug);
  if (!c) notFound();
  const models = c.modelSlugs.map((s) => getModel(s)).filter((m): m is NonNullable<typeof m> => Boolean(m));
  const color = companyColor(c.slug);

  return (
    <>
      <ProfileBand
        companySlug={c.slug}
        crumb={<Link href="/">9社の現在地へ戻る</Link>}
        title={c.name}
        sub={c.tagline}
        score={companyOverall(c.scores)}
        facts={[
          ["本社", c.headquarters],
          ["設立", `${c.founded}年`],
          ["モデル", models.map((m) => <Link key={m.slug} href={`/models/${m.slug}`} className="underline decoration-white/40 underline-offset-4 hover:decoration-white">{m.series}（{modelOverall(m.scores)}）</Link>)],
        ]}
      />
      <div className="wrap space-y-16 pt-14 sm:pt-20">
        <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.1fr]">
          <blockquote>
            <p className="text-[19px] font-bold leading-[1.95] sm:text-[22px]">{c.latestComment.text}</p>
            <footer className="mt-3 text-[13px] text-ink-faint">編集部のひとこと、{formatDate(c.latestComment.date)}</footer>
          </blockquote>
          <p className="text-[16px] leading-[2.05] text-ink-muted">{c.overview}</p>
        </div>

        <Section title="採点の内訳" note={c.scoreRationale}>
          {COMPANY_METRICS.map((m) => <ScoreBar key={m.key} label={m.label} entry={c.scores[m.key]} color={color} />)}
        </Section>
        <Section title="強みとリスク"><ProsCons pros={c.strengths} cons={c.risks} labels={["強み", "リスク"]} /></Section>
        <Section title="三つの角度から">
          <dl className="grid gap-x-10 gap-y-6 md:grid-cols-3">
            {([["研究", c.assessment.research], ["プロダクト", c.assessment.product], ["エコシステム", c.assessment.ecosystem]] as const).map(([k, v]) => (
              <div key={k}><dt className="text-[16px] font-bold">{k}</dt><dd className="mt-2 text-[15px] leading-[1.95] text-ink-muted">{v}</dd></div>
            ))}
          </dl>
        </Section>
        <Section title="人と考え方">
          <p className="max-w-[42em] text-[16px] leading-[2.05] text-ink-muted">{c.philosophy}</p>
          <ul className="mt-7 grid gap-x-10 gap-y-4 sm:grid-cols-3">
            {c.leadership.map((l) => (
              <li key={l.name} className="text-[14px] leading-relaxed text-ink-muted">
                <span className="block text-[16px] font-bold text-ink">{l.name}</span>{l.role}{l.note && <span className="block text-[13px] text-ink-faint">{l.note}</span>}
              </li>
            ))}
          </ul>
        </Section>
        <Section title="最近の動き"><UpdatesTimeline items={newsForCompany(c.slug)} limit={5} clamp /></Section>
      </div>
    </>
  );
}

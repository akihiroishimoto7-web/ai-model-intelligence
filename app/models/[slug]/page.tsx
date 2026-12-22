import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { models, getModel } from "@/data/models";
import { getCompany } from "@/data/companies";
import { MODEL_METRICS, modelOverall } from "@/data/metrics";
import { ProfileBand, ProsCons } from "@/components/ProfileBand";
import { ScoreBar } from "@/components/ScoreBar";
import { Section } from "@/components/Section";
import { UpdatesTimeline } from "@/components/UpdatesTimeline";
import { CapabilityShowcase } from "@/components/CapabilityShowcase";
import { newsForModel } from "@/data/news";
import { researchModels } from "@/data/research";
import { companyColor } from "@/lib/colors";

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
  const rivals = [model, ...model.competitors.map((s) => getModel(s)).filter((m): m is NonNullable<typeof m> => Boolean(m))];
  const research = researchModels.find((r) => r.seriesSlug === model.slug);

  return (
    <>
      <ProfileBand
        companySlug={model.companySlug}
        crumb={company && <Link href={`/companies/${company.slug}`}>{company.name}</Link>}
        title={model.series}
        sub={model.flagship}
        score={modelOverall(model.scores)}
        facts={[["世代", model.releasedAround], ["扱えるもの", model.modality], ["いまの状態", model.status?.label ?? "提供中"]]}
      />
      <div className="wrap space-y-16 pt-14 sm:pt-20">
        <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-[14px] font-bold text-ink-faint">使うなら</h2>
            <p className="mt-2 text-[17px] font-bold leading-[2] sm:text-[18px]">{model.practitionerNote}</p>
          </div>
          <div className="space-y-5 text-[16px] leading-[2.05] text-ink-muted">
            {model.status?.note && <p>{model.status.note}</p>}
            <p>{model.overview}</p>
          </div>
        </div>

        {model.showcase && <CapabilityShowcase showcase={model.showcase} />}

        <Section title="採点の内訳" note="編集部の推定です。第三者の実測値は、下の「実測値と仕様」に分けています。">
          {MODEL_METRICS.map((m) => <ScoreBar key={m.key} label={m.label} entry={model.scores[m.key]} color={companyColor(model.companySlug)} />)}
        </Section>
        <Section title="得意と苦手"><ProsCons pros={model.strengths} cons={model.weaknesses} labels={["得意なこと", "苦手なこと"]} /></Section>
        <Section title="向いている仕事">
          <ul className="text-[17px] font-bold leading-relaxed">{model.useCases.map((u) => <li key={u} className="border-t border-line-strong py-3 first:border-0 first:pt-0">{u}</li>)}</ul>
        </Section>
        {research && (
          <Section title="実測値と仕様" note="数値を押すと出典が開きます。「—」は主要な順位表に載っていないものです。">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
            <div>
              <dt className="text-[13px] text-ink-faint">代表モデル</dt>
              <dd className="mt-0.5 text-[16px] font-semibold text-ink">
                {research.flagship}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-faint">重み</dt>
              <dd className="mt-0.5 text-[16px] text-ink">
                {WEIGHTS_LABEL[research.weights]}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-faint">コンテキスト</dt>
              <dd className="mono-num mt-0.5 text-[16px] text-ink">
                {research.contextWindow}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-faint">API価格 $/Mtok (in/out)</dt>
              <dd className="mono-num mt-0.5 text-[16px] text-ink">
                {research.priceIn !== null && research.priceOut !== null
                  ? `${research.priceIn} / ${research.priceOut}`
                  : "—"}
                {research.priceNote && (
                  <span className="block whitespace-normal font-sans text-[12.5px] leading-snug text-ink-faint">
                    （{research.priceNote}）
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-faint">Arena Elo（人間選好）</dt>
              <dd className="mono-num mt-0.5 text-[16px] text-ink">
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
                  <span className="block whitespace-normal font-sans text-[12.5px] leading-snug text-ink-faint">
                    {research.arenaElo.model}
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-faint">GPQA Diamond</dt>
              <dd className="mono-num mt-0.5 text-[16px] text-ink">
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
                  <span className="block whitespace-normal font-sans text-[12.5px] leading-snug text-ink-faint">
                    {research.gpqaDiamond.model}
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-faint">SWE-bench Verified</dt>
              <dd className="mono-num mt-0.5 text-[16px] text-ink">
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
                  <span className="block whitespace-normal font-sans text-[12.5px] leading-snug text-ink-faint">
                    {research.sweBenchVerified.model}
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-faint">AA Intelligence Index</dt>
              <dd className="mono-num mt-0.5 text-[16px] text-ink">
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
                  <span className="block whitespace-normal font-sans text-[12.5px] leading-snug text-ink-faint">
                    {research.aaIndex.model}
                  </span>
                )}
              </dd>
            </div>
          </dl>
          </Section>
        )}
        <Section title="これまでの記録">
          <dl>
            {model.benchmarks.map((b) => (
              <div key={b.name} className="grid gap-x-8 gap-y-1 border-t border-line-strong py-4 first:border-0 first:pt-0 lg:grid-cols-[15rem_1fr]">
                <dt className="text-[15px] font-bold leading-relaxed">{b.name}</dt>
                <dd className="text-[15px] leading-[1.9] text-ink-muted">{b.detail}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section title="競合と並べる">
          <table className="w-full text-[15px]">
            <thead>
              <tr className="border-b border-ink text-right text-[13px] text-ink-faint">
                <th className="py-2 text-left font-normal">系列</th>
                {["総合", "推論", "コード", "費用"].map((h) => <th key={h} className="py-2 font-normal">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {rivals.map((m) => (
                <tr key={m.slug} className="border-b border-line-strong text-right">
                  <th className="py-3 text-left font-bold">
                    <span aria-hidden className="mr-2.5 inline-block h-3 w-3 rounded-full" style={{ backgroundColor: companyColor(m.companySlug) }} />
                    {m.slug === model.slug ? m.series : <Link href={`/models/${m.slug}`} className="link">{m.series}</Link>}
                  </th>
                  <td className="mono-num font-semibold">{modelOverall(m.scores)}</td>
                  <td className="mono-num">{m.scores.reasoning.value}</td>
                  <td className="mono-num">{m.scores.coding.value}</td>
                  <td className="mono-num">{m.scores.costEfficiency.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
        <Section title="最近の動き"><UpdatesTimeline items={newsForModel(model.slug)} limit={5} clamp /></Section>
      </div>
    </>
  );
}

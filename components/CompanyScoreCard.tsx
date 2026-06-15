import Link from "next/link";
import type { Company } from "@/data/types";
import { companyOverall } from "@/data/metrics";

interface Props {
  company: Company;
  rank: number;
}

function overallTone(v: number): string {
  if (v >= 90) return "text-accent";
  return "text-ink";
}

/** 概要ページのランキングで使う企業サマリーカード。 */
export function CompanyScoreCard({ company, rank }: Props) {
  const overall = companyOverall(company.scores);
  return (
    <Link
      href={`/companies/${company.slug}`}
      className="panel group block p-6 transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <span className="mono-num mt-0.5 w-6 text-sm font-semibold text-ink-faint">
            {String(rank).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-[17px] font-semibold tracking-tightish text-ink group-hover:text-accent">
              {company.name}
            </h3>
            <p className="mt-1 max-w-md text-[13px] leading-relaxed text-ink-muted">
              {company.tagline}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className={`mono-num text-[28px] font-semibold leading-none ${overallTone(overall)}`}>
            {overall}
          </div>
          <div className="label-eyebrow mt-1.5">総合</div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink-faint">
        <span>
          性能{" "}
          <span className="mono-num text-ink-muted">
            {company.scores.modelCapability}
          </span>
        </span>
        <span>
          配布力{" "}
          <span className="mono-num text-ink-muted">
            {company.scores.productDistribution}
          </span>
        </span>
        <span>
          計算資源{" "}
          <span className="mono-num text-ink-muted">
            {company.scores.computeInfrastructure}
          </span>
        </span>
        <span>
          安全性{" "}
          <span className="mono-num text-ink-muted">
            {company.scores.safetyGovernance}
          </span>
        </span>
        <span>
          エコシステム{" "}
          <span className="mono-num text-ink-muted">
            {company.scores.ecosystemStrength}
          </span>
        </span>
      </div>
    </Link>
  );
}

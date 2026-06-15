import Link from "next/link";
import type { Company } from "@/data/types";
import { companyOverall, aggregateConfidence, COMPANY_METRICS } from "@/data/metrics";
import { ConfidenceBadge } from "./ConfidenceBadge";
import { EvidenceBadges } from "./EvidenceBadges";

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
  const confidence = aggregateConfidence(
    COMPANY_METRICS.map((m) => company.scores[m.key])
  );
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
        <div className="flex flex-col items-end gap-1.5">
          <div
            className={`mono-num text-[28px] font-semibold leading-none ${overallTone(
              overall
            )}`}
          >
            {overall}
          </div>
          <ConfidenceBadge confidence={confidence} prefix="Confidence" />
        </div>
      </div>

      {/* score chips */}
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink-faint">
        <span>
          性能{" "}
          <span className="mono-num text-ink-muted">
            {company.scores.modelCapability.value}
          </span>
        </span>
        <span>
          配布力{" "}
          <span className="mono-num text-ink-muted">
            {company.scores.productDistribution.value}
          </span>
        </span>
        <span>
          計算資源{" "}
          <span className="mono-num text-ink-muted">
            {company.scores.computeInfrastructure.value}
          </span>
        </span>
        <span>
          安全性{" "}
          <span className="mono-num text-ink-muted">
            {company.scores.safetyGovernance.value}
          </span>
        </span>
        <span>
          エコシステム{" "}
          <span className="mono-num text-ink-muted">
            {company.scores.ecosystemStrength.value}
          </span>
        </span>
      </div>

      {/* evidence */}
      <div className="mt-4 border-t border-line pt-3.5">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
          Evidence
        </p>
        <EvidenceBadges evidence={company.evidence} />
      </div>
    </Link>
  );
}

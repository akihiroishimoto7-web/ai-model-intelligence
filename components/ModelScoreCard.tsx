import Link from "next/link";
import type { Model } from "@/data/types";
import { getCompany } from "@/data/companies";
import { modelOverall } from "@/data/metrics";
import { StatusBadge } from "./StatusBadge";

interface Props {
  model: Model;
}

/** 企業ページや相互リンクで使う、コンパクトなモデルサマリーカード。 */
export function ModelScoreCard({ model }: Props) {
  const company = getCompany(model.companySlug);
  const overall = modelOverall(model.scores);
  return (
    <Link
      href={`/models/${model.slug}`}
      className="panel group block p-5 transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-semibold text-ink group-hover:text-accent">
            {model.series}
          </h3>
          <p className="mt-0.5 text-xs text-ink-faint">{model.flagship}</p>
        </div>
        <div className="text-right">
          <div className="mono-num text-xl font-semibold text-ink">{overall}</div>
          <div className="label-eyebrow mt-0.5">スコア</div>
        </div>
      </div>
      {model.status && (
        <div className="mt-3">
          <StatusBadge status={model.status} />
        </div>
      )}
      <p className="mt-3 text-xs text-ink-faint">{company?.name}</p>
    </Link>
  );
}

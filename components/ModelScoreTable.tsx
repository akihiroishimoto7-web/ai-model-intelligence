import Link from "next/link";
import type { Model } from "@/data/types";
import { getCompany } from "@/data/companies";
import { MODEL_METRICS, modelOverall } from "@/data/metrics";
import { StatusBadge } from "./StatusBadge";

interface Props {
  models: Model[];
  /** 列として表示する指標キーの部分集合。 */
  columns?: (typeof MODEL_METRICS)[number]["key"][];
}

function cellTone(v: number): string {
  if (v >= 90) return "text-accent font-semibold";
  if (v >= 80) return "text-ink";
  return "text-ink-muted";
}

/** 概要ページ「モデルスコア」セクションの比較表。 */
export function ModelScoreTable({ models, columns }: Props) {
  const metricKeys = columns ?? MODEL_METRICS.map((m) => m.key);
  const shown = MODEL_METRICS.filter((m) => metricKeys.includes(m.key));

  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm [&_th]:whitespace-nowrap">
          <thead>
            <tr className="border-b border-line bg-canvas-mist/60 text-left">
              <th className="sticky left-0 z-10 bg-canvas-mist px-4 py-3.5 font-medium text-ink-muted sm:px-5">モデル系列</th>
              <th className="px-3 py-3.5 text-right font-medium text-ink-muted">
                スコア
              </th>
              {shown.map((m) => (
                <th
                  key={m.key}
                  className="px-3 py-3.5 text-right font-medium text-ink-faint"
                  title={m.description}
                >
                  {m.short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {models.map((model) => {
              const company = getCompany(model.companySlug);
              const overall = modelOverall(model.scores);
              return (
                <tr
                  key={model.slug}
                  className="border-b border-line/70 transition-colors last:border-0 hover:bg-canvas-mist/50 [&:hover>td:first-child]:bg-canvas-mist"
                >
                  <td className="sticky left-0 z-10 min-w-[9.5rem] bg-paper px-4 py-3.5 sm:px-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/models/${model.slug}`}
                        className="font-semibold text-ink hover:text-accent"
                      >
                        {model.series}
                      </Link>
                      {model.status && <StatusBadge status={model.status} />}
                    </div>
                    <div className="text-xs text-ink-faint">{company?.name}</div>
                  </td>
                  <td className="mono-num px-3 py-3.5 text-right font-semibold text-ink">
                    {overall}
                  </td>
                  {shown.map((m) => (
                    <td
                      key={m.key}
                      className={`mono-num px-3 py-3.5 text-right ${cellTone(
                        model.scores[m.key].value
                      )}`}
                    >
                      {model.scores[m.key].value}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

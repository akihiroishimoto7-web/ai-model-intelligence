"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Model, ModelMetricKey } from "@/data/types";
import { modelOverall } from "@/data/metrics";

interface Column {
  key: ModelMetricKey | "overall";
  label: string;
}

// ベンチマークページで横並び比較する指標の抜粋。
const COLUMNS: Column[] = [
  { key: "overall", label: "総合" },
  { key: "reasoning", label: "推論" },
  { key: "coding", label: "コーディング" },
  { key: "multimodal", label: "マルチモーダル" },
  { key: "longContext", label: "長文脈" },
  { key: "toolUse", label: "エージェント" },
  { key: "costEfficiency", label: "コスト効率" },
];

interface Props {
  models: Model[];
  /** slug → display name. Plain object so it can cross the server/client boundary. */
  companyNames: Record<string, string>;
}

type SortKey = Column["key"];
type SortDir = "asc" | "desc";

function valueFor(model: Model, key: SortKey): number {
  return key === "overall" ? modelOverall(model.scores) : model.scores[key];
}

function tone(v: number): string {
  if (v >= 90) return "text-accent font-semibold";
  if (v >= 80) return "text-ink";
  if (v >= 70) return "text-ink-muted";
  return "text-ink-faint";
}

export function BenchmarkTable({ models, companyNames }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("overall");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const sorted = useMemo(() => {
    const copy = [...models];
    copy.sort((a, b) => {
      const diff = valueFor(a, sortKey) - valueFor(b, sortKey);
      return sortDir === "desc" ? -diff : diff;
    });
    return copy;
  }, [models, sortKey, sortDir]);

  function onSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  function arrow(key: SortKey) {
    if (key !== sortKey) return <span className="text-ink-faint/40">↕</span>;
    return <span className="text-accent">{sortDir === "desc" ? "↓" : "↑"}</span>;
  }

  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-line bg-canvas-mist/60 text-left">
              <th className="px-5 py-3.5 font-medium text-ink-muted">モデル系列</th>
              {COLUMNS.map((col) => (
                <th key={col.key} className="px-3 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => onSort(col.key)}
                    className="inline-flex items-center gap-1 font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    {col.label} {arrow(col.key)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((model) => (
              <tr
                key={model.slug}
                className="border-b border-line/70 transition-colors last:border-0 hover:bg-canvas-mist/50"
              >
                <td className="px-5 py-3.5">
                  <Link
                    href={`/models/${model.slug}`}
                    className="font-semibold text-ink hover:text-accent"
                  >
                    {model.series}
                  </Link>
                  <div className="text-xs text-ink-faint">
                    {companyNames[model.companySlug] ?? model.companySlug}
                  </div>
                </td>
                {COLUMNS.map((col) => {
                  const v = valueFor(model, col.key);
                  return (
                    <td
                      key={col.key}
                      className={`mono-num px-3 py-3.5 text-right ${
                        col.key === "overall"
                          ? "font-semibold text-ink"
                          : tone(v)
                      }`}
                    >
                      {v}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

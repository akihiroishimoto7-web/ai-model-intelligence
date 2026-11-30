"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Confidence } from "@/data/types";
import { ConfidenceBadge } from "./ConfidenceBadge";
import { formatDate } from "@/lib/site";

// 共有する6軸（横並び比較の中心）。
const AXES = [
  { key: "reasoning", label: "推論" },
  { key: "coding", label: "コーディング" },
  { key: "multimodal", label: "マルチモーダル" },
  { key: "longContext", label: "長文脈" },
  { key: "toolUse", label: "エージェント" },
  { key: "costEfficiency", label: "コスト効率" },
] as const;

type AxisKey = (typeof AXES)[number]["key"];
type SortKey = AxisKey | "overall";
type SortDir = "asc" | "desc";

export interface SeriesRow {
  slug: string;
  series: string;
  companyName: string;
  scores: Record<AxisKey, number>;
  overall: number;
  confidence: Confidence;
  lastUpdated: string;
}

export interface ModelRow {
  model: string;
  seriesSlug: string;
  companyName: string;
  scores: Record<AxisKey, number>;
  overall: number;
  source: string;
  confidence: Confidence;
  notes: string;
  lastUpdated: string;
  /** コーディング軸の実ベンチマーク。value が null なら未掲載（編集部推定）。 */
  coding: {
    metric: string;
    value: number | null;
    source: string;
    url: string;
    date: string;
  };
}

function tone(v: number): string {
  if (v >= 90) return "text-accent font-semibold";
  if (v >= 80) return "text-ink";
  if (v >= 70) return "text-ink-muted";
  return "text-ink-faint";
}

interface Props {
  seriesRows: SeriesRow[];
  modelRows: ModelRow[];
}

export function BenchmarkExplorer({ seriesRows, modelRows }: Props) {
  const [view, setView] = useState<"series" | "model">("series");
  const [sortKey, setSortKey] = useState<SortKey>("overall");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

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

  const sortVal = (row: SeriesRow | ModelRow, key: SortKey) =>
    key === "overall" ? row.overall : row.scores[key];

  const sortedSeries = useMemo(() => {
    return [...seriesRows].sort((a, b) => {
      const d = sortVal(a, sortKey) - sortVal(b, sortKey);
      return sortDir === "desc" ? -d : d;
    });
  }, [seriesRows, sortKey, sortDir]);

  const sortedModels = useMemo(() => {
    return [...modelRows].sort((a, b) => {
      const d = sortVal(a, sortKey) - sortVal(b, sortKey);
      return sortDir === "desc" ? -d : d;
    });
  }, [modelRows, sortKey, sortDir]);

  const ThNum = ({ k, label }: { k: SortKey; label: string }) => (
    <th className="px-3 py-3.5 text-right">
      <button
        type="button"
        onClick={() => onSort(k)}
        className="inline-flex items-center gap-1 font-medium text-ink-muted transition-colors hover:text-ink"
      >
        {label} {arrow(k)}
      </button>
    </th>
  );

  return (
    <div className="space-y-4">
      {/* view toggle */}
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-line bg-canvas-mist p-0.5 text-sm">
          {(
            [
              ["series", "Series View"],
              ["model", "Model View"],
            ] as const
          ).map(([v, label]) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`rounded-full px-4 py-1.5 font-medium transition-colors ${
                view === v
                  ? "bg-paper text-ink shadow-card"
                  : "text-ink-faint hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="hidden text-xs text-ink-faint sm:block">
          {view === "series"
            ? "系列単位の編集部評価（各軸は全評価の集計）"
            : "個別モデル単位。出典・更新日つき（現状はプレースホルダ）"}
        </p>
      </div>

      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          {view === "series" ? (
            <table className="w-full min-w-[860px] text-sm [&_th]:whitespace-nowrap">
              <thead>
                <tr className="border-b border-line bg-canvas-mist/60 text-left">
                  <th className="px-5 py-3.5 font-medium text-ink-muted">
                    モデル系列
                  </th>
                  <ThNum k="overall" label="総合" />
                  {AXES.map((a) => (
                    <ThNum key={a.key} k={a.key} label={a.label} />
                  ))}
                  <th className="px-3 py-3.5 text-right font-medium text-ink-muted">
                    信頼度
                  </th>
                  <th className="px-3 py-3.5 text-right font-medium text-ink-muted">
                    更新日
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedSeries.map((row) => (
                  <tr
                    key={row.slug}
                    className="border-b border-line/70 transition-colors last:border-0 hover:bg-canvas-mist/50"
                  >
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/models/${row.slug}`}
                        className="font-semibold text-ink hover:text-accent"
                      >
                        {row.series}
                      </Link>
                      <div className="text-xs text-ink-faint">{row.companyName}</div>
                    </td>
                    <td className="mono-num px-3 py-3.5 text-right font-semibold text-ink">
                      {row.overall}
                    </td>
                    {AXES.map((a) => (
                      <td
                        key={a.key}
                        className={`mono-num px-3 py-3.5 text-right ${tone(
                          row.scores[a.key]
                        )}`}
                      >
                        {row.scores[a.key]}
                      </td>
                    ))}
                    <td className="px-3 py-3.5 text-right">
                      <ConfidenceBadge confidence={row.confidence} />
                    </td>
                    <td className="mono-num px-3 py-3.5 text-right text-xs text-ink-faint">
                      {formatDate(row.lastUpdated)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full min-w-[1040px] text-sm [&_th]:whitespace-nowrap">
              <thead>
                <tr className="border-b border-line bg-canvas-mist/60 text-left">
                  <th className="px-5 py-3.5 font-medium text-ink-muted">モデル</th>
                  <ThNum k="overall" label="総合" />
                  {AXES.map((a) => (
                    <ThNum key={a.key} k={a.key} label={a.label} />
                  ))}
                  <th className="px-3 py-3.5 font-medium text-ink-muted">出典</th>
                  <th className="px-3 py-3.5 text-right font-medium text-ink-muted">
                    信頼度
                  </th>
                  <th className="px-3 py-3.5 text-right font-medium text-ink-muted">
                    更新日
                  </th>
                  <th className="px-3 py-3.5 font-medium text-ink-muted">備考</th>
                </tr>
              </thead>
              <tbody>
                {sortedModels.map((row) => (
                  <tr
                    key={row.model}
                    className="border-b border-line/70 transition-colors last:border-0 hover:bg-canvas-mist/50"
                  >
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/models/${row.seriesSlug}`}
                        className="font-semibold text-ink hover:text-accent"
                      >
                        {row.model}
                      </Link>
                      <div className="text-xs text-ink-faint">{row.companyName}</div>
                    </td>
                    <td className="mono-num px-3 py-3.5 text-right font-semibold text-ink">
                      {row.overall}
                    </td>
                    {AXES.map((a) => {
                      if (a.key === "coding") {
                        const real = row.coding.value !== null;
                        return (
                          <td
                            key={a.key}
                            className={`mono-num px-3 py-3.5 text-right ${tone(
                              row.scores.coding
                            )}`}
                            title={
                              real
                                ? `${row.coding.metric}: ${row.coding.value}%（出典 ${row.coding.source}, ${row.coding.date}）`
                                : `${row.coding.metric} 未掲載 — 編集部推定`
                            }
                          >
                            {row.scores.coding}
                            {real ? (
                              <a
                                href={row.coding.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="ml-1 align-super text-[9px] font-medium text-accent hover:underline"
                              >
                                SWE
                              </a>
                            ) : (
                              <span className="ml-1 align-super text-[9px] text-ink-faint">
                                推定
                              </span>
                            )}
                          </td>
                        );
                      }
                      return (
                        <td
                          key={a.key}
                          className={`mono-num px-3 py-3.5 text-right ${tone(
                            row.scores[a.key]
                          )}`}
                        >
                          {row.scores[a.key]}
                        </td>
                      );
                    })}
                    <td className="px-3 py-3.5 text-xs text-ink-muted">
                      {row.source}
                    </td>
                    <td className="px-3 py-3.5 text-right">
                      <ConfidenceBadge confidence={row.confidence} />
                    </td>
                    <td className="mono-num px-3 py-3.5 text-right text-xs text-ink-faint">
                      {formatDate(row.lastUpdated)}
                    </td>
                    <td className="px-3 py-3.5 text-xs text-ink-faint">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

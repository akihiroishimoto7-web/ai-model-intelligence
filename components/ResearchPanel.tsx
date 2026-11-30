"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { researchModels, RESEARCH_SOURCES, type MetricRef } from "@/data/research";
import { getCompany } from "@/data/companies";

const WEIGHTS_LABEL: Record<string, string> = {
  open: "オープン",
  closed: "クローズド",
  hybrid: "ハイブリッド",
};

type SortKey = "arenaElo" | "gpqaDiamond" | "sweBenchVerified" | "aaIndex" | "model";
type SortDir = "asc" | "desc";

function miniBar(value: number, min: number, max: number) {
  const range = max - min || 1;
  const pct = Math.max(0, Math.min(100, ((value - min) / range) * 100));
  return (
    <div className="mt-0.5 h-[3px] w-full overflow-hidden rounded-full bg-canvas-mist">
      <div
        className="h-full rounded-full bg-accent/60"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function confidenceDot(c: string) {
  const color = c === "high" ? "bg-emerald-500" : c === "medium" ? "bg-amber-500" : "bg-ink-faint/50";
  return <span className={`inline-block h-1.5 w-1.5 rounded-full ${color}`} />;
}

function ChangeArrow({ current, prev }: { current: number; prev?: number | null }) {
  if (prev === undefined) return null;
  if (prev === null) {
    return <span className="text-[9px] font-medium text-emerald-600" title="新規掲載">NEW</span>;
  }
  const diff = current - prev;
  if (diff === 0) return null;
  if (diff > 0) {
    return <span className="text-[9px] font-medium text-emerald-600" title={`前回 ${prev}`}>▲</span>;
  }
  return <span className="text-[9px] font-medium text-red-500" title={`前回 ${prev}`}>▼</span>;
}

function MetricCell({
  metric: r,
  unit,
  min,
  max,
}: {
  metric: MetricRef;
  unit?: string;
  min: number;
  max: number;
}) {
  if (r.value === null) {
    return (
      <td
        className="px-3 py-3.5 text-right text-ink-faint"
        title={r.note ?? "主要リーダーボード未掲載"}
      >
        —
      </td>
    );
  }
  return (
    <td className="px-3 py-3.5 text-right" title={r.note ?? undefined}>
      <div className="flex items-center justify-end gap-1.5">
        {confidenceDot(r.confidence)}
        <a
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mono-num font-semibold text-ink hover:text-accent hover:underline"
        >
          {r.value}{unit ?? ""}
        </a>
        <ChangeArrow current={r.value} prev={r.prev} />
      </div>
      {r.model && (
        <span className="block text-[10px] text-ink-faint">{r.model}</span>
      )}
      {miniBar(r.value, min, max)}
    </td>
  );
}

function getRange(key: "arenaElo" | "gpqaDiamond" | "sweBenchVerified" | "aaIndex"): [number, number] {
  const vals = researchModels.map((m) => m[key].value).filter((v): v is number => v !== null);
  if (vals.length === 0) return [0, 100];
  return [Math.min(...vals), Math.max(...vals)];
}

export function ResearchPanel() {
  const [sortKey, setSortKey] = useState<SortKey>("arenaElo");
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

  const sorted = useMemo(() => {
    return [...researchModels].sort((a, b) => {
      if (sortKey === "model") {
        const cmp = a.flagship.localeCompare(b.flagship);
        return sortDir === "desc" ? -cmp : cmp;
      }
      const av = a[sortKey].value ?? -Infinity;
      const bv = b[sortKey].value ?? -Infinity;
      return sortDir === "desc" ? bv - av : av - bv;
    });
  }, [sortKey, sortDir]);

  const [eloMin, eloMax] = getRange("arenaElo");
  const [gpqaMin, gpqaMax] = getRange("gpqaDiamond");
  const [sweMin, sweMax] = getRange("sweBenchVerified");
  const [aaMin, aaMax] = getRange("aaIndex");

  const ThSort = ({ k, label, title }: { k: SortKey; label: string; title?: string }) => (
    <th className="px-3 py-3.5 text-right" title={title}>
      <button
        type="button"
        onClick={() => onSort(k)}
        className="inline-flex items-center gap-1 font-medium text-ink-faint transition-colors hover:text-ink"
      >
        {label} {arrow(k)}
      </button>
    </th>
  );

  return (
    <div className="space-y-3">
      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-sm [&_th]:whitespace-nowrap">
            <thead>
              <tr className="border-b border-line bg-canvas-mist/60 text-left">
                <th className="px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => onSort("model")}
                    className="inline-flex items-center gap-1 font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    モデル（代表） {arrow("model")}
                  </button>
                </th>
                <th className="px-3 py-3.5 font-medium text-ink-faint">重み</th>
                <th className="px-3 py-3.5 text-right font-medium text-ink-faint">
                  コンテキスト
                </th>
                <th className="px-3 py-3.5 text-right font-medium text-ink-faint">
                  価格 $/Mtok<span className="font-normal"> (in/out)</span>
                </th>
                <ThSort k="arenaElo" label="Arena Elo" title="LMArena（人間選好・ブラインド対戦）の Elo" />
                <ThSort k="gpqaDiamond" label="GPQA Diamond" />
                <ThSort k="sweBenchVerified" label="SWE-bench Verified" />
                <ThSort k="aaIndex" label="AA Index" title="Artificial Analysis Intelligence Index（総合知能指数）" />
              </tr>
            </thead>
            <tbody>
              {sorted.map((m) => {
                const company = getCompany(m.companySlug);
                return (
                  <tr
                    key={m.seriesSlug}
                    className="border-b border-line/70 transition-colors last:border-0 hover:bg-canvas-mist/50"
                  >
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/models/${m.seriesSlug}`}
                        className="font-semibold text-ink hover:text-accent"
                      >
                        {m.flagship}
                      </Link>
                      <div className="text-xs text-ink-faint">{company?.name}</div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5 text-xs text-ink-muted">
                      {WEIGHTS_LABEL[m.weights]}
                    </td>
                    <td className="mono-num px-3 py-3.5 text-right text-ink-muted">
                      {m.contextWindow}
                    </td>
                    <td className="mono-num px-3 py-3.5 text-right text-ink-muted">
                      {m.priceIn !== null && m.priceOut !== null ? (
                        <span title={m.priceNote ?? undefined}>
                          {m.priceIn} / {m.priceOut}
                        </span>
                      ) : (
                        <span className="text-ink-faint" title={m.priceNote ?? undefined}>
                          —
                        </span>
                      )}
                    </td>
                    <MetricCell metric={m.arenaElo} min={eloMin} max={eloMax} />
                    <MetricCell metric={m.gpqaDiamond} unit="%" min={gpqaMin} max={gpqaMax} />
                    <MetricCell metric={m.sweBenchVerified} unit="%" min={sweMin} max={sweMax} />
                    <MetricCell metric={m.aaIndex} min={aaMin} max={aaMax} />
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-ink-faint">
        <span className="flex items-center gap-1">{confidenceDot("high")} 一次ソース検証済</span>
        <span className="flex items-center gap-1">{confidenceDot("medium")} 複数ソース参照</span>
        <span className="flex items-center gap-1">{confidenceDot("low")} 限定的データ</span>
        <span className="flex items-center gap-1"><span className="text-emerald-600">▲</span> 前回から上昇</span>
        <span className="flex items-center gap-1"><span className="text-red-500">▼</span> 前回から下降</span>
        <span className="flex items-center gap-1"><span className="text-emerald-600">NEW</span> 新規掲載</span>
        <span className="ml-auto">バーは列内の相対位置を表示</span>
      </div>

      <p className="text-xs leading-relaxed text-ink-faint">
        実測値（数値をクリックで出典へ）。代表モデル名は系列内でその指標を測定した版を示す。
        「—」は主要リーダーボード未掲載で、推測では埋めていない。GPQA Diamond は飽和が進み
        （上位は93–95%帯）、フロンティアモデルには汚染の指摘もあるため、単一指標の順位は過大解釈しない。
        出典:{" "}
        {RESEARCH_SOURCES.map((s, i) => (
          <span key={s.url}>
            {i > 0 && "／"}
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              {s.source}
            </a>
            （{s.label}, {s.date}）
          </span>
        ))}
      </p>
    </div>
  );
}

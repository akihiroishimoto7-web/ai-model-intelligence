"use client";

import { useState } from "react";
import { aaRows } from "@/data/aa";
import { companyColor } from "@/lib/colors";
import { useWidth } from "./useWidth";

const X0 = 0.8;
const X1 = 42;
const Y0 = 20;
const Y1 = 68;

/** その費用以下で最も高い点を出しているモデルの並び（費用対効果の境界）。 */
const edge = [...aaRows].sort((a, b) => a.cost - b.cost || b.score - a.score)
  .filter((r, i, all) => all.slice(0, i).every((o) => o.score < r.score));
const onEdge = new Set(edge.map((r) => r.model));

/** 実測の賢さ × 1タスクの実費。横軸は対数。 */
export function CostChart() {
  const [ref, W] = useWidth<HTMLDivElement>(1116);
  const [hot, setHot] = useState<string | null>(null);
  const narrow = W < 640;
  const H = narrow ? 440 : 520;
  const M = { t: 24, r: narrow ? 14 : 40, b: 52, l: 34 };
  const x = (c: number) => M.l + (Math.log(c / X0) / Math.log(X1 / X0)) * (W - M.l - M.r);
  const y = (s: number) => M.t + ((Y1 - s) / (Y1 - Y0)) * (H - M.t - M.b);
  const step = edge.map((r, i) => (i ? `H${x(r.cost)} V${y(r.score)}` : `M${x(r.cost)},${y(r.score)}`)).join(" ") + ` H${W - M.r}`;

  return (
    <div ref={ref}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block max-w-full" role="img" aria-label="総合指数と1タスクあたりの実費">
        {[30, 40, 50, 60].map((v) => (
          <g key={v}>
            <line x1={M.l} x2={W - M.r} y1={y(v)} y2={y(v)} stroke="#CFD8E3" />
            <text x={M.l - 8} y={y(v) + 5} textAnchor="end" fontSize={15} fill="#5F6A89" className="font-num">{v}</text>
          </g>
        ))}
        {[1, 2, 5, 10, 20, 40].map((v) => (
          <text key={v} x={x(v)} y={H - 28} textAnchor="middle" fontSize={15} fill="#5F6A89" className="font-num">${v}</text>
        ))}
        <text x={W - M.r} y={H - 6} textAnchor="end" fontSize={13} fill="#424C70">1タスクの実費（右ほど高い）</text>
        <text x={M.l} y={13} fontSize={13} fill="#424C70">総合指数</text>
        <path d={step} fill="none" stroke="#111A40" strokeWidth={1.5} strokeDasharray="2 5" strokeLinecap="round" />
        {aaRows.map((r) => {
          const big = onEdge.has(r.model);
          const show = !narrow || r.key || hot === r.model;
          const c = companyColor(r.companySlug);
          const rad = big ? 9 : 6;
          let side = r.side ?? "r";
          if (narrow && side === "r" && x(r.cost) > W - 100) side = "t";
          const dx = side === "l" ? -rad - 6 : side === "r" ? rad + 6 : 0;
          const dy = side === "t" ? -rad - 6 : side === "b" ? rad + 17 : 5;
          const anchor = side === "l" ? "end" : side === "r" ? "start" : x(r.cost) > W - 60 ? "end" : x(r.cost) < M.l + 70 ? "start" : "middle";
          return (
            <a key={r.model} href={`/models/${r.seriesSlug}`} onPointerEnter={() => setHot(r.model)} onPointerLeave={() => setHot(null)} onFocus={() => setHot(r.model)} onBlur={() => setHot(null)}>
              <circle cx={x(r.cost)} cy={y(r.score)} r={18} fill="transparent" />
              <circle cx={x(r.cost)} cy={y(r.score)} r={rad} fill={big ? c : "#EDF1F5"} stroke={c} strokeWidth={2.5} />
              {show && (
                <text x={x(r.cost) + dx} y={y(r.score) + dy} textAnchor={anchor} fontSize={narrow ? 12.5 : 14} fontWeight={big ? 700 : 500} fill="#111A40"
                  stroke="#EDF1F5" strokeWidth={4} paintOrder="stroke">
                  {r.model}{hot === r.model && ` ${r.score}・$${r.cost}`}
                </text>
              )}
            </a>
          );
        })}
      </svg>
    </div>
  );
}

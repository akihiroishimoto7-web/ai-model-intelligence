"use client";

import { useState } from "react";
import { MODEL_METRICS } from "@/data/metrics";
import type { ModelMetricKey } from "@/data/types";
import { companyColor } from "@/lib/colors";
import { useWidth } from "./useWidth";

type AxisKey = ModelMetricKey | "overall";

export interface MapPoint {
  slug: string; series: string; companyName: string; companySlug: string;
  scores: Record<ModelMetricKey, number>; overall: number;
}

const AXES: { key: AxisKey; label: string }[] = [{ key: "overall", label: "総合" }, ...MODEL_METRICS.map((m) => ({ key: m.key as AxisKey, label: m.label }))];
const val = (p: MapPoint, k: AxisKey) => (k === "overall" ? p.overall : p.scores[k as ModelMetricKey]);

function Pick({ label, value, onChange }: { label: string; value: AxisKey; onChange: (k: AxisKey) => void }) {
  return (
    <label className="flex items-baseline gap-3 text-[14px] text-ink-muted">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value as AxisKey)} className="border-b-2 border-ink bg-transparent py-1 pr-1 text-[16px] font-bold text-ink">
        {AXES.map((a) => <option key={a.key} value={a.key}>{a.label}</option>)}
      </select>
    </label>
  );
}

/** 系列を任意の2指標で置く散布図。編集部の採点を使う。 */
export function PositioningMap({ points }: { points: MapPoint[] }) {
  const [ref, W] = useWidth<HTMLDivElement>(1116);
  const [xk, setX] = useState<AxisKey>("costEfficiency");
  const [yk, setY] = useState<AxisKey>("overall");
  const H = W < 640 ? 400 : 480;
  const M = { t: 20, r: 24, b: 34, l: 34 };
  const dom = (k: AxisKey) => { const v = points.map((p) => val(p, k)); return [Math.min(...v) - 2, Math.max(...v) + 2]; };
  const [x0, x1] = dom(xk);
  const [y0, y1] = dom(yk);
  const x = (v: number) => M.l + ((v - x0) / (x1 - x0)) * (W - M.l - M.r);
  const y = (v: number) => M.t + ((y1 - v) / (y1 - y0)) * (H - M.t - M.b);
  const ticks = (a: number, b: number) => [60, 65, 70, 75, 80, 85, 90, 95, 100].filter((t) => t >= a && t <= b);

  // 名札は右・左・上・下の順に、ほかの点や名札と重ならない側へ置く
  const boxes: [number, number, number, number][] = points.map((p) => [x(val(p, xk)) - 11, y(val(p, yk)) - 11, x(val(p, xk)) + 11, y(val(p, yk)) + 11]);
  const placed = points.map((p) => {
    const cx = x(val(p, xk)); const cy = y(val(p, yk)); const w = p.series.length * 8.6;
    const opts = [[cx + 15, cy + 5, "start"], [cx - 15, cy + 5, "end"], [cx, cy - 16, "middle"], [cx, cy + 26, "middle"]] as const;
    const box = (o: (typeof opts)[number]): [number, number, number, number] => {
      const l = o[2] === "start" ? o[0] : o[2] === "end" ? o[0] - w : o[0] - w / 2;
      return [l, o[1] - 13, l + w, o[1] + 3];
    };
    const free = opts.find((o) => { const b = box(o); return b[0] > 0 && b[2] < W && boxes.every((q) => b[2] < q[0] || b[0] > q[2] || b[3] < q[1] || b[1] > q[3]); }) ?? opts[2];
    boxes.push(box(free));
    return { p, cx, cy, lx: free[0], ly: free[1], anchor: free[2] };
  });

  return (
    <div>
      <div className="flex flex-wrap gap-x-10 gap-y-3">
        <Pick label="縦" value={yk} onChange={setY} />
        <Pick label="横" value={xk} onChange={setX} />
      </div>
      <div ref={ref} className="mt-6">
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block max-w-full" role="img" aria-label="モデル系列の位置">
          {ticks(y0, y1).map((t) => <g key={t}><line x1={M.l} x2={W - M.r} y1={y(t)} y2={y(t)} stroke="#CFD8E3" /><text x={M.l - 8} y={y(t) + 5} textAnchor="end" fontSize={15} fill="#5F6A89" className="font-num">{t}</text></g>)}
          {ticks(x0, x1).map((t) => <g key={t}><line y1={M.t} y2={H - M.b} x1={x(t)} x2={x(t)} stroke="#CFD8E3" /><text x={x(t)} y={H - 10} textAnchor="middle" fontSize={15} fill="#5F6A89" className="font-num">{t}</text></g>)}
          {placed.map(({ p, cx, cy, lx, ly, anchor }) => (
            <a key={p.slug} href={`/models/${p.slug}`} aria-label={`${p.series} ${val(p, yk)} ${val(p, xk)}`}>
              <circle cx={cx} cy={cy} r={9} fill={companyColor(p.companySlug)} />
              <text x={lx} y={ly} textAnchor={anchor} fontSize={14.5} fontWeight={700} fill="#111A40" stroke="#EDF1F5" strokeWidth={4} paintOrder="stroke">{p.series}</text>
            </a>
          ))}
        </svg>
      </div>
    </div>
  );
}

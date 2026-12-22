"use client";

import { useMemo, useState } from "react";
import { companyColorNight } from "@/lib/colors";
import { useWidth } from "./useWidth";

export interface TrendSeries { slug: string; name: string; values: (number | null)[] }
export interface TrendEvent { dateIndex: number; slug: string; label: string }

const md = (d: string) => `${+d.slice(5, 7)}/${+d.slice(8)}`;

/** 右端の名札が重ならないよう、最低間隔を空けて縦にずらす。 */
function spread(ys: number[], gap: number, max: number): number[] {
  const order = ys.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y);
  for (let k = 1; k < order.length; k++) order[k].y = Math.max(order[k].y, order[k - 1].y + gap);
  let limit = max;
  for (let k = order.length - 1; k >= 0; k--) { order[k].y = Math.min(order[k].y, limit); limit = order[k].y - gap; }
  const out: number[] = [];
  order.forEach((o) => (out[o.i] = o.y));
  return out;
}

/** 各社のモデル性能の軌跡。濃紺の面に置く前提の配色。 */
export function TrendChart({ dates, series, events }: { dates: readonly string[]; series: TrendSeries[]; events: TrendEvent[] }) {
  const [ref, W] = useWidth<HTMLDivElement>(1116);
  const [focus, setFocus] = useState<string | null>(null);
  const [at, setAt] = useState(dates.length - 1);
  const narrow = W < 640;
  const H = narrow ? 430 : 470;
  const M = { t: 34, r: narrow ? 104 : 176, b: 34, l: 30 };

  const { x, y, ticks } = useMemo(() => {
    const t = dates.map((d) => Date.parse(d));
    const vals = series.flatMap((s) => s.values.filter((v): v is number => v !== null));
    const lo = Math.min(...vals) - 1.5;
    const hi = Math.max(...vals) + 0.8;
    const all = [75, 80, 85, 90, 95];
    return {
      x: (i: number) => M.l + ((t[i] - t[0]) / (t[t.length - 1] - t[0])) * (W - M.l - M.r),
      y: (v: number) => M.t + ((hi - v) / (hi - lo)) * (H - M.t - M.b),
      ticks: all.filter((v) => v > lo && v < hi),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [W, H, dates, series]);

  const last = dates.length - 1;
  const ends = spread(series.map((s) => y(s.values[last] ?? 0)), narrow ? 25 : 30, H - M.b);
  const nowEvents = events.filter((e) => e.dateIndex === at);
  // 日付ラベルが詰まるときは間引く（最後は必ず出す）
  const showDate = dates.map(() => false);
  for (let i = last, edge = Infinity; i >= 0; i--) {
    if (edge - x(i) > 36) { showDate[i] = true; edge = x(i); }
  }

  const move = (clientX: number, box: DOMRect) => {
    const px = clientX - box.left;
    let best = 0;
    dates.forEach((_, i) => { if (Math.abs(x(i) - px) < Math.abs(x(best) - px)) best = i; });
    setAt(best);
  };

  return (
    <div ref={ref}>
      <svg
        width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block max-w-full"
        role="img" aria-label={`モデル性能の軌跡。${series.map((s) => `${s.name} ${s.values[last]}`).join("、")}`}
        onPointerMove={(e) => move(e.clientX, e.currentTarget.getBoundingClientRect())}
        onPointerDown={(e) => move(e.clientX, e.currentTarget.getBoundingClientRect())}
        onPointerLeave={() => { setAt(last); setFocus(null); }}
      >
        {ticks.map((v) => (
          <g key={v}>
            <line x1={M.l} x2={W - M.r} y1={y(v)} y2={y(v)} stroke="#33407A" />
            <text x={M.l - 8} y={y(v) + 5} textAnchor="end" fontSize={15} fill="#AEB9DE" className="font-num">{v}</text>
          </g>
        ))}
        <line x1={x(at)} x2={x(at)} y1={M.t - 8} y2={H - M.b + 6} stroke="#fff" strokeOpacity={at === last ? 0 : 0.7} />
        {dates.map((d, i) => (showDate[i] || i === at) && (
          <text key={d} x={x(i)} y={H - 8} textAnchor={i === 0 ? "start" : "middle"} fontSize={15} fill={i === at ? "#fff" : "#AEB9DE"} className="font-num">{md(d)}</text>
        ))}
        <text x={x(last) + 24} y={14} fontSize={13} fill="#AEB9DE">{at === last ? "今日の点" : `${md(dates[at])}の点`}</text>
        {series.map((s, k) => {
          const c = companyColorNight(s.slug);
          const pts = s.values.map((v, i) => (v === null ? null : [x(i), y(v)] as const)).filter((p): p is readonly [number, number] => p !== null);
          const v = s.values[at];
          const dim = focus !== null && focus !== s.slug;
          return (
            <a key={s.slug} href={`/companies/${s.slug}`} style={{ opacity: dim ? 0.22 : 1, transition: "opacity .15s" }}
              onPointerEnter={() => setFocus(s.slug)} onPointerLeave={() => setFocus(null)} onFocus={() => setFocus(s.slug)} onBlur={() => setFocus(null)}>
              <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="transparent" strokeWidth={16} />
              <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={c} strokeWidth={focus === s.slug ? 4 : 2.5} strokeLinejoin="round" strokeLinecap="round" />
              {v !== null && <circle cx={x(at)} cy={y(v)} r={5} fill={c} stroke="#121B48" strokeWidth={2} />}
              <path d={`M${x(last) + 7},${y(s.values[last] ?? 0)} L${x(last) + 18},${ends[k]}`} stroke={c} strokeOpacity={0.6} />
              <text x={x(last) + 24} y={ends[k] + 7} fontSize={narrow ? 22 : 27} fontWeight={600} fill="#fff" className="font-num">{v ?? "–"}</text>
              <text x={x(last) + (narrow ? 48 : 56)} y={ends[k] + 5} fontSize={narrow ? 12 : 15} fontWeight={700} fill={c}>{s.name}</text>
            </a>
          );
        })}
      </svg>
      <p className="mt-3 min-h-[3.4em] text-[14px] leading-relaxed text-night-muted sm:min-h-[1.8em]" aria-live="polite">
        <span className="font-bold text-white">{md(dates[at])}</span>
        {"　"}
        {nowEvents.length > 0
          ? nowEvents.map((e) => `${series.find((s) => s.slug === e.slug)?.name}：${e.label}`).join("　／　")
          : "図に触れると、その日の点数と出来事が出ます。"}
      </p>
    </div>
  );
}

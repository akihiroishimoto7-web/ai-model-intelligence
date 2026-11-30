"use client";

import { ChartScroller } from "./ChartScroller";
import { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MODEL_METRICS } from "@/data/metrics";
import type { ModelMetricKey } from "@/data/types";
import { COMPANY_COLOR } from "@/lib/colors";

type AxisKey = ModelMetricKey | "overall";

export interface MapPoint {
  slug: string;
  series: string;
  companyName: string;
  companySlug: string;
  scores: Record<ModelMetricKey, number>;
  overall: number;
}

const AXIS_OPTIONS: { key: AxisKey; label: string }[] = [
  { key: "overall", label: "総合スコア" },
  ...MODEL_METRICS.map((m) => ({ key: m.key as AxisKey, label: m.label })),
];

const axisLabel = (k: AxisKey) =>
  AXIS_OPTIONS.find((o) => o.key === k)?.label ?? k;

const valueOf = (p: MapPoint, k: AxisKey) =>
  k === "overall" ? p.overall : p.scores[k as ModelMetricKey];

// データ範囲に合わせて軸ドメインを自動調整（高めに密集する値を見やすく広げる）。
function domain(values: number[]): [number, number] {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = Math.max(4, (max - min) * 0.25);
  return [Math.max(0, Math.floor(min - pad)), Math.min(100, Math.ceil(max + pad))];
}

function niceTicks([lo, hi]: [number, number]): number[] {
  const span = hi - lo;
  const step = span > 40 ? 10 : span > 20 ? 5 : span > 10 ? 4 : 2;
  const ticks: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) ticks.push(v);
  return ticks;
}

interface Props {
  points: MapPoint[];
  defaultX?: AxisKey;
  defaultY?: AxisKey;
}

export function PositioningMap({
  points,
  defaultX = "costEfficiency",
  defaultY = "overall",
}: Props) {
  const router = useRouter();
  const [xKey, setXKey] = useState<AxisKey>(defaultX);
  const [yKey, setYKey] = useState<AxisKey>(defaultY);
  const [hover, setHover] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 30);
    return () => clearTimeout(t);
  }, []);

  // ジオメトリ
  const W = 760;
  const H = 460;
  const M = { top: 28, right: 28, bottom: 52, left: 56 };
  const plotW = W - M.left - M.right;
  const plotH = H - M.top - M.bottom;

  const { xDom, yDom, xTicks, yTicks, xMean, yMean, placed } = useMemo(() => {
    const xs = points.map((p) => valueOf(p, xKey));
    const ys = points.map((p) => valueOf(p, yKey));
    const xDom = domain(xs);
    const yDom = domain(ys);
    const sx = (v: number) =>
      M.left + ((v - xDom[0]) / (xDom[1] - xDom[0] || 1)) * plotW;
    const sy = (v: number) =>
      M.top + plotH - ((v - yDom[0]) / (yDom[1] - yDom[0] || 1)) * plotH;
    const xMean = xs.reduce((a, b) => a + b, 0) / xs.length;
    const yMean = ys.reduce((a, b) => a + b, 0) / ys.length;
    const placed = points.map((p) => {
      const vx = valueOf(p, xKey);
      const vy = valueOf(p, yKey);
      const cx = sx(vx);
      // 右端に近い点はラベルを左に出す
      const labelLeft = cx > M.left + plotW * 0.72;
      return { p, vx, vy, cx, cy: sy(vy), labelLeft, labelDy: 0 };
    });

    // ラベルが隣のノードに重ならないよう、左右どちらに出すかを見直す。
    // 現在の向きが塞がれていて反対側が空いていれば反転させる。
    const NODE_NEAR_X = 58;
    const NODE_NEAR_Y = 10;
    const blocked = (cur: (typeof placed)[number], side: "left" | "right") =>
      placed.some((o) => {
        if (o === cur) return false;
        const dx = side === "right" ? o.cx - cur.cx : cur.cx - o.cx;
        return (
          dx > 0 && dx <= NODE_NEAR_X && Math.abs(o.cy - cur.cy) <= NODE_NEAR_Y
        );
      });
    for (const cur of placed) {
      const here = cur.labelLeft ? "left" : "right";
      const other = cur.labelLeft ? "right" : "left";
      if (blocked(cur, here) && !blocked(cur, other)) {
        cur.labelLeft = !cur.labelLeft;
      }
    }

    // ラベルの重なり回避（デクラッタ）。
    // 近接する点どうしはラベルを上下に振り分け、文字が重なるのを防ぐ。
    const X_NEAR = 74; // これ以内に並ぶと文字列が重なりうる
    const Y_NEAR = 13;
    const sortedForLabels = [...placed].sort((a, b) => a.cy - b.cy || a.cx - b.cx);
    for (let i = 0; i < sortedForLabels.length; i++) {
      const cur = sortedForLabels[i];
      for (let j = 0; j < i; j++) {
        const prev = sortedForLabels[j];
        if (prev.labelLeft !== cur.labelLeft) continue;
        const dx = Math.abs(prev.cx - cur.cx);
        const dy = Math.abs(prev.cy + prev.labelDy - (cur.cy + cur.labelDy));
        if (dx < X_NEAR && dy < Y_NEAR) {
          // 下方向へ逃がす（既に押し出された分も考慮）
          cur.labelDy = prev.labelDy + Y_NEAR;
        }
      }
    }
    return {
      xDom,
      yDom,
      xTicks: niceTicks(xDom),
      yTicks: niceTicks(yDom),
      xMean: sx(xMean),
      yMean: sy(yMean),
      placed,
    };
  }, [points, xKey, yKey, plotW, plotH, M.left, M.top]);

  const hovered = placed.find((d) => d.p.slug === hover);

  return (
    <div className="panel p-5 sm:p-7">
      {/* axis selectors */}
      <div className="mb-5 flex flex-wrap items-end gap-x-6 gap-y-3">
        <div>
          <label className="block text-[11px] font-medium uppercase tracking-wide text-ink-faint">
            縦軸 (Y)
          </label>
          <select
            value={yKey}
            onChange={(e) => setYKey(e.target.value as AxisKey)}
            className="mt-1 rounded-lg border border-line-strong bg-paper px-3 py-1.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            {AXIS_OPTIONS.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <span className="pb-2 text-ink-faint">×</span>
        <div>
          <label className="block text-[11px] font-medium uppercase tracking-wide text-ink-faint">
            横軸 (X)
          </label>
          <select
            value={xKey}
            onChange={(e) => setXKey(e.target.value as AxisKey)}
            className="mt-1 rounded-lg border border-line-strong bg-paper px-3 py-1.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            {AXIS_OPTIONS.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <p className="ml-auto hidden max-w-[240px] pb-1 text-right text-[11px] leading-relaxed text-ink-faint sm:block">
          破線は各軸の平均。右上ほど両軸で優れる。点をクリックで詳細へ。
        </p>
      </div>

      <ChartScroller minWidth={640} center>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          className="block"
          role="img"
          aria-label={`ポジショニングマップ: ${axisLabel(yKey)} 対 ${axisLabel(xKey)}`}
        >
          <defs>
            <linearGradient id="quad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(188,90,56,0)" />
              <stop offset="100%" stopColor="rgba(188,90,56,0.07)" />
            </linearGradient>
          </defs>

          {/* 右上象限の淡いハイライト */}
          <rect
            x={xMean}
            y={M.top}
            width={M.left + plotW - xMean}
            height={yMean - M.top}
            fill="url(#quad)"
          />

          {/* grid */}
          {xTicks.map((t) => {
            const x = M.left + ((t - xDom[0]) / (xDom[1] - xDom[0] || 1)) * plotW;
            return (
              <g key={`x${t}`}>
                <line x1={x} y1={M.top} x2={x} y2={M.top + plotH} stroke="#EAE4D6" />
                <text x={x} y={M.top + plotH + 18} textAnchor="middle" fontSize={10} fill="#8A8478">
                  {t}
                </text>
              </g>
            );
          })}
          {yTicks.map((t) => {
            const y = M.top + plotH - ((t - yDom[0]) / (yDom[1] - yDom[0] || 1)) * plotH;
            return (
              <g key={`y${t}`}>
                <line x1={M.left} y1={y} x2={M.left + plotW} y2={y} stroke="#EAE4D6" />
                <text x={M.left - 10} y={y + 3} textAnchor="end" fontSize={10} fill="#8A8478">
                  {t}
                </text>
              </g>
            );
          })}

          {/* mean lines */}
          <line x1={xMean} y1={M.top} x2={xMean} y2={M.top + plotH} stroke="#D2C9B5" strokeDasharray="4 4" />
          <line x1={M.left} y1={yMean} x2={M.left + plotW} y2={yMean} stroke="#D2C9B5" strokeDasharray="4 4" />

          {/* axis frame */}
          <rect x={M.left} y={M.top} width={plotW} height={plotH} fill="none" stroke="#E4DECF" />

          {/* axis titles */}
          <text x={M.left + plotW / 2} y={H - 8} textAnchor="middle" fontSize={12} fontWeight={600} fill="#181712">
            {axisLabel(xKey)} →
          </text>
          <text
            x={16}
            y={M.top + plotH / 2}
            textAnchor="middle"
            fontSize={12}
            fontWeight={600}
            fill="#181712"
            transform={`rotate(-90 16 ${M.top + plotH / 2})`}
          >
            {axisLabel(yKey)} →
          </text>

          {/* points */}
          {placed.map((d, i) => {
            const color = COMPANY_COLOR[d.p.companySlug] ?? "#BC5A38";
            const isHover = hover === d.p.slug;
            const r = isHover ? 9 : 6.5;
            return (
              <g
                key={d.p.slug}
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? "scale(1)" : "scale(0.5)",
                  transformOrigin: `${d.cx}px ${d.cy}px`,
                  // 立ち上がりに軽い跳ね（back-out）を入れて、点が「着地」する印象に。
                  transition: `opacity 420ms ease ${i * 55}ms, transform 520ms cubic-bezier(.34,1.56,.64,1) ${i * 55}ms`,
                  cursor: "pointer",
                }}
                onMouseEnter={() => setHover(d.p.slug)}
                onMouseLeave={() => setHover(null)}
                onClick={() => router.push(`/models/${d.p.slug}`)}
              >
                <circle
                  cx={d.cx}
                  cy={d.cy}
                  r={r}
                  fill={color}
                  fillOpacity={0.85}
                  stroke="#FCFBF6"
                  strokeWidth={2}
                  style={{ transition: "r 180ms cubic-bezier(.34,1.56,.64,1)" }}
                />
                {/* ラベルが点から離れた場合は細い引き出し線でつなぐ */}
                {d.labelDy > 0 && (
                  <line
                    x1={d.labelLeft ? d.cx - r - 2 : d.cx + r + 2}
                    y1={d.cy}
                    x2={d.labelLeft ? d.cx - r - 5 : d.cx + r + 5}
                    y2={d.cy + d.labelDy}
                    stroke="#8A8478"
                    strokeWidth={0.6}
                    opacity={0.5}
                  />
                )}
                <text
                  x={d.labelLeft ? d.cx - r - 6 : d.cx + r + 6}
                  y={d.cy + d.labelDy + 3.5}
                  textAnchor={d.labelLeft ? "end" : "start"}
                  fontSize={11}
                  fontWeight={isHover ? 700 : 600}
                  fill="#181712"
                >
                  {d.p.series}
                </text>
              </g>
            );
          })}
        </svg>

        {/* hover tooltip */}
        {hovered && (
          <div
            className="pointer-events-none absolute z-10 rounded-lg border border-line bg-paper/95 px-3 py-2 text-xs shadow-card-hover backdrop-blur"
            style={{
              left: `${(hovered.cx / W) * 100}%`,
              top: `${(hovered.cy / H) * 100}%`,
              transform: "translate(-50%, -120%)",
            }}
          >
            <div className="font-semibold text-ink">{hovered.p.series}</div>
            <div className="text-ink-faint">{hovered.p.companyName}</div>
            <div className="mt-1 text-ink-muted">
              {axisLabel(yKey)}:{" "}
              <span className="mono-num font-semibold text-ink">{hovered.vy}</span>
            </div>
            <div className="text-ink-muted">
              {axisLabel(xKey)}:{" "}
              <span className="mono-num font-semibold text-ink">{hovered.vx}</span>
            </div>
          </div>
        )}
      </ChartScroller>

      {/* legend */}
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line pt-3.5">
        {points.map((p) => (
          <span key={p.slug} className="flex items-center gap-1.5 text-[11px] text-ink-muted">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: COMPANY_COLOR[p.companySlug] ?? "#BC5A38" }}
            />
            {p.series}
          </span>
        ))}
      </div>
    </div>
  );
}

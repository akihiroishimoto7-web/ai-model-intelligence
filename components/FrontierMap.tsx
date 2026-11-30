"use client";

import { ChartScroller } from "./ChartScroller";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { campArcs, companyColor, type Camp } from "@/lib/colors";

export interface FrontierNode {
  slug: string;
  name: string;
  shortName: string;
  overall: number;
  /** 7指標それぞれの値。軸の切り替えに使う。 */
  metrics: Record<string, number>;
  /** 系列数（ツールチップに出す）。 */
  modelCount: number;
  /** その企業のモデル系列名（ツールチップ用）。 */
  modelLabel: string;
}

export interface FrontierAxis {
  key: string;
  label: string;
}

interface Props {
  nodes: FrontierNode[];
  /** 半径に割り当てられる指標の選択肢（先頭は総合）。 */
  axes: FrontierAxis[];
}

// ジオメトリ
const W = 880;
const H = 782;
const CX = W / 2;
const CY = H / 2 + 8;
const R_MIN = 96; // 最高スコアの半径（中心に近い＝強い）
const R_MAX = 292; // 最低スコアの半径
const CAMP_LABEL_R = R_MAX + 58;

const rad = (deg: number) => (deg * Math.PI) / 180;
const polar = (angleDeg: number, r: number): [number, number] => [
  CX + r * Math.cos(rad(angleDeg)),
  CY + r * Math.sin(rad(angleDeg)),
];

/**
 * 勢力図（Frontier Map）。
 *
 * 中心ほどフロンティアに近い＝総合スコアが高い、という一枚の図に全社を配置する。
 * 角度は陣営（クローズド・フロンティア／中国オープン／欧米オープン）で束ね、
 * 扇の開きは所属企業数に比例して動的に決まるため、企業を足しても構図が崩れない。
 *
 * ヒーローの装飾的な軌道モチーフと同じ視覚言語を、実データで再構成している。
 */
export function FrontierMap({ nodes, axes }: Props) {
  const router = useRouter();
  const [hover, setHover] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [axis, setAxis] = useState<string>(axes[0]?.key ?? "overall");

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  const valueOf = (n: FrontierNode) =>
    axis === "overall" ? n.overall : (n.metrics[axis] ?? n.overall);

  const { placed, rings, arcs, tickAngle, scale } = useMemo(() => {
    const scoreOf = (n: FrontierNode) =>
      axis === "overall" ? n.overall : (n.metrics[axis] ?? n.overall);
    const scores = nodes.map(scoreOf);
    const hi = Math.max(...scores);
    const lo = Math.min(...scores);
    // 端に余白を持たせ、最高/最低が枠に貼り付かないようにする
    const top = Math.ceil(hi + 1);
    const bottom = Math.floor(lo - 2);
    const span = top - bottom || 1;

    // スコア → 半径（高いほど内側）
    const rOf = (s: number) => R_MIN + ((top - s) / span) * (R_MAX - R_MIN);

    // 角度は陣営内の総合順で固定する。軸を切り替えても企業が円周上を
    // 飛び回らず、半径だけが動くので「どこが伸びたか」を追える。
    const membersOf = (camp: Camp) =>
      camp.companySlugs
        .map((slug) => nodes.find((n) => n.slug === slug))
        .filter((n): n is FrontierNode => Boolean(n))
        .sort((a, b) => b.overall - a.overall);

    const arcs = campArcs((camp) => membersOf(camp).length);

    const placed = arcs.flatMap(({ camp, start, end }) => {
      const members = membersOf(camp);
      const n = members.length;
      // 扇の内側に少し余白を取って均等配置
      const pad = Math.min(16, (end - start) / (n + 1));
      const a0 = start + pad;
      const a1 = end - pad;
      return members.map((node, i) => {
        const t = n === 1 ? 0.5 : i / (n - 1);
        const angle = a0 + t * (a1 - a0);
        const r = rOf(scoreOf(node));
        const [x, y] = polar(angle, r);
        return { node, camp, angle, r, x, y, value: scoreOf(node) };
      });
    });

    // 目盛りリング（5点刻み）
    const ringScores: number[] = [];
    for (let s = Math.floor(top / 5) * 5; s > bottom; s -= 5) {
      if (s <= top && s > bottom) ringScores.push(s);
    }
    const rings = ringScores.map((s) => ({ score: s, r: rOf(s) }));

    // 目盛りの数字は、陣営どうしの一番広い隙間に逃がす。
    // 真上に固定すると、企業が密集する陣営のラベルと重なるため。
    let tickAngle = -90;
    if (arcs.length > 0) {
      let widest = -1;
      for (let i = 0; i < arcs.length; i++) {
        const cur = arcs[i];
        const next = arcs[(i + 1) % arcs.length];
        const nextStart = i === arcs.length - 1 ? next.start + 360 : next.start;
        const gap = nextStart - cur.end;
        if (gap > widest) {
          widest = gap;
          tickAngle = cur.end + gap / 2;
        }
      }
    }

    return { placed, rings, arcs, tickAngle, scale: { top, bottom } };
  }, [nodes, axis]);

  const hovered = placed.find((p) => p.node.slug === hover);
  const axisLabel = axes.find((a) => a.key === axis)?.label ?? "総合スコア";

  return (
    <div className="panel relative overflow-hidden p-4 sm:p-6">
      {/* 半径に割り当てる指標のセレクタ */}
      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <label className="text-[11px] font-medium uppercase tracking-wide text-ink-faint">
          中心までの距離
        </label>
        <select
          value={axis}
          onChange={(e) => setAxis(e.target.value)}
          className="rounded-lg border border-line-strong bg-paper px-3 py-1.5 text-sm text-ink focus:border-accent focus:outline-none"
        >
          {axes.map((a) => (
            <option key={a.key} value={a.key}>
              {a.label}
            </option>
          ))}
        </select>
        <p className="ml-auto hidden max-w-[300px] text-right text-[11px] leading-relaxed text-ink-faint sm:block">
          指標を切り替えると、角度はそのままに各社が内外へ動く。どこが伸びているかを追える。
        </p>
      </div>

      <ChartScroller minWidth={640} center>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        className="block"
        role="img"
        aria-label="勢力図: 中心に近いほど総合スコアが高い。角度は陣営を示す。"
      >
        <defs>
          <radialGradient id="fm-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(188,90,56,0.22)" />
            <stop offset="100%" stopColor="rgba(188,90,56,0)" />
          </radialGradient>
          <radialGradient id="fm-sector" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(188,90,56,0.10)" />
            <stop offset="100%" stopColor="rgba(188,90,56,0.015)" />
          </radialGradient>
        </defs>

        {/* 陣営の扇（極薄） */}
        {arcs.map(({ camp, start, end }) => {
          const rOuter = R_MAX + 30;
          const [x0, y0] = polar(start, rOuter);
          const [x1, y1] = polar(end, rOuter);
          const large = end - start > 180 ? 1 : 0;
          return (
            <path
              key={camp.key}
              d={`M ${CX} ${CY} L ${x0} ${y0} A ${rOuter} ${rOuter} 0 ${large} 1 ${x1} ${y1} Z`}
              fill="url(#fm-sector)"
              style={{
                opacity: mounted ? 1 : 0,
                transition: "opacity 900ms ease 200ms",
              }}
            />
          );
        })}

        {/* 中心のグロー＝フロンティア */}
        <circle cx={CX} cy={CY} r={R_MIN - 8} fill="url(#fm-core)" />

        {/* 目盛りリング */}
        {rings.map((ring, i) => (
          <g key={ring.score}>
            <circle
              cx={CX}
              cy={CY}
              r={ring.r}
              fill="none"
              stroke="#D2C9B5"
              strokeWidth={0.8}
              strokeDasharray="3 5"
              style={{
                opacity: mounted ? 0.7 : 0,
                transition: `opacity 700ms ease ${i * 70}ms`,
              }}
            />
            <text
              x={polar(tickAngle, ring.r)[0]}
              y={polar(tickAngle, ring.r)[1] + 3}
              textAnchor="middle"
              fontSize={10}
              fill="#8A8478"
              className="mono-num"
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 700ms ease ${i * 70 + 150}ms, x 700ms cubic-bezier(.34,1.3,.5,1), y 700ms cubic-bezier(.34,1.3,.5,1)`,
              }}
            >
              {ring.score}
            </text>
          </g>
        ))}

        {/* 中心のラベル */}
        <text
          x={CX}
          y={CY - 5}
          textAnchor="middle"
          fontSize={12}
          fontWeight={600}
          fill="#BC5A38"
          style={{ letterSpacing: 2 }}
        >
          FRONTIER
        </text>
        <text x={CX} y={CY + 13} textAnchor="middle" fontSize={10} fill="#8A8478">
          {axisLabel} が高いほど中心
        </text>

        {/* 陣営ラベル */}
        {arcs.map(({ camp, center }) => {
          const [lx, ly] = polar(center, CAMP_LABEL_R);
          return (
            <text
              key={camp.key}
              x={lx}
              y={ly}
              textAnchor="middle"
              fontSize={11}
              fontWeight={600}
              fill="#56524A"
              style={{
                letterSpacing: 1,
                opacity: mounted ? 1 : 0,
                transition: "opacity 900ms ease 500ms",
              }}
            >
              {camp.label}
            </text>
          );
        })}

        {/* 中心から各社への細い導線 */}
        {placed.map((p, i) => {
          const isHover = hover === p.node.slug;
          return (
            <line
              key={`l-${p.node.slug}`}
              x1={CX}
              y1={CY}
              x2={p.x}
              y2={p.y}
              stroke={companyColor(p.node.slug)}
              strokeWidth={isHover ? 1.4 : 0.7}
              opacity={isHover ? 0.5 : 0.2}
              pathLength={1}
              style={{
                strokeDasharray: 1,
                strokeDashoffset: mounted ? 0 : 1,
                // 軸切り替え時は端点(x2,y2)も滑らかに追従させる
                transition: `stroke-dashoffset 900ms cubic-bezier(.22,1,.36,1) ${i * 60}ms, opacity 200ms ease, stroke-width 200ms ease, x2 700ms cubic-bezier(.34,1.3,.5,1), y2 700ms cubic-bezier(.34,1.3,.5,1)`,
              }}
            />
          );
        })}

        {/* 企業ノード */}
        {placed.map((p, i) => {
          const color = companyColor(p.node.slug);
          const isHover = hover === p.node.slug;
          const base = 7 + (p.value - scale.bottom) * 0.42;
          const r = isHover ? base + 3 : base;
          // ラベルは中心から見て外側へ、ノード縁から十分離す
          const [lx, ly] = polar(p.angle, p.r + base + 22);
          const cos = Math.cos(rad(p.angle));
          const anchor = cos > 0.3 ? "start" : cos < -0.3 ? "end" : "middle";
          // 軸切り替え時の移動。座標アニメは各要素に個別に効かせる。
          const glide =
            "cx 700ms cubic-bezier(.34,1.3,.5,1), cy 700ms cubic-bezier(.34,1.3,.5,1), r 320ms cubic-bezier(.34,1.56,.64,1)";
          const glideText =
            "x 700ms cubic-bezier(.34,1.3,.5,1), y 700ms cubic-bezier(.34,1.3,.5,1)";

          return (
            <g
              key={p.node.slug}
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 500ms ease ${300 + i * 70}ms`,
                cursor: "pointer",
              }}
              onMouseEnter={() => setHover(p.node.slug)}
              onMouseLeave={() => setHover(null)}
              onClick={() => router.push(`/companies/${p.node.slug}`)}
            >
              {isHover && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={r + 8}
                  fill={color}
                  opacity={0.12}
                  style={{ transition: glide }}
                />
              )}
              <circle
                cx={p.x}
                cy={p.y}
                r={mounted ? r : 0}
                fill={color}
                fillOpacity={0.88}
                stroke="#FCFBF6"
                strokeWidth={2}
                style={{
                  transition: `${glide} ${mounted ? "" : ""}`,
                  transitionDelay: mounted ? "0ms" : `${300 + i * 70}ms`,
                }}
              />

              <text
                x={lx}
                y={ly}
                textAnchor={anchor}
                fontSize={12}
                fontWeight={isHover ? 700 : 600}
                fill="#181712"
                style={{ transition: glideText }}
              >
                {p.node.shortName}
              </text>
              <text
                x={lx}
                y={ly + 13}
                textAnchor={anchor}
                fontSize={10.5}
                fill="#8A8478"
                className="mono-num"
                style={{ transition: glideText }}
              >
                {p.value}
              </text>
            </g>
          );
        })}
      </svg>

      {/* ホバー時の詳細 */}
      {hovered && (
        <div
          className="pointer-events-none absolute z-10 rounded-lg border border-line bg-paper/95 px-3 py-2 text-xs shadow-card-hover backdrop-blur"
          style={{
            left: `${(hovered.x / W) * 100}%`,
            top: `${(hovered.y / H) * 100}%`,
            transform: "translate(-50%, -130%)",
          }}
        >
          <div className="font-semibold text-ink">{hovered.node.name}</div>
          <div className="text-ink-faint">{hovered.camp.label}</div>
          <div className="mt-1 text-ink-muted">
            {axisLabel}{" "}
            <span className="mono-num font-semibold text-ink">
              {hovered.value}
            </span>
          </div>
          {axis !== "overall" && (
            <div className="text-ink-faint">
              総合{" "}
              <span className="mono-num">{hovered.node.overall}</span>
            </div>
          )}
          <div className="text-ink-muted">{hovered.node.modelLabel}</div>
        </div>
      )}
      </ChartScroller>

      <p className="mt-2 text-[11px] leading-relaxed text-ink-faint">
        中心＝フロンティア。
        <span className="text-ink-muted">中心に近いほど「{axisLabel}」が高い</span>。
        角度は陣営を示し、指標を切り替えても変わらないので、各社が内外に動く様子で強みと弱みが読める。
        円の大きさも同じ指標。企業をクリックすると詳細へ。
      </p>
    </div>
  );
}

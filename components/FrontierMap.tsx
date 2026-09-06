"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { campArcs, companyColor, type Camp } from "@/lib/colors";

export interface FrontierNode {
  slug: string;
  name: string;
  shortName: string;
  overall: number;
  /** 系列数（ツールチップに出す）。 */
  modelCount: number;
  /** その企業のモデル系列名（ツールチップ用）。 */
  modelLabel: string;
}

interface Props {
  nodes: FrontierNode[];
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
export function FrontierMap({ nodes }: Props) {
  const router = useRouter();
  const [hover, setHover] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  const { placed, rings, arcs, scale } = useMemo(() => {
    const scores = nodes.map((n) => n.overall);
    const hi = Math.max(...scores);
    const lo = Math.min(...scores);
    // 端に余白を持たせ、最高/最低が枠に貼り付かないようにする
    const top = Math.ceil(hi + 1);
    const bottom = Math.floor(lo - 2);
    const span = top - bottom || 1;

    // スコア → 半径（高いほど内側）
    const rOf = (s: number) => R_MIN + ((top - s) / span) * (R_MAX - R_MIN);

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
        const r = rOf(node.overall);
        const [x, y] = polar(angle, r);
        return { node, camp, angle, r, x, y };
      });
    });

    // 目盛りリング（5点刻み）
    const ringScores: number[] = [];
    for (let s = Math.floor(top / 5) * 5; s > bottom; s -= 5) {
      if (s <= top && s > bottom) ringScores.push(s);
    }
    const rings = ringScores.map((s) => ({ score: s, r: rOf(s) }));

    return { placed, rings, arcs, scale: { top, bottom } };
  }, [nodes]);

  const hovered = placed.find((p) => p.node.slug === hover);

  return (
    <div className="panel relative overflow-hidden p-4 sm:p-6">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        className="block touch-pan-y"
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
              x={CX}
              y={CY - ring.r - 5}
              textAnchor="middle"
              fontSize={10}
              fill="#8A8478"
              className="mono-num"
              style={{
                opacity: mounted ? 1 : 0,
                transition: `opacity 700ms ease ${i * 70 + 150}ms`,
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
          中心に近いほど総合が高い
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
                transition: `stroke-dashoffset 900ms cubic-bezier(.22,1,.36,1) ${i * 60}ms, opacity 200ms ease, stroke-width 200ms ease`,
              }}
            />
          );
        })}

        {/* 企業ノード */}
        {placed.map((p, i) => {
          const color = companyColor(p.node.slug);
          const isHover = hover === p.node.slug;
          const base = 7 + (p.node.overall - scale.bottom) * 0.42;
          const r = isHover ? base + 3 : base;
          // ラベルは中心から見て外側へ、ノード縁から十分離す
          const [lx, ly] = polar(p.angle, p.r + base + 22);
          const cos = Math.cos(rad(p.angle));
          const anchor = cos > 0.3 ? "start" : cos < -0.3 ? "end" : "middle";

          return (
            <g
              key={p.node.slug}
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "scale(1)" : "scale(0.4)",
                transformOrigin: `${p.x}px ${p.y}px`,
                transition: `opacity 500ms ease ${300 + i * 70}ms, transform 620ms cubic-bezier(.34,1.56,.64,1) ${300 + i * 70}ms`,
                cursor: "pointer",
              }}
              onMouseEnter={() => setHover(p.node.slug)}
              onMouseLeave={() => setHover(null)}
              onClick={() => router.push(`/companies/${p.node.slug}`)}
            >
              {isHover && (
                <circle cx={p.x} cy={p.y} r={r + 8} fill={color} opacity={0.12} />
              )}
              <circle
                cx={p.x}
                cy={p.y}
                r={r}
                fill={color}
                fillOpacity={0.88}
                stroke="#FCFBF6"
                strokeWidth={2}
                style={{ transition: "r 180ms cubic-bezier(.34,1.56,.64,1)" }}
              />

              <text
                x={lx}
                y={ly}
                textAnchor={anchor}
                fontSize={12}
                fontWeight={isHover ? 700 : 600}
                fill="#181712"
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
              >
                {p.node.overall}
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
            総合{" "}
            <span className="mono-num font-semibold text-ink">
              {hovered.node.overall}
            </span>
          </div>
          <div className="text-ink-muted">{hovered.node.modelLabel}</div>
        </div>
      )}

      <p className="mt-2 text-[11px] leading-relaxed text-ink-faint">
        中心＝フロンティア。
        <span className="text-ink-muted">中心に近いほど総合スコアが高い</span>。
        角度は陣営、円の大きさも総合スコアを表す。企業をクリックすると詳細へ。
      </p>
    </div>
  );
}

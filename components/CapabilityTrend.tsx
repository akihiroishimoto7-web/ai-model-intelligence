"use client";

import { ChartScroller } from "./ChartScroller";
import { useEffect, useMemo, useRef, useState } from "react";

export interface TrendSeries {
  slug: string;
  name: string;
  /** null は文脈線（変動のなかった企業）。灰色で描き、個別の色を割り当てない。 */
  color: string | null;
  values: (number | null)[];
}

export interface TrendEvent {
  dateIndex: number;
  slug: string;
  label: string;
}

interface Props {
  dates: readonly string[];
  series: TrendSeries[];
  events: TrendEvent[];
}

// ジオメトリ
const W = 880;
const H = 420;
const M = { top: 30, right: 184, bottom: 34, left: 40 };
const PW = W - M.left - M.right;
const PH = H - M.top - M.bottom;
const Y0 = 78;
const Y1 = 99;

// トークン（テキストは常にインク色。系列色は線・点・凡例の印だけに使う）
const INK = "#181712";
const MUTED = "#56524A";
const FAINT = "#8A8478";
const GRID = "#E4DECF";
const CONTEXT = "#CFC6B2";
const PAPER = "#FCFBF6";

const LABEL_GAP = 19;

const md = (d: string) => {
  const [, m, dd] = d.split("-");
  return `${Number(m)}/${Number(dd)}`;
};

const lastValue = (vals: (number | null)[]) => {
  for (let i = vals.length - 1; i >= 0; i--) if (vals[i] !== null) return vals[i] as number;
  return null;
};
const firstValue = (vals: (number | null)[]) => vals.find((v) => v !== null) ?? null;

/**
 * モデル性能の推移（スロープ／ラインチャート）。
 * 動いた企業だけに色を付け、変動のなかった企業は灰色の文脈線にする。
 * 系列が9つあると色だけでは識別できないため（カテゴリ色の上限）。
 */
export function CapabilityTrend({ dates, series, events }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [focus, setFocus] = useState<string | null>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  // 画面に入ったら線を描き始める
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      setDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const geo = useMemo(() => {
    const ts = dates.map((d) => new Date(d + "T00:00:00Z").getTime());
    const x = (i: number) => M.left + ((ts[i] - ts[0]) / (ts[ts.length - 1] - ts[0])) * PW;
    const y = (v: number) => M.top + (1 - (v - Y0) / (Y1 - Y0)) * PH;

    const pathOf = (vals: (number | null)[]) => {
      let d = "";
      vals.forEach((v, i) => {
        if (v === null) return;
        d += `${d ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
      });
      return d;
    };

    const highlight = series.filter((s) => s.color);
    const context = series.filter((s) => !s.color);

    // 末端ラベル（動いた企業＋文脈グループ）を縦方向に衝突回避
    type Lab = {
      key: string;
      name: string;
      value: number | null;
      delta: number | null;
      color: string | null;
      anchorY: number;
      y: number;
    };
    const labs: Lab[] = highlight.map((s) => {
      const last = lastValue(s.values) as number;
      const first = firstValue(s.values) as number;
      return {
        key: s.slug,
        name: s.name,
        value: last,
        delta: last - first,
        color: s.color,
        anchorY: y(last),
        y: y(last),
      };
    });
    if (context.length > 0) {
      const lasts = context
        .map((s) => lastValue(s.values))
        .filter((v): v is number => v !== null)
        .sort((a, b) => a - b);
      const median = lasts[Math.floor(lasts.length / 2)];
      labs.push({
        key: "__context",
        name: `他${context.length}社`,
        value: null,
        delta: null,
        color: null,
        anchorY: y(median),
        y: y(median),
      });
    }
    labs.sort((a, b) => a.anchorY - b.anchorY);
    for (let i = 1; i < labs.length; i++) {
      if (labs[i].y < labs[i - 1].y + LABEL_GAP) labs[i].y = labs[i - 1].y + LABEL_GAP;
    }
    const overflow = labs.length ? labs[labs.length - 1].y - (M.top + PH) : 0;
    if (overflow > 0) labs.forEach((l) => (l.y -= overflow));

    return { x, y, pathOf, highlight, context, labs };
  }, [dates, series]);

  const { x, y, pathOf, highlight, context, labs } = geo;
  const lastIdx = dates.length - 1;

  // 見出しの数字（スタットタイル）
  // 上昇・下落は「直近の更新区間」（最後の2時点）で測る。期間全体で測ると、
  // 一度落ちて戻した企業（V字回復）の大きな動きが打ち消されて見えなくなるため。
  const tiles = useMemo(() => {
    const prevIdx = lastIdx - 1;
    const rows = series
      .map((s) => {
        const last = s.values[lastIdx];
        const prev = prevIdx >= 0 ? s.values[prevIdx] : null;
        return last === null || prev === null ? null : { s, last, prev, delta: last - prev };
      })
      .filter((r): r is { s: TrendSeries; last: number; prev: number; delta: number } => r !== null);
    const leader = [...rows].sort((a, b) => b.last - a.last)[0];
    // 動きのない区間では「±0 の企業」を出さず、該当なしとして扱う。
    const riseTop = [...rows].sort((a, b) => b.delta - a.delta)[0];
    const dropTop = [...rows].sort((a, b) => a.delta - b.delta)[0];
    const rise = riseTop && riseTop.delta > 0 ? riseTop : null;
    const drop = dropTop && dropTop.delta < 0 ? dropTop : null;
    return { leader, rise, drop };
  }, [series, lastIdx]);

  const dim = (slug: string) => (focus && focus !== slug ? 0.16 : 1);

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    let best = 0;
    let bestD = Infinity;
    dates.forEach((_, i) => {
      const d = Math.abs(x(i) - px);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    setHoverIdx(best);
  };

  const hoverRows =
    hoverIdx === null
      ? []
      : series
          .map((s) => ({ s, v: s.values[hoverIdx] }))
          .filter((r): r is { s: TrendSeries; v: number } => r.v !== null)
          .sort((a, b) => b.v - a.v);

  const fmtDelta = (d: number) => (d > 0 ? `▲${d}` : d < 0 ? `▼${Math.abs(d)}` : "±0");

  return (
    <div ref={wrapRef} className="space-y-5">
      {/* 見出しの数字 */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "首位", row: tiles.leader, big: String(tiles.leader.last), sub: "モデル性能" },
          {
            label: `直近の最大上昇（${md(dates[lastIdx - 1])}→${md(dates[lastIdx])}）`,
            row: tiles.rise,
            big: tiles.rise ? fmtDelta(tiles.rise.delta) : "—",
            sub: tiles.rise ? `${tiles.rise.prev} → ${tiles.rise.last}` : "上昇した企業はなし",
          },
          {
            label: `直近の最大下落（${md(dates[lastIdx - 1])}→${md(dates[lastIdx])}）`,
            row: tiles.drop,
            big: tiles.drop ? fmtDelta(tiles.drop.delta) : "—",
            sub: tiles.drop ? `${tiles.drop.prev} → ${tiles.drop.last}` : "下落した企業はなし",
          },
        ].map((t) => (
          <div key={t.label} className="panel px-5 py-4">
            <p className="text-[11px] font-medium uppercase tracking-wide text-ink-faint">
              {t.label}
            </p>
            <div className="mt-2 flex items-baseline justify-between gap-3">
              <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                {t.row ? (
                  <>
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: t.row.s.color ?? CONTEXT }}
                      aria-hidden
                    />
                    {t.row.s.name}
                  </>
                ) : (
                  <span className="font-normal text-ink-faint">変動なし</span>
                )}
              </span>
              <span className="font-display text-3xl text-ink">{t.big}</span>
            </div>
            <p className="mono-num mt-1 text-right text-[11px] text-ink-faint">{t.sub}</p>
          </div>
        ))}
      </div>

      <div className="panel relative p-4 sm:p-6">
        {/* 凡例（ホバーで強調） */}
        <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted">
          {highlight.map((s) => (
            <button
              key={s.slug}
              type="button"
              onMouseEnter={() => setFocus(s.slug)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(s.slug)}
              onBlur={() => setFocus(null)}
              className="flex items-center gap-1.5 rounded px-1 transition-opacity hover:text-ink"
              style={{ opacity: focus && focus !== s.slug ? 0.45 : 1 }}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color! }} />
              {s.name}
            </button>
          ))}
          <span className="flex items-center gap-1.5 text-ink-faint">
            <span className="h-[2px] w-4 rounded" style={{ backgroundColor: CONTEXT }} />
            その他（変動なし）
          </span>
        </div>

        <ChartScroller minWidth={720}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          className="block select-none"
          role="img"
          aria-label={`モデル性能の推移（${md(dates[0])}〜${md(dates[lastIdx])}）。${highlight
            .map((s) => `${s.name} ${firstValue(s.values)}→${lastValue(s.values)}`)
            .join("、")}。`}
        >
          {/* 縦軸グリッド */}
          {[80, 85, 90, 95].map((v) => (
            <g key={v}>
              <line x1={M.left} x2={M.left + PW} y1={y(v)} y2={y(v)} stroke={GRID} strokeWidth={1} />
              <text x={M.left - 8} y={y(v) + 3.5} textAnchor="end" fontSize={10} fill={FAINT} className="mono-num">
                {v}
              </text>
            </g>
          ))}

          {/* 時点の目盛り */}
          {dates.map((d, i) => (
            <g key={d}>
              <line
                x1={x(i)}
                x2={x(i)}
                y1={M.top + PH}
                y2={M.top + PH + 5}
                stroke={FAINT}
                strokeWidth={1}
              />
              <text x={x(i)} y={M.top + PH + 20} textAnchor="middle" fontSize={10.5} fill={FAINT} className="mono-num">
                {md(d)}
              </text>
            </g>
          ))}

          {/* ホバー時の縦線 */}
          {hoverIdx !== null && (
            <line
              x1={x(hoverIdx)}
              x2={x(hoverIdx)}
              y1={M.top - 6}
              y2={M.top + PH}
              stroke={MUTED}
              strokeWidth={1}
              strokeDasharray="3 3"
              opacity={0.6}
            />
          )}

          {/* 文脈線（変動なし） */}
          {context.map((s) => (
            <path
              key={s.slug}
              d={pathOf(s.values)}
              fill="none"
              stroke={CONTEXT}
              strokeWidth={1.5}
              strokeLinejoin="round"
              strokeLinecap="round"
              style={{
                opacity: drawn ? (focus ? 0.35 : 1) : 0,
                transition: "opacity 700ms ease",
              }}
            />
          ))}

          {/* 動いた企業の線（描かれていく） */}
          {highlight.map((s, i) => (
            <path
              key={s.slug}
              d={pathOf(s.values)}
              fill="none"
              stroke={s.color!}
              strokeWidth={focus === s.slug ? 3 : 2}
              strokeLinejoin="round"
              strokeLinecap="round"
              pathLength={1}
              style={{
                strokeDasharray: 1,
                strokeDashoffset: drawn ? 0 : 1,
                opacity: dim(s.slug),
                transition: `stroke-dashoffset 1500ms cubic-bezier(.65,0,.35,1) ${200 + i * 200}ms, opacity 200ms ease, stroke-width 200ms ease`,
              }}
            />
          ))}

          {/* 点（線を描き終えてから現れる） */}
          {highlight.map((s, i) =>
            s.values.map((v, j) =>
              v === null ? null : (
                <circle
                  key={`${s.slug}-${j}`}
                  cx={x(j)}
                  cy={y(v)}
                  r={hoverIdx === j ? 5.5 : 4}
                  fill={s.color!}
                  stroke={PAPER}
                  strokeWidth={2}
                  style={{
                    opacity: drawn ? dim(s.slug) : 0,
                    transition: `opacity 400ms ease ${drawn && !focus ? 1300 + i * 200 : 0}ms, r 150ms ease`,
                  }}
                />
              )
            )
          )}

          {/* 出来事の番号バッジ */}
          {events.map((ev, k) => {
            const s = series.find((t) => t.slug === ev.slug);
            const v = s?.values[ev.dateIndex];
            if (!s || v === null || v === undefined) return null;
            const bx = x(ev.dateIndex);
            const by = y(v) - 17;
            return (
              <g
                key={`${ev.slug}-${ev.dateIndex}`}
                style={{
                  opacity: drawn ? dim(ev.slug) : 0,
                  transition: `opacity 500ms ease ${drawn && !focus ? 1900 + k * 90 : 0}ms`,
                }}
              >
                <circle cx={bx} cy={by} r={8} fill={PAPER} stroke={FAINT} strokeWidth={1} />
                <text x={bx} y={by + 3.5} textAnchor="middle" fontSize={10} fontWeight={600} fill={INK}>
                  {k + 1}
                </text>
              </g>
            );
          })}

          {/* 末端ラベル（名前・値・変化量。文字はインク色、識別は色の点で） */}
          {labs.map((l, i) => {
            const lx = x(lastIdx) + 14;
            const moved = Math.abs(l.y - l.anchorY) > 1;
            return (
              <g
                key={l.key}
                onMouseEnter={() => l.color && setFocus(l.key)}
                onMouseLeave={() => setFocus(null)}
                style={{
                  cursor: l.color ? "pointer" : "default",
                  opacity: drawn ? (l.color ? dim(l.key) : focus ? 0.4 : 1) : 0,
                  transition: `opacity 500ms ease ${drawn && !focus ? 1500 + i * 120 : 0}ms`,
                }}
              >
                {moved && (
                  <path
                    d={`M${x(lastIdx) + 6},${l.anchorY} L${lx - 4},${l.y}`}
                    stroke={FAINT}
                    strokeWidth={0.8}
                    fill="none"
                  />
                )}
                <circle cx={lx + 4} cy={l.y} r={4} fill={l.color ?? CONTEXT} />
                <text x={lx + 13} y={l.y + 4} fontSize={12} fontWeight={600} fill={l.color ? INK : FAINT}>
                  {l.name}
                </text>
                {/* 値と変化量は固定の列に揃え、表のように縦に読めるようにする */}
                {l.value !== null && (
                  <text
                    x={lx + 104}
                    y={l.y + 4}
                    textAnchor="end"
                    fontSize={12}
                    fontWeight={700}
                    fill={INK}
                    className="mono-num"
                  >
                    {l.value}
                  </text>
                )}
                {l.delta !== null && (
                  <text x={lx + 112} y={l.y + 4} fontSize={10.5} fill={MUTED} className="mono-num">
                    {fmtDelta(l.delta)}
                  </text>
                )}
                {l.value === null && (
                  <text x={lx + 56} y={l.y + 4} fontSize={10.5} fill={FAINT}>
                    変動なし
                  </text>
                )}
              </g>
            );
          })}

          {/* ホバーの当たり判定（点より広く取る） */}
          <rect
            x={M.left - 10}
            y={M.top - 10}
            width={PW + 20}
            height={PH + 20}
            fill="transparent"
            onPointerMove={onMove}
            onPointerLeave={() => setHoverIdx(null)}
          />
        </svg>

        {/* ツールチップ */}
        {hoverIdx !== null && (
          <div
            className="pointer-events-none absolute z-10 min-w-[170px] rounded-lg border border-line bg-paper/95 px-3 py-2 text-xs shadow-card-hover backdrop-blur"
            style={{
              left: `calc(${(x(hoverIdx) / W) * 100}% + ${hoverIdx === lastIdx ? "-12px" : "12px"})`,
              top: "8px",
              transform: hoverIdx === lastIdx ? "translateX(-100%)" : "none",
            }}
          >
            <div className="mono-num mb-1 font-semibold text-ink">{dates[hoverIdx]}</div>
            {hoverRows.map(({ s, v }) => (
              <div
                key={s.slug}
                className={`flex items-center justify-between gap-3 ${s.color ? "text-ink" : "text-ink-faint"}`}
              >
                <span className="flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: s.color ?? CONTEXT }}
                  />
                  {s.name}
                </span>
                <span className="mono-num">{v}</span>
              </div>
            ))}
          </div>
        )}
        </ChartScroller>

        {/* 出来事の脚注 */}
        <ol className="mt-3 grid gap-x-6 gap-y-1.5 border-t border-line pt-3 text-xs text-ink-muted sm:grid-cols-2">
          {events.map((ev, k) => {
            const s = series.find((t) => t.slug === ev.slug);
            return (
              <li
                key={`${ev.slug}-${ev.dateIndex}`}
                className="flex items-baseline gap-2"
                onMouseEnter={() => setFocus(ev.slug)}
                onMouseLeave={() => setFocus(null)}
              >
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-line-strong text-[10px] font-semibold text-ink">
                  {k + 1}
                </span>
                <span className="mono-num text-ink-faint">{md(dates[ev.dateIndex])}</span>
                <span className="text-ink">{s?.name}</span>
                <span>{ev.label}</span>
              </li>
            );
          })}
        </ol>

        {/* 表で見る（色に頼らない読み方） */}
        <details className="mt-3 text-xs text-ink-muted">
          <summary className="cursor-pointer select-none text-ink-faint hover:text-ink">
            数値を表で見る
          </summary>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[480px] [&_th]:whitespace-nowrap">
              <thead>
                <tr className="border-b border-line text-left text-ink-faint">
                  <th className="py-1.5 pr-3 font-medium">企業</th>
                  {dates.map((d) => (
                    <th key={d} className="mono-num py-1.5 pr-3 text-right font-medium">
                      {md(d)}
                    </th>
                  ))}
                  <th className="py-1.5 text-right font-medium">変化</th>
                </tr>
              </thead>
              <tbody>
                {[...series]
                  .sort((a, b) => (lastValue(b.values) ?? 0) - (lastValue(a.values) ?? 0))
                  .map((s) => {
                    const f = firstValue(s.values);
                    const l = lastValue(s.values);
                    return (
                      <tr key={s.slug} className="border-b border-line/60 last:border-0">
                        <td className="py-1.5 pr-3 text-ink">{s.name}</td>
                        {s.values.map((v, i) => (
                          <td key={i} className="mono-num py-1.5 pr-3 text-right">
                            {v ?? "—"}
                          </td>
                        ))}
                        <td className="mono-num py-1.5 text-right">
                          {f !== null && l !== null ? fmtDelta(l - f) : "—"}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </div>
  );
}

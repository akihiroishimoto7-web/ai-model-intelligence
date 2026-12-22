"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { companyColor } from "@/lib/colors";

export interface Lane { slug: string; name: string; series: string; values: Record<string, number>; raw: number }

const LO = 50;
const HI = 100;
const pos = (v: number) => ((v - LO) / (HI - LO)) * 100;

/**
 * 9社の番付。指標を選ぶと、玉が動き、行が並べ替わる。
 * 以前の勢力図・企業カード・ヒートマップを、この一枚にまとめている。
 */
export function Lanes({ lanes, metrics }: { lanes: Lane[]; metrics: { key: string; label: string; note: string }[] }) {
  const [key, setKey] = useState(metrics[0].key);
  const metric = metrics.find((m) => m.key === key)!;
  const order = useMemo(() => {
    const val = (l: Lane) => (key === "overall" ? l.raw : l.values[key]);
    const sorted = [...lanes].sort((a, b) => val(b) - val(a) || b.raw - a.raw);
    return new Map(sorted.map((l, i) => [l.slug, i]));
  }, [lanes, key]);
  const rank = (l: Lane) => 1 + lanes.filter((o) => (key === "overall" ? o.raw > l.raw : o.values[key] > l.values[key])).length;

  return (
    <div>
      <div role="group" aria-label="並べ替える指標" className="-mx-5 flex gap-x-6 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {metrics.map((m) => (
          <button key={m.key} type="button" aria-pressed={m.key === key} onClick={() => setKey(m.key)}
            className={`shrink-0 border-b-[3px] py-2 text-[15px] transition-colors ${m.key === key ? "border-ink font-bold text-ink" : "border-transparent text-ink-faint hover:text-ink"}`}>
            {m.label}
          </button>
        ))}
      </div>
      <p className="mt-3 max-w-[46em] text-[14px] leading-relaxed text-ink-muted sm:min-h-[1.8em]">{metric.note}</p>

      <ol className="relative mt-6 [--row:66px] sm:[--row:60px]" style={{ height: `calc(var(--row) * ${lanes.length} + 28px)` }}>
        <li aria-hidden className="pointer-events-none absolute inset-y-0 left-0 right-0 sm:left-[17rem]">
          {[60, 70, 80, 90].map((v) => (
            <span key={v} className="absolute inset-y-0 border-l border-line" style={{ left: `calc(20px + (100% - 40px) * ${pos(v) / 100})` }}>
              <span className="mono-num absolute -bottom-0.5 -translate-x-1/2 bg-canvas px-1 text-[13px] leading-none text-ink-faint">{v}</span>
            </span>
          ))}
        </li>
        {lanes.map((l) => {
          const v = l.values[key];
          return (
            <li key={l.slug} className="absolute inset-x-0 top-0 h-[var(--row)] transition-transform duration-500 ease-out"
              style={{ transform: `translateY(calc(var(--row) * ${order.get(l.slug)}))` }}>
              <Link href={`/companies/${l.slug}`} className="group grid h-full grid-rows-[auto_1fr] items-center sm:grid-cols-[17rem_1fr] sm:grid-rows-1">
                <span className="flex items-baseline gap-3 leading-tight">
                  <span className="mono-num w-5 text-[17px] text-ink-faint">{rank(l)}</span>
                  <span className="text-[16px] font-bold group-hover:underline group-hover:underline-offset-4 sm:text-[17px]">{l.name}</span>
                  <span className="text-[13px] text-ink-faint">{l.series}</span>
                </span>
                <span className="relative block h-9">
                  <span className="absolute inset-x-0 top-1/2 h-px bg-line-strong transition-colors group-hover:bg-ink" />
                  <span className="mono-num absolute top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[19px] font-semibold leading-none text-white transition-[left] duration-500 ease-out"
                    style={{ left: `calc(20px + (100% - 40px) * ${pos(v) / 100})`, backgroundColor: companyColor(l.slug) }}>
                    {v}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

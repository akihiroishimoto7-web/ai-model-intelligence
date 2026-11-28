import type { CapabilityShowcase as Showcase } from "@/data/types";
import { companyColor } from "@/lib/colors";

const NEUTRAL = "#CFC6B2";

/**
 * 系列の際立った強みを、競合との横棒比較で見せるパネル。
 * 主役の系列だけを企業色で塗り、比較相手は灰色に抑える（色は主役の識別にだけ使う）。
 * 各指標に「独立評価／開発元公表」の別を必ず表示する。
 */
export function CapabilityShowcase({ showcase }: { showcase: Showcase }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="label-eyebrow">{showcase.eyebrow}</p>
        <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tightish text-ink sm:text-3xl">
          {showcase.title}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">{showcase.lead}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {showcase.metrics.map((m) => {
          const [lo, hi] = m.domain ?? [0, 100];
          const pct = (v: number) => Math.max(2, Math.min(100, ((v - lo) / (hi - lo)) * 100));
          const sorted = [...m.rows].sort((a, b) => b.value - a.value);
          const top = sorted[0]?.value;
          return (
            <div key={m.name} className="panel flex flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-ink">{m.name}</p>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    m.kind === "independent"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {m.kind === "independent" ? "独立評価" : "開発元公表"}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-ink-faint">{m.what}</p>

              <ul className="mt-4 space-y-2.5">
                {sorted.map((r) => {
                  const color = r.self ? companyColor(r.companySlug) : NEUTRAL;
                  return (
                    <li key={r.label} className="grid grid-cols-[minmax(0,9.5rem)_1fr_auto] items-center gap-2.5 sm:grid-cols-[minmax(0,11rem)_1fr_auto]">
                      <span
                        className={`truncate text-xs ${r.self ? "font-semibold text-ink" : "text-ink-muted"}`}
                        title={r.label}
                      >
                        {r.label}
                      </span>
                      <span className="h-2.5 w-full overflow-hidden rounded-full bg-canvas-mist">
                        <span
                          className="block h-full rounded-full"
                          style={{ width: `${pct(r.value)}%`, backgroundColor: color }}
                        />
                      </span>
                      <span
                        className={`w-12 text-right font-mono text-xs tabular-nums ${
                          r.self ? "font-semibold text-ink" : "text-ink-muted"
                        }`}
                      >
                        {r.value}
                        {m.unit ?? ""}
                        {r.value === top && <span className="sr-only">（最高）</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto pt-4 text-[11px] leading-relaxed text-ink-faint">
                {m.note && <p className="mb-1">{m.note}</p>}
                <p>
                  出典:{" "}
                  {m.url ? (
                    <a href={m.url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                      {m.source}
                    </a>
                  ) : (
                    m.source
                  )}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="panel border-l-[3px] border-l-line-strong p-5 text-xs leading-relaxed text-ink-muted">
        <span className="font-semibold text-ink">公平のための留保：</span>
        {showcase.caveat}
      </p>
    </div>
  );
}

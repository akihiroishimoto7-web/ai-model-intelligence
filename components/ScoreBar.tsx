import type { ScoreEntry } from "@/data/types";
import { CONFIDENCE_LABEL_JA } from "@/data/metrics";
import { formatDate } from "@/lib/site";

/** 指標1つ分の行。点数・棒・根拠・確からしさを横に並べる。 */
export function ScoreBar({ label, entry, color }: { label: string; entry: ScoreEntry; color: string }) {
  return (
    <div className="grid gap-x-8 gap-y-2 border-t border-line-strong py-5 first:border-0 first:pt-0 lg:grid-cols-[15rem_1fr]">
      <div>
        <div className="flex items-baseline justify-between">
          <h3 className="text-[15px] font-bold">{label}</h3>
          <span className="mono-num text-[27px] font-semibold leading-none">{entry.value}</span>
        </div>
        <div className="mt-2 h-[6px] bg-canvas-mist">
          <div className="h-full" style={{ width: `${entry.value}%`, backgroundColor: color }} />
        </div>
      </div>
      <div>
        <p className="text-[14.5px] leading-[1.85] text-ink-muted">{entry.evidenceSummary}</p>
        <p className="mt-1 text-[13px] text-ink-faint">
          確からしさ {CONFIDENCE_LABEL_JA[entry.confidence]}・{formatDate(entry.lastUpdated)}
          {entry.sources.map((s) => (
            <span key={s.label}>・{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">{s.label}</a> : s.label}</span>
          ))}
        </p>
      </div>
    </div>
  );
}

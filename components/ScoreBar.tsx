import type { ScoreEntry } from "@/data/types";
import { CONFIDENCE_LABEL_JA } from "@/data/metrics";
import { formatDate } from "@/lib/site";

interface ScoreBarProps {
  label: string;
  entry: ScoreEntry;
  max?: number;
  description?: string;
}

function band(value: number): string {
  if (value >= 90) return "bg-accent";
  if (value >= 80) return "bg-accent/75";
  if (value >= 70) return "bg-accent/55";
  return "bg-accent/35";
}

const dotTone: Record<string, string> = {
  high: "bg-emerald-500",
  medium: "bg-amber-500",
  low: "bg-ink-faint/50",
};

/**
 * 横棒スコアバー。値に加えて、根拠の要約・信頼度・更新日を表示し、
 * 「編集部評価に見えすぎる」印象を抑える。
 */
export function ScoreBar({ label, entry, max = 100, description }: ScoreBarProps) {
  const pct = Math.max(0, Math.min(100, (entry.value / max) * 100));
  return (
    <div className="group">
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="truncate text-xs text-ink-muted" title={description ?? label}>
          {label}
        </span>
        <span className="flex items-center gap-1.5">
          <span
            className={`h-1.5 w-1.5 rounded-full ${dotTone[entry.confidence]}`}
            title={`信頼度: ${CONFIDENCE_LABEL_JA[entry.confidence]}`}
          />
          <span className="mono-num text-xs font-semibold text-ink">
            {entry.value}
          </span>
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-canvas-mist">
        <div
          className={`h-full rounded-full ${band(entry.value)}`}
          style={{ width: `${pct}%` }}
          role="meter"
          aria-valuenow={entry.value}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={label}
        />
      </div>
      <p className="mt-1.5 text-[11px] leading-relaxed text-ink-faint">
        {entry.evidenceSummary}
      </p>
      <p className="mt-0.5 text-[10px] text-ink-faint/80">
        信頼度 {CONFIDENCE_LABEL_JA[entry.confidence]} ・ 更新 {formatDate(entry.lastUpdated)}
        {entry.sources.length > 0 && (
          <> ・ 出典 {entry.sources.map((s) => s.label).join("、")}</>
        )}
      </p>
    </div>
  );
}

interface ScoreBarProps {
  label: string;
  value: number; // 0–100
  max?: number;
  description?: string;
}

function band(value: number): string {
  if (value >= 90) return "bg-accent";
  if (value >= 80) return "bg-accent/75";
  if (value >= 70) return "bg-accent/55";
  return "bg-accent/35";
}

/** 企業・モデル両方で使う横棒スコアバー。 */
export function ScoreBar({ label, value, max = 100, description }: ScoreBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="group">
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span
          className="truncate text-xs text-ink-muted"
          title={description ?? label}
        >
          {label}
        </span>
        <span className="mono-num text-xs font-semibold text-ink">{value}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-canvas-mist">
        <div
          className={`h-full rounded-full ${band(value)}`}
          style={{ width: `${pct}%` }}
          role="meter"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={label}
        />
      </div>
    </div>
  );
}

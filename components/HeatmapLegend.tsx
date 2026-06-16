// ヒートマップの色スケールと信頼度ドットの凡例。
const STOPS = [50, 65, 80, 90, 100];

function alpha(value: number): number {
  const t = Math.max(0, Math.min(1, (value - 50) / 50));
  return 0.06 + t * 0.85;
}

export function HeatmapLegend() {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-ink-faint">
      <div className="flex items-center gap-2">
        <span>スコア</span>
        <span className="flex overflow-hidden rounded border border-line">
          {STOPS.map((v) => (
            <span
              key={v}
              className="flex h-5 w-7 items-center justify-center"
              style={{ backgroundColor: `rgba(188,90,56,${alpha(v).toFixed(3)})` }}
            >
              <span
                className={`mono-num ${v >= 84 ? "text-paper" : "text-ink"}`}
              >
                {v}
              </span>
            </span>
          ))}
        </span>
        <span>低 → 高</span>
      </div>
      <div className="flex items-center gap-3">
        <span>信頼度</span>
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />高
        </span>
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />中
        </span>
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-ink-faint/50" />低
        </span>
      </div>
    </div>
  );
}

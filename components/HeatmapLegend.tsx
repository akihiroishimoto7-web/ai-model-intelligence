import { cellStyle } from "./ScoreHeatmap";

/** ヒートマップの濃淡の見本。 */
export function HeatmapLegend() {
  return (
    <div className="mt-3 flex items-center gap-2 text-[13px] text-ink-faint">
      低
      <span className="flex">
        {[60, 70, 80, 90, 98].map((v) => (
          <span key={v} style={cellStyle(v)} className={`mono-num grid h-6 w-9 place-items-center ${v >= 82 ? "text-paper" : "text-ink"}`}>{v}</span>
        ))}
      </span>
      高
    </div>
  );
}

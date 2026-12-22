import type { Confidence } from "@/data/types";
import { CONFIDENCE_LABEL_JA } from "@/data/metrics";

const FILL: Record<Confidence, number> = { high: 3, medium: 2, low: 1 };

/** 点数の確からしさ。三つの目盛りの塗りで示す。 */
export function ConfidenceBadge({ confidence }: { confidence: Confidence; prefix?: string; size?: "xs" | "sm" }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-[13px] text-ink-muted">
      <span aria-hidden className="flex gap-[3px]">
        {[1, 2, 3].map((i) => <span key={i} className={`h-[11px] w-[5px] ${i <= FILL[confidence] ? "bg-ink" : "bg-line"}`} />)}
      </span>
      {CONFIDENCE_LABEL_JA[confidence]}
    </span>
  );
}

import type { Confidence } from "@/data/types";
import { CONFIDENCE_LABEL } from "@/data/metrics";

const STYLES: Record<Confidence, string> = {
  // 抑えた配色。色で煽らず、塗りつぶしの濃淡で確からしさを示す。
  high: "border-emerald-200 bg-emerald-50 text-emerald-800",
  medium: "border-amber-200 bg-amber-50 text-amber-800",
  low: "border-line-strong bg-canvas-mist text-ink-faint",
};

interface Props {
  confidence: Confidence;
  /** ラベルの接頭辞（例: "Confidence"）。省略時はレベルのみ。 */
  prefix?: string;
  size?: "xs" | "sm";
}

function Indicator({ confidence }: { confidence: Confidence }) {
  if (confidence === "high") {
    return (
      <svg
        className="h-3 w-3 shrink-0"
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="6" cy="6" r="5.5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <path d="M3.5 6.2 5.2 7.8 8.5 4.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-70" />;
}

/** スコアの信頼度を示す小さなバッジ。 */
export function ConfidenceBadge({ confidence, prefix, size = "xs" }: Props) {
  const pad = size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-2 py-0.5 text-[10px]";
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border font-medium ${pad} ${STYLES[confidence]}`}
      title={`Confidence: ${CONFIDENCE_LABEL[confidence]}`}
    >
      <Indicator confidence={confidence} />
      {prefix ? `${prefix}: ` : ""}
      {CONFIDENCE_LABEL[confidence]}
    </span>
  );
}

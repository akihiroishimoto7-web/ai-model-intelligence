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

/** スコアの信頼度を示す小さなバッジ。 */
export function ConfidenceBadge({ confidence, prefix, size = "xs" }: Props) {
  const pad = size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-2 py-0.5 text-[10px]";
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border font-medium ${pad} ${STYLES[confidence]}`}
      title={`Confidence: ${CONFIDENCE_LABEL[confidence]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {prefix ? `${prefix}: ` : ""}
      {CONFIDENCE_LABEL[confidence]}
    </span>
  );
}

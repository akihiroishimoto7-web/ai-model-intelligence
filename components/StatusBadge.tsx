import type { ModelStatus, ModelStatusKind } from "@/data/types";

// 種別ごとの配色。煽らず、意味の違いだけを落ち着いた色差で示す。
const STYLES: Record<ModelStatusKind, string> = {
  suspended: "border-signal-neg/30 bg-signal-neg/10 text-signal-neg",
  preview: "border-accent/30 bg-accent-soft text-accent",
  new: "border-signal-pos/30 bg-signal-pos/10 text-signal-pos",
};

function Dot({ kind }: { kind: ModelStatusKind }) {
  if (kind === "suspended") {
    // 停止＝中断記号（斜線入りの円）
    return (
      <svg className="h-3 w-3 shrink-0" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <circle cx="6" cy="6" r="4.6" stroke="currentColor" strokeWidth="1.2" />
        <path d="M3 3 9 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  return <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-80" />;
}

interface Props {
  status: ModelStatus;
  size?: "xs" | "sm";
}

/** モデルの提供状態を示すバッジ（提供停止・予告・新着）。 */
export function StatusBadge({ status, size = "xs" }: Props) {
  const pad = size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-2 py-0.5 text-[10px]";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border font-medium ${pad} ${STYLES[status.kind]}`}
      title={status.note ?? status.label}
    >
      <Dot kind={status.kind} />
      {status.label}
    </span>
  );
}

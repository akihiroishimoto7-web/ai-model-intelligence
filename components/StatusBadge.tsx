import type { ModelStatus } from "@/data/types";

/** モデルの提供状態。枠や色は付けず、停止中だけ赤で知らせる。 */
export function StatusBadge({ status }: { status: ModelStatus; size?: "xs" | "sm" }) {
  return (
    <span title={status.note} className={`text-[13px] ${status.kind === "suspended" ? "font-bold text-signal-neg" : "text-ink-faint"}`}>
      {status.label}
    </span>
  );
}

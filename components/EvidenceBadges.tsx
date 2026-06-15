import type { EvidenceKey } from "@/data/types";
import { EVIDENCE_LABEL } from "@/data/metrics";

interface Props {
  evidence: EvidenceKey[];
}

/** 総合評価が依拠する根拠カテゴリーの小バッジ群。 */
export function EvidenceBadges({ evidence }: Props) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {evidence.map((key) => (
        <span
          key={key}
          className="rounded-md border border-line bg-canvas-mist px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-ink-faint"
        >
          {EVIDENCE_LABEL[key]}
        </span>
      ))}
    </div>
  );
}

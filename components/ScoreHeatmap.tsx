import Link from "next/link";
import type { Confidence } from "@/data/types";
import { CONFIDENCE_LABEL_JA } from "@/data/metrics";

export interface HeatCell {
  value: number;
  confidence?: Confidence;
}

export interface HeatRow {
  label: string;
  sublabel?: string;
  href?: string;
  cells: HeatCell[];
}

interface Props {
  /** 列見出し（短いラベル）。 */
  columns: string[];
  /** 列見出しの説明（title 属性）。 */
  columnTitles?: string[];
  rows: HeatRow[];
  /** 行頭列の見出し。 */
  rowHeader?: string;
}

// 値(0–100)を藍の濃淡に写す。研究ダッシュボード調で、煽らない。
export function cellStyle(value: number): React.CSSProperties {
  const t = Math.max(0, Math.min(1, (value - 55) / 45));
  return { backgroundColor: `color-mix(in oklab, #1D2B85 ${Math.round(4 + Math.pow(t, 1.7) * 92)}%, #FFFFFF)` };
}

function cellText(value: number): string {
  // 濃いセルは反転テキスト、薄いセルは通常テキスト。
  return value >= 82 ? "text-paper" : "text-ink";
}

/**
 * スコア行列を1枚で俯瞰するヒートマップ。
 * 行頭列は横スクロール時も固定（sticky）。
 */
export function ScoreHeatmap({ columns, columnTitles, rows, rowHeader = "" }: Props) {
  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-line bg-canvas-mist/60 text-left">
              <th className="sticky left-0 z-10 bg-canvas-mist px-4 py-3 font-medium text-ink-muted">
                {rowHeader}
              </th>
              {columns.map((c, i) => (
                <th
                  key={c}
                  title={columnTitles?.[i]}
                  className="px-2.5 py-3 text-center text-xs font-medium text-ink-faint"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-line/60 last:border-0">
                <th className="sticky left-0 z-10 whitespace-nowrap border-r border-line bg-paper px-4 py-2.5 text-left font-medium">
                  {row.href ? (
                    <Link
                      href={row.href}
                      className="text-ink hover:text-accent"
                    >
                      {row.label}
                    </Link>
                  ) : (
                    <span className="text-ink">{row.label}</span>
                  )}
                  {row.sublabel && (
                    <span className="block text-[12px] font-normal text-ink-faint">
                      {row.sublabel}
                    </span>
                  )}
                </th>
                {row.cells.map((cell, i) => (
                  <td
                    key={i}
                    style={cellStyle(cell.value)}
                    title={
                      cell.confidence
                        ? `${cell.value}（信頼度 ${CONFIDENCE_LABEL_JA[cell.confidence]}）`
                        : String(cell.value)
                    }
                    className="px-2.5 py-2.5 text-center"
                  >
                    <span
                      className={`mono-num text-[16px] font-semibold ${cellText(
                        cell.value
                      )}`}
                    >
                      {cell.value}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

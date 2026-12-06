import type { NewsItem, NewsCategory } from "@/data/types";
import { NEWS_CATEGORY_LABEL } from "@/data/news";
import Link from "next/link";
import { formatDate } from "@/lib/site";

function categoryTone(c: NewsCategory): string {
  switch (c) {
    case "model":
      return "bg-accent-soft text-accent";
    case "product":
      return "bg-emerald-50 text-signal-pos";
    case "research":
      return "bg-violet-50 text-violet-700";
    case "safety":
      return "bg-amber-50 text-signal-warn";
    case "market":
      return "bg-canvas-mist text-ink-muted";
    case "company":
      return "bg-slate2-soft text-slate2";
    default:
      return "bg-canvas-mist text-ink-muted";
  }
}

interface Props {
  items: NewsItem[];
  /** 件数の上限（省略時は全件）。 */
  limit?: number;
  /** true で日付・カテゴリーのみのコンパクト表示。 */
  compact?: boolean;
  /** 本文を数行で切り、更新ページへの「全文」リンクを付ける（トップ・各社/モデルページ用）。 */
  clamp?: boolean;
}

/** 更新履歴のタイムライン。トップ・更新ページ・各社/モデルページで共用。 */
export function UpdatesTimeline({ items, limit, compact, clamp }: Props) {
  const shown = limit ? items.slice(0, limit) : items;

  if (shown.length === 0) {
    return (
      <p className="text-sm text-ink-faint">
        この項目に紐づく更新履歴はまだありません。
      </p>
    );
  }

  return (
    <ol className="relative space-y-0">
      {shown.map((item, i) => (
        <li
          key={`${item.date}-${i}`}
          className="relative grid grid-cols-[auto_1fr] gap-x-5 pb-7 last:pb-0"
        >
          {/* timeline rail */}
          <div className="relative flex flex-col items-center">
            <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-accent bg-white" />
            {i < shown.length - 1 && (
              <span className="absolute top-4 h-full w-px bg-line" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <time className="mono-num text-xs text-ink-faint">
                {formatDate(item.date)}
              </time>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${categoryTone(
                  item.category
                )}`}
              >
                {NEWS_CATEGORY_LABEL[item.category]}
              </span>
            </div>
            <h3 className="mt-1.5 text-[15px] font-semibold leading-snug text-ink">
              {item.title}
            </h3>
            {!compact && (
              <p
                className={`mt-1.5 text-sm leading-relaxed text-ink-muted ${
                  clamp ? "line-clamp-4" : ""
                }`}
              >
                {item.summary}
              </p>
            )}
            {!compact && clamp && (
              <Link href="/updates" className="mt-1 inline-block text-xs text-accent hover:underline">
                全文を読む →
              </Link>
            )}
            {item.source && (
              <p className="mt-1 text-[11px] text-ink-faint">出典: {item.source}</p>
            )}
            {item.sourceLinks && item.sourceLinks.length > 0 && (
              <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px]">
                {item.sourceLinks.map((l) =>
                  l.url ? (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      {l.label} ↗
                    </a>
                  ) : (
                    <span key={l.label} className="text-ink-faint">
                      {l.label}
                    </span>
                  )
                )}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

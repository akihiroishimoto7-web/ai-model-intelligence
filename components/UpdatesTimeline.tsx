import Link from "next/link";
import type { NewsItem } from "@/data/types";
import { NEWS_CATEGORY_LABEL } from "@/data/news";

interface Props {
  items: NewsItem[];
  limit?: number;
  /** 本文を数行で切り、更新ページへのリンクを付ける（企業・モデルページ用）。 */
  clamp?: boolean;
  /** 見出しだけを並べ、押すと本文が開く（過去の月用）。 */
  fold?: boolean;
}

function Body({ item, clamp }: { item: NewsItem; clamp?: boolean }) {
  return (
    <>
      <p className={`mt-2 text-[15px] leading-[1.95] text-ink-muted ${clamp ? "line-clamp-3" : ""}`}>{item.summary}</p>
      {!clamp && (item.sourceLinks?.length ? (
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13.5px] text-ink-muted">
          {item.sourceLinks.map((l) => l.url
            ? <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="link">{l.label}</a>
            : <span key={l.label}>{l.label}</span>)}
        </p>
      ) : item.source && <p className="mt-3 text-[13.5px] text-ink-faint">出典：{item.source}</p>)}
    </>
  );
}

/** 動向の記録。左に日付、右に見出しと本文。 */
export function UpdatesTimeline({ items, limit, clamp, fold }: Props) {
  const shown = limit ? items.slice(0, limit) : items;
  if (shown.length === 0) return <p className="text-[15px] text-ink-faint">まだ記録がありません。</p>;
  const title = "text-[17px] font-bold leading-relaxed sm:text-[18px]";
  return (
    <ol>
      {shown.map((item, i) => (
        <li key={`${item.date}-${i}`} className={`grid gap-x-6 gap-y-1 border-t border-line-strong first:border-0 first:pt-0 sm:grid-cols-[6.5rem_1fr] ${fold ? "py-4" : "py-6"}`}>
          <p className="flex items-baseline gap-3 leading-snug sm:block">
            <time dateTime={item.date} className="mono-num text-[21px] font-semibold">{+item.date.slice(5, 7)}/{+item.date.slice(8)}</time>
            <span className="text-[13px] text-ink-faint sm:mt-1 sm:block">{NEWS_CATEGORY_LABEL[item.category]}</span>
          </p>
          <div className="min-w-0 max-w-[46em]">
            {fold ? (
              <details className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <h3 className={`${title} underline-offset-4 group-hover:underline`}>{item.title}</h3>
                  <span aria-hidden className="mt-1 text-[22px] leading-none text-ink-faint transition-transform group-open:rotate-45">＋</span>
                </summary>
                <Body item={item} />
              </details>
            ) : (
              <>
                <h3 className={title}>{item.title}</h3>
                <Body item={item} clamp={clamp} />
              </>
            )}
          </div>
        </li>
      ))}
      {clamp && <li className="border-t border-line-strong pt-5"><Link href="/updates" className="link text-[15px]">全文と、ほかの記録を読む</Link></li>}
    </ol>
  );
}

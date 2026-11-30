"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * スマホ幅で図が縮みすぎて文字が読めなくなるのを防ぐ入れ物。
 * 画面が狭いときだけ図に最小幅を与えて横スクロールにし、sm 以上では従来どおり全幅で縮小表示する。
 * 中身（SVG とツールチップ）は内側の relative な箱に入るので、% 指定のツールチップ位置は崩れない。
 */
export function ChartScroller({
  minWidth,
  center = false,
  children,
}: {
  /** スマホ幅での図の最小幅（px）。 */
  minWidth: number;
  /** 初期表示で横方向の中央にスクロールしておく（放射状の図向け）。 */
  center?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !center) return;
    const overflow = el.scrollWidth - el.clientWidth;
    if (overflow > 0) el.scrollLeft = overflow / 2;
  }, [center]);

  return (
    <div>
      <div ref={ref} className="-mx-4 overflow-x-auto overscroll-x-contain px-4 sm:mx-0 sm:overflow-visible sm:px-0">
        <div
          className="relative min-w-[var(--chart-mw)] sm:min-w-0"
          style={{ "--chart-mw": `${minWidth}px` } as CSSProperties}
        >
          {children}
        </div>
      </div>
      <p className="mt-1.5 text-center text-[11px] text-ink-faint sm:hidden" aria-hidden="true">
        ← 横にスクロールできます →
      </p>
    </div>
  );
}

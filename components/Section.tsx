import type { ReactNode } from "react";

/** 企業・モデルページの節。左に見出し、右に本文。狭い画面では縦に積む。 */
export function Section({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-5 border-t border-ink pt-5 md:grid-cols-[13rem_minmax(0,1fr)]">
      <div>
        <h2 className="text-[19px] font-bold">{title}</h2>
        {note && <p className="mt-2 text-[13px] leading-relaxed text-ink-faint">{note}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

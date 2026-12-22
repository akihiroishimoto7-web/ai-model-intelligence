import type { ReactNode } from "react";
import { companyBand } from "@/lib/colors";

/** 企業・モデルページの冒頭。その企業の色で面を塗り、名前と総合点を大きく置く。 */
export function ProfileBand({ companySlug, crumb, title, sub, score, facts }: {
  companySlug: string; crumb: ReactNode; title: string; sub: string; score: number; facts: [string, ReactNode][];
}) {
  return (
    <header className="on-dark text-white" style={{ backgroundColor: companyBand(companySlug) }}>
      <div className="wrap pb-10 pt-6 sm:pb-14 sm:pt-8">
        <nav className="text-[14px] text-white/80 [&_a:hover]:text-white [&_a]:underline [&_a]:decoration-white/40 [&_a]:underline-offset-4">{crumb}</nav>
        <div className="mt-10 flex items-end justify-between gap-6 sm:mt-16">
          <div className="min-w-0">
            <h1 className="text-[clamp(2.1rem,7vw,5rem)] font-black leading-[1.1] tracking-tight">{title}</h1>
            <p className="mt-4 max-w-[36em] text-[16px] leading-relaxed text-white/90 sm:text-[18px]">{sub}</p>
          </div>
          <p className="shrink-0 text-right">
            <span className="block text-[13px] text-white/80">総合</span>
            <span className="block font-num text-[clamp(4.5rem,15vw,10rem)] font-semibold leading-[0.82] tracking-tight">{score}</span>
          </p>
        </div>
        <dl className="mt-10 grid gap-x-10 gap-y-3 border-t border-white/35 pt-5 text-[14px] leading-relaxed sm:grid-cols-3">
          {facts.map(([k, v]) => <div key={k}><dt className="text-white/75">{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </header>
  );
}

/** 良い点と気になる点の対比。色ではなく見出しで分ける。 */
export function ProsCons({ pros, cons, labels }: { pros: string[]; cons: string[]; labels: [string, string] }) {
  return (
    <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
      {[pros, cons].map((list, k) => (
        <div key={labels[k]}>
          <h3 className="text-[16px] font-bold">{labels[k]}</h3>
          <ul className="mt-2">
            {list.map((t) => <li key={t} className="border-t border-line-strong py-3 text-[15px] leading-[1.9] text-ink-muted">{t}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

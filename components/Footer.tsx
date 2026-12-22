import Link from "next/link";
import { companies } from "@/data/companies";

export function Footer() {
  return (
    <footer className="on-dark mt-24 bg-night text-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-[17px] font-black">AI Model Intelligence</p>
          <p className="mt-3 max-w-[34em] text-[14px] leading-relaxed text-night-muted">
            主要なAI企業とそのモデルを、同じ場所から見つづける記録です。点数は編集部の推定で、各社の公式の数値ではありません。
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-x-8 gap-y-1.5 text-[14px] text-night-muted">
          {companies.map((c) => (
            <Link key={c.slug} href={`/companies/${c.slug}`} className="hover:text-white">{c.shortName}</Link>
          ))}
          <Link href="/methodology" className="hover:text-white">採点のしかた</Link>
        </nav>
      </div>
    </footer>
  );
}

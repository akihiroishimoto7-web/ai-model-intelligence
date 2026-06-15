import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas-mist">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-ink-faint sm:flex-row sm:items-start sm:justify-between sm:px-8">
        <div className="space-y-1.5">
          <p className="font-semibold text-ink">AI Model Intelligence</p>
          <p className="max-w-md text-xs leading-relaxed">
            主要AI企業と基盤モデルの競争状況を定点観測する、独立した編集ダッシュボードです。
            掲載スコアは編集部による推定値であり、各社の公式数値ではありません。
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
          <Link href="/" className="transition-colors hover:text-ink">
            概要
          </Link>
          <Link href="/updates" className="transition-colors hover:text-ink">
            更新
          </Link>
          <Link href="/benchmarks" className="transition-colors hover:text-ink">
            ベンチマーク
          </Link>
          <Link href="/methodology" className="transition-colors hover:text-ink">
            評価手法
          </Link>
        </nav>
      </div>
    </footer>
  );
}

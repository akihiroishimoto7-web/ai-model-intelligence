import Link from "next/link";

const nav = [
  { href: "/", label: "概要" },
  { href: "/updates", label: "更新" },
  { href: "/benchmarks", label: "ベンチマーク" },
  { href: "/methodology", label: "評価手法" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-ink text-[10px] font-bold text-white">
            AI
          </span>
          {/* 文字ロゴは狭い画面では隠し、ナビ用の幅を確保する */}
          <span className="hidden text-[15px] font-semibold tracking-tightish text-ink min-[420px]:inline">
            AI Model Intelligence
          </span>
        </Link>
        <nav className="flex items-center gap-0.5 text-[13px] sm:gap-1 sm:text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-ink-muted transition-colors hover:bg-canvas-mist hover:text-ink sm:px-3.5"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

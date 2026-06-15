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
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-ink text-[10px] font-bold text-white">
            AI
          </span>
          <span className="text-[15px] font-semibold tracking-tightish text-ink">
            AI Model Intelligence
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-ink-muted transition-colors hover:bg-canvas-mist hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

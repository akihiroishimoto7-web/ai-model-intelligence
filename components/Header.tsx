"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/benchmarks", label: "比較" },
  { href: "/updates", label: "動向" },
  { href: "/methodology", label: "採点のしかた" },
];

export function Header() {
  const pathname = usePathname() ?? "/";
  return (
    <header className="sticky top-0 z-30 bg-canvas">
      <div className="wrap flex h-14 items-center justify-between gap-4">
        <Link href="/" className="text-[15px] font-black leading-none tracking-tight sm:text-[17px]">
          AI Model <span className="max-[380px]:hidden">Intelligence</span>
        </Link>
        <nav className="flex gap-4 text-[14px] sm:gap-7 sm:text-[15px]">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap border-b-2 py-1 leading-none transition-colors ${active ? "border-ink font-bold" : "border-transparent text-ink-muted hover:text-ink"}`}>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

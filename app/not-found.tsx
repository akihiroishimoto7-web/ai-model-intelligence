import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <p className="label-eyebrow">404</p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tightish text-ink">
        ページが見つかりません
      </h1>
      <p className="mt-3 max-w-sm text-sm text-ink-muted">
        お探しの企業またはモデルは、現在のデータセットに含まれていません。
      </p>
      <Link
        href="/"
        className="mt-7 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent-dim"
      >
        概要に戻る
      </Link>
    </div>
  );
}

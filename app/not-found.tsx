import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-28">
      <h1 className="text-[clamp(1.9rem,5vw,3rem)] font-black">このページは見つかりませんでした</h1>
      <p className="mt-4 text-[16px] text-ink-muted">住所が変わったか、まだ追いかけていない企業かもしれません。</p>
      <p className="mt-8"><Link href="/" className="link text-[16px] font-bold">9社の現在地へ</Link></p>
    </div>
  );
}

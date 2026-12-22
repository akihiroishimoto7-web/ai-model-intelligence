import type { ReactNode } from "react";

/** 節のまとまり。以前は出現アニメーションを担っていたが、内容を隠さない方針に改めた。 */
export function Reveal({ children, as: Tag = "div", className }: { children: ReactNode; as?: "div" | "section"; className?: string; delay?: number }) {
  return <Tag className={className}>{children}</Tag>;
}

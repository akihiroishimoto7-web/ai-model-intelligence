import type { ReactNode } from "react";
import { Section } from "./Section";

/** 採点方法のページで使う、読み物の節。 */
export function MethodologySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Section title={title}>
      <div className="max-w-[44em] space-y-4 text-[15.5px] leading-[2] text-ink-muted">{children}</div>
    </Section>
  );
}

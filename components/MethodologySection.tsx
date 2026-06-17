import { Reveal } from "./Reveal";

interface Props {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}

/** Reusable titled block for the methodology page and long-form sections. */
export function MethodologySection({ title, eyebrow, children }: Props) {
  return (
    <Reveal as="section" className="panel p-6 sm:p-8">
      {eyebrow && <p className="label-eyebrow mb-2">{eyebrow}</p>}
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-muted">
        {children}
      </div>
    </Reveal>
  );
}

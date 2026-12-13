import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  titleClass?: string;
  emoji?: string;
  lede?: string;
  hint?: string;
  children: ReactNode;
};

export function Section({
  id,
  title,
  titleClass = "text-trip",
  emoji,
  lede,
  hint,
  children,
}: SectionProps) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-6 py-12">
      <h2 className="font-display text-3xl sm:text-4xl">
        {emoji && (
          <span aria-hidden className="mr-2">
            {emoji}
          </span>
        )}
        <span className={titleClass}>{title}</span>
      </h2>
      {lede && <p className="mt-3 max-w-xl text-muted-foreground">{lede}</p>}
      {hint && <p className="mt-1 max-w-xl text-xs text-muted-foreground/70">{hint}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils/cn";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  children?: ReactNode;
  className?: string;
};

export function PageHero({ eyebrow, title, description, children, className }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-white to-[var(--surface-muted)] py-14 sm:py-20",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-[var(--brand-accent-soft)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-[var(--evo-green)]/10 blur-3xl"
      />
      <Container>
        <div className="flex max-w-3xl flex-col gap-4">
          {eyebrow ? (
            <p className="inline-flex w-fit items-center rounded-full border border-[var(--brand-accent)]/20 bg-[var(--brand-accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--brand-accent-hover)]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
            {title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">{description}</p>
          {children}
        </div>
      </Container>
    </section>
  );
}

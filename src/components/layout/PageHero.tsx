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
        "relative overflow-hidden border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-18",
        className,
      )}
    >
      <div className="receipt-edge absolute inset-x-0 top-0" aria-hidden />
      <Container>
        <div className="flex max-w-3xl flex-col gap-4">
          {eyebrow ? (
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-ink-accent">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-display text-balance text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
            {title}
          </h1>
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
            {description}
          </p>
          {children}
        </div>
      </Container>
    </section>
  );
}

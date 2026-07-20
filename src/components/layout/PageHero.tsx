import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils/cn";

type PageHeroProps = {
  /** Optional plain label — not a tracked uppercase kicker */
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
        "relative border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-18",
        className,
      )}
    >
      <Container>
        <div className="flex max-w-3xl flex-col gap-4">
          {eyebrow ? (
            <p className="hero-enter text-sm text-[var(--ink-soft)]">{eyebrow}</p>
          ) : null}
          <h1 className="hero-enter hero-enter-d1 font-display text-balance text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
            {title}
          </h1>
          <p className="hero-enter hero-enter-d2 max-w-2xl text-pretty text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
            {description}
          </p>
          {children ? <div className="hero-enter hero-enter-d3">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}

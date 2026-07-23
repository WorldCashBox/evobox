import Link from "next/link";
import { solutions } from "@/data/solutions";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export function HomeSolutionsSection() {
  return (
    <Section id={homeAnchors.solutions} className="bg-[var(--paper)]">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-[var(--ink-soft)]">Решения</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              Под вашу отрасль
            </h2>
          </div>
          <Link
            href="/solutions"
            className="min-h-11 inline-flex items-center text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
          >
            Все решения
          </Link>
        </div>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {solutions.slice(0, 8).map((s) => (
            <li key={s.slug}>
              <Link
                href={`/solutions/${s.slug}`}
                className="card-lift group flex h-full flex-col bg-[var(--paper)] p-5 transition-colors hover:bg-[var(--paper-muted)]"
              >
                <h3 className="font-display font-bold text-[var(--ink)] group-hover:text-ink-accent">
                  {s.shortTitle}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {s.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

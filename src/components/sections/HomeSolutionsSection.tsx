import Link from "next/link";
import { solutions } from "@/data/solutions";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export function HomeSolutionsSection() {
  return (
    <Section id={homeAnchors.solutions} className="bg-white">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand-accent)]">Решения</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Под вашу отрасль
            </h2>
          </div>
          <Link href="/solutions" className="text-sm font-semibold text-[var(--brand-accent)] hover:underline">
            Все решения →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.slice(0, 6).map((s) => (
            <Link
              key={s.slug}
              href={`/solutions/${s.slug}`}
              className="rounded-2xl border border-slate-200 p-5 transition hover:border-[var(--brand-accent)]/40 hover:shadow-sm"
            >
              <h3 className="font-bold text-slate-900">{s.shortTitle}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">{s.description}</p>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

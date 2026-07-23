import Link from "next/link";
import { getActivePromotions } from "@/lib/promotions";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export async function HomePromosSection() {
  const promos = (await getActivePromotions()).slice(0, 3);

  return (
    <Section id={homeAnchors.promos} className="bg-[var(--paper)]">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-[var(--ink-soft)]">Акции</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              Что выгодно сейчас
            </h2>
          </div>
          <Link
            href="/promotions"
            className="min-h-11 inline-flex items-center text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
          >
            Все акции
          </Link>
        </div>
        {promos.length > 0 ? (
          <ul className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
            {promos.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/promotions/${p.slug}`}
                  className="card-lift group flex h-full flex-col bg-[var(--paper)] p-5 transition-colors hover:bg-[var(--paper-muted)] sm:p-6"
                >
                  <p className="text-sm text-[var(--ink-soft)]">{p.badge ?? "Акция"}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-[var(--ink)] group-hover:text-ink-accent">
                    {p.shortTitle}
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm text-[var(--ink-soft)]">{p.description}</p>
                  {p.priceHint ? (
                    <p className="mt-3 text-sm font-bold text-ink-accent">{p.priceHint}</p>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </Section>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getActivePromotions } from "@/lib/promotions";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export async function HomePromosSection() {
  const promos = (await getActivePromotions()).slice(0, 3);

  return (
    <Section id={homeAnchors.promos} className="bg-white">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand-accent)]">Акции</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Что выгодно сейчас
            </h2>
          </div>
          <Link
            href="/promotions"
            className="inline-flex items-center text-sm font-semibold text-[var(--brand-accent)] hover:underline"
          >
            Все акции
            <ArrowRight className="ml-1 size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {promos.map((p) => (
            <Link
              key={p.slug}
              href={`/promotions/${p.slug}`}
              className="rounded-2xl border border-slate-200 bg-[var(--surface-muted)] p-5 transition hover:border-[var(--brand-accent)]/40 hover:bg-white hover:shadow-md"
            >
              {p.badge ? (
                <span className="text-xs font-semibold uppercase tracking-wide text-[var(--brand-accent)]">
                  {p.badge}
                </span>
              ) : null}
              <h3 className="mt-2 text-lg font-bold text-slate-900">{p.shortTitle}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-slate-600">{p.description}</p>
              {p.priceHint ? (
                <p className="mt-3 text-sm font-bold text-[var(--brand-accent)]">{p.priceHint}</p>
              ) : null}
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

import { notFound } from "next/navigation";
import { getOfferBySlug, offers } from "@/data/offers";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/layout/Container";
import { LeadForm } from "@/components/ui/LeadForm";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return offers.map((o) => ({ slug: o.slug }));
}

export function generateMetadata({ params }: Props) {
  const offer = getOfferBySlug(params.slug);
  if (!offer) return {};
  return buildMetadata({
    title: `${offer.title} — Эвобокс`,
    description: offer.description,
    path: `/offers/${offer.slug}`,
  });
}

export default function OfferDetailPage({ params }: Props) {
  const offer = getOfferBySlug(params.slug);
  if (!offer) notFound();

  return (
    <>
      <PageHero eyebrow="Предложение" title={offer.title} description={offer.description} />
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div className="space-y-8">
            <div className="max-w-prose space-y-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
              {offer.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="space-y-2.5">
              {offer.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--mint)]" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-7 lg:sticky lg:top-24 lg:self-start">
            <LeadForm formType="consultation" title="Получить условия" submitLabel="Отправить" />
          </div>
        </Container>
      </section>
      <CtaBand title="Готовы обсудить детали?" description="Оставьте заявку — перезвоним и уточним условия." />
    </>
  );
}

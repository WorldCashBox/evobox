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
    title: `${offer.title} — EVOBOX`,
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
      <section className="py-14 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            {offer.body.map((p) => (
              <p key={p} className="text-sm leading-relaxed text-slate-700 sm:text-base">
                {p}
              </p>
            ))}
            <ul className="space-y-2">
              {offer.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-slate-800">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[var(--brand-accent)]" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <LeadForm formType="consultation" title="Получить условия" submitLabel="Отправить" />
          </div>
        </Container>
      </section>
      <CtaBand title="Готовы обсудить детали?" description="Оставьте заявку — перезвоним и уточним условия." />
    </>
  );
}

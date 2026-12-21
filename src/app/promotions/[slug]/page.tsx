import { notFound } from "next/navigation";
import { getActivePromotions, getPromotionBySlug } from "@/lib/promotions";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/layout/Container";
import { LeadForm } from "@/components/ui/LeadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/data/site";
import { baseUrl } from "@/lib/seo";

type Props = { params: { slug: string } };

export const revalidate = 300;

export async function generateStaticParams() {
  const items = await getActivePromotions();
  return items.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const promo = await getPromotionBySlug(params.slug);
  if (!promo) return {};
  return buildMetadata({
    title: `${promo.title} — акция Эвобокс`,
    description: promo.description,
    path: `/promotions/${promo.slug}`,
  });
}

export default async function PromotionDetailPage({ params }: Props) {
  const promo = await getPromotionBySlug(params.slug);
  if (!promo || !promo.active) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: promo.title,
    description: promo.description,
    url: `${baseUrl}/promotions/${promo.slug}`,
    seller: { "@type": "Organization", name: siteConfig.siteName },
    availability: "https://schema.org/InStock",
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero eyebrow={promo.badge ?? "Акция"} title={promo.title} description={promo.description} />
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div className="space-y-8">
            <div className="max-w-prose space-y-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
              {promo.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {promo.conditions.length > 0 ? (
              <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper-muted)] p-5 sm:p-6">
                <p className="font-display text-sm font-semibold text-[var(--ink)]">Условия</p>
                <ul className="mt-3 space-y-2">
                  {promo.conditions.map((c) => (
                    <li key={c} className="flex gap-2.5 text-sm text-[var(--ink-soft)]">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-[var(--mint)]" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-7 lg:sticky lg:top-24 lg:self-start">
            <LeadForm formType="consultation" title={promo.ctaLabel} submitLabel="Отправить заявку" />
          </div>
        </Container>
      </section>
      <CtaBand title="Остались вопросы по акции?" description="Спросите Эву или оставьте заявку менеджеру." />
    </>
  );
}

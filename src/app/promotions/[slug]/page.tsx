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
    title: `${promo.title} — акция EVOBOX`,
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
      <section className="py-14 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            {promo.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {promo.conditions.length > 0 ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
                <p className="text-sm font-semibold text-amber-900">Условия</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-950/80">
                  {promo.conditions.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <LeadForm formType="consultation" title={promo.ctaLabel} submitLabel="Отправить заявку" />
          </div>
        </Container>
      </section>
      <CtaBand title="Остались вопросы по акции?" description="Спросите Эву или оставьте заявку менеджеру." />
    </>
  );
}

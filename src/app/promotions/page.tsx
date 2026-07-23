import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getActivePromotions } from "@/lib/promotions";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";

export const revalidate = 300;

export const metadata = buildMetadata({
  title: "Акции на кассы Эвотор во Владивостоке",
  description:
    "Актуальные акции EVOBOX на смарт-терминалы Эвотор, ФН и бонусы Маркета. Условия подтвердим на день заявки.",
  path: "/promotions",
  keywords: ["акции Эвотор", "купить кассу со скидкой", "ФН акция", "EVOBOX Владивосток"],
});

export default async function PromotionsPage() {
  const items = await getActivePromotions();

  return (
    <>
      <PageHero
        eyebrow="Акции"
        title="Акции и спецпредложения Эвотор"
        description="Действующие кампании для старта и обновления кассового парка. Условия подтверждаем по актуальному прайсу Эвотор на день заявки."
      />
      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {items.map((p, i) => (
              <Reveal key={p.slug} as="article" delay={i * 60} className="card-lift flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[var(--brand-accent)]/40 hover:shadow-md">
                {p.badge ? (
                  <span className="w-fit rounded-full bg-[var(--brand-accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--brand-accent-hover)]">
                    {p.badge}
                  </span>
                ) : null}
                <h2 className="mt-3 text-xl font-bold text-slate-900">{p.shortTitle}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.description}</p>
                {p.priceHint ? (
                  <p className="mt-4 text-base font-bold text-[var(--brand-accent)]">{p.priceHint}</p>
                ) : null}
                <Button asChild className="mt-6 w-full">
                  <Link href={`/promotions/${p.slug}`}>
                    Подробнее
                    <ArrowRight className="ml-2 size-4" aria-hidden />
                  </Link>
                </Button>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand
        title="Нужна актуальная цена по акции?"
        description="Оставьте заявку — менеджер подтвердит условия акции и подберёт комплект под вашу точку."
      />
    </>
  );
}

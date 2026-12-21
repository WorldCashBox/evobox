import Link from "next/link";
import { getActivePromotions } from "@/lib/promotions";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

export const revalidate = 300;

export const metadata = buildMetadata({
  title: "Акции на кассы Эвотор во Владивостоке",
  description:
    "Актуальные акции Эвобокс на смарт-терминалы Эвотор, ФН и бонусы Маркета. Условия подтвердим на день заявки.",
  path: "/promotions",
  keywords: ["акции Эвотор", "купить кассу со скидкой", "ФН акция", "Эвобокс Владивосток"],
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
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
        <Container>
          {items.length > 0 ? (
            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p, i) => (
                <Reveal key={p.slug} as="li" delay={Math.min(i, 6) * 40}>
                  <Link
                    href={`/promotions/${p.slug}`}
                    className="card-lift group flex h-full flex-col bg-[var(--paper)] p-6 transition-colors hover:bg-[var(--paper-muted)] sm:p-7"
                  >
                    {p.badge ? (
                      <p className="text-sm font-medium text-[var(--signal)]">{p.badge}</p>
                    ) : (
                      <p className="text-sm text-[var(--ink-soft)]">Акция</p>
                    )}
                    <h2 className="mt-2 font-display text-xl font-bold text-[var(--ink)] group-hover:text-ink-accent">
                      {p.shortTitle}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                      {p.description}
                    </p>
                    {p.priceHint ? (
                      <p className="mt-4 font-display text-base font-bold text-ink-accent">{p.priceHint}</p>
                    ) : null}
                    <span className="mt-5 text-sm font-semibold text-ink-accent opacity-0 transition-opacity group-hover:opacity-100">
                      Подробнее
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          ) : (
            <p className="text-center text-[var(--ink-soft)]">
              Сейчас нет активных акций — уточните условия у менеджера.
            </p>
          )}
        </Container>
      </section>
      <CtaBand
        title="Нужна актуальная цена по акции?"
        description="Оставьте заявку — менеджер подтвердит условия акции и подберёт комплект под вашу точку."
      />
    </>
  );
}

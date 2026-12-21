import Link from "next/link";
import { intentPath, seoIntents } from "@/data/seo-intents";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdGraph } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";

export const metadata = buildMetadata({
  title: "Купить кассу Эвотор — подбор по задаче",
  description:
    "Подбор кассы Эвотор: магазин, кафе, ИП, ФН, регистрация ККТ, маркировка и техподдержка. Эвобокс, Владивосток и удалённый запуск по России.",
  path: "/kupit",
  keywords: [
    "купить кассу Эвотор",
    "купить онлайн-кассу",
    "касса для магазина",
    "касса для кафе",
    "регистрация ККТ",
    "замена ФН",
  ],
});

export default function IntentsPage() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          breadcrumbJsonLd([
            { name: "Главная", path: "/" },
            { name: "Купить кассу", path: "/kupit" },
          ]),
        ])}
      />
      <PageHero
        eyebrow="Подбор"
        title="Купить кассу Эвотор под задачу"
        description="Цены моделей — в каталоге. Здесь — зачем точка берёт кассу: магазин, кафе, ИП, маркировка, ФН или поддержка уже стоящего Эвотора."
      >
        <Link
          href="/catalog"
          className="text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
        >
          Открыть каталог
        </Link>
      </PageHero>
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
        <Container>
          <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
            {seoIntents.map((intent) => (
              <li key={intent.slug} className="bg-[var(--paper)] p-6">
                <p className="text-xs font-medium text-[var(--ink-soft)]">{intent.eyebrow}</p>
                <Link
                  href={intentPath(intent.slug)}
                  className="mt-2 block font-display text-lg font-bold text-[var(--ink)] hover:text-ink-accent"
                >
                  {intent.h1}
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {intent.description}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}

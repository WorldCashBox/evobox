import Link from "next/link";
import { cities, citiesGrouped } from "@/data/geo";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, jsonLdGraph } from "@/lib/schema";
import { baseUrl } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { CityIndex } from "@/components/seo/CityIndex";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";

export const metadata = buildMetadata({
  title: "Кассы Эвотор по городам России",
  description:
    "Купить кассу Эвотор во Владивостоке и других городах: доставка, ФН, регистрация ККТ и удалённый запуск. Офис Эвобокс во Владивостоке.",
  path: "/kassy-evotor",
  keywords: [
    "купить кассу Эвотор",
    "касса Эвотор во Владивостоке",
    "Эвотор по городам",
    "онлайн-касса доставка",
    "Эвобокс",
  ],
});

export default function CitiesPage() {
  const groups = citiesGrouped();
  const origin = baseUrl.replace(/\/$/, "");

  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          breadcrumbJsonLd([
            { name: "Главная", path: "/" },
            { name: "Города", path: "/kassy-evotor" },
          ]),
          {
            "@type": "CollectionPage",
            name: "Кассы Эвотор по городам",
            url: `${origin}/kassy-evotor`,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: cities.length,
              itemListElement: cities.map((city, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: `Касса Эвотор ${city.inCity}`,
                url: `${origin}/kassy-evotor/${city.slug}`,
              })),
            },
          },
        ])}
      />
      <PageHero
        eyebrow="Города"
        title="Купить кассу Эвотор в вашем городе"
        description={`Офис во Владивостоке, по Приморскому краю приезжаем на точку. В других городах — доставка и удалённый запуск: регистрация ККТ, настройка и поддержка. В списке ${cities.length} городов. Если вашего нет, всё равно оставьте заявку.`}
      >
        <Link
          href="/kupit/kassu-evotor"
          className="text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
        >
          Как устроена покупка кассы
        </Link>
      </PageHero>
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
        <Container>
          <CityIndex groups={groups} />
        </Container>
      </section>
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { formatProductPrice, getProductBySlug } from "@/data/products";
import { cities, cityPath, getCity, relatedCities } from "@/data/geo";
import { cityDescription, cityFaq, cityParagraphs, cityProfile, cityServiceLinks, citySteps, cityTitle } from "@/lib/city-seo";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbJsonLd,
  cityServiceJsonLd,
  faqJsonLd,
  jsonLdGraph,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { CtaBand } from "@/components/layout/CtaBand";
import { LeadForm } from "@/components/ui/LeadForm";

type PageProps = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export function generateMetadata({ params }: PageProps) {
  const city = getCity(params.slug);
  if (!city) return {};
  return buildMetadata({
    title: cityTitle(city),
    description: cityDescription(city),
    path: cityPath(city.slug),
    keywords: [
      `купить кассу Эвотор ${city.inCity}`,
      `Эвотор ${city.name}`,
      `онлайн-касса ${city.name}`,
      `смарт-терминал ${city.name}`,
      `регистрация ККТ ${city.name}`,
      `замена ФН ${city.name}`,
    ],
  });
}

export default function CityCashPage({ params }: PageProps) {
  const city = getCity(params.slug);
  if (!city) notFound();

  const profile = cityProfile(city);
  const paragraphs = cityParagraphs(city);
  const steps = citySteps(city);
  const faq = cityFaq(city);
  const nearby = relatedCities(city);
  const products = profile.productSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((item) => item !== undefined);

  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          breadcrumbJsonLd([
            { name: "Главная", path: "/" },
            { name: "Города", path: "/kassy-evotor" },
            { name: city.name, path: cityPath(city.slug) },
          ]),
          faqJsonLd(faq),
          cityServiceJsonLd(city),
        ])}
      />
      <div className="border-b border-[var(--line)] bg-[var(--paper)]">
        <Container className="py-3">
          <nav aria-label="Хлебные крошки" className="text-sm text-[var(--ink-soft)]">
            <Link href="/" className="hover:text-ink-accent">
              Главная
            </Link>
            <span aria-hidden className="px-2">
              /
            </span>
            <Link href="/kassy-evotor" className="hover:text-ink-accent">
              Города
            </Link>
            <span aria-hidden className="px-2">
              /
            </span>
            <span className="text-[var(--ink)]">{city.name}</span>
          </nav>
        </Container>
      </div>
      <PageHero
        eyebrow={`${city.region} · кассы Эвотор`}
        title={`Купить кассу Эвотор ${city.inCity}`}
        description={paragraphs[0]}
      />

      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-16">
            <div>
              <div className="space-y-4 text-base leading-relaxed text-[var(--ink-soft)]">
                {paragraphs.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <h2 className="mt-12 font-display text-xl font-bold tracking-tight text-[var(--ink)]">
                Как проходит запуск {city.inCity}
              </h2>
              <ol className="mt-5 space-y-3">
                {steps.map((step, index) => (
                  <li key={step} className="flex gap-3 text-sm leading-relaxed text-[var(--ink)]">
                    <span className="font-display text-sm font-bold text-[var(--signal)]">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>

              <h2 className="mt-12 font-display text-xl font-bold tracking-tight text-[var(--ink)]">
                {profile.heading}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {profile.solutionLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <LeadForm
              formType="equipment"
              title={`Заявка ${city.inCity}`}
              submitLabel="Подобрать кассу"
              productName={`Касса Эвотор — ${city.name}`}
              sourcePage={cityPath(city.slug)}
              defaultCity={city.name}
            />
          </div>
        </Container>
      </section>

      {products.length > 0 ? (
        <section className="border-b border-[var(--line)] bg-[var(--paper-muted)] py-14 sm:py-16">
          <Container>
            <h2 className="font-display text-xl font-bold tracking-tight text-[var(--ink)]">
              Модели, с которых обычно начинаем
            </h2>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
              {products.map((product) => (
                <li key={product.slug} className="bg-[var(--paper)] p-6">
                  <Link
                    href={`/catalog/${product.slug}`}
                    className="font-display text-lg font-bold text-[var(--ink)] hover:text-ink-accent"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {product.shortDescription}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-[var(--ink)]">
                    {formatProductPrice(product)}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-16">
        <Container>
          <h2 className="font-display text-xl font-bold tracking-tight text-[var(--ink)]">
            Услуги вместе с кассой
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {cityServiceLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-10 items-center rounded-full border border-[var(--line)] px-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--signal)] hover:text-ink-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-14 font-display text-xl font-bold tracking-tight text-[var(--ink)]">
            Вопросы про кассу {city.inCity}
          </h2>
          <div className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {faq.map((item) => (
              <details key={item.question} className="group py-4">
                <summary className="cursor-pointer list-none font-medium text-[var(--ink)] [&::-webkit-details-marker]:hidden">
                  {item.question}
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--ink-soft)]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>

          {nearby.length > 0 ? (
            <>
              <h2 className="mt-14 font-display text-xl font-bold tracking-tight text-[var(--ink)]">
                Города рядом
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {nearby.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={cityPath(item.slug)}
                      className="inline-flex min-h-10 items-center rounded-full border border-[var(--line)] px-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--signal)] hover:text-ink-accent"
                    >
                      Касса Эвотор {item.inCity}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </Container>
      </section>

      <CtaBand
        title={`Нужна касса ${city.inCity}?`}
        description="Напишите формат точки. Подберём Эвотор, ФН и способ запуска — в офисе, с выездом по Приморью или удалённо."
      />
    </>
  );
}

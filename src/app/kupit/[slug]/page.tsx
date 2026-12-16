import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredCities, cityPath } from "@/data/geo";
import { getSeoIntent, intentPath, seoIntents } from "@/data/seo-intents";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  intentServiceJsonLd,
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
  return seoIntents.map((intent) => ({ slug: intent.slug }));
}

export function generateMetadata({ params }: PageProps) {
  const intent = getSeoIntent(params.slug);
  if (!intent) return {};
  return buildMetadata({
    title: intent.title,
    description: intent.description,
    path: intentPath(intent.slug),
    keywords: intent.keywords,
  });
}

export default function IntentPage({ params }: PageProps) {
  const intent = getSeoIntent(params.slug);
  if (!intent) notFound();

  const related = intent.related
    .map((slug) => getSeoIntent(slug))
    .filter((item) => item !== undefined);

  return (
    <>
      <JsonLd
        data={jsonLdGraph([
          breadcrumbJsonLd([
            { name: "Главная", path: "/" },
            { name: "Купить кассу", path: "/kupit" },
            { name: intent.h1, path: intentPath(intent.slug) },
          ]),
          faqJsonLd(intent.faq),
          intentServiceJsonLd(intent),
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
            <Link href="/kupit" className="hover:text-ink-accent">
              Купить кассу
            </Link>
            <span aria-hidden className="px-2">
              /
            </span>
            <span className="text-[var(--ink)]">{intent.h1}</span>
          </nav>
        </Container>
      </div>
      <PageHero eyebrow={intent.eyebrow} title={intent.h1} description={intent.lead[0]} />

      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-16">
            <div>
              <div className="space-y-4 text-base leading-relaxed text-[var(--ink-soft)]">
                {intent.lead.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <h2 className="mt-10 font-display text-xl font-bold tracking-tight text-[var(--ink)]">
                {intent.pointsTitle}
              </h2>
              <ul className="mt-4 space-y-2">
                {intent.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-relaxed text-[var(--ink)]">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-[var(--mint)]" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                {intent.links.map((link) => (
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
              title={intent.h1}
              submitLabel="Оставить заявку"
              productName={intent.h1}
              sourcePage={intentPath(intent.slug)}
            />
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-16">
        <Container>
          <h2 className="font-display text-xl font-bold tracking-tight text-[var(--ink)]">Вопросы</h2>
          <div className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {intent.faq.map((item) => (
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

          <h2 className="mt-14 font-display text-xl font-bold tracking-tight text-[var(--ink)]">
            В вашем городе
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-soft)]">
            Офис во Владивостоке. Для остальных городов та же услуга: доставка комплекта и удалённый
            запуск.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {featuredCities().slice(0, 8).map((city) => (
              <li key={city.slug}>
                <Link
                  href={cityPath(city.slug)}
                  className="inline-flex min-h-10 items-center rounded-full border border-[var(--line)] px-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--signal)] hover:text-ink-accent"
                >
                  {city.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/kassy-evotor"
                className="inline-flex min-h-10 items-center rounded-full bg-[var(--ink)] px-3 text-sm font-semibold text-white"
              >
                Все города
              </Link>
            </li>
          </ul>

          {related.length > 0 ? (
            <>
              <h2 className="mt-14 font-display text-xl font-bold tracking-tight text-[var(--ink)]">
                Рядом по задаче
              </h2>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={intentPath(item.slug)}
                      className="text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
                    >
                      {item.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </Container>
      </section>

      <CtaBand
        title={intent.h1}
        description="Опишите точку и город. Ответим, какая касса Эвотор нужна и что войдёт в запуск."
      />
    </>
  );
}

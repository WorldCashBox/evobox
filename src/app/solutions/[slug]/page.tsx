import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getSolutionBySlug, solutions } from "@/data/solutions";
import { getProductBySlug, formatProductPrice } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/layout/Container";
import { LeadForm } from "@/components/ui/LeadForm";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props) {
  const solution = getSolutionBySlug(params.slug);
  if (!solution) return {};
  return buildMetadata({
    title: `${solution.title} | Эвобокс Владивосток`,
    description: solution.description,
    path: `/solutions/${solution.slug}`,
    keywords: [
      solution.shortTitle,
      "Эвотор Владивосток",
      "онлайн-касса",
      ...solution.features.slice(0, 3),
    ],
  });
}

export default async function SolutionDetailPage({ params }: Props) {
  const solution = getSolutionBySlug(params.slug);
  if (!solution) notFound();

  const products = (
    await Promise.all(solution.recommendedProductSlugs.map((s) => getProductBySlug(s)))
  ).filter(Boolean);

  return (
    <>
      <PageHero eyebrow={solution.shortTitle} title={solution.title} description={solution.description} />
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div className="space-y-12">
            <div>
              <p className="text-sm text-[var(--ink-soft)]">Для кого: {solution.audience}</p>
              <ul className="mt-5 space-y-2.5">
                {solution.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--ink)] sm:text-base">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--mint)]"
                      aria-hidden
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-lg font-semibold text-[var(--ink)]">
                С чем обычно сталкиваются
              </h2>
              <ul className="mt-4 space-y-3">
                {solution.painPoints.map((p) => (
                  <li key={p} className="max-w-prose text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-lg font-semibold text-[var(--ink)]">
                Как внедряем с Эвобокс
              </h2>
              <ol className="mt-5 space-y-4">
                {solution.steps.map((step, i) => (
                  <li
                    key={step}
                    className="flex gap-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base"
                  >
                    <span className="font-display text-sm font-bold tabular-nums text-[var(--signal)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="max-w-prose space-y-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
              {solution.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {solution.slug === "retail" ? (
              <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper-muted)] p-5">
                <h2 className="font-display text-lg font-semibold text-[var(--ink)]">
                  Зона самообслуживания
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  Для пикового потока — КСО Киоск Эвотор. Конфигурации, спеки и заявка на расчёт.
                </p>
                <Link
                  href="/kso"
                  className="mt-4 inline-flex text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
                >
                  Смотреть лендинг КСО
                </Link>
              </div>
            ) : null}

            {products.length > 0 ? (
              <div>
                <h2 className="font-display text-lg font-semibold text-[var(--ink)]">
                  Рекомендуем из каталога
                </h2>
                <ul className="mt-4 overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)]">
                  {products.map((p) =>
                    p ? (
                      <li key={p.id} className="border-b border-[var(--line)] last:border-b-0">
                        <Link
                          href={`/catalog/${p.slug}`}
                          className="flex min-h-16 items-center gap-3 px-3 py-3 transition-colors hover:bg-[var(--paper-muted)] sm:px-4"
                        >
                          <div className="relative size-12 shrink-0 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--paper-muted)]">
                            <Image
                              src={p.image}
                              alt=""
                              fill
                              className="object-contain p-1"
                              sizes="48px"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium text-[var(--ink)]">{p.name}</p>
                            <p className="text-sm text-ink-accent">{formatProductPrice(p)}</p>
                          </div>
                        </Link>
                      </li>
                    ) : null,
                  )}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-7 lg:sticky lg:top-24 lg:self-start">
            <LeadForm formType="equipment" title="Подобрать решение" submitLabel="Отправить" />
          </div>
        </Container>
      </section>
      <CtaBand
        title="Нужен расчёт под вашу точку?"
        description="Опишите нишу — предложим комплект и сроки запуска."
      />
    </>
  );
}

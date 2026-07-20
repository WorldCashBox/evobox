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
    title: `${solution.title} | EVOBOX`,
    description: solution.description,
    path: `/solutions/${solution.slug}`,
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
      <section className="py-14 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Для кого: {solution.audience}</p>
            <ul className="mt-6 space-y-2">
              {solution.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-800 sm:text-base">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--evo-green)]" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              {solution.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8 space-y-3">
              <h2 className="text-lg font-semibold text-slate-900">Рекомендуем из каталога</h2>
              {products.map((p) =>
                p ? (
                  <Link
                    key={p.id}
                    href={`/catalog/${p.slug}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 hover:border-[var(--brand-accent)]/40"
                  >
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-slate-50">
                      <Image src={p.image} alt="" fill className="object-contain p-1" sizes="56px" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{p.name}</p>
                      <p className="text-sm text-[var(--brand-accent)]">{formatProductPrice(p)}</p>
                    </div>
                  </Link>
                ) : null,
              )}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <LeadForm formType="equipment" title="Подобрать решение" submitLabel="Отправить" />
          </div>
        </Container>
      </section>
      <CtaBand title="Нужен расчёт под вашу точку?" description="Опишите нишу — предложим комплект и сроки запуска." />
    </>
  );
}

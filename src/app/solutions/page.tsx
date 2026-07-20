import Link from "next/link";
import { solutions } from "@/data/solutions";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = buildMetadata({
  title: "Отраслевые решения Эвотор — розница, HoReCa, услуги",
  description:
    "Готовые сценарии внедрения касс Эвотор для магазинов, кафе, услуг, доставки и маркировки. Подбор от EVOBOX во Владивостоке.",
  path: "/solutions",
  keywords: ["касса для магазина", "касса для кафе", "маркировка Эвотор", "автоматизация розницы"],
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Решения"
        title="Эвотор под вашу отрасль"
        description="Не абстрактная «автоматизация», а конкретные сценарии: розница, общепит, услуги, доставка и маркировка."
      />
      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => (
              <Reveal key={s.slug} delay={i * 50}>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="card-lift block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[var(--brand-accent)]/40 hover:shadow-md"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--brand-accent)]">
                    {s.shortTitle}
                  </p>
                  <h2 className="mt-2 text-lg font-bold text-slate-900">{s.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.description}</p>
                  <p className="mt-4 text-xs text-slate-500">{s.audience}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand
        title="Не уверены, какой сценарий ваш?"
        description="Спросите Эву — она предложит модели под тип бизнеса."
      />
    </>
  );
}

import Link from "next/link";
import { solutions } from "@/data/solutions";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = buildMetadata({
  title: "Отраслевые решения Эвотор — розница, HoReCa, аптеки, алкоголь",
  description:
    "Готовые сценарии внедрения касс Эвотор для магазинов, кафе, аптек, алкоголя, салонов, авто и интернет-торговли. Подбор от Эвобокс во Владивостоке.",
  path: "/solutions",
  keywords: [
    "касса для магазина",
    "касса для кафе",
    "касса для аптеки",
    "маркировка Эвотор",
    "ЕГАИС Владивосток",
    "автоматизация розницы",
  ],
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Решения"
        title="Эвотор под вашу отрасль"
        description="Не абстрактная «автоматизация», а конкретные сценарии: розница, общепит, аптеки, алкоголь, салоны, авто, доставка и маркировка."
      />
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
        <Container>
          <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => (
              <Reveal key={s.slug} as="li" delay={Math.min(i, 8) * 40}>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="card-lift group flex h-full flex-col bg-[var(--paper)] p-6 transition-colors hover:bg-[var(--paper-muted)] sm:p-7"
                >
                  <p className="text-sm text-[var(--ink-soft)]">{s.shortTitle}</p>
                  <h2 className="mt-2 font-display text-lg font-bold text-[var(--ink)] group-hover:text-ink-accent">
                    {s.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {s.description}
                  </p>
                  <p className="mt-5 text-xs leading-snug text-[var(--ink-soft)]">{s.audience}</p>
                  <span className="mt-4 text-sm font-semibold text-ink-accent opacity-0 transition-opacity group-hover:opacity-100">
                    Смотреть сценарий
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand
        title="Не уверены, какой сценарий ваш?"
        description="Спросите Эву — она предложит модели под тип бизнеса."
      />
    </>
  );
}

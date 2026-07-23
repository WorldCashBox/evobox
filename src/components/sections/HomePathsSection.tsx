import Link from "next/link";
import { getActivePromotions } from "@/lib/promotions";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

const paths = [
  {
    href: `/?service=tech-support#${homeAnchors.leadForm}`,
    title: "Техподдержка",
    desc: "Ошибки кассы, связь, фискализация — разберём удалённо и подскажем следующий шаг.",
  },
  {
    href: `/?service=ts-piot#${homeAnchors.leadForm}`,
    title: "ТС ПИоТ",
    desc: "ЕСМ, регистрация и проверка разрешительного режима «Честный знак» на Эвотор.",
  },
  {
    href: "/services",
    title: "Сервисы",
    desc: "Маркировка, УТМ, ФН, перерегистрация ККТ, обучение и эквайринг.",
  },
  {
    href: "/catalog",
    title: "Каталог",
    desc: "Терминалы и периферия, если нужна новая касса или замена.",
  },
] as const;

export async function HomePathsSection() {
  const topPromo = (await getActivePromotions())[0];

  return (
    <section
      id={homeAnchors.paths}
      className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--paper)] py-16 sm:py-24"
    >
      <Container>
        <Reveal className="flex max-w-3xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
            Что нужно сейчас
          </h2>
          {topPromo ? (
            <Link
              href={`/promotions/${topPromo.slug}`}
              className="shrink-0 text-sm font-medium text-[var(--ink-soft)] underline-offset-4 hover:text-ink-accent hover:underline"
            >
              Акция: {topPromo.shortTitle}
            </Link>
          ) : null}
        </Reveal>

        <ul className="mt-12 grid gap-0 border-t border-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {paths.map((p, i) => (
            <Reveal key={p.href} as="li" delay={i * 50} className="border-b border-[var(--line)] sm:border-b-0 sm:border-r sm:last:border-r-0">
              <Link
                href={p.href}
                className="group flex h-full flex-col px-0 py-7 sm:px-6 sm:py-8 lg:px-7"
              >
                <span className="path-lift font-display text-xl font-bold text-[var(--ink)] group-hover:text-ink-accent sm:text-2xl">
                  {p.title}
                </span>
                <span className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[0.95rem]">
                  {p.desc}
                </span>
                <span className="path-cta mt-6 text-sm font-semibold text-ink-accent opacity-0 group-hover:opacity-100">
                  Перейти
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

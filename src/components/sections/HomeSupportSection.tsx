import Link from "next/link";
import { BadgeCheck, Headset, ScanLine, Store } from "lucide-react";
import { getActivePromotions } from "@/lib/promotions";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

const pillars = [
  {
    href: "/services?service=tech-support#lead",
    icon: Headset,
    title: "Техподдержка",
    desc: "Ошибки, связь, фискализация — разберём удалённо и подскажем следующий шаг.",
    cta: "Заявка",
  },
  {
    href: "/services?service=ts-piot#lead",
    icon: BadgeCheck,
    title: "ТС ПИоТ",
    desc: "ЕСМ, регистрация и проверка разрешительного режима «Честный знак» на Эвотор.",
    cta: "Настроить",
  },
  {
    href: "/services?service=marking-turnkey#lead",
    icon: ScanLine,
    title: "Маркировка",
    desc: "Честный ЗНАК и сценарий на кассе — чтобы марки не тормозили очередь.",
    cta: "Заказать",
  },
  {
    href: "/catalog",
    icon: Store,
    title: "Каталог",
    desc: "Терминалы и периферия, если нужна новая касса или замена.",
    cta: "Смотреть",
  },
] as const;

/**
 * Единственный блок сразу после hero: сервис первым, каталог — если нужна коробка.
 */
export async function HomeSupportSection() {
  const topPromo = (await getActivePromotions())[0];

  return (
    <section
      id={homeAnchors.services}
      className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--paper)] py-16 sm:py-20"
    >
      <Container>
        <Reveal className="flex max-w-3xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              Сначала сервис — потом коробка
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
              Чаще всего нужны техподдержка и ТС ПИоТ. Если касса уже есть — чиним и настраиваем. Если нет —
              подберём в каталоге.
            </p>
          </div>
          {topPromo ? (
            <Link
              href={`/promotions/${topPromo.slug}`}
              className="shrink-0 text-sm font-medium text-[var(--ink-soft)] underline-offset-4 hover:text-ink-accent hover:underline"
            >
              Акция: {topPromo.shortTitle}
            </Link>
          ) : (
            <Link
              href="/services"
              className="shrink-0 text-sm font-medium text-ink-accent underline-offset-4 hover:underline"
            >
              Все услуги
            </Link>
          )}
        </Reveal>

        <ul className="mt-12 grid gap-0 border-t border-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                as="li"
                delay={i * 50}
                className="border-b border-[var(--line)] sm:border-b-0 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:border-r lg:[&:nth-child(2n)]:border-r lg:last:border-r-0"
              >
                <Link
                  href={item.href}
                  className="group flex h-full flex-col px-0 py-7 sm:px-6 sm:py-8 lg:px-7"
                >
                  <Icon
                    className="size-6 text-ink-accent transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:scale-105"
                    aria-hidden
                  />
                  <span className="path-lift mt-5 font-display text-xl font-bold text-[var(--ink)] group-hover:text-ink-accent sm:text-2xl">
                    {item.title}
                  </span>
                  <span className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {item.desc}
                  </span>
                  <span className="path-cta mt-6 text-sm font-semibold text-ink-accent opacity-0 transition-opacity group-hover:opacity-100">
                    {item.cta}
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

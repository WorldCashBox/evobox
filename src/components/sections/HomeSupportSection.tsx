import Link from "next/link";
import { Headset, BadgeCheck, UserRound } from "lucide-react";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

const pillars = [
  {
    href: `/?service=tech-support#${homeAnchors.leadForm}`,
    icon: Headset,
    title: "Техподдержка",
    desc: "Удалённая диагностика и разбор ошибок Эвотор — часто без поездки в сервис.",
    cta: "Оставить заявку",
  },
  {
    href: `/?service=ts-piot#${homeAnchors.leadForm}`,
    icon: BadgeCheck,
    title: "ТС ПИоТ",
    desc: "Установка ЕСМ, регистрация ТС ПИоТ и проверка разрешительного режима «Честный знак».",
    cta: "Настроить ТС ПИоТ",
  },
  {
    href: `/?service=tech-support#${homeAnchors.leadForm}`,
    icon: UserRound,
    title: "Персональный менеджер",
    desc: "Один контакт по кассе: консультация, эскалация и сопровождение после запуска.",
    cta: "Связаться",
  },
] as const;

/**
 * Priority strip after hero — mirrors service-first dealers (support + ТС ПИоТ).
 */
export function HomeSupportSection() {
  return (
    <section
      id={homeAnchors.services}
      className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--paper)] py-16 sm:py-20"
    >
      <Container>
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
            Сначала сервис — потом коробка
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
            Самые частые запросы сейчас: техподдержка и ТС ПИоТ. Поможем удалённо из любого города.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-0 border-t border-[var(--line)] lg:grid-cols-3">
          {pillars.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                as="li"
                delay={i * 60}
                className="border-b border-[var(--line)] lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <Link
                  href={item.href}
                  className="group flex h-full flex-col px-0 py-8 sm:px-6 lg:px-8 lg:py-10"
                >
                  <Icon
                    className="size-7 text-ink-accent transition-transform duration-300 group-hover:scale-105"
                    aria-hidden
                  />
                  <span className="mt-5 font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
                    {item.title}
                  </span>
                  <span className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-[0.95rem]">
                    {item.desc}
                  </span>
                  <span className="mt-6 text-sm font-semibold text-ink-accent underline-offset-4 group-hover:underline">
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

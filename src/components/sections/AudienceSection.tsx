import { Bike, Briefcase, Coffee, Pill, ShoppingBag, Wine } from "lucide-react";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const items = [
  {
    title: "Розница",
    text: "Магазины у дома и сети — сканирование, маркировка, учёт через приложения Эвотор.",
    icon: ShoppingBag,
    href: "/solutions/retail",
  },
  {
    title: "Кафе и рестораны",
    text: "Меню, столики, интеграции с отраслевым ПО; удобный экран для зала.",
    icon: Coffee,
    href: "/solutions/horeca",
  },
  {
    title: "Аптеки",
    text: "Маркировка лекарств, быстрый чек и контроль продаж по точкам.",
    icon: Pill,
    href: "/solutions/pharmacy",
  },
  {
    title: "Алкоголь",
    text: "ЕГАИС, УТМ и акцизные марки — продажа по закону без хаоса на кассе.",
    icon: Wine,
    href: "/solutions/alcohol",
  },
  {
    title: "Услуги и салоны",
    text: "Салоны, СТО, мастера: компактная касса, карты и простые сценарии.",
    icon: Briefcase,
    href: "/solutions/beauty",
  },
  {
    title: "Доставка и выезд",
    text: "Мобильные терминалы для курьеров, ярмарок и уличной торговли.",
    icon: Bike,
    href: "/solutions/delivery",
  },
];

export function AudienceSection() {
  return (
    <Section id={homeAnchors.audience} className="bg-[var(--paper-muted)]">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
            Кому подходит Эвотор
          </h2>
          <p className="mt-3 text-[var(--ink-soft)]">
            Одна экосистема смарт-терминалов — разные сценарии под нишу. Эвобокс во Владивостоке подберёт комплект и
            запустит под ключ.
          </p>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ title, text, icon: Icon, href }) => (
            <li key={title}>
              <Link
                href={href}
                className="card-lift group flex h-full flex-col bg-[var(--paper)] p-6 transition-colors hover:bg-white"
              >
                <div
                  className="flex size-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-accent-soft)] text-[var(--signal)]"
                  aria-hidden
                >
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 font-display font-semibold text-[var(--ink)] group-hover:text-ink-accent">
                  {title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">{text}</p>
                <span className="mt-4 text-sm font-semibold text-ink-accent opacity-0 transition-opacity group-hover:opacity-100">
                  Сценарий
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Button asChild>
            <Link href="/solutions">Все отраслевые решения</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}

import Link from "next/link";
import {
  CreditCard,
  KeyRound,
  LayoutGrid,
  RefreshCw,
  Rocket,
  Stethoscope,
} from "lucide-react";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

const items = [
  { href: "/offers/installment", title: "Рассрочка", desc: "3 или 6 месяцев", icon: CreditCard },
  { href: "/offers/trade-in", title: "Трейд-ин", desc: "Зачёт старой кассы", icon: RefreshCw },
  { href: "/offers/rent", title: "Аренда", desc: "С выкупом или без", icon: KeyRound },
  { href: "/offers/easy-start", title: "Под ключ", desc: "От кассы до чека", icon: Rocket },
  { href: "/offers/market-apps", title: "Приложения", desc: "Подбор из Маркета", icon: LayoutGrid },
  { href: "/offers/free-diagnostics", title: "Диагностика", desc: "Удалённый разбор", icon: Stethoscope },
] as const;

export function HomeOffersSection() {
  return (
    <Section id={homeAnchors.offers} className="bg-[var(--paper-muted)]">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm text-[var(--ink-soft)]">Предложения</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              Купите так, как удобно бизнесу
            </h2>
          </div>
          <Link
            href="/offers"
            className="min-h-11 inline-flex items-center text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
          >
            Все предложения
          </Link>
        </div>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="card-lift group flex h-full flex-col bg-[var(--paper)] p-5 transition-colors hover:bg-white sm:p-6"
              >
                <item.icon className="size-5 text-[var(--signal)]" aria-hidden />
                <h3 className="mt-3 font-display font-bold text-[var(--ink)] group-hover:text-ink-accent">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-soft)]">{item.desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

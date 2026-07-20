import Link from "next/link";
import { CreditCard, KeyRound, RefreshCw, Rocket } from "lucide-react";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

const items = [
  { href: "/offers/installment", title: "Рассрочка", desc: "3 или 6 месяцев", icon: CreditCard },
  { href: "/offers/trade-in", title: "Трейд-ин", desc: "Зачёт старой кассы", icon: RefreshCw },
  { href: "/offers/rent", title: "Аренда", desc: "С выкупом или без", icon: KeyRound },
  { href: "/offers/easy-start", title: "Под ключ", desc: "От кассы до чека", icon: Rocket },
] as const;

export function HomeOffersSection() {
  return (
    <Section id={homeAnchors.offers} className="bg-[var(--surface-muted)]">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand-accent)]">
            Предложения
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Купите так, как удобно бизнесу
          </h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 transition hover:border-[var(--brand-accent)]/40 hover:shadow-md"
            >
              <item.icon className="size-6 text-[var(--brand-accent)]" aria-hidden />
              <h3 className="mt-3 font-bold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

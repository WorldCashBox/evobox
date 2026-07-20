import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getActivePromotions } from "@/data/promotions";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";

const paths = [
  { href: "/catalog", title: "Каталог", desc: "Терминалы, ФН, периферия" },
  { href: "/offers/installment", title: "Рассрочка", desc: "3 или 6 месяцев" },
  { href: "/offers/easy-start", title: "Под ключ", desc: "От кассы до чека" },
  { href: "/solutions", title: "Отрасли", desc: "Магазин, кафе, выезд" },
] as const;

export function HomePathsSection() {
  const topPromo = getActivePromotions()[0];

  return (
    <section id={homeAnchors.paths} className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-16">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-ink-accent">
              Куда дальше
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              Выберите путь
            </h2>
          </div>
          {topPromo ? (
            <Link
              href={`/promotions/${topPromo.slug}`}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-accent"
            >
              Акция: {topPromo.shortTitle}
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ) : null}
        </div>

        <ul className="mt-10 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map((p, i) => (
            <li key={p.href} className="border-t border-[var(--line)] sm:border-t-0 sm:border-l sm:first:border-l-0">
              <Link
                href={p.href}
                className="group flex h-full flex-col px-0 py-5 sm:px-5 sm:py-2 lg:px-6"
              >
                <span className="font-display text-[0.65rem] font-semibold tabular-nums tracking-widest text-[var(--ink-soft)]/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-3 font-display text-lg font-bold text-[var(--ink)] transition group-hover:text-ink-accent">
                  {p.title}
                </span>
                <span className="mt-1 text-sm text-[var(--ink-soft)]/80">{p.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

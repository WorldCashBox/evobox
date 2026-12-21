import Link from "next/link";
import {
  CreditCard,
  Gift,
  KeyRound,
  LayoutGrid,
  Percent,
  RefreshCw,
  Rocket,
  Stethoscope,
} from "lucide-react";
import { offers } from "@/data/offers";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = buildMetadata({
  title: "Предложения: рассрочка, трейд-ин, аренда, ФН, диагностика",
  description:
    "Рассрочка, трейд-ин, аренда касс Эвотор, пакет ФН, приложения Маркета и удалённая диагностика от Эвобокс во Владивостоке.",
  path: "/offers",
  keywords: [
    "рассрочка Эвотор",
    "трейд-ин кассы",
    "аренда онлайн-кассы",
    "касса под ключ",
    "фискальный накопитель Владивосток",
  ],
});

const icons = {
  percent: Percent,
  refresh: RefreshCw,
  key: KeyRound,
  credit: CreditCard,
  gift: Gift,
  rocket: Rocket,
  stethoscope: Stethoscope,
  layout: LayoutGrid,
} as const;

export default function OffersPage() {
  return (
    <>
      <PageHero
        eyebrow="Предложения"
        title="Удобные форматы покупки и запуска"
        description="Рассрочка, трейд-ин, аренда, ФН, приложения Маркета и диагностика — чтобы касса заработала быстрее, а бюджет не ломался."
      />
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
        <Container>
          <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
            {offers.map((o, i) => {
              const Icon = icons[o.icon];
              return (
                <Reveal key={o.slug} as="li" delay={Math.min(i, 6) * 40}>
                  <Link
                    href={`/offers/${o.slug}`}
                    className="card-lift group flex h-full flex-col bg-[var(--paper)] p-6 transition-colors hover:bg-[var(--paper-muted)] sm:p-7"
                  >
                    <div
                      className="flex size-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-accent-soft)] text-[var(--signal)]"
                      aria-hidden
                    >
                      <Icon className="size-5" />
                    </div>
                    <h2 className="mt-4 font-display text-xl font-bold text-[var(--ink)] group-hover:text-ink-accent">
                      {o.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                      {o.description}
                    </p>
                    <ul className="mt-5 space-y-1.5">
                      {o.highlights.map((h) => (
                        <li key={h} className="flex gap-2 text-sm text-[var(--ink)]">
                          <span
                            className="mt-2 size-1 shrink-0 rounded-full bg-[var(--mint)]"
                            aria-hidden
                          />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-5 text-sm font-semibold text-ink-accent opacity-0 transition-opacity group-hover:opacity-100">
                      Условия
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>
      <CtaBand
        title="Какой формат вам удобнее?"
        description="Эва подскажет ориентир, менеджер подтвердит условия под ваш комплект."
      />
    </>
  );
}

import Link from "next/link";
import { CreditCard, Gift, KeyRound, Percent, RefreshCw, Rocket } from "lucide-react";
import { offers } from "@/data/offers";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = buildMetadata({
  title: "Предложения: рассрочка, трейд-ин, аренда Эвотор",
  description:
    "Рассрочка, трейд-ин, аренда касс Эвотор и старт под ключ от EVOBOX во Владивостоке. Подберём удобный формат покупки.",
  path: "/offers",
  keywords: ["рассрочка Эвотор", "трейд-ин кассы", "аренда онлайн-кассы", "касса под ключ"],
});

const icons = {
  percent: Percent,
  refresh: RefreshCw,
  key: KeyRound,
  credit: CreditCard,
  gift: Gift,
  rocket: Rocket,
} as const;

export default function OffersPage() {
  return (
    <>
      <PageHero
        eyebrow="Предложения"
        title="Удобные форматы покупки и запуска"
        description="Рассрочка, трейд-ин, аренда и пакет «под ключ» — чтобы касса заработала быстрее, а бюджет не ломался."
      />
      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {offers.map((o, i) => {
              const Icon = icons[o.icon];
              return (
                <Reveal key={o.slug} delay={i * 50}>
                  <Link
                    href={`/offers/${o.slug}`}
                    className="card-lift group block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[var(--brand-accent)]/40 hover:shadow-md"
                  >
                    <div className="flex size-11 items-center justify-center rounded-xl bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
                      <Icon className="size-5" aria-hidden />
                    </div>
                    <h2 className="mt-4 text-xl font-bold text-slate-900 transition-colors group-hover:text-[var(--brand-accent)]">
                      {o.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{o.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {o.highlights.map((h) => (
                        <li
                          key={h}
                          className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
      <CtaBand
        title="Какой формат вам удобнее?"
        description="Эва подскажет ориентир, менеджер подтвердит условия под ваш комплект."
      />
    </>
  );
}

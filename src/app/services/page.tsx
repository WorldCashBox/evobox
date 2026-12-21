import {
  partnerServiceOffers,
  formatServicePrice,
  serviceGroupLabels,
  serviceGroupOrder,
  type ServiceGroup,
} from "@/data/partner-services";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/layout/Container";
import { LeadForm } from "@/components/ui/LeadForm";
import { cn } from "@/lib/utils/cn";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Услуги Эвобокс Владивосток: ККТ, маркировка, ФН, поддержка",
  description:
    "Подбор и настройка касс Эвотор во Владивостоке: регистрация ККТ, маркировка, ТС ПИоТ, УТМ, замена ФН, обучение и техподдержка. Удалённо по всей России.",
  path: "/services",
  keywords: [
    "регистрация ККТ Владивосток",
    "настройка Эвотор",
    "маркировка под ключ",
    "ТС ПИоТ",
    "замена ФН Эвотор",
    "УТМ ЕГАИС",
    "техподдержка касс",
  ],
});

function groupServices(group: ServiceGroup) {
  return partnerServiceOffers.filter((s) => s.group === group);
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Услуги"
        title="Сервис вокруг кассы — не только продажа коробки"
        description="От подбора модели до маркировки, УТМ и поддержки после запуска. Эвобокс сопровождает внедрение Эвотор на каждом шаге во Владивостоке."
      >
        <nav aria-label="Группы услуг" className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
          {serviceGroupOrder.map((group) => (
            <a
              key={group}
              href={`#group-${group}`}
              className="min-h-11 inline-flex items-center text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
            >
              {serviceGroupLabels[group]}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
        <Container>
          <div className="space-y-16">
            {serviceGroupOrder.map((group) => {
              const items = groupServices(group);
              if (items.length === 0) return null;
              return (
                <div key={group} id={`group-${group}`} className="scroll-mt-24">
                  <h2 className="font-display text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
                    {serviceGroupLabels[group]}
                  </h2>
                  <ul className="mt-6 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((s) => {
                      const priceLabel = formatServicePrice(s);
                      return (
                      <li
                        key={s.slug}
                        id={s.slug}
                        className="scroll-mt-24 flex flex-col bg-[var(--paper)] p-6 sm:p-7"
                      >
                        <div
                          className="flex size-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-accent-soft)] text-[var(--signal)]"
                          aria-hidden
                        >
                          <s.icon className="size-5" />
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-[var(--ink)]">{s.title}</h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                          {s.description}
                        </p>
                        <ul className="mt-4 space-y-1.5">
                          {s.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex gap-2 text-sm leading-snug text-[var(--ink)]"
                            >
                              <span
                                className="mt-2 size-1 shrink-0 rounded-full bg-[var(--mint)]"
                                aria-hidden
                              />
                              {b}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                          {priceLabel ? (
                            <p className="text-sm font-medium text-[var(--ink-soft)]">{priceLabel}</p>
                          ) : (
                            <span />
                          )}
                          <Link
                            href={
                              s.slug === "ts-piot"
                                ? "/services/ts-piot"
                                : s.slug === "fn-replacement"
                                  ? "/news/zamena-fiskalnogo-nakopitelya-evotor"
                                  : `/services?service=${s.slug}#lead`
                            }
                            className={cn(
                              "btn-press inline-flex min-h-11 items-center text-sm font-semibold text-ink-accent",
                              "underline-offset-4 hover:underline",
                            )}
                          >
                            {s.slug === "ts-piot"
                              ? "Подробнее"
                              : s.slug === "fn-replacement"
                                ? "Инструкция и заказ"
                                : "Заказать"}
                          </Link>
                        </div>
                      </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          <div
            id="lead"
            className="mx-auto mt-16 max-w-xl scroll-mt-24 rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-8"
          >
            <LeadForm formType="consultation" title="Заказать услугу" submitLabel="Отправить заявку" />
            <p className="mt-4 text-center text-xs leading-relaxed text-[var(--ink-soft)]">
              Ссылка «Заказать» подставит услугу в заявку.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Нужна помощь прямо сейчас?"
        description="Позвоните или оставьте заявку — подскажем следующий шаг."
      />
    </>
  );
}

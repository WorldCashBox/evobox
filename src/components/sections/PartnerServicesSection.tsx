import Link from "next/link";
import { homeAnchors } from "@/data/navigation";
import { featuredPartnerServiceOffers, formatServicePrice } from "@/data/partner-services";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export function PartnerServicesSection() {
  return (
    <Section id={homeAnchors.services} className="bg-[var(--paper-muted)]">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-sm text-[var(--ink-soft)]">Услуги</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              Вокруг кассы, не только коробка
            </h2>
            <p className="mt-3 text-[var(--ink-soft)]">
              Запуск, маркировка, УТМ, ФН и поддержка — заявка по услуге или полный каталог.
            </p>
          </div>
          <Link
            href="/services"
            className="min-h-11 inline-flex items-center text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
          >
            Все услуги
          </Link>
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {featuredPartnerServiceOffers.map((service) => {
            const { slug, title, description, icon: Icon } = service;
            const priceLabel = formatServicePrice(service);
            return (
              <li key={slug} className="flex flex-col bg-[var(--paper)] p-6 sm:p-7">
                <div
                  className="flex size-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-accent-soft)] text-[var(--signal)]"
                  aria-hidden
                >
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[var(--ink)]">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">{description}</p>
                {priceLabel ? (
                  <p className="mt-3 text-xs text-[var(--ink-soft)]">{priceLabel}</p>
                ) : null}
                <Link
                  href={`/services?service=${slug}#lead`}
                  className="btn-press mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
                >
                  Отправить заявку
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

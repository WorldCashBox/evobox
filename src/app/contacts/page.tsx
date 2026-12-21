import { Building2, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { formatPhoneHref } from "@/lib/utils/formatPhone";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { RatingBadges } from "@/components/maps/RatingBadges";
import { YandexMapEmbed } from "@/components/maps/YandexMapEmbed";
import { LeadForm } from "@/components/ui/LeadForm";

export const metadata = buildMetadata({
  title: "Контакты Эвобокс Владивосток — телефон и адрес Толстого 32а",
  description: `Офис Эвобокс во Владивостоке: ${siteConfig.address}. Телефон ${siteConfig.phone}, email ${siteConfig.email}. Кассы Эвотор, регистрация ККТ и техподдержка.`,
  path: "/contacts",
  keywords: [
    "контакты Эвобокс",
    "Эвотор Владивосток адрес",
    "WorldCashBox Толстого",
    "техподдержка Эвотор телефон",
  ],
});

export default function ContactsPage() {
  return (
    <>
      <PageHero
        eyebrow="Контакты"
        title="Свяжитесь с Эвобокс"
        description="Позвоните, напишите или оставьте заявку на обратный звонок — ответим по кассам Эвотор во Владивостоке."
      />
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <div>
              <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Реквизиты и адрес</h2>
              <ul className="mt-6 space-y-6">
                <li className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-accent-soft)] text-[var(--signal)]">
                    <Phone className="size-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm text-[var(--ink-soft)]">Телефон</p>
                    <a
                      href={formatPhoneHref(siteConfig.phone)}
                      className="font-display text-xl font-bold text-[var(--ink)] hover:text-ink-accent"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-accent-soft)] text-[var(--signal)]">
                    <Mail className="size-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm text-[var(--ink-soft)]">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-lg font-semibold text-[var(--ink)] hover:text-ink-accent"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-accent-soft)] text-[var(--signal)]">
                    <MapPin className="size-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm text-[var(--ink-soft)]">Адрес</p>
                    <p className="text-lg font-semibold text-[var(--ink)]">{siteConfig.address}</p>
                    <p className="mt-1 text-sm text-[var(--ink-soft)]">{siteConfig.workingHours}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-10 rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper)] p-6">
                <div className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand-accent-soft)] text-[var(--signal)]">
                    <Building2 className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[var(--ink)]">Юридическое лицо</h3>
                    <p className="mt-2 text-sm text-[var(--ink-soft)]">
                      Бренд <strong className="text-[var(--ink)]">Эвобокс</strong> — направление{" "}
                      {siteConfig.legal.brand} (
                      <a
                        href={siteConfig.parentSite}
                        className="text-ink-accent underline-offset-4 hover:underline"
                        rel="noopener noreferrer"
                      >
                        worldcashbox.ru
                      </a>
                      ).
                    </p>
                    <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-[var(--ink-soft)]">Наименование</dt>
                        <dd className="font-medium text-[var(--ink)]">{siteConfig.legal.name}</dd>
                      </div>
                      <div>
                        <dt className="text-[var(--ink-soft)]">ИНН</dt>
                        <dd className="font-medium tabular-nums text-[var(--ink)]">{siteConfig.legal.inn}</dd>
                      </div>
                      <div>
                        <dt className="text-[var(--ink-soft)]">КПП</dt>
                        <dd className="font-medium tabular-nums text-[var(--ink)]">{siteConfig.legal.kpp}</dd>
                      </div>
                      <div>
                        <dt className="text-[var(--ink-soft)]">ОГРН</dt>
                        <dd className="font-medium tabular-nums text-[var(--ink)]">{siteConfig.legal.ogrn}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-[var(--ink-soft)]">Юридический адрес</dt>
                        <dd className="font-medium text-[var(--ink)]">
                          {siteConfig.legal.postalCode}, {siteConfig.legal.region}, г. {siteConfig.legal.city},{" "}
                          {siteConfig.legal.streetAddress}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <YandexMapEmbed title="Офис Эвобокс на карте" />
              </div>

              <div className="mt-10">
                <h2 className="font-display text-lg font-semibold text-[var(--ink)]">Рейтинг</h2>
                <div className="mt-4">
                  <RatingBadges />
                </div>
              </div>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-7 lg:sticky lg:top-24 lg:self-start">
              <LeadForm formType="callback" title="Заказать звонок" submitLabel="Перезвоните мне" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

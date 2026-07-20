import { Mail, MapPin, Phone } from "lucide-react";
import { homeAnchors } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { formatPhoneHref } from "@/lib/utils/formatPhone";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { YandexMapEmbed } from "@/components/maps/YandexMapEmbed";

export function ContactSection() {
  return (
    <Section id={homeAnchors.contacts} className="border-t border-[var(--line)] bg-[var(--paper)]">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-ink-accent">
            Контакты
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            Офис во Владивостоке
          </h2>
          <p className="mt-3 text-[var(--ink-soft)]">Приезжайте или свяжитесь удобным способом.</p>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <ul className="space-y-6">
            <li className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--ink-accent-soft)] text-ink-accent">
                <Phone className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-medium text-[var(--ink-soft)]/70">Телефон</p>
                <a
                  href={formatPhoneHref(siteConfig.phone)}
                  className="font-display text-xl font-bold text-[var(--ink)] hover:text-ink-accent"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--ink-accent-soft)] text-ink-accent">
                <Mail className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-medium text-[var(--ink-soft)]/70">Email</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-lg font-semibold text-[var(--ink)] hover:text-ink-accent"
                >
                  {siteConfig.email}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--ink-accent-soft)] text-ink-accent">
                <MapPin className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-medium text-[var(--ink-soft)]/70">Адрес</p>
                <p className="text-lg font-semibold text-[var(--ink)]">{siteConfig.address}</p>
                <p className="mt-1 text-sm text-[var(--ink-soft)]">{siteConfig.workingHours}</p>
              </div>
            </li>
          </ul>
          <YandexMapEmbed />
        </div>
      </Container>
    </Section>
  );
}

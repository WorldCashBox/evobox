import { homeAnchors } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { formatPhoneHref } from "@/lib/utils/formatPhone";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { YandexMapEmbed } from "@/components/maps/YandexMapEmbed";

export function ContactSection() {
  return (
    <Section id={homeAnchors.contacts} className="border-t border-[var(--line)] bg-[var(--paper-muted)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              Офис во Владивостоке
            </h2>
            <p className="mt-3 text-[var(--ink-soft)]">Приезжайте или свяжитесь удобным способом.</p>

            <dl className="mt-10 space-y-6">
              <div>
                <dt className="text-sm text-[var(--ink-soft)]">Телефон</dt>
                <dd className="mt-1">
                  <a
                    href={formatPhoneHref(siteConfig.phone)}
                    className="font-display text-xl font-bold text-[var(--ink)] transition-colors hover:text-ink-accent"
                  >
                    {siteConfig.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--ink-soft)]">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-lg font-semibold text-[var(--ink)] transition-colors hover:text-ink-accent"
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--ink-soft)]">Адрес</dt>
                <dd className="mt-1 text-lg font-semibold text-[var(--ink)]">{siteConfig.address}</dd>
                <dd className="mt-1 text-sm text-[var(--ink-soft)]">{siteConfig.workingHours}</dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={80}>
            <YandexMapEmbed />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

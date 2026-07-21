import Image from "next/image";
import Link from "next/link";
import { homeAnchors } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { formatPhoneHref } from "@/lib/utils/formatPhone";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

const points = [
  {
    title: "Техподдержка в приоритете",
    text: "Удалённая диагностика, ошибки и консультации — без обязательной поездки с кассой.",
  },
  {
    title: "ТС ПИоТ и маркировка",
    text: "ЕСМ, регистрация ТС ПИоТ и сценарии «Честного знака» под ваш ассортимент.",
  },
  {
    title: "Менеджер на связи",
    text: "Один контакт по сервису и запуску. Эва подскажет быстро, специалист подтвердит.",
  },
];

export function HomeTrustSection() {
  return (
    <section id={homeAnchors.trust} className="scroll-mt-24 bg-[var(--ink)] py-16 text-white sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Партнёр Эвотор: сервис вокруг кассы
            </h2>
            <p className="mt-5 text-pretty text-base leading-relaxed text-white/65 sm:text-lg">
              Акцент на техподдержке и услугах. Помогаем удалённо — из любого города.
            </p>
            <a
              href={formatPhoneHref(siteConfig.phone)}
              className="mt-8 inline-block font-display text-2xl font-semibold text-white transition-colors hover:text-[var(--signal-bright)]"
            >
              {siteConfig.phone}
            </a>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/55">
              <Link href="/services" className="transition-colors hover:text-white">
                Сервисы
              </Link>
              <Link href="/offers" className="transition-colors hover:text-white">
                Рассрочка и трейд-ин
              </Link>
              <Link href="/contacts" className="transition-colors hover:text-white">
                Контакты
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="relative lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-[#1a1612] sm:aspect-[16/11]">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 50% 45% at 50% 48%, #f3eee8 0%, #6a5f55 32%, #1a1612 62%)",
                }}
                aria-hidden
              />
              <Image
                src="/images/hero-terminal-photoroom.png"
                alt="Смарт-терминал Эвотор"
                fill
                className="object-contain object-center p-6 sm:p-10 drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
                sizes="(max-width: 1024px) 100vw, 55vw"
                quality={95}
              />
            </div>
            <ul className="mt-8 grid gap-6 sm:grid-cols-3">
              {points.map((p) => (
                <li key={p.title}>
                  <p className="font-display text-base font-bold text-white">{p.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{p.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

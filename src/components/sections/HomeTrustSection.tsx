import Link from "next/link";
import { homeAnchors } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { formatPhoneHref } from "@/lib/utils/formatPhone";
import { Container } from "@/components/layout/Container";

const points = [
  "Цены «от» сверяем с официальным прайсом Эвотор",
  "ФН, ОФД, регистрация ККТ и обучение — в одном контуре",
  "Эва подскажет модель, менеджер подтвердит условия",
];

export function HomeTrustSection() {
  return (
    <section id={homeAnchors.trust} className="scroll-mt-24 bg-[var(--ink)] py-16 text-white sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[var(--signal-bright)]">
              EVOBOX
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Не коробка с кассой — запуск точки
            </h2>
            <p className="mt-4 text-pretty text-white/65">
              Работаем во Владивостоке как партнёр Эвотор. От подбора модели до первых чеков.
            </p>
            <a
              href={formatPhoneHref(siteConfig.phone)}
              className="mt-6 inline-flex font-display text-lg font-semibold text-[var(--signal-bright)] hover:underline"
            >
              {siteConfig.phone}
            </a>
          </div>
          <ul className="space-y-0 lg:col-span-7">
            {points.map((text, i) => (
              <li
                key={text}
                className="flex gap-4 border-t border-white/10 py-5 first:border-t-0 first:pt-0"
              >
                <span className="font-display text-sm tabular-nums text-[var(--signal)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-base leading-relaxed text-white/85 sm:text-lg">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12 flex flex-wrap gap-4 border-t border-white/10 pt-8">
          <Link
            href="/services"
            className="text-sm font-semibold text-white/70 underline-offset-4 hover:text-white hover:underline"
          >
            Сервисы
          </Link>
          <Link
            href="/offers"
            className="text-sm font-semibold text-white/70 underline-offset-4 hover:text-white hover:underline"
          >
            Рассрочка и трейд-ин
          </Link>
          <Link
            href="/contacts"
            className="text-sm font-semibold text-white/70 underline-offset-4 hover:text-white hover:underline"
          >
            Контакты
          </Link>
        </div>
      </Container>
    </section>
  );
}

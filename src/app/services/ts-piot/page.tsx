import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { homeAnchors } from "@/data/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { CtaBand } from "@/components/layout/CtaBand";
import { LeadForm } from "@/components/ui/LeadForm";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "ТС ПИоТ на Эвотор — подключение и разрешительный режим",
  description:
    "Подключение ТС ПИоТ на кассах Эвотор: драйвер ЕСМ, регистрация, разрешительный режим «Честный знак». Удалённо или во Владивостоке — Эвобокс.",
  path: "/services/ts-piot",
  keywords: [
    "ТС ПИоТ",
    "настройка ТС ПИоТ Эвотор",
    "разрешительный режим Эвотор",
    "Честный знак касса",
    "техподдержка Эвотор",
  ],
});

const steps = [
  {
    title: "Диагностика кассы",
    text: "Проверим модель Эвотор, ФФД, приложения маркировки и готовность к разрешительному режиму.",
  },
  {
    title: "Регистрация ТС ПИоТ",
    text: "Настроим драйвер ЕСМ, зарегистрируем ТС ПИоТ и проверим обмен с системой.",
  },
  {
    title: "Проверка на чеке",
    text: "Пробьём тестовые сценарии с марками, разберём ошибки и оставим понятную памятку кассиру.",
  },
];

export default function TsPiotServicePage() {
  return (
    <>
      <PageHero
        eyebrow="Услуга — закон и учёт"
        title="ТС ПИоТ для касс Эвотор"
        description="Удалённо подключим и проверим разрешительный режим «Честный знак» — из Владивостока и для точек в любом городе."
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild>
            <Link href={`#${homeAnchors.leadForm}`}>Оставить заявку</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/services#ts-piot">Все услуги</Link>
          </Button>
          <Button asChild variant="secondary">
            <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>{siteConfig.phone}</a>
          </Button>
        </div>
      </PageHero>

      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
        <Container className="max-w-3xl">
          <h2 className="font-display text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
            Когда нужна настройка ТС ПИоТ
          </h2>
          <ul className="mt-6 space-y-3 text-base leading-relaxed text-[var(--ink-soft)]">
            <li>Продаёте маркированные товары и включаете разрешительный режим.</li>
            <li>Касса Эвотор не проходит проверку марок или падает с ошибками ЕСМ/ТС ПИоТ.</li>
            <li>Нужна удалённая помощь без вывоза терминала в сервис.</li>
          </ul>

          <h2 className="mt-12 font-display text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
            Как подключаем
          </h2>
          <ol className="mt-6 space-y-5">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--brand-accent-soft)] text-sm font-bold text-[var(--signal)]">
                  {index + 1}
                </span>
                <div>
                  <p className="font-display font-semibold text-[var(--ink)]">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-soft)]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-10 text-sm leading-relaxed text-[var(--ink-soft)]">
            Связанные услуги:{" "}
            <Link href="/services#marking-turnkey" className="font-medium text-ink-accent underline-offset-4 hover:underline">
              маркировка под ключ
            </Link>
            ,{" "}
            <Link href="/services#tech-support" className="font-medium text-ink-accent underline-offset-4 hover:underline">
              техподдержка
            </Link>
            ,{" "}
            <Link
              href="/news/markirovka-na-evotor-nastroyka"
              className="font-medium text-ink-accent underline-offset-4 hover:underline"
            >
              гайд по маркировке на Эвотор
            </Link>
            .
          </p>
        </Container>
      </section>

      <section
        id={homeAnchors.leadForm}
        className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--paper-muted)] py-14"
      >
        <Container className="max-w-xl">
          <h2 className="font-display text-xl font-semibold text-[var(--ink)]">Заявка на ТС ПИоТ</h2>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            Укажите модель кассы и город — ответим по сроку и формату (удалённо / выезд).
          </p>
          <LeadForm
            formType="consultation"
            title="Подключить ТС ПИоТ"
            submitLabel="Отправить заявку"
            className="mt-6"
          />
        </Container>
      </section>

      <CtaBand
        title="Нужна не только ТС ПИоТ?"
        description="Подберём кассу, заменим ФН или зарегистрируем ККТ — полный контур вокруг Эвотор."
        primaryLabel="Оставить заявку"
        secondaryLabel="Спросить Эву"
      />
    </>
  );
}

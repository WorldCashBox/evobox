import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/layout/Container";
import { LeadForm } from "@/components/ui/LeadForm";

export const metadata = buildMetadata({
  title: "Сервисы EVOBOX: подключение, регистрация ККТ, поддержка",
  description:
    "Подбор и настройка касс Эвотор, регистрация ККТ, обучение, техподдержка и ремонт во Владивостоке.",
  path: "/services",
  keywords: ["регистрация ККТ", "настройка Эвотор", "техподдержка касс", "обучение кассиров"],
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Сервисы"
        title="Сервис вокруг кассы — не только продажа коробки"
        description="От подбора модели до поддержки после запуска. EVOBOX сопровождает внедрение Эвотор на каждом шаге."
      />
      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article
                key={s.slug}
                id={s.slug}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h2 className="text-lg font-bold text-slate-900">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.description}</p>
                <ul className="mt-4 space-y-1.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="text-sm text-slate-700">
                      · {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-14 max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <LeadForm formType="consultation" title="Заказать сервис" submitLabel="Отправить заявку" />
          </div>
        </Container>
      </section>
      <CtaBand title="Нужна помощь прямо сейчас?" description="Позвоните или оставьте заявку — подскажем следующий шаг." />
    </>
  );
}

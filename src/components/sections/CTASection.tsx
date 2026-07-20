import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { LeadForm } from "@/components/ui/LeadForm";

export function CTASection() {
  return (
    <Section id={homeAnchors.leadForm} className="bg-[var(--paper-muted)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-ink-accent">
              Заявка
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              Перезвоним и подберём кассу
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-[var(--ink-soft)]">
              Опишите нишу — предложим модель Эвотор, ФН и сроки запуска. Без лишней бюрократии.
            </p>
          </div>
          <LeadForm
            formType="request"
            className="border-[var(--line)] bg-white shadow-sm"
            title="Оставить заявку"
            submitLabel="Отправить"
          />
        </div>
      </Container>
    </Section>
  );
}

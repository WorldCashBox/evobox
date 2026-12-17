import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { LeadForm } from "@/components/ui/LeadForm";

export function CTASection() {
  return (
    <Section id={homeAnchors.leadForm} className="bg-[var(--paper)] pt-0 sm:pt-0">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              Перезвоним и поможем с кассой
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-[var(--ink-soft)]">
              Техподдержка, ТС ПИоТ или другая услуга — опишите задачу, вернёмся с решением.
            </p>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-7">
            <LeadForm
              formType="request"
              className="border-[var(--line)] bg-[var(--paper-muted)] shadow-none"
              title="Оставить заявку"
              submitLabel="Отправить"
            />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

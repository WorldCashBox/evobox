import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ArticleFaq } from "@/components/blog/ArticleFaq";
import { LeadForm } from "@/components/ui/LeadForm";
import { ksoContent } from "@/data/kso";

export function KsoBenefits() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
      <Container>
        <Reveal>
          <h2 className="max-w-2xl text-balance font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            Самообслуживание — когда очередь мешает выручке
          </h2>
          <p className="mt-3 max-w-prose text-pretty text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            КСО от Эвотора закрывает пиковый поток без найма кассиров на каждую линию. Эвобокс
            внедряет комплект под вашу точку во Владивостоке.
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-8 sm:grid-cols-3">
          {ksoContent.benefits.map((b, i) => (
            <Reveal key={b.title} as="li" delay={Math.min(i, 4) * 50}>
              <h3 className="font-display text-lg font-semibold text-[var(--ink)]">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">{b.text}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={120} className="mt-10 flex flex-wrap gap-2">
          {ksoContent.audiences.map((a) => (
            <span
              key={a}
              className="inline-flex min-h-9 items-center rounded-full border border-[var(--line)] bg-[var(--paper-muted)] px-3 text-sm text-[var(--ink-soft)]"
            >
              {a}
            </span>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

export function KsoConfigs() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--paper-muted)] py-14 sm:py-20">
      <Container>
        <Reveal>
          <h2 className="max-w-2xl text-balance font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            Конфигурация под формат зала
          </h2>
          <p className="mt-3 max-w-prose text-pretty text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            Пол, прилавок, полки и сканер — собираем киоск так, чтобы он не мешал проходу и был
            заметен покупателю.
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {ksoContent.configs.map((c, i) => (
            <Reveal key={c.title} as="li" delay={Math.min(i, 4) * 40}>
              <article className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper)]">
                <div className="relative aspect-[4/3] bg-[var(--paper-muted)]">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                <div className="px-5 py-5 sm:px-6">
                  <h3 className="font-display text-lg font-semibold text-[var(--ink)]">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">{c.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function KsoCapabilities() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
      <Container>
        <Reveal>
          <h2 className="max-w-2xl text-balance font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            Софт, с которым покупатель не теряется
          </h2>
          <p className="mt-3 max-w-prose text-pretty text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            От маркировки до удалённого мониторинга — киоск встраивается в привычную схему магазина,
            а не живёт отдельно.
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2">
          {ksoContent.capabilities.map((c, i) => (
            <Reveal key={c.title} as="li" delay={Math.min(i, 4) * 40} className="max-w-prose">
              <h3 className="font-display text-lg font-semibold text-[var(--ink)]">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">{c.text}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function KsoGallery() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--ink)] py-14 sm:py-16">
      <Container>
        <Reveal>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Как выглядит киоск
          </h2>
          <p className="mt-3 max-w-prose text-sm text-white/65 sm:text-base">
            Официальные кадры Эвотор — то оборудование, которое поставим и запустим.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
          {ksoContent.gallery.map((g, i) => (
            <Reveal
              key={g.src}
              delay={Math.min(i, 5) * 40}
              className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-md)] bg-[#1c1814]"
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function KsoSpecs() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20">
      <Container className="max-w-3xl">
        <Reveal>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            Технологии внутри
          </h2>
          <dl className="mt-8 divide-y divide-[var(--line)] border-t border-[var(--line)]">
            {ksoContent.specs.map((s) => (
              <div key={s.label} className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-6">
                <dt className="text-sm text-[var(--ink-soft)]">{s.label}</dt>
                <dd className="text-sm font-medium text-[var(--ink)] sm:col-span-2">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}

export function KsoFaqAndLead() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--paper-muted)] py-14 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <Reveal>
          <ArticleFaq items={[...ksoContent.faq]} />
        </Reveal>
        <Reveal delay={80} className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-7 lg:sticky lg:top-24 lg:self-start">
          <LeadForm
            formType="equipment"
            productName="КСО Киоск Эвотор"
            productSlug="evotor-kso-kiosk"
            title="Расчёт зоны самообслуживания"
            submitLabel="Отправить заявку"
          />
        </Reveal>
      </Container>
    </section>
  );
}

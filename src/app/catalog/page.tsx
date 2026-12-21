import type { ReactNode } from "react";
import Link from "next/link";
import {
  getArchiveProducts,
  getCurrentProducts,
  getProductCategories,
  searchProducts,
} from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { LeadForm } from "@/components/ui/LeadForm";
import { ProductCard } from "@/components/ui/ProductCard";
import { cn } from "@/lib/utils/cn";

export const metadata = buildMetadata({
  title: "Каталог Эвотор Владивосток — кассы, ФН, ящики, сканеры",
  description:
    "Каталог Эвотор от Эвобокс во Владивостоке: смарт-терминалы, ФН 15/36, денежные ящики, сканеры, весы, ОФД. Подбор комплекта и запуск под ключ.",
  path: "/catalog",
  keywords: [
    "каталог Эвотор",
    "купить смарт-терминал Владивосток",
    "фискальный накопитель",
    "денежный ящик для эвотор",
    "периферия Эвотор",
    "Power-POS",
    "КСО самообслуживание",
  ],
});

export const revalidate = 300;

type PageProps = {
  searchParams: { category?: string; q?: string };
};

export default async function CatalogPage({ searchParams }: PageProps) {
  const active = searchParams.category;
  const query = searchParams.q?.trim() ?? "";
  const [archived, categories] = await Promise.all([
    getArchiveProducts(),
    getProductCategories(),
  ]);

  let current = query ? await searchProducts(query) : await getCurrentProducts();
  if (active) {
    current = current.filter((p) => p.category === active);
  }

  return (
    <>
      <PageHero
        eyebrow="Каталог"
        title="Каталог Эвотор"
        description="Терминалы, ФН, периферия, расходники и сервисы. Цены «от» — ориентир; точный комплект и условия согласуем с вами."
      >
        <form className="mt-2 flex w-full max-w-xl flex-col gap-2 sm:flex-row" action="/catalog" method="get">
          {active ? <input type="hidden" name="category" value={active} /> : null}
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Поиск: Эвотор 7.3, ФН, сканер…"
            className="min-h-11 flex-1 rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper)] px-4 text-sm text-[var(--ink)] outline-none ring-[var(--signal)] placeholder:text-[var(--ink-soft)] focus:ring-2"
          />
          <button
            type="submit"
            className="btn-press min-h-11 rounded-xl bg-[var(--brand-accent)] px-5 text-sm font-semibold text-white hover:bg-[var(--brand-accent-hover)]"
          >
            Найти
          </button>
        </form>
        <div className="mt-6 flex flex-wrap gap-2">
          <FilterPill href={query ? `/catalog?q=${encodeURIComponent(query)}` : "/catalog"} active={!active}>
            Все категории
          </FilterPill>
          {categories.map((c) => {
            const params = new URLSearchParams();
            params.set("category", c);
            if (query) params.set("q", query);
            return (
              <FilterPill key={c} href={`/catalog?${params.toString()}`} active={active === c}>
                {c}
              </FilterPill>
            );
          })}
        </div>
      </PageHero>
      <section className="py-14 sm:py-20">
        <Container>
          {!query && !active ? (
            <div className="mb-10 grid gap-4 lg:grid-cols-2">
              <Reveal className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper-muted)] p-5 sm:p-6">
                <h2 className="font-display text-lg font-semibold text-[var(--ink)]">
                  КСО — касса самообслуживания
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  Киоск Эвотор для зоны без очереди: конфигурации, спеки и расчёт внедрения — на{" "}
                  <Link href="/kso" className="font-medium text-ink-accent underline-offset-4 hover:underline">
                    странице КСО
                  </Link>
                  {" "}или в{" "}
                  <Link
                    href="/catalog/evotor-kso-kiosk"
                    className="font-medium text-ink-accent underline-offset-4 hover:underline"
                  >
                    каталоге
                  </Link>
                  .
                </p>
              </Reveal>
              <Reveal
                delay={40}
                className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper-muted)] p-5 sm:p-6"
              >
                <h2 className="font-display text-lg font-semibold text-[var(--ink)]">
                  Периферия к кассе Эвотор
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                  Денежный ящик, 2D-сканер, весы и ФН подбираем в комплект с терминалом — чтобы не
                  искать совместимость отдельно. Смотрите категории выше или сразу{" "}
                  <Link href="/catalog?q=%D1%8F%D1%89%D0%B8%D0%BA" className="font-medium text-ink-accent underline-offset-4 hover:underline">
                    ящик
                  </Link>
                  ,{" "}
                  <Link href="/catalog/scanner-2d" className="font-medium text-ink-accent underline-offset-4 hover:underline">
                    сканер
                  </Link>
                  ,{" "}
                  <Link href="/catalog/fn-36" className="font-medium text-ink-accent underline-offset-4 hover:underline">
                    ФН 36 мес.
                  </Link>
                  .
                </p>
              </Reveal>
            </div>
          ) : null}
          <Reveal className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
            {current.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Reveal>
          {current.length === 0 && (
            <p className="text-center text-[var(--ink-soft)]">Ничего не найдено. Смягчите фильтр или спросите Эву.</p>
          )}
          {current.length > 0 && (
            <p className="mt-8 text-center text-xs leading-relaxed text-[var(--ink-soft)]/70">
              Цены «от» и комплектация — ориентир; итоговую стоимость уточнит менеджер Эвобокс.
            </p>
          )}
        </Container>
      </section>
      {archived.length > 0 && !query && !active && (
        <section className="border-t border-[var(--line)] bg-amber-50/50 py-14">
          <Container>
            <Reveal>
              <h2 className="font-display text-xl font-bold text-[var(--ink)]">Архив и снятые с производства</h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--ink-soft)]">
                Модели для справки. Для новых заказов рекомендуем актуальные позиции.
              </p>
            </Reveal>
            <Reveal
              delay={60}
              className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3"
            >
              {archived.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </Reveal>
          </Container>
        </section>
      )}
      <section className="border-t border-[var(--line)] bg-[var(--paper-muted)] py-14">
        <Container className="max-w-xl">
          <Reveal>
            <h2 className="font-display text-xl font-bold text-[var(--ink)]">Не определились с моделью?</h2>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">
              Опишите нишу - подберём терминал или POS-комплект Эвотор.
            </p>
            <LeadForm
              formType="equipment"
              className="mt-6"
              title="Подобрать оборудование"
              submitLabel="Отправить"
            />
          </Reveal>
        </Container>
      </section>
    </>
  );
}

function FilterPill({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full border px-4 py-2.5 text-sm font-medium transition-[color,background-color,border-color,transform] duration-200 ease-out",
        active
          ? "border-[var(--signal)] bg-[var(--signal)] text-white"
          : "border-[var(--line)] bg-white text-[var(--ink-soft)] hover:border-[var(--signal)]/50",
      )}
    >
      {children}
    </Link>
  );
}

export const dynamic = 'force-dynamic';

import type { ReactNode } from "react";
import Link from "next/link";
import {
  getArchiveProducts,
  getCurrentProducts,
  productCategories,
  searchProducts,
} from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { LeadForm } from "@/components/ui/LeadForm";
import { ProductCard } from "@/components/ui/ProductCard";
import { cn } from "@/lib/utils/cn";

export const metadata = buildMetadata({
  title: "Каталог Эвотор — кассы, ФН, периферия и ПО",
  description:
    "Полный каталог Эвотор от EVOBOX: смарт-терминалы, Power, фискальные накопители, сканеры, весы, ОФД и приложения. Цены «от» как на официальном сайте.",
  path: "/catalog",
  keywords: [
    "каталог Эвотор",
    "купить смарт-терминал",
    "фискальный накопитель",
    "периферия Эвотор",
    "Power-POS",
  ],
});

type PageProps = {
  searchParams: { category?: string; q?: string };
};

export default function CatalogPage({ searchParams }: PageProps) {
  const active = searchParams.category;
  const query = searchParams.q?.trim() ?? "";
  const archived = getArchiveProducts();

  let current = query ? searchProducts(query) : getCurrentProducts();
  if (active) {
    current = current.filter((p) => p.category === active);
  }

  return (
    <>
      <PageHero
        eyebrow="Каталог"
        title="Каталог Эвотор"
        description="Терминалы, ФН, периферия, расходники и сервисы. Цены «от» — ориентир с официального сайта; точный комплект согласуем с вами."
      >
        <form className="mt-2 flex w-full max-w-xl flex-col gap-2 sm:flex-row" action="/catalog" method="get">
          {active ? <input type="hidden" name="category" value={active} /> : null}
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Поиск: Эвотор 7.3, ФН, сканер…"
            className="min-h-11 flex-1 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none ring-[var(--brand-accent)] focus:ring-2"
          />
          <button
            type="submit"
            className="min-h-11 rounded-xl bg-[var(--brand-accent)] px-5 text-sm font-semibold text-white hover:bg-[var(--brand-accent-hover)]"
          >
            Найти
          </button>
        </form>
        <div className="mt-6 flex flex-wrap gap-2">
          <FilterPill href={query ? `/catalog?q=${encodeURIComponent(query)}` : "/catalog"} active={!active}>
            Все категории
          </FilterPill>
          {productCategories.map((c) => {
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
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {current.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {current.length === 0 && (
            <p className="text-center text-slate-600">Ничего не найдено. Смягчите фильтр или спросите Эву.</p>
          )}
          {current.length > 0 && (
            <p className="mt-8 text-center text-xs leading-relaxed text-slate-500">
              Цены «от» и комплектация — ориентир; итоговую стоимость уточнит менеджер EVOBOX.
            </p>
          )}
        </Container>
      </section>
      {archived.length > 0 && !query && !active && (
        <section className="border-t border-slate-200 bg-amber-50/40 py-14">
          <Container>
            <h2 className="text-xl font-semibold text-slate-900">Архив и снятые с производства</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Модели для справки. Для новых заказов рекомендуем актуальные позиции.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {archived.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </Container>
        </section>
      )}
      <section className="border-t border-slate-200 bg-slate-50 py-14">
        <Container className="max-w-xl">
          <h2 className="text-xl font-semibold text-slate-900">Не определились с моделью?</h2>
          <p className="mt-2 text-sm text-slate-600">Опишите нишу — подберём терминал или POS-комплект Эвотор.</p>
          <LeadForm formType="equipment" className="mt-6" title="Подобрать оборудование" submitLabel="Отправить" />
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
        "inline-flex min-h-11 items-center rounded-full border px-4 py-2.5 text-sm font-medium transition-colors",
        active
          ? "border-[var(--brand-accent)] bg-[var(--brand-accent)] text-white"
          : "border-slate-200 bg-white text-slate-700 hover:border-[var(--brand-accent)]/50",
      )}
    >
      {children}
    </Link>
  );
}

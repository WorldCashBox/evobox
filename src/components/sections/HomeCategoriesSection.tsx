import Link from "next/link";
import { getProductCategories } from "@/lib/catalog";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export async function HomeCategoriesSection() {
  const productCategories = await getProductCategories();
  return (
    <Section id={homeAnchors.categories} className="bg-white">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand-accent)]">Каталог</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Весь ассортимент Эвотор
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              Терминалы, ФН, периферия, расходники и сервисы — цены «от» как на официальном сайте.
            </p>
          </div>
          <Link href="/catalog" className="text-sm font-semibold text-[var(--brand-accent)] hover:underline">
            Открыть каталог →
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {productCategories.map((c) => (
            <Link
              key={c}
              href={`/catalog?category=${encodeURIComponent(c)}`}
              className="rounded-full border border-slate-200 bg-[var(--surface-muted)] px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:border-[var(--brand-accent)] hover:bg-white"
            >
              {c}
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

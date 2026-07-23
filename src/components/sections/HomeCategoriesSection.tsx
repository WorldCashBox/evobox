import Link from "next/link";
import { getProductCategories } from "@/lib/catalog";
import { homeAnchors } from "@/data/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

export async function HomeCategoriesSection() {
  const productCategories = await getProductCategories();
  return (
    <Section id={homeAnchors.categories} className="bg-[var(--paper)]">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-[var(--ink-soft)]">Каталог</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              Весь ассортимент Эвотор
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--ink-soft)]">
              Терминалы, ФН, периферия, расходники и сервисы — с ценами «от» и подбором под нишу.
            </p>
          </div>
          <Link
            href="/catalog"
            className="min-h-11 inline-flex items-center text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
          >
            Открыть каталог
          </Link>
        </div>
        <ul className="mt-8 flex flex-wrap gap-2">
          {productCategories.map((c) => (
            <li key={c}>
              <Link
                href={`/catalog?category=${encodeURIComponent(c)}`}
                className="inline-flex min-h-11 items-center rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper-muted)] px-4 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--signal)]/40 hover:bg-[var(--paper)]"
              >
                {c}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

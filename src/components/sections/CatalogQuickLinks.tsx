import Link from "next/link";
import { getCurrentProducts } from "@/lib/catalog";
import { Container } from "@/components/layout/Container";

/** Быстрый переход к моделям в каталоге (аналог блока «Онлайн-кассы» в меню) */
export async function CatalogQuickLinks() {
  const products = await getCurrentProducts();

  return (
    <section className="border-b border-[var(--line)] bg-[var(--paper-muted)] py-4 sm:py-5" aria-label="Модели в каталоге">
      <Container>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <p className="shrink-0 text-xs text-[var(--ink-soft)]">Онлайн-кассы</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-2">
            {products.map((p) => (
              <Link
                key={p.slug}
                href={`/catalog/${p.slug}`}
                className="text-sm font-medium text-[var(--ink)] transition-colors hover:text-ink-accent"
              >
                {p.name}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </section>
  );
}

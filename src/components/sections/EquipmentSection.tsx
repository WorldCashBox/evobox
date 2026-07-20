import Link from "next/link";
import { homeAnchors } from "@/data/navigation";
import { getLandingEquipment } from "@/data/products";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/ProductCard";

export function EquipmentSection() {
  const list = getLandingEquipment().slice(0, 6);

  return (
    <section id={homeAnchors.equipment} className="scroll-mt-24 bg-[var(--paper-muted)] py-16 sm:py-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-ink-accent">
              Оборудование
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              Линейка Эвотор
            </h2>
            <p className="mt-3 text-pretty text-[var(--ink-soft)]">
              Цены «от» — как на официальном сайте. Комплект и акции уточним под вашу точку.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/catalog">Весь каталог</Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}

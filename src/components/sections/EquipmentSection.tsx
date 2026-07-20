import Link from "next/link";
import { homeAnchors } from "@/data/navigation";
import { getLandingEquipment } from "@/lib/catalog";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/ui/ProductCard";

export async function EquipmentSection() {
  const all = await getLandingEquipment();
  const list = all.slice(0, 5);
  const [lead, ...rest] = list;

  return (
    <section id={homeAnchors.equipment} className="scroll-mt-24 bg-[var(--paper-muted)] py-16 sm:py-24">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              Линейка Эвотор
            </h2>
            <p className="mt-3 text-pretty text-base text-[var(--ink-soft)]">
              Цены «от» — ориентир. Комплект и акции уточним под вашу точку.
            </p>
          </div>
          <Link
            href="/catalog"
            className="text-sm font-semibold text-ink-accent underline-offset-4 hover:underline"
          >
            Весь каталог
          </Link>
        </Reveal>
        <Reveal delay={80} className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {lead ? <ProductCard product={lead} featured /> : null}
          {rest.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

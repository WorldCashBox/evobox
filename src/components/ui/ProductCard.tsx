import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatProductPrice } from "@/data/products";
import { Badge } from "./badge";
import { Button } from "./button";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const priceLabel = formatProductPrice(product);
  const isDiscontinued = product.status === "discontinued";
  const href = isDiscontinued ? "/catalog/evotor-7-3" : `/catalog/${product.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-white transition hover:border-[var(--signal)]/35">
      <Link href={`/catalog/${product.slug}`} className="relative block aspect-[4/3] bg-[var(--paper-muted)]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-5 transition duration-300 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {product.status !== "current" && (
          <div className="absolute left-3 top-3">
            <Badge variant="secondary">{isDiscontinued ? "Снят с производства" : "Архив"}</Badge>
          </div>
        )}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold tracking-tight text-[var(--ink)]">
          <Link href={`/catalog/${product.slug}`} className="hover:text-ink-accent">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]/85">
          {product.shortDescription}
        </p>
        <p className="mt-3 font-display text-base font-bold tabular-nums text-ink-accent">{priceLabel}</p>
        {product.statusNote && (
          <p className="mt-2 text-xs text-amber-800">{product.statusNote}</p>
        )}
        <div className="mt-5">
          <Button asChild className="w-full">
            <Link href={isDiscontinued ? href : `${href}#lead-form`}>
              {isDiscontinued ? "Смотреть Эвотор 7.3" : "Оставить заявку"}
            </Link>
          </Button>
          {!isDiscontinued && (
            <Link
              href={`/catalog/${product.slug}`}
              className="mt-3 block text-center text-sm font-medium text-[var(--ink-soft)] underline-offset-2 hover:text-ink-accent hover:underline"
            >
              Подробнее
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

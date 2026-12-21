import { availability } from "@/lib/availability";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatProductPrice } from "@/data/products";
import { Badge } from "./badge";
import { cn } from "@/lib/utils/cn";

type ProductCardProps = {
  product: Product;
  /** Wider tile for home equipment lead */
  featured?: boolean;
};

export function ProductCard({ product, featured = false }: ProductCardProps) {
  const priceLabel = formatProductPrice(product);
  const offer = availability(product);
  const isDiscontinued = product.status === "discontinued";
  const detailHref = `/catalog/${product.slug}`;
  const actionHref = `${detailHref}#lead-form`;

  return (
    <article
      className={cn(
        "flex h-full flex-col bg-[var(--paper)]",
        featured && "sm:col-span-2 sm:flex-row",
      )}
    >
      <Link
        href={detailHref}
        className={cn(
          "group relative block overflow-hidden bg-[var(--paper-muted)]/40",
          featured ? "aspect-[4/3] sm:aspect-auto sm:w-[48%] sm:min-h-[280px]" : "aspect-[4/3]",
        )}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="card-media-zoom object-contain p-6 sm:p-8"
          sizes={featured ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          quality={featured ? 90 : 80}
        />
        {product.status !== "current" && (
          <div className="absolute left-3 top-3">
            <Badge variant="secondary">{isDiscontinued ? "Снят с производства" : "Архив"}</Badge>
          </div>
        )}
      </Link>
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col px-5 pb-5 pt-1",
          featured && "justify-center px-6 py-6 sm:px-8 sm:py-8",
        )}
      >
        <h3
          className={cn(
            "font-display font-bold tracking-tight text-[var(--ink)]",
            featured ? "text-2xl sm:text-3xl" : "text-lg",
          )}
        >
          <Link href={detailHref} className="hover:text-ink-accent">
            {product.name}
          </Link>
        </h3>
        <p
          className={cn(
            "mt-2 flex-1 leading-relaxed text-[var(--ink-soft)]",
            featured ? "text-base sm:max-w-md" : "text-sm",
          )}
        >
          {product.shortDescription}
        </p>
        <p
          className={cn(
            "mt-3 font-display font-bold tabular-nums text-[var(--ink)]",
            featured ? "text-xl" : "text-base",
          )}
        >
          {priceLabel}
        </p>
        {product.status === "current" && <p className="mt-2 break-words text-sm font-medium text-[var(--ink-soft)]">{offer.label}</p>}
        {product.statusNote ? <p className="mt-2 text-xs text-[var(--ink-soft)]">{product.statusNote}</p> : null}
        <div className={cn("mt-4 flex items-baseline gap-4", featured && "mt-6")}>
          <Link href={actionHref} className="text-sm font-semibold text-ink-accent hover:underline">
            {offer.action}
          </Link>
          {!isDiscontinued ? (
            <Link href={detailHref} className="text-sm text-[var(--ink-soft)] hover:text-[var(--ink)]">
              Подробнее
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

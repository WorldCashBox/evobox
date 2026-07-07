import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatProductPrice } from "@/data/products";
import { Badge } from "./badge";
import { Button } from "./button";
import { homeAnchors } from "@/data/navigation";

type ProductCardProps = {
  product: Product;
};

const cardLinkClass =
  "font-medium text-slate-600 underline-offset-2 transition-colors hover:text-[var(--brand-accent)]";

export function ProductCard({ product }: ProductCardProps) {
  const priceLabel = formatProductPrice(product);
  const isDiscontinued = product.status === "discontinued";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/catalog/${product.slug}`} className="relative block aspect-[4/3] bg-slate-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {product.status !== "current" && (
          <div className="absolute left-3 top-3">
            <Badge variant="secondary">{isDiscontinued ? "Снят с производства" : "Архив"}</Badge>
          </div>
        )}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{product.shortDescription}</p>
        <p className="mt-3 text-base font-bold text-[var(--brand-accent)]">{priceLabel}</p>
        {product.statusNote && (
          <p className="mt-2 text-xs text-amber-800">{product.statusNote}</p>
        )}
        <div className="mt-5 flex w-full flex-col gap-3">
          {!isDiscontinued ? (
            <>
              <Button asChild className="w-full">
                <Link href={`/catalog/${product.slug}#lead-form`}>Оставить заявку</Link>
              </Button>
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm">
                <Link href={`/catalog/${product.slug}`} className={cardLinkClass}>
                  Подробнее
                </Link>
                <span className="text-slate-300" aria-hidden>
                  ·
                </span>
                <Link href={`/?intent=consultation#${homeAnchors.leadForm}`} className={cardLinkClass}>
                  Консультация
                </Link>
              </div>
            </>
          ) : (
            <>
              <Button asChild className="w-full">
                <Link href="/catalog/evotor-7-3">Смотреть Эвотор 7.3</Link>
              </Button>
              <div className="text-center">
                <Link href={`/catalog/${product.slug}`} className={cardLinkClass}>
                  Подробнее об архивной модели
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

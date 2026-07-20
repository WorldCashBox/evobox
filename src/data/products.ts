/**
 * Sync seed helpers for client components (Eva) and build-time fallbacks.
 * Server pages should prefer async helpers from `@/lib/catalog` (seed + runtime).
 */
import type { Product } from "@/types/product";
import imported from "./products.imported.json";

const list = imported as Product[];

export const products: Product[] = list;

export const productCategories = Array.from(new Set(products.map((p) => p.category)));

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCurrentProducts(): Product[] {
  return products.filter((p) => p.status === "current");
}

export function getArchiveProducts(): Product[] {
  return products.filter((p) => p.status !== "current");
}

export function getProductsByCategory(category: string): Product[] {
  return getCurrentProducts().filter((p) => p.category === category);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return getCurrentProducts();
  return getCurrentProducts().filter((p) => {
    const hay = [
      p.name,
      p.shortDescription,
      p.category,
      p.subcategory ?? "",
      ...(p.tags ?? []),
      ...(p.highlights ?? []),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

export function formatProductPrice(p: Pick<Product, "status" | "priceFromRub" | "priceNote">): string {
  if (p.status === "discontinued" && p.priceFromRub <= 0) {
    return "—";
  }
  if (p.priceFromRub <= 0) return p.priceNote ? p.priceNote : "уточняйте";
  const base = `от ${p.priceFromRub.toLocaleString("ru-RU")} ₽`;
  return p.priceNote ? `${base} (${p.priceNote})` : base;
}

export function getLandingEquipment(): Product[] {
  const order = [
    "evotor-6",
    "evotor-5i",
    "evotor-5-st",
    "evotor-7-3",
    "evotor-10",
    "evotor-power-st",
    "evotor-power-pos-base",
  ];
  return order.map((id) => products.find((p) => p.id === id)).filter(Boolean) as Product[];
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const fromSlugs: Product[] = [];
  for (const slug of product.relatedSlugs ?? []) {
    const related = getProductBySlug(slug);
    if (related && related.status === "current" && related.id !== product.id) {
      fromSlugs.push(related);
    }
  }
  if (fromSlugs.length >= limit) return fromSlugs.slice(0, limit);
  const sameCat = getCurrentProducts().filter(
    (p) => p.category === product.category && p.id !== product.id && !fromSlugs.some((x) => x.id === p.id),
  );
  return [...fromSlugs, ...sameCat].slice(0, limit);
}

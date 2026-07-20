import { NextResponse } from "next/server";
import { listProducts } from "@/lib/catalog";

/** Public slim catalog for client widgets (Eva). Runtime merges over seed. */
export async function GET() {
  const products = await listProducts();
  const slim = products.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    priceFromRub: p.priceFromRub,
    status: p.status,
    category: p.category,
    image: p.image,
    shortDescription: p.shortDescription,
  }));
  return NextResponse.json(
    { products: slim },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    },
  );
}

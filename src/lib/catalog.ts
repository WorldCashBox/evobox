import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { Product, ProductStatus } from "@/types/product";
import seedImported from "@/data/products.imported.json";

const CATALOG_DIR = path.join(process.cwd(), "data");
const CATALOG_FILE = path.join(CATALOG_DIR, "catalog.json");
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type CatalogPatch = {
  slug: string;
  name?: string;
  priceFromRub?: number;
  status?: ProductStatus;
  sourceUrl?: string;
  image?: string;
  category?: string;
  discontinued?: boolean;
};

export type CatalogMergeReport = {
  changed: boolean;
  updatedAt: string;
  diff: Array<{
    slug: string;
    type: "added" | "price" | "status" | "sourceUrl" | "image" | "name";
    from?: number | string;
    to?: number | string;
    priceFromRub?: number;
  }>;
};

function isValidSlug(slug: unknown): slug is string {
  return typeof slug === "string" && SLUG_RE.test(slug) && slug.length <= 120;
}

function seedProducts(): Product[] {
  return structuredClone(seedImported as Product[]);
}

async function ensureCatalogDir(): Promise<void> {
  await mkdir(CATALOG_DIR, { recursive: true });
}

async function readRuntimeCatalog(): Promise<Product[] | null> {
  try {
    const raw = await readFile(CATALOG_FILE, "utf-8");
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return null;
    return parsed.filter((item): item is Product => {
      if (!item || typeof item !== "object") return false;
      const p = item as Product;
      return isValidSlug(p.slug) && typeof p.name === "string";
    });
  } catch {
    return null;
  }
}

/** Seed + runtime overrides (runtime wins by slug). */
export async function listProducts(): Promise<Product[]> {
  const bySlug = new Map<string, Product>();
  for (const p of seedProducts()) {
    bySlug.set(p.slug, p);
  }
  const runtime = await readRuntimeCatalog();
  if (runtime) {
    for (const p of runtime) {
      bySlug.set(p.slug, p);
    }
  }
  return Array.from(bySlug.values());
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  if (!isValidSlug(slug)) return undefined;
  const products = await listProducts();
  return products.find((p) => p.slug === slug);
}

export async function getCurrentProducts(): Promise<Product[]> {
  const products = await listProducts();
  return products.filter((p) => p.status === "current");
}

export async function getArchiveProducts(): Promise<Product[]> {
  const products = await listProducts();
  return products.filter((p) => p.status !== "current");
}

export async function getProductCategories(): Promise<string[]> {
  const products = await listProducts();
  return Array.from(new Set(products.map((p) => p.category)));
}

export async function searchProducts(query: string): Promise<Product[]> {
  const q = query.trim().toLowerCase();
  const current = await getCurrentProducts();
  if (!q) return current;
  return current.filter((p) => {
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

export function formatProductPrice(p: Product): string {
  if (p.status === "discontinued" && p.priceFromRub <= 0) {
    return "—";
  }
  if (p.priceFromRub <= 0) return p.priceNote ? p.priceNote : "уточняйте";
  const base = `от ${p.priceFromRub.toLocaleString("ru-RU")} ₽`;
  return p.priceNote ? `${base} (${p.priceNote})` : base;
}

export async function getLandingEquipment(): Promise<Product[]> {
  const order = [
    "evotor-6",
    "evotor-5i",
    "evotor-5-st",
    "evotor-7-3",
    "evotor-10",
    "evotor-power-st",
    "evotor-power-pos-base",
  ];
  const products = await listProducts();
  return order.map((id) => products.find((p) => p.id === id)).filter(Boolean) as Product[];
}

export async function getRelatedProducts(product: Product, limit = 3): Promise<Product[]> {
  const fromSlugs: Product[] = [];
  for (const slug of product.relatedSlugs ?? []) {
    const related = await getProductBySlug(slug);
    if (related && related.status === "current" && related.id !== product.id) {
      fromSlugs.push(related);
    }
  }
  if (fromSlugs.length >= limit) return fromSlugs.slice(0, limit);
  const current = await getCurrentProducts();
  const sameCat = current.filter(
    (p) => p.category === product.category && p.id !== product.id && !fromSlugs.some((x) => x.id === p.id),
  );
  return [...fromSlugs, ...sameCat].slice(0, limit);
}

function stubFromPatch(patch: CatalogPatch): Product | null {
  if (!isValidSlug(patch.slug)) return null;
  const name = (patch.name || patch.slug).trim();
  const discontinued = Boolean(patch.discontinued) || patch.status === "discontinued";
  const priceFromRub =
    typeof patch.priceFromRub === "number" && Number.isFinite(patch.priceFromRub)
      ? Math.max(0, Math.floor(patch.priceFromRub))
      : 0;
  const category = (patch.category || "Смарт-терминалы").trim() || "Смарт-терминалы";
  return {
    id: patch.slug,
    slug: patch.slug,
    name,
    shortDescription: `${name} — оборудование Эвотор. Подбор и внедрение у партнёра EVOBOX во Владивостоке.`,
    fullDescription: `${name}. Цену и комплектацию сверяем с официальным прайсом Эвотор. Оставьте заявку — подскажем, подходит ли модель под вашу точку.`,
    image: patch.image || "/images/products/evotor-6.jpg",
    priceFromRub,
    specifications: [{ label: "Производитель", value: "Эвотор" }],
    status: discontinued ? "discontinued" : "current",
    statusNote: discontinued ? "Снят с производства по данным производителя" : undefined,
    sourceUrl: patch.sourceUrl || `https://evotor.ru/product/${patch.slug}/`,
    category,
    highlights: ["Официальный прайс", "Подбор EVOBOX"],
    tags: [category.toLowerCase(), patch.slug],
  };
}

function parsePatches(body: unknown): CatalogPatch[] | null {
  if (!body || typeof body !== "object") return null;
  const products = (body as { products?: unknown }).products;
  if (!Array.isArray(products)) return null;
  const patches: CatalogPatch[] = [];
  for (const item of products) {
    if (!item || typeof item !== "object") continue;
    const raw = item as Record<string, unknown>;
    if (!isValidSlug(raw.slug)) continue;
    const patch: CatalogPatch = { slug: raw.slug };
    if (typeof raw.name === "string") patch.name = raw.name.trim();
    if (typeof raw.priceFromRub === "number" && Number.isFinite(raw.priceFromRub)) {
      patch.priceFromRub = Math.max(0, Math.floor(raw.priceFromRub));
    }
    if (raw.status === "current" || raw.status === "archive" || raw.status === "discontinued") {
      patch.status = raw.status;
    }
    if (typeof raw.sourceUrl === "string") patch.sourceUrl = raw.sourceUrl.trim();
    if (typeof raw.image === "string") patch.image = raw.image.trim();
    if (typeof raw.category === "string") patch.category = raw.category.trim();
    if (typeof raw.discontinued === "boolean") patch.discontinued = raw.discontinued;
    patches.push(patch);
  }
  return patches;
}

/** Merge Hub patches into runtime catalog (seed as base). Persists full merged list. */
export async function mergeCatalogPatches(body: unknown): Promise<CatalogMergeReport | null> {
  const patches = parsePatches(body);
  if (!patches) return null;

  const products = await listProducts();
  const diff: CatalogMergeReport["diff"] = [];
  let changed = false;

  for (const patch of patches) {
    const idx = products.findIndex(
      (p) => p.slug === patch.slug || (patch.sourceUrl && p.sourceUrl === patch.sourceUrl),
    );

    if (idx === -1) {
      const price = patch.priceFromRub ?? 0;
      const discontinued = Boolean(patch.discontinued) || patch.status === "discontinued";
      if (!price && !discontinued) continue;
      const stub = stubFromPatch(patch);
      if (!stub) continue;
      products.push(stub);
      diff.push({ slug: patch.slug, type: "added", priceFromRub: stub.priceFromRub });
      changed = true;
      continue;
    }

    const prev = products[idx];

    if (
      typeof patch.priceFromRub === "number" &&
      patch.priceFromRub > 0 &&
      prev.priceFromRub !== patch.priceFromRub
    ) {
      diff.push({
        slug: patch.slug,
        type: "price",
        from: prev.priceFromRub,
        to: patch.priceFromRub,
      });
      prev.priceFromRub = patch.priceFromRub;
      changed = true;
    }

    const wantDiscontinued =
      Boolean(patch.discontinued) || patch.status === "discontinued";
    if (wantDiscontinued && prev.status !== "discontinued") {
      prev.status = "discontinued";
      prev.statusNote = prev.statusNote || "Снят с производства по данным производителя";
      diff.push({ slug: patch.slug, type: "status", to: "discontinued" });
      changed = true;
    } else if (patch.status && patch.status !== "discontinued" && prev.status !== patch.status) {
      prev.status = patch.status;
      if (patch.status === "current") prev.statusNote = undefined;
      diff.push({ slug: patch.slug, type: "status", to: patch.status });
      changed = true;
    }

    if (patch.sourceUrl && prev.sourceUrl !== patch.sourceUrl) {
      diff.push({
        slug: patch.slug,
        type: "sourceUrl",
        from: prev.sourceUrl,
        to: patch.sourceUrl,
      });
      prev.sourceUrl = patch.sourceUrl;
      changed = true;
    }

    if (patch.image && prev.image !== patch.image) {
      prev.image = patch.image;
      diff.push({ slug: patch.slug, type: "image", to: patch.image });
      changed = true;
    }

    if (patch.name && prev.name !== patch.name) {
      prev.name = patch.name;
      diff.push({ slug: patch.slug, type: "name", to: patch.name });
      changed = true;
    }

    if (patch.category && prev.category !== patch.category) {
      prev.category = patch.category;
      changed = true;
    }
  }

  if (changed) {
    await ensureCatalogDir();
    await writeFile(CATALOG_FILE, JSON.stringify(products, null, 2) + "\n", "utf-8");
  }

  return {
    changed,
    updatedAt: new Date().toISOString(),
    diff,
  };
}

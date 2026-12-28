import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { Product, ProductSpec, ProductStatus } from "@/types/product";
import seedImported from "@/data/products.imported.json";
import { published } from "./cms-catalog";

const CATALOG_DIR = path.join(process.cwd(), "data");
const CATALOG_FILE = path.join(CATALOG_DIR, "catalog.json");
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type CatalogPatch = {
  slug: string;
  name?: string;
  shortDescription?: string;
  fullDescription?: string;
  priceFromRub?: number;
  status?: ProductStatus;
  sourceUrl?: string;
  image?: string;
  category?: string;
  discontinued?: boolean;
  specifications?: ProductSpec[];
  highlights?: string[];
  tags?: string[];
};

export type CatalogMergeReport = {
  changed: boolean;
  updatedAt: string;
  diff: Array<{
    slug: string;
    type: "added" | "price" | "status" | "sourceUrl" | "image" | "name" | "content";
    from?: number | string;
    to?: number | string;
    priceFromRub?: number;
  }>;
};

function isValidSlug(slug: unknown): slug is string {
  return typeof slug === "string" && SLUG_RE.test(slug) && slug.length <= 120;
}

function isSpec(value: unknown): value is ProductSpec {
  if (!value || typeof value !== "object") return false;
  const s = value as ProductSpec;
  return typeof s.label === "string" && s.label.trim().length > 0 && typeof s.value === "string";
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

const HIDDEN_PRODUCT_SLUGS = new Set(["token-etsp2-0"]);

function isOfficialEvotorProduct(product: Product): boolean {
  return /^https:\/\/evotor\.ru\/product\/[a-z0-9-]+\/?$/i.test(product.sourceUrl || "");
}

function visibleProducts(products: Product[]): Product[] {
  return products.filter((product) => !HIDDEN_PRODUCT_SLUGS.has(product.slug));
}

/** Weekly Evotor import writes prices and new cards into the seed catalog. */
function applyEvotorSeed(products: Product[], seed: Product[]): Product[] {
  const bySlug = new Map(products.map((product) => [product.slug, product]));
  for (const item of seed) {
    if (!isOfficialEvotorProduct(item)) continue;
    const prev = bySlug.get(item.slug);
    if (!prev) {
      bySlug.set(item.slug, item);
      continue;
    }
    bySlug.set(item.slug, {
      ...prev,
      priceFromRub: item.priceFromRub,
      status: item.status,
      statusNote: item.statusNote,
      sourceUrl: item.sourceUrl,
      image: item.image || prev.image,
    });
  }
  return Array.from(bySlug.values());
}

/** CMS or local cards, then weekly Evotor prices and any new official cards. */
export async function listProducts(): Promise<Product[]> {
  const seed = seedProducts();
  const local = await localProducts();
  const cms = await published();
  const bySlug = new Map<string, Product>();
  for (const product of cms ?? local) bySlug.set(product.slug, product);
  if (cms) {
    for (const product of local) {
      if (!bySlug.has(product.slug)) bySlug.set(product.slug, product);
    }
  }
  return visibleProducts(applyEvotorSeed(Array.from(bySlug.values()), seed));
}

async function localProducts(): Promise<Product[]> {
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
  return order.map((id) => products.find((p) => p.id === id && p.status === "current")).filter(Boolean) as Product[];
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

function productFromPatch(patch: CatalogPatch): Product | null {
  if (!isValidSlug(patch.slug)) return null;
  const name = (patch.name || patch.slug).trim();
  const discontinued = Boolean(patch.discontinued) || patch.status === "discontinued";
  const priceFromRub =
    typeof patch.priceFromRub === "number" && Number.isFinite(patch.priceFromRub)
      ? Math.max(0, Math.floor(patch.priceFromRub))
      : 0;
  const category = (patch.category || "Смарт-терминалы").trim() || "Смарт-терминалы";
  const shortDescription =
    patch.shortDescription?.trim() ||
    `${name} — оборудование Эвотор. Подбор и внедрение у партнёра Эвобокс во Владивостоке.`;
  const fullDescription =
    patch.fullDescription?.trim() ||
    `${name}. Цену и комплектацию сверяем с официальным прайсом Эвотор. Оставьте заявку — подскажем, подходит ли модель под вашу точку.`;
  const specifications =
    patch.specifications && patch.specifications.length > 0
      ? patch.specifications
      : [{ label: "Производитель", value: "Эвотор" }];
  const highlights =
    patch.highlights && patch.highlights.length > 0
      ? patch.highlights
      : ["Официальный прайс", "Подбор Эвобокс"];
  const tags =
    patch.tags && patch.tags.length > 0 ? patch.tags : [category.toLowerCase(), patch.slug];

  return {
    id: patch.slug,
    slug: patch.slug,
    name,
    shortDescription,
    fullDescription,
    image: patch.image || "/images/products/evotor-6.jpg",
    priceFromRub,
    specifications,
    status: discontinued ? "discontinued" : patch.status === "archive" ? "archive" : "current",
    statusNote: discontinued ? "Снят с производства по данным производителя" : undefined,
    sourceUrl: patch.sourceUrl || `https://evotor.ru/product/${patch.slug}/`,
    category,
    highlights,
    tags,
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
    if (typeof raw.shortDescription === "string") patch.shortDescription = raw.shortDescription.trim();
    if (typeof raw.fullDescription === "string") patch.fullDescription = raw.fullDescription.trim();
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
    if (Array.isArray(raw.specifications)) {
      const specs = raw.specifications.filter(isSpec).map((s) => ({
        label: s.label.trim(),
        value: String(s.value).trim(),
      }));
      if (specs.length) patch.specifications = specs;
    }
    if (Array.isArray(raw.highlights)) {
      const highlights = raw.highlights
        .filter((h): h is string => typeof h === "string" && h.trim().length > 0)
        .map((h) => h.trim())
        .slice(0, 12);
      if (highlights.length) patch.highlights = highlights;
    }
    if (Array.isArray(raw.tags)) {
      const tags = raw.tags
        .filter((t): t is string => typeof t === "string" && t.trim().length > 0)
        .map((t) => t.trim())
        .slice(0, 20);
      if (tags.length) patch.tags = tags;
    }
    patches.push(patch);
  }
  return patches;
}

function specsEqual(a: ProductSpec[] | undefined, b: ProductSpec[] | undefined): boolean {
  if (!a && !b) return true;
  if (!a || !b || a.length !== b.length) return false;
  return a.every((s, i) => s.label === b[i].label && s.value === b[i].value);
}

function stringsEqual(a: string[] | undefined, b: string[] | undefined): boolean {
  if (!a && !b) return true;
  if (!a || !b || a.length !== b.length) return false;
  return a.every((v, i) => v === b[i]);
}

/** Merge Hub patches into runtime catalog (seed as base). Persists full merged list. */
export async function mergeCatalogPatches(body: unknown): Promise<CatalogMergeReport | null> {
  const patches = parsePatches(body);
  if (!patches) return null;

  const products = await localProducts();
  const diff: CatalogMergeReport["diff"] = [];
  let changed = false;

  for (const patch of patches) {
    const idx = products.findIndex(
      (p) => p.slug === patch.slug || (patch.sourceUrl && p.sourceUrl === patch.sourceUrl),
    );

    if (idx === -1) {
      const price = patch.priceFromRub ?? 0;
      const discontinued = Boolean(patch.discontinued) || patch.status === "discontinued";
      const hasContent = Boolean(patch.shortDescription || patch.fullDescription || patch.specifications?.length);
      if (!price && !discontinued && !hasContent) continue;
      const created = productFromPatch(patch);
      if (!created) continue;
      products.push(created);
      diff.push({ slug: patch.slug, type: "added", priceFromRub: created.priceFromRub });
      changed = true;
      continue;
    }

    const prev = products[idx];
    let contentChanged = false;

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
      contentChanged = true;
    }

    if (patch.shortDescription && prev.shortDescription !== patch.shortDescription) {
      prev.shortDescription = patch.shortDescription;
      contentChanged = true;
    }

    if (patch.fullDescription && prev.fullDescription !== patch.fullDescription) {
      prev.fullDescription = patch.fullDescription;
      contentChanged = true;
    }

    if (patch.specifications && !specsEqual(prev.specifications, patch.specifications)) {
      prev.specifications = patch.specifications;
      contentChanged = true;
    }

    if (patch.highlights && !stringsEqual(prev.highlights, patch.highlights)) {
      prev.highlights = patch.highlights;
      contentChanged = true;
    }

    if (patch.tags && !stringsEqual(prev.tags, patch.tags)) {
      prev.tags = patch.tags;
      contentChanged = true;
    }

    if (contentChanged) {
      diff.push({ slug: patch.slug, type: "content" });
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

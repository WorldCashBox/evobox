import { createHash, createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { link, mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import type { Product } from "@/types/product";

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const image = z.string().regex(/^\/images\/[a-zA-Z0-9_./-]+$/).refine(v => !v.includes(".."));
const category = z.object({ id: z.string(), name: z.string().min(1) });
const taxonomy = z.object({ categories: z.array(category.extend({ subcategories: z.array(category) })) });
const product = z.object({
  id: z.string().min(1), name: z.string().min(1), description: z.string().min(1),
  stock: z.number().nonnegative().optional(), inStock: z.boolean().optional(),
  sales: z.object({ backorder: z.boolean().optional(), leadTime: z.string().max(80).optional(),
    showQuantity: z.boolean().optional() }).strict().optional(),
  price: z.number().nonnegative().default(0), image, images: z.array(image).default([]),
  category: z.string(), subcategory: z.string().optional(), features: z.array(z.string()),
  specifications: z.record(z.string(), z.string()).default({}),
  storefront: z.object({
    specOrder: z.array(z.string()), hasGallery: z.boolean(),
    evobox: z.object({
      slug, shortDescription: z.string(), sourceUrl: z.string(),
      status: z.enum(["current", "archive", "discontinued"]),
      tags: z.array(z.string()).optional(), relatedSlugs: z.array(slug).optional(),
      priceNote: z.string().optional(), statusNote: z.string().optional(),
    }),
  }),
});
const release = z.object({
  org_id: z.literal("wcb"), site_key: z.literal("evobox"), environment: z.literal("production"),
  renderer_contract: z.literal("worldcashbox-catalog@1"), release_id: z.string().uuid(),
  release_number: z.number().int().positive(), manifest_checksum: z.string().regex(/^sha256:[a-f0-9]{64}$/),
  entries: z.array(z.object({ content_type: z.string(), schema_version: z.literal(1),
    entry_key: z.string(), payload: z.unknown() })).min(1),
});

export function decode(raw: string) {
  const data = release.parse(JSON.parse(raw));
  // Sites signs canonical JSON. Preserve Python number formatting when checking the envelope.
  const envelope = raw.replace(',"manifest_checksum":"' + data.manifest_checksum + '"', "");
  if (data.manifest_checksum !== "sha256:" + createHash("sha256").update(envelope).digest("hex"))
    throw Error("Checksum mismatch");
  const [first, ...items] = data.entries;
  if (first.content_type !== "catalog.taxonomy" || first.entry_key !== "catalog:taxonomy") throw Error("Taxonomy missing");
  const { categories } = taxonomy.parse(first.payload);
  const seen = new Set<string>();
  const ids = new Set<string>();
  const products = items.map((entry): Product => {
    const p = product.parse(entry.payload);
    const extra = p.storefront.evobox;
    const cat = categories.find(c => c.id === p.category);
    const sub = cat?.subcategories.find(c => c.id === p.subcategory);
    if (!cat || (p.subcategory && !sub) || entry.content_type !== "product" ||
        entry.entry_key !== "product:" + p.id || seen.has(extra.slug) || ids.has(p.id)) throw Error("Invalid product");
    seen.add(extra.slug);
    ids.add(p.id);
    const labels = Array.from(new Set([...p.storefront.specOrder, ...Object.keys(p.specifications)]));
    return {
      ...extra, id: p.id, name: p.name, image: p.image, category: cat.name,
      ...(sub && { subcategory: sub.name }), fullDescription: p.description,
      stock: p.stock, inStock: p.inStock, sales: p.sales,
      priceFromRub: p.price, highlights: p.features,
      ...((p.images.length || p.storefront.hasGallery) && { gallery: p.images }),
      specifications: labels.filter(k => Object.hasOwn(p.specifications, k))
        .map(label => ({ label, value: p.specifications[label] })),
    };
  });
  return { data, products };
}

function directory() {
  const dir = process.env.CMS_CATALOG_STORE;
  if (!dir || !path.isAbsolute(dir) || !path.relative(process.cwd(), dir).startsWith("..")) throw Error("External storage required");
  return dir;
}

export async function published(): Promise<Product[] | null> {
  if (process.env.CMS_CATALOG_PUBLIC_RENDER_MODE !== "cms") return null;
  let dir: string;
  try { dir = directory(); } catch {
    console.error("[catalog] Public catalog storage unavailable, using local catalog");
    return null;
  }
  const candidates: string[] = [];
  try {
    const pointer = JSON.parse(await readFile(path.join(dir, "current.json"), "utf8"));
    candidates.push(z.string().uuid().parse(pointer.release_id));
  } catch { /* use the configured release as a compatibility fallback */ }
  try {
    const configured = z.string().uuid().parse(process.env.CMS_CATALOG_PUBLIC_RELEASE_ID);
    if (!candidates.includes(configured)) candidates.push(configured);
  } catch { /* no configured fallback */ }
  for (const releaseId of candidates) {
    try {
      const result = decode(await readFile(path.join(dir, releaseId + ".json"), "utf8"));
      if (result.data.release_id === releaseId) return result.products;
    } catch { /* try the next candidate */ }
  }
  console.error("[catalog] Public release unavailable, using local catalog");
  return null;
}

export async function receive(request: Request) {
  const key = process.env.CMS_CATALOG_DELIVERY_SECRET;
  if (!key || key.length < 32) return new Response(null, { status: 503 });
  const signature = request.headers.get("X-WCB-Release-Signature") ?? "";
  if (!/^sha256=[a-f0-9]{64}$/.test(signature)) return new Response(null, { status: 401 });
  const body = await request.text();
  const expected = createHmac("sha256", key).update(body).digest();
  if (!timingSafeEqual(expected, Buffer.from(signature.slice(7), "hex"))) return new Response(null, { status: 401 });
  let parsed;
  try { parsed = decode(body); } catch { return new Response(null, { status: 422 }); }
  const { release_id, manifest_checksum, release_number } = parsed.data;
  const dir = directory();
  await mkdir(dir, { recursive: true });
  const target = path.join(dir, release_id + ".json");
  const tmp = path.join(dir, randomUUID() + ".tmp");
  let replay = false;
  try {
    await writeFile(tmp, body, { flag: "wx" });
    try { await link(tmp, target); } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "EEXIST") throw e;
      if (await readFile(target, "utf8") !== body) return new Response(null, { status: 409 });
      replay = true;
    }
  } finally { await rm(tmp, { force: true }); }
  const applied_at = new Date().toISOString();
  const ack = { release_id, manifest_checksum, applied_at, replay };
  await writeFile(tmp, JSON.stringify({ release_id, manifest_checksum, observed_at: applied_at }));
  await rename(tmp, path.join(dir, release_number.toString().padStart(16, "0") + ".ack"));
  let promote = true;
  try {
    const current = JSON.parse(await readFile(path.join(dir, "current.json"), "utf8"));
    const currentNumber = Number(current.release_number);
    promote = !Number.isSafeInteger(currentNumber) || currentNumber <= release_number;
  } catch { /* no public pointer yet */ }
  if (promote) {
    const pointerTmp = path.join(dir, randomUUID() + ".tmp");
    await writeFile(pointerTmp, JSON.stringify({ release_id, release_number, manifest_checksum }));
    await rename(pointerTmp, path.join(dir, "current.json"));
  }
  return Response.json(ack);
}

export async function deployment() {
  const dir = directory();
  await mkdir(dir, { recursive: true });
  const file = (await readdir(dir)).filter(f => /^\d{16}\.ack$/.test(f)).sort().pop();
  return Response.json(file ? JSON.parse(await readFile(path.join(dir, file), "utf8")) :
    { release_id: null, manifest_checksum: null });
}

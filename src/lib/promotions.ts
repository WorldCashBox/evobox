import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { type Promotion, promotions as seedPromotions } from "@/data/promotions";

const PROMO_DIR = path.join(process.cwd(), "data");
const PROMO_FILE = path.join(PROMO_DIR, "promotions.json");
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type PromotionPatch = {
  slug: string;
  title?: string;
  shortTitle?: string;
  description?: string;
  badge?: string;
  priceHint?: string;
  ctaLabel?: string;
  active?: boolean;
  sortOrder?: number;
  body?: string[];
  conditions?: string[];
  relatedOfferSlug?: string;
  sourceUrl?: string;
  image?: string;
};

export type PromotionMergeReport = {
  changed: boolean;
  updatedAt: string;
  diff: Array<{
    slug: string;
    type: "added" | "content" | "active" | "sortOrder" | "image" | "sourceUrl";
    from?: string | number | boolean;
    to?: string | number | boolean;
  }>;
};

function isValidSlug(slug: unknown): slug is string {
  return typeof slug === "string" && SLUG_RE.test(slug) && slug.length <= 120;
}

function seedList(): Promotion[] {
  return structuredClone(seedPromotions);
}

async function ensurePromoDir(): Promise<void> {
  await mkdir(PROMO_DIR, { recursive: true });
}

function isPromotion(value: unknown): value is Promotion {
  if (!value || typeof value !== "object") return false;
  const p = value as Promotion;
  return (
    isValidSlug(p.slug) &&
    typeof p.title === "string" &&
    typeof p.shortTitle === "string" &&
    typeof p.description === "string" &&
    typeof p.ctaLabel === "string" &&
    typeof p.active === "boolean" &&
    typeof p.sortOrder === "number" &&
    Array.isArray(p.body) &&
    Array.isArray(p.conditions)
  );
}

async function readRuntimePromotions(): Promise<Promotion[] | null> {
  try {
    const raw = await readFile(PROMO_FILE, "utf-8");
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return null;
    return parsed.filter(isPromotion);
  } catch {
    return null;
  }
}

/** Seed + runtime overrides (runtime wins by slug). */
export async function listPromotions(): Promise<Promotion[]> {
  const bySlug = new Map<string, Promotion>();
  for (const p of seedList()) {
    bySlug.set(p.slug, p);
  }
  const runtime = await readRuntimePromotions();
  if (runtime) {
    for (const p of runtime) {
      bySlug.set(p.slug, p);
    }
  }
  return Array.from(bySlug.values()).sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getActivePromotions(): Promise<Promotion[]> {
  const all = await listPromotions();
  return all.filter((p) => p.active).sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getPromotionBySlug(slug: string): Promise<Promotion | undefined> {
  if (!isValidSlug(slug)) return undefined;
  const all = await listPromotions();
  return all.find((p) => p.slug === slug);
}

function shortFromTitle(title: string): string {
  const trimmed = title.trim();
  if (trimmed.length <= 42) return trimmed;
  return `${trimmed.slice(0, 39).trim()}…`;
}

function stringsEqual(a: string[] | undefined, b: string[] | undefined): boolean {
  if (!a && !b) return true;
  if (!a || !b || a.length !== b.length) return false;
  return a.every((v, i) => v === b[i]);
}

function promotionFromPatch(patch: PromotionPatch): Promotion | null {
  if (!isValidSlug(patch.slug)) return null;
  const title = (patch.title || patch.slug).trim();
  if (!title) return null;
  const description =
    patch.description?.trim() ||
    `${title}. Актуальные условия подтвердим на день заявки у партнёра Эвобокс.`;
  const body =
    patch.body && patch.body.length > 0
      ? patch.body
      : [description];
  const conditions =
    patch.conditions && patch.conditions.length > 0
      ? patch.conditions
      : [
          "Условия и сроки зависят от актуальных предложений Эвотор.",
          "Точные детали подтверждает менеджер Эвобокс.",
        ];

  return {
    slug: patch.slug,
    title,
    shortTitle: patch.shortTitle?.trim() || shortFromTitle(title),
    description,
    badge: patch.badge?.trim() || "Акция",
    priceHint: patch.priceHint?.trim() || undefined,
    ctaLabel: patch.ctaLabel?.trim() || "Узнать условия",
    active: patch.active !== false,
    sortOrder: typeof patch.sortOrder === "number" ? patch.sortOrder : 100,
    body,
    conditions,
    relatedOfferSlug: patch.relatedOfferSlug?.trim() || undefined,
    sourceUrl: patch.sourceUrl?.trim() || undefined,
    image: patch.image?.trim() || undefined,
  };
}

function parsePatches(body: unknown): PromotionPatch[] | null {
  if (!body || typeof body !== "object") return null;
  const promotions = (body as { promotions?: unknown }).promotions;
  if (!Array.isArray(promotions)) return null;
  const patches: PromotionPatch[] = [];
  for (const item of promotions) {
    if (!item || typeof item !== "object") continue;
    const raw = item as Record<string, unknown>;
    if (!isValidSlug(raw.slug)) continue;
    const patch: PromotionPatch = { slug: raw.slug };
    if (typeof raw.title === "string") patch.title = raw.title.trim();
    if (typeof raw.shortTitle === "string") patch.shortTitle = raw.shortTitle.trim();
    if (typeof raw.description === "string") patch.description = raw.description.trim();
    if (typeof raw.badge === "string") patch.badge = raw.badge.trim();
    if (typeof raw.priceHint === "string") patch.priceHint = raw.priceHint.trim();
    if (typeof raw.ctaLabel === "string") patch.ctaLabel = raw.ctaLabel.trim();
    if (typeof raw.active === "boolean") patch.active = raw.active;
    if (typeof raw.sortOrder === "number" && Number.isFinite(raw.sortOrder)) {
      patch.sortOrder = Math.floor(raw.sortOrder);
    }
    if (typeof raw.sourceUrl === "string") patch.sourceUrl = raw.sourceUrl.trim();
    if (typeof raw.image === "string") patch.image = raw.image.trim();
    if (typeof raw.relatedOfferSlug === "string") patch.relatedOfferSlug = raw.relatedOfferSlug.trim();
    if (Array.isArray(raw.body)) {
      const bodyTexts = raw.body
        .filter((b): b is string => typeof b === "string" && b.trim().length > 0)
        .map((b) => b.trim())
        .slice(0, 20);
      if (bodyTexts.length) patch.body = bodyTexts;
    }
    if (Array.isArray(raw.conditions)) {
      const conditions = raw.conditions
        .filter((c): c is string => typeof c === "string" && c.trim().length > 0)
        .map((c) => c.trim())
        .slice(0, 20);
      if (conditions.length) patch.conditions = conditions;
    }
    patches.push(patch);
  }
  return patches;
}

/** Merge Hub patches into runtime promotions (seed as base). Persists full merged list. */
export async function mergePromotionPatches(body: unknown): Promise<PromotionMergeReport | null> {
  const patches = parsePatches(body);
  if (!patches) return null;

  const items = await listPromotions();
  const diff: PromotionMergeReport["diff"] = [];
  let changed = false;

  for (const patch of patches) {
    const idx = items.findIndex((p) => p.slug === patch.slug);

    if (idx === -1) {
      if (!patch.title && !patch.description) continue;
      const created = promotionFromPatch(patch);
      if (!created) continue;
      items.push(created);
      diff.push({ slug: patch.slug, type: "added" });
      changed = true;
      continue;
    }

    const prev = items[idx];
    let contentChanged = false;

    if (patch.title && prev.title !== patch.title) {
      prev.title = patch.title;
      contentChanged = true;
    }
    if (patch.shortTitle && prev.shortTitle !== patch.shortTitle) {
      prev.shortTitle = patch.shortTitle;
      contentChanged = true;
    }
    if (patch.description && prev.description !== patch.description) {
      prev.description = patch.description;
      contentChanged = true;
    }
    if (patch.badge && prev.badge !== patch.badge) {
      prev.badge = patch.badge;
      contentChanged = true;
    }
    if (patch.priceHint !== undefined && prev.priceHint !== patch.priceHint) {
      prev.priceHint = patch.priceHint || undefined;
      contentChanged = true;
    }
    if (patch.ctaLabel && prev.ctaLabel !== patch.ctaLabel) {
      prev.ctaLabel = patch.ctaLabel;
      contentChanged = true;
    }
    if (patch.body && !stringsEqual(prev.body, patch.body)) {
      prev.body = patch.body;
      contentChanged = true;
    }
    if (patch.conditions && !stringsEqual(prev.conditions, patch.conditions)) {
      prev.conditions = patch.conditions;
      contentChanged = true;
    }
    if (patch.relatedOfferSlug !== undefined) {
      const next = patch.relatedOfferSlug || undefined;
      if (prev.relatedOfferSlug !== next) {
        prev.relatedOfferSlug = next;
        contentChanged = true;
      }
    }

    if (typeof patch.active === "boolean" && prev.active !== patch.active) {
      prev.active = patch.active;
      diff.push({ slug: patch.slug, type: "active", from: !patch.active, to: patch.active });
      changed = true;
    }

    if (typeof patch.sortOrder === "number" && prev.sortOrder !== patch.sortOrder) {
      prev.sortOrder = patch.sortOrder;
      diff.push({ slug: patch.slug, type: "sortOrder", to: patch.sortOrder });
      changed = true;
    }

    if (patch.sourceUrl && prev.sourceUrl !== patch.sourceUrl) {
      prev.sourceUrl = patch.sourceUrl;
      diff.push({ slug: patch.slug, type: "sourceUrl", to: patch.sourceUrl });
      changed = true;
    }

    if (patch.image && prev.image !== patch.image) {
      prev.image = patch.image;
      diff.push({ slug: patch.slug, type: "image", to: patch.image });
      changed = true;
    }

    if (contentChanged) {
      diff.push({ slug: patch.slug, type: "content" });
      changed = true;
    }
  }

  if (changed) {
    await ensurePromoDir();
    await writeFile(PROMO_FILE, JSON.stringify(items, null, 2) + "\n", "utf-8");
  }

  return {
    changed,
    updatedAt: new Date().toISOString(),
    diff,
  };
}

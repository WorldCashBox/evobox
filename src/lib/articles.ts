import { mkdir, readdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { Article, ArticleListItem, ArticleSection } from "@/types/article";
import { seedArticles } from "@/data/news-seed";

export const BLOG_REVALIDATE_SECONDS = 3600;

const ARTICLES_DIR = path.join(process.cwd(), "data", "articles");
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidArticleSlug(slug: unknown): slug is string {
  return typeof slug === "string" && SLUG_RE.test(slug) && slug.length <= 120;
}

function parseCoverFocus(value: unknown): { x: number; y: number; zoom?: number } | undefined {
  if (!value || typeof value !== "object") return undefined;
  const focus = value as { x?: unknown; y?: unknown; zoom?: unknown };
  const x = typeof focus.x === "number" && Number.isFinite(focus.x) ? focus.x : undefined;
  const y = typeof focus.y === "number" && Number.isFinite(focus.y) ? focus.y : undefined;
  const zoom =
    typeof focus.zoom === "number" && Number.isFinite(focus.zoom)
      ? Math.min(3, Math.max(1, focus.zoom))
      : undefined;
  if (x === undefined && y === undefined && zoom === undefined) return undefined;
  return {
    x: x ?? 50,
    y: y ?? 50,
    ...(zoom !== undefined ? { zoom } : {}),
  };
}

function isCoverImage(value: unknown): value is NonNullable<Article["coverImage"]> {
  if (!value || typeof value !== "object") return false;
  const cover = value as { src?: unknown; alt?: unknown };
  if (typeof cover.src !== "string" || !cover.src.trim()) return false;
  if (cover.alt !== undefined && typeof cover.alt !== "string") return false;
  return true;
}

function isSection(value: unknown): value is ArticleSection {
  if (!value || typeof value !== "object") return false;
  const section = value as ArticleSection;
  if (section.type === "image") {
    return typeof section.src === "string" && section.src.trim().length > 0;
  }
  if (!["p", "h2", "h3", "ul"].includes(section.type)) return false;
  if (section.type === "ul") {
    return (
      Array.isArray(section.content) &&
      section.content.every((item) => typeof item === "string" && item.trim().length > 0)
    );
  }
  return typeof section.content === "string" && section.content.trim().length > 0;
}

function isFaqItem(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const item = value as { question?: unknown; answer?: unknown };
  return typeof item.question === "string" && typeof item.answer === "string";
}

export function parseArticlePayload(data: unknown): Article | null {
  if (!data || typeof data !== "object") return null;
  const raw = data as Record<string, unknown>;

  if (!isValidArticleSlug(raw.slug)) return null;
  if (typeof raw.title !== "string" || !raw.title.trim()) return null;
  if (typeof raw.description !== "string") return null;
  if (typeof raw.publishedAt !== "string" || !raw.publishedAt) return null;
  if (typeof raw.updatedAt !== "string" || !raw.updatedAt) return null;
  if (!Array.isArray(raw.sections) || !raw.sections.every(isSection)) return null;
  if (!Array.isArray(raw.faq) || !raw.faq.every(isFaqItem)) return null;

  const keywords = Array.isArray(raw.keywords)
    ? raw.keywords.filter((k): k is string => typeof k === "string" && k.trim().length > 0)
    : [];

  const cover = isCoverImage(raw.coverImage) ? raw.coverImage : null;
  const coverFocus = cover ? parseCoverFocus((cover as { focus?: unknown }).focus) : undefined;

  return {
    slug: raw.slug,
    title: raw.title.trim(),
    description: raw.description.trim(),
    publishedAt: raw.publishedAt,
    updatedAt: raw.updatedAt,
    keywords,
    sections: raw.sections,
    faq: raw.faq as Article["faq"],
    ...(cover
      ? {
          coverImage: {
            src: cover.src.trim(),
            alt: cover.alt?.trim() || undefined,
            ...(coverFocus ? { focus: coverFocus } : {}),
          },
        }
      : {}),
  };
}

async function ensureArticlesDir(): Promise<void> {
  await mkdir(ARTICLES_DIR, { recursive: true });
}

function articleFilePath(slug: string): string {
  return path.join(ARTICLES_DIR, `${slug}.json`);
}

function toListItem(article: Article): ArticleListItem {
  return {
    slug: article.slug,
    title: article.title,
    description: article.description,
    publishedAt: article.publishedAt,
    keywords: article.keywords,
    ...(article.coverImage ? { coverImage: article.coverImage } : {}),
  };
}

function getSeedArticle(slug: string): Article | null {
  return seedArticles.find((a) => a.slug === slug) ?? null;
}

export async function listArticles(): Promise<ArticleListItem[]> {
  await ensureArticlesDir();
  const files = await readdir(ARTICLES_DIR);
  const bySlug = new Map<string, ArticleListItem>();

  for (const file of files) {
    if (!file.endsWith(".json")) continue;
    const slug = file.slice(0, -5);
    if (!isValidArticleSlug(slug)) continue;
    const article = await getArticleBySlug(slug);
    if (!article) continue;
    bySlug.set(article.slug, toListItem(article));
  }

  // Seed заполняет пустой хаб и не перекрывает опубликованные статьи
  for (const seed of seedArticles) {
    if (!bySlug.has(seed.slug)) {
      bySlug.set(seed.slug, toListItem(seed));
    }
  }

  return Array.from(bySlug.values()).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!isValidArticleSlug(slug)) return null;
  try {
    const raw = await readFile(articleFilePath(slug), "utf-8");
    const parsed = parseArticlePayload(JSON.parse(raw));
    if (parsed) return parsed;
  } catch {
    // fall through to seed
  }
  return getSeedArticle(slug);
}

export async function saveArticle(article: Article): Promise<void> {
  await ensureArticlesDir();
  await writeFile(articleFilePath(article.slug), JSON.stringify(article, null, 2), "utf-8");
}

export function formatArticleDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export async function getRelatedArticles(
  slug: string,
  keywords: string[],
  limit = 2,
): Promise<ArticleListItem[]> {
  const articles = await listArticles();
  const others = articles.filter((item) => item.slug !== slug);
  if (others.length === 0) return [];

  const scored = others.map((item) => ({
    item,
    score: item.keywords.filter((keyword) => keywords.includes(keyword)).length,
  }));

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return new Date(b.item.publishedAt).getTime() - new Date(a.item.publishedAt).getTime();
  });

  const matched = scored.filter((entry) => entry.score > 0).map((entry) => entry.item);
  if (matched.length > 0) return matched.slice(0, limit);

  return others.slice(0, limit);
}

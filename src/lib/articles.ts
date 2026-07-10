import { mkdir, readdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { Article, ArticleListItem, ArticleSection } from "@/types/article";

export const BLOG_REVALIDATE_SECONDS = 3600;

const ARTICLES_DIR = path.join(process.cwd(), "data", "articles");
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidArticleSlug(slug: unknown): slug is string {
  return typeof slug === "string" && SLUG_RE.test(slug) && slug.length <= 120;
}

function isSection(value: unknown): value is ArticleSection {
  if (!value || typeof value !== "object") return false;
  const section = value as ArticleSection;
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

  return {
    slug: raw.slug,
    title: raw.title.trim(),
    description: raw.description.trim(),
    publishedAt: raw.publishedAt,
    updatedAt: raw.updatedAt,
    keywords,
    sections: raw.sections,
    faq: raw.faq as Article["faq"],
  };
}

async function ensureArticlesDir(): Promise<void> {
  await mkdir(ARTICLES_DIR, { recursive: true });
}

function articleFilePath(slug: string): string {
  return path.join(ARTICLES_DIR, `${slug}.json`);
}

export async function listArticles(): Promise<ArticleListItem[]> {
  await ensureArticlesDir();
  const files = await readdir(ARTICLES_DIR);
  const articles: ArticleListItem[] = [];

  for (const file of files) {
    if (!file.endsWith(".json")) continue;
    const slug = file.slice(0, -5);
    if (!isValidArticleSlug(slug)) continue;
    const article = await getArticleBySlug(slug);
    if (!article) continue;
    articles.push({
      slug: article.slug,
      title: article.title,
      description: article.description,
      publishedAt: article.publishedAt,
      keywords: article.keywords,
    });
  }

  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!isValidArticleSlug(slug)) return null;
  try {
    const raw = await readFile(articleFilePath(slug), "utf-8");
    return parseArticlePayload(JSON.parse(raw));
  } catch {
    return null;
  }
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

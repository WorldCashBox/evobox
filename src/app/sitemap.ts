import type { MetadataRoute } from "next";
import { BLOG_REVALIDATE_SECONDS, listArticles } from "@/lib/articles";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site";

export const revalidate = BLOG_REVALIDATE_SECONDS;

const base = (process.env.NEXT_PUBLIC_SITE_URL || siteConfig.domain).replace(/\/$/, "");

const staticRoutes = [
  "",
  "/catalog",
  "/blog",
  "/contacts",
  "/privacy-policy",
  "/personal-data",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await listArticles();
  const entries: MetadataRoute.Sitemap = [
    ...staticRoutes.map((path) => ({
      url: `${base}${path === "" ? "/" : path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...products.map((p) => ({
      url: `${base}/catalog/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...articles.map((a) => ({
      url: `${base}/blog/${a.slug}`,
      lastModified: new Date(a.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
  return entries;
}

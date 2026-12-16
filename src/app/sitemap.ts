import type { MetadataRoute } from "next";
import { BLOG_REVALIDATE_SECONDS, listArticles } from "@/lib/articles";
import { listProducts } from "@/lib/catalog";
import { getActivePromotions } from "@/lib/promotions";
import { offers } from "@/data/offers";
import { solutions } from "@/data/solutions";
import { cities, cityPath } from "@/data/geo";
import { intentPath, seoIntents } from "@/data/seo-intents";
import { siteConfig } from "@/data/site";

export const revalidate = BLOG_REVALIDATE_SECONDS;

const base = (process.env.NEXT_PUBLIC_SITE_URL || siteConfig.domain).replace(/\/$/, "");

const staticRoutes = [
  "",
  "/catalog",
  "/kso",
  "/promotions",
  "/offers",
  "/solutions",
  "/services",
  "/services/ts-piot",
  "/news",
  "/contacts",
  "/kassy-evotor",
  "/kupit",
  "/privacy-policy",
  "/personal-data",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, products, promos] = await Promise.all([
    listArticles(),
    listProducts(),
    getActivePromotions(),
  ]);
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
    ...promos.map((p) => ({
      url: `${base}/promotions/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...offers.map((o) => ({
      url: `${base}/offers/${o.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...solutions.map((s) => ({
      url: `${base}/solutions/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...articles.map((a) => ({
      url: `${base}/news/${a.slug}`,
      lastModified: new Date(a.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...cities.map((city) => ({
      url: `${base}${cityPath(city.slug)}`,
      lastModified: new Date("2026-12-16"),
      changeFrequency: "monthly" as const,
      priority: city.presence === "office" ? 0.9 : city.presence === "visit" ? 0.7 : 0.55,
    })),
    ...seoIntents.map((intent) => ({
      url: `${base}${intentPath(intent.slug)}`,
      lastModified: new Date("2026-12-16"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
  return entries;
}

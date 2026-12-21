import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.domain;

function ogImageUrl(): string {
  const path = siteConfig.seo.ogImage;
  return `${baseUrl.replace(/\/$/, "")}${path}`;
}

export function articleOgImageUrl(slug: string, coverSrc?: string): string {
  if (coverSrc?.startsWith("http://") || coverSrc?.startsWith("https://")) {
    return coverSrc;
  }
  return `${baseUrl.replace(/\/$/, "")}/news/${slug}/opengraph-image`;
}

export function buildMetadata(override: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const url = `${baseUrl.replace(/\/$/, "")}${override.path || ""}`;
  const image = override.image ?? ogImageUrl();
  const ogType = override.type ?? "website";
  // Avoid "… Эвобокс — Эвобокс" when the page title already includes the brand.
  const titleAlreadyBranded = override.title
    .toLowerCase()
    .includes(siteConfig.siteName.toLowerCase());
  const title: Metadata["title"] = titleAlreadyBranded
    ? { absolute: override.title }
    : override.title;
  return {
    title,
    description: override.description,
    keywords: override.keywords ?? [...siteConfig.seo.keywords],
    alternates: { canonical: url },
    openGraph: {
      type: ogType,
      locale: "ru_RU",
      url,
      siteName: siteConfig.siteName,
      title: override.title,
      description: override.description,
      ...(override.publishedTime ? { publishedTime: override.publishedTime } : {}),
      ...(override.modifiedTime ? { modifiedTime: override.modifiedTime } : {}),
      images: [{ url: image, width: 1200, height: 630, alt: override.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: override.title,
      description: override.description,
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}

export { baseUrl };

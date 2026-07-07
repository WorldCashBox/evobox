import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.domain;

function ogImageUrl(): string {
  const path = siteConfig.seo.ogImage;
  return `${baseUrl.replace(/\/$/, "")}${path}`;
}

export function buildMetadata(override: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
}): Metadata {
  const url = `${baseUrl.replace(/\/$/, "")}${override.path || ""}`;
  const image = override.image ?? ogImageUrl();
  return {
    title: override.title,
    description: override.description,
    keywords: override.keywords ?? [...siteConfig.seo.keywords],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "ru_RU",
      url,
      siteName: siteConfig.siteName,
      title: override.title,
      description: override.description,
      images: [{ url: image, width: 1200, height: 630, alt: siteConfig.siteName }],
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

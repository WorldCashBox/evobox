import type { Article } from "@/types/article";
import type { Product } from "@/types/product";
import { siteConfig } from "@/data/site";
import { articleOgImageUrl, baseUrl } from "@/lib/seo";

function abs(path: string): string {
  return `${baseUrl.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}

export function organizationJsonLd() {
  const { legal, phone, email, address, map } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/#organization`,
    name: siteConfig.siteName,
    legalName: legal.name,
    description: siteConfig.companyDescription,
    url: baseUrl,
    telephone: phone.replace(/\s/g, ""),
    email,
    image: abs(siteConfig.seo.ogImage),
    address: {
      "@type": "PostalAddress",
      streetAddress: legal.streetAddress,
      addressLocality: legal.city,
      addressRegion: legal.region,
      postalCode: legal.postalCode,
      addressCountry: "RU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: map.lat,
      longitude: map.lng,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Приморский край",
    },
    parentOrganization: {
      "@type": "Organization",
      name: legal.name,
      taxID: legal.inn,
      identifier: [
        { "@type": "PropertyValue", name: "ОГРН", value: legal.ogrn },
        { "@type": "PropertyValue", name: "КПП", value: legal.kpp },
      ],
    },
    sameAs: [
      siteConfig.parentSite,
      siteConfig.ecosystemSites.digital.url.replace(/\/$/, ""),
    ],
  };
}

export function articlePageJsonLd(article: Article) {
  const url = abs(`/news/${article.slug}`);
  const image = articleOgImageUrl(article.slug, article.coverImage?.src);

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      url,
      image,
      author: {
        "@type": "Organization",
        name: siteConfig.siteName,
      },
      publisher: {
        "@type": "Organization",
        name: siteConfig.siteName,
        url: baseUrl,
      },
      keywords: article.keywords.join(", "),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Главная",
          item: baseUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Новости",
          item: abs("/news"),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: article.title,
          item: url,
        },
      ],
    },
  ];

  if (article.faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: article.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function productJsonLd(product: Product) {
  const price = product.priceFromRub;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: abs(product.image),
    brand: {
      "@type": "Brand",
      name: "Эвотор",
    },
    offers: {
      "@type": "Offer",
      url: abs(`/catalog/${product.slug}`),
      priceCurrency: "RUB",
      price: price > 0 ? String(price) : undefined,
      availability:
        product.status === "discontinued"
          ? "https://schema.org/Discontinued"
          : "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: siteConfig.siteName,
      },
    },
  };
}

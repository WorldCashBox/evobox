import type { Product } from "@/types/product";
import { siteConfig } from "@/data/site";
import { baseUrl } from "@/lib/seo";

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
    sameAs: [siteConfig.parentSite],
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

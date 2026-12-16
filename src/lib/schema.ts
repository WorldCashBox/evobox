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
    areaServed: [
      { "@type": "City", name: "Владивосток" },
      { "@type": "AdministrativeArea", name: "Приморский край" },
      { "@type": "Country", name: "Россия" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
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

  const howTo = howToJsonLdForArticle(article.slug);
  if (howTo) graph.push(howTo);

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/** Extra HowTo for ranking clusters (e.g. FN replacement) without Hub body edits. */
export function howToJsonLdForArticle(slug: string): Record<string, unknown> | null {
  if (slug !== "zamena-fiskalnogo-nakopitelya-evotor") return null;
  return {
    "@type": "HowTo",
    name: "Замена фискального накопителя на кассе Эвотор",
    description:
      "Порядок замены ФН на Эвотор: закрытие архива, установка нового накопителя и перерегистрация в ФНС.",
    totalTime: "PT2H",
    step: [
      {
        "@type": "HowToStep",
        name: "Проверить срок и причину замены",
        text: "Убедитесь, что ФН заканчивается по сроку, памяти или ошибке. Сохраните отчёты и доступы к ЛК ОФД.",
      },
      {
        "@type": "HowToStep",
        name: "Закрыть архив ФН",
        text: "Закройте архив на кассе Эвотор и дождитесь передачи данных в ОФД.",
      },
      {
        "@type": "HowToStep",
        name: "Установить новый ФН",
        text: "Установите ФН 15 или 36 месяцев (для моделей 5, 5i, 7.2 и др. — по инструкции к корпусу).",
      },
      {
        "@type": "HowToStep",
        name: "Перерегистрировать ККТ в ФНС",
        text: "Подайте заявление на перерегистрацию в связи с заменой ФН и проверьте карточку ККТ.",
      },
      {
        "@type": "HowToStep",
        name: "Проверить чек и отчёты",
        text: "Снимите отчёт о регистрации/перерегистрации и тестовый чек. При ошибках обратитесь в EVOBOX.",
      },
    ],
  };
}

export function jsonLdGraph(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? baseUrl.replace(/\/$/, "") : abs(item.path),
    })),
  };
}

export function faqJsonLd(faq: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function cityServiceJsonLd(city: {
  name: string;
  inCity: string;
  slug: string;
  region: string;
  scene: string;
}) {
  return {
    "@type": "Service",
    name: `Кассы Эвотор ${city.inCity}`,
    serviceType: "Продажа и подключение онлайн-касс",
    description: city.scene,
    url: abs(`/kassy-evotor/${city.slug}`),
    provider: { "@id": `${baseUrl.replace(/\/$/, "")}/#organization` },
    areaServed: [
      { "@type": "City", name: city.name },
      { "@type": "AdministrativeArea", name: city.region },
    ],
  };
}

export function intentServiceJsonLd(intent: {
  slug: string;
  h1: string;
  description: string;
}) {
  return {
    "@type": "Service",
    name: intent.h1,
    serviceType: "Продажа и подключение онлайн-касс Эвотор",
    description: intent.description,
    url: abs(`/kupit/${intent.slug}`),
    provider: { "@id": `${baseUrl.replace(/\/$/, "")}/#organization` },
    areaServed: { "@type": "Country", name: "Россия" },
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

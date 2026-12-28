#!/usr/bin/env node
/**
 * Еженедельный импорт товаров и цен с официального сайта Эвотор.
 * Запуск: npm run import:products
 *
 * Берёт карточки из публичных page-data.json витрин evotor.ru,
 * обновляет цены и статусы, добавляет новые товары и скачивает фото.
 *
 * Пишет:
 * - src/data/import-debug.json — сырой scrape
 * - src/data/import-diff.json — что изменилось
 * - src/data/products.imported.json — каталог сайта
 * - public/images/products/* — фото новых карточек
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, extname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

const LISTING_PAGES = [
  "https://evotor.ru/page-data/terminals/page-data.json",
  "https://evotor.ru/page-data/category/kassovaya-tekhnika/page-data.json",
  "https://evotor.ru/page-data/category/kassovoe-oborudovanie/page-data.json",
  "https://evotor.ru/page-data/category/tsd/page-data.json",
  "https://evotor.ru/page-data/category/pos-systems/page-data.json",
];

const FALLBACK_SLUGS = [
  "evotor-6",
  "evotor-5i",
  "evotor-5-st",
  "evotor-7-3",
  "evotor-10",
  "evotor-7-2",
  "evotor-6-lite",
  "evotor-6-lite-ekvairing",
  "power-st",
  "power-fr",
  "power-pos-base",
  "power-pos-optimum",
  "power-pos-max",
];

const EXCLUDED_SLUGS = new Set(["token-etsp2-0"]);

const LOCAL_SLUG = {
  "power-st": "evotor-power-st",
  "power-fr": "evotor-power-fr",
  "power-pos-base": "evotor-power-pos-base",
};

const POWER_SLUGS = new Set([
  "power-st",
  "power-fr",
  "power-pos-base",
  "power-pos-optimum",
  "power-pos-max",
]);

const TERMINAL_SLUGS = new Set([
  "evotor-6",
  "evotor-5i",
  "evotor-5-st",
  "evotor-7-3",
  "evotor-10",
  "evotor-7-2",
  "evotor-6-lite",
  "evotor-6-lite-ekvairing",
]);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function toLocalSlug(evotorSlug) {
  return LOCAL_SLUG[evotorSlug] || evotorSlug;
}

function parsePrice(value) {
  const digits = String(value ?? "").replace(/[^\d]/g, "");
  if (!digits) return 0;
  const price = parseInt(digits, 10);
  return Number.isFinite(price) ? price : 0;
}

function decodeEntities(text) {
  return String(text || "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&laquo;/gi, "«")
    .replace(/&raquo;/gi, "»")
    .replace(/&mdash;/gi, "—")
    .replace(/&ndash;/gi, "–")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)));
}

function stripHtml(html) {
  return decodeEntities(
    String(html || "")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<iframe[\s\S]*?<\/iframe>/gi, " ")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<\/h[1-6]>/gi, ". ")
      .replace(/<\/p>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

function markdownHtml(node) {
  return node?.data?.childMarkdownRemark?.html || "";
}

function publicUrl(file) {
  const path = file?.localFile?.publicURL || file?.publicURL || "";
  if (!path) return "";
  return path.startsWith("http") ? path : `https://evotor.ru${path}`;
}

function categoryFor(evotorSlug) {
  if (POWER_SLUGS.has(evotorSlug) || evotorSlug.startsWith("power-")) return "Линейка Power";
  if (TERMINAL_SLUGS.has(evotorSlug) || evotorSlug.startsWith("evotor-")) return "Смарт-терминалы";
  return "Периферия";
}

function isStubCard(product) {
  const shortText = product.shortDescription || "";
  const specs = product.specifications || [];
  return (
    /оборудование Эвотор/.test(shortText) ||
    /^купить\s/i.test(shortText) ||
    (specs.length === 1 &&
      specs[0]?.label === "Производитель" &&
      /оборудование Эвотор|^купить\s/i.test(shortText))
  );
}

function cleanName(title, fallback) {
  const text = stripHtml(title) || fallback;
  if (!text.includes("|")) return text;
  const parts = text.split("|").map((part) => part.trim()).filter(Boolean);
  return parts[parts.length - 1] || text;
}

function firstSentence(text) {
  const clean = String(text || "").replace(/^[✔️\s]+/, "").trim();
  const match = clean.match(/^(.{40,220}?[.!?])(?:\s|$)/);
  return (match ? match[1] : clean).slice(0, 220).trim();
}

function pickShortDescription(product, name, fullDescription) {
  const fromDesc = stripHtml(markdownHtml(product.description));
  if (fromDesc && !/^купить\s/i.test(fromDesc)) return fromDesc;
  if (fullDescription) return firstSentence(fullDescription);
  const seo = stripHtml(product.seoDescription);
  if (seo && !/^купить\s/i.test(seo)) return seo;
  return `${name} — оборудование Эвотор. Подбор и внедрение у партнёра Эвобокс во Владивостоке.`;
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      "user-agent": UA,
      accept: "application/json,text/html;q=0.9,*/*;q=0.8",
    },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

async function fetchJson(url) {
  return JSON.parse(await fetchText(url));
}

function collectListingProducts(node, into) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const item of node) collectListingProducts(item, into);
    return;
  }
  const looksLikeProduct =
    typeof node.slug === "string" &&
    /^[a-z0-9-]+$/.test(node.slug) &&
    (node.price !== undefined || Array.isArray(node.product_specs) || node.image);
  if (looksLikeProduct && !into.has(node.slug)) into.set(node.slug, node);
  for (const value of Object.values(node)) collectListingProducts(value, into);
}

async function discoverEvotorSlugs(existing) {
  const slugs = new Set(FALLBACK_SLUGS);
  for (const product of existing) {
    const match = String(product.sourceUrl || "").match(
      /^https:\/\/evotor\.ru\/product\/([a-z0-9-]+)\/?$/i,
    );
    if (!match) continue;
    const local = product.slug;
    const evotorSlug =
      Object.entries(LOCAL_SLUG).find(([, mapped]) => mapped === local)?.[0] || match[1];
    slugs.add(evotorSlug);
  }

  for (const url of LISTING_PAGES) {
    try {
      const data = await fetchJson(url);
      const found = new Map();
      collectListingProducts(data?.result?.data, found);
      for (const slug of found.keys()) {
        if (/^[a-z0-9-]+$/.test(slug) && !EXCLUDED_SLUGS.has(slug)) slugs.add(slug);
      }
      console.error("listing", url, found.size);
    } catch (error) {
      console.error("listing skip", url, error.message || error);
    }
    await sleep(250);
  }

  return [...slugs].filter((slug) => !EXCLUDED_SLUGS.has(slug));
}

function specsFrom(product) {
  const rows = Array.isArray(product.product_specs) ? product.product_specs : [];
  const specs = [];
  for (const row of rows) {
    const label = stripHtml(row?.title);
    const value = stripHtml(row?.text);
    if (!label || !value) continue;
    specs.push({ label, value });
    if (specs.length >= 20) break;
  }
  if (!specs.length) specs.push({ label: "Производитель", value: "Эвотор" });
  return specs;
}

function highlightsFrom(product) {
  const titles = [];
  for (const row of product.product_features || []) {
    const title = stripHtml(row?.title);
    if (title) titles.push(title);
  }
  for (const row of product.product_abouts || []) {
    const title = stripHtml(row?.title);
    if (title) titles.push(title);
  }
  const unique = [...new Set(titles)].slice(0, 6);
  return unique.length ? unique : ["Официальный прайс Эвотор", "Подбор Эвобокс"];
}

function imageCandidates(product) {
  const urls = [];
  const cover = publicUrl(product.image);
  if (cover) urls.push(cover);
  for (const item of product.gallery || []) {
    const url = publicUrl(item);
    if (url) urls.push(url);
  }
  return [...new Set(urls)];
}

function cardFromOfficial(row) {
  const shortDescription =
    row.shortDescription ||
    `${row.name} — оборудование Эвотор. Подбор и внедрение у партнёра Эвобокс во Владивостоке.`;
  const official = row.fullDescription || shortDescription;
  const fullDescription = `${official} Цену и комплектацию уточняйте у Эвобокс во Владивостоке.`;
  return {
    id: row.slug,
    slug: row.slug,
    name: row.name,
    shortDescription,
    fullDescription,
    image: row.localImage || "/images/products/evotor-6.jpg",
    priceFromRub: row.priceFromRub || 0,
    specifications: row.specifications,
    status: row.discontinued ? "discontinued" : "current",
    statusNote: row.discontinued ? "Снят с производства по данным производителя" : undefined,
    sourceUrl: row.sourceUrl,
    category: row.category,
    highlights: row.highlights,
    tags: [row.category.toLowerCase(), row.slug],
  };
}

async function parseProduct(evotorSlug) {
  const data = await fetchJson(`https://evotor.ru/page-data/product/${evotorSlug}/page-data.json`);
  const product = data?.result?.data?.strapiProduct;
  if (!product?.slug) throw new Error("product payload missing");

  const slug = toLocalSlug(product.slug);
  const name = cleanName(product.title, slug);
  const fullDescription = stripHtml(markdownHtml(product.content));
  const shortDescription = pickShortDescription(product, name, fullDescription);
  const priceFromRub = parsePrice(product.price);
  const discontinued = priceFromRub <= 0 && /снят|архив/i.test(`${name} ${shortDescription} ${fullDescription}`);

  return {
    id: slug,
    slug,
    evotorSlug: product.slug,
    name,
    sourceUrl: `https://evotor.ru/product/${product.slug}/`,
    priceFromRub,
    discontinued: Boolean(discontinued || (priceFromRub <= 0 && product.slug === "evotor-7-2")),
    category: categoryFor(product.slug),
    shortDescription,
    fullDescription,
    specifications: specsFrom(product),
    highlights: highlightsFrom(product),
    imageCandidates: imageCandidates(product),
  };
}

function localImagePath(slug, imageUrl) {
  const ext = extname(new URL(imageUrl).pathname).toLowerCase() || ".jpg";
  const safeExt = [".jpg", ".jpeg", ".png", ".webp"].includes(ext) ? ext : ".jpg";
  return {
    abs: join(root, "public", "images", "products", `${slug}${safeExt}`),
    rel: `/images/products/${slug}${safeExt}`,
  };
}

function existingLocalImage(product) {
  const image = product?.image || "";
  if (!image.startsWith("/images/products/")) return "";
  const abs = join(root, "public", image.replace(/^\//, ""));
  return existsSync(abs) ? image : "";
}

async function downloadImage(slug, urls) {
  mkdirSync(join(root, "public", "images", "products"), { recursive: true });
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: {
          "user-agent": UA,
          accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
          referer: "https://evotor.ru/",
        },
        redirect: "follow",
      });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 1000) continue;
      const dest = localImagePath(slug, url);
      writeFileSync(dest.abs, buf);
      return dest.rel;
    } catch (error) {
      console.error("image skip", slug, url, error.message || error);
    }
  }
  return "";
}

async function mergeIntoImported(rows) {
  const importedPath = join(root, "src", "data", "products.imported.json");
  if (!existsSync(importedPath)) {
    throw new Error("products.imported.json missing");
  }

  const imported = JSON.parse(readFileSync(importedPath, "utf8"));
  const diff = [];
  const images = [];
  let changed = false;

  for (let i = imported.length - 1; i >= 0; i -= 1) {
    if (!EXCLUDED_SLUGS.has(imported[i].slug)) continue;
    diff.push({ slug: imported[i].slug, type: "removed" });
    imported.splice(i, 1);
    changed = true;
  }

  for (const row of rows) {
    const idx = imported.findIndex((item) => item.slug === row.slug || item.sourceUrl === row.sourceUrl);
    const current = idx === -1 ? null : imported[idx];
    const keepImage = existingLocalImage(current);
    const needsImage = !keepImage || (current && isStubCard(current));
    if (needsImage) {
      const downloaded = await downloadImage(row.slug, row.imageCandidates);
      if (downloaded) {
        row.localImage = downloaded;
        images.push({ slug: row.slug, image: downloaded });
      } else if (keepImage) {
        row.localImage = keepImage;
      }
    } else {
      row.localImage = keepImage;
    }

    if (idx === -1) {
      if (!row.priceFromRub && !row.discontinued) continue;
      imported.push(cardFromOfficial(row));
      diff.push({ slug: row.slug, type: "added", priceFromRub: row.priceFromRub });
      changed = true;
      continue;
    }

    const prev = imported[idx];
    if (row.priceFromRub > 0 && prev.priceFromRub !== row.priceFromRub) {
      diff.push({
        slug: row.slug,
        type: "price",
        from: prev.priceFromRub,
        to: row.priceFromRub,
      });
      prev.priceFromRub = row.priceFromRub;
      changed = true;
    }

    if (row.discontinued && prev.status !== "discontinued") {
      prev.status = "discontinued";
      prev.statusNote = prev.statusNote || "Снят с производства по данным производителя";
      diff.push({ slug: row.slug, type: "status", to: "discontinued" });
      changed = true;
    }

    if (row.sourceUrl && prev.sourceUrl !== row.sourceUrl) {
      prev.sourceUrl = row.sourceUrl;
      changed = true;
    }

    if (row.localImage && prev.image !== row.localImage) {
      prev.image = row.localImage;
      diff.push({ slug: row.slug, type: "image", to: row.localImage });
      changed = true;
    }

    if (isStubCard(prev)) {
      const filled = cardFromOfficial(row);
      prev.name = filled.name;
      prev.shortDescription = filled.shortDescription;
      prev.fullDescription = filled.fullDescription;
      prev.specifications = filled.specifications;
      prev.highlights = filled.highlights;
      prev.category = filled.category;
      prev.tags = filled.tags;
      if (filled.image) prev.image = filled.image;
      diff.push({ slug: row.slug, type: "card" });
      changed = true;
    }
  }

  if (changed) {
    writeFileSync(importedPath, JSON.stringify(imported, null, 2) + "\n");
  }

  const report = {
    changed,
    updatedAt: new Date().toISOString(),
    diff,
    images,
  };
  writeFileSync(join(root, "src", "data", "import-diff.json"), JSON.stringify(report, null, 2) + "\n");
  console.error(changed ? `Merged into products.imported.json (${diff.length} changes)` : "No catalog changes");
  return report;
}

async function main() {
  const importedPath = join(root, "src", "data", "products.imported.json");
  const existing = existsSync(importedPath) ? JSON.parse(readFileSync(importedPath, "utf8")) : [];
  const slugs = await discoverEvotorSlugs(existing);
  console.error("slugs", slugs.length);

  const rows = [];
  for (const slug of slugs) {
    try {
      const row = await parseProduct(slug);
      rows.push(row);
      console.error("ok", row.slug, row.priceFromRub, row.name);
    } catch (error) {
      console.error("skip", slug, error.message || error);
    }
    await sleep(250);
  }

  if (rows.length < 12) {
    throw new Error(`Too few Evotor cards parsed: ${rows.length}`);
  }

  writeFileSync(join(root, "src", "data", "import-debug.json"), JSON.stringify(rows, null, 2) + "\n");
  const report = await mergeIntoImported(rows);
  writeFileSync(join(root, "src", "data", ".import-changed"), report.changed ? "1\n" : "0\n");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

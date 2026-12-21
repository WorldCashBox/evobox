#!/usr/bin/env node
/**
 * Импорт/синхронизация карточек с публичных страниц evotor.ru.
 * Запуск: npm run import:products
 *
 * Пишет:
 * - src/data/import-debug.json — сырой scrape
 * - src/data/import-diff.json — что изменилось
 * - обновляет цены/статусы в products.imported.json
 *
 * Exit 0 всегда при успехе сети; CHANGED=1 в import-diff.json если были правки.
 */

import { writeFileSync, readFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const UA = "Mozilla/5.0 (compatible; EVOBOX-import/1.2; +https://evoboxvl.ru)";

const SEED_URLS = [
  "https://evotor.ru/product/evotor-6/",
  "https://evotor.ru/product/evotor-5i/",
  "https://evotor.ru/product/evotor-5-st/",
  "https://evotor.ru/product/evotor-7-3/",
  "https://evotor.ru/product/evotor-10/",
  "https://evotor.ru/product/power-st/",
  "https://evotor.ru/product/power-pos-base/",
  "https://evotor.ru/product/power-fr/",
  "https://evotor.ru/product/evotor-7-2/",
  "https://evotor.ru/product/evotor-6-lite/",
  "https://evotor.ru/product/evoskan-012d-bt/",
  "https://evotor.ru/product/evopoint-white/",
  "https://evotor.ru/product/evopoint-black/",
];

const CATEGORY_BY_SLUG = {
  "power-st": "Линейка Power",
  "power-pos-base": "Линейка Power",
  "power-fr": "Линейка Power",
  "evotor-6": "Смарт-терминалы",
  "evotor-5i": "Смарт-терминалы",
  "evotor-5-st": "Смарт-терминалы",
  "evotor-7-3": "Смарт-терминалы",
  "evotor-10": "Смарт-терминалы",
  "evotor-7-2": "Смарт-терминалы",
  "evotor-6-lite": "Смарт-терминалы",
  "evoskan-012d-bt": "Периферия",
  "evopoint-white": "Периферия",
  "evopoint-black": "Периферия",
};

function toLocalSlug(evotorSlug) {
  if (evotorSlug === "power-st") return "evotor-power-st";
  if (evotorSlug === "power-pos-base") return "evotor-power-pos-base";
  if (evotorSlug === "power-fr") return "evotor-power-fr";
  return evotorSlug;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function discoverProductUrls() {
  const urls = new Set(SEED_URLS);
  try {
    const res = await fetch("https://evotor.ru/", { headers: { "user-agent": UA } });
    const html = await res.text();
    for (const m of html.matchAll(/href="(?:https?:\/\/evotor\.ru)?(\/product\/[a-z0-9\-]+)\/?"/gi)) {
      urls.add(`https://evotor.ru${m[1]}/`);
    }
  } catch (e) {
    console.error("discover homepage failed", e.message || e);
  }
  return [...urls];
}

async function parsePage(sourceUrl) {
  const res = await fetch(sourceUrl, {
    headers: { "user-agent": UA },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const evotorSlug = sourceUrl.replace(/\/$/, "").split("/").pop() || "x";
  const slug = toLocalSlug(evotorSlug);

  const priceMatch =
    html.match(/От\s*([\d\s\u00a0]+)\s*<span[^>]*>\s*₽/i) ||
    html.match(/woocommerce-Price-amount[^>]*>[\s\S]{0,80}?От\s*([\d\s\u00a0]+)/i) ||
    html.match(/От\s*([\d\s\u00a0]+)\s*₽/i);
  const priceFromRub = priceMatch
    ? parseInt(String(priceMatch[1]).replace(/[\s\u00a0]/g, ""), 10)
    : 0;
  if (!Number.isFinite(priceFromRub) || priceFromRub < 100) {
    // do not invent prices from random numbers on the page
  }

  const imgs = Array.from(
    html.matchAll(/"(\/static\/[^"]+\.(jpg|jpeg|png|webp))"/gi),
    (m) => `https://evotor.ru${m[1]}`,
  );
  const cover = imgs.find((u) => /cover|view0|main/i.test(u)) || imgs[0] || "";
  const discontinued = /снят/i.test(html) && /производств/i.test(html);
  const titleMatch = html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
  const name = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : evotorSlug;

  return {
    id: slug,
    slug,
    evotorSlug,
    name,
    sourceUrl: sourceUrl.replace(/\/?$/, "/"),
    priceFromRub,
    image: cover,
    discontinued,
    category: CATEGORY_BY_SLUG[evotorSlug] || "Смарт-терминалы",
    imageCandidates: Array.from(new Set(imgs)).slice(0, 8),
  };
}

function stubFromRow(row) {
  return {
    id: row.slug,
    slug: row.slug,
    name: row.name,
    shortDescription: `${row.name} — оборудование Эвотор. Подбор и внедрение у партнёра Эвобокс во Владивостоке.`,
    fullDescription: `${row.name}. Цену и комплектацию сверяем с официальным прайсом Эвотор. Оставьте заявку — подскажем, подходит ли модель под вашу точку.`,
    image: row.image || "/images/products/evotor-6.jpg",
    priceFromRub: row.priceFromRub || 0,
    specifications: [{ label: "Производитель", value: "Эвотор" }],
    status: row.discontinued ? "discontinued" : "current",
    statusNote: row.discontinued ? "Снят с производства по данным производителя" : undefined,
    sourceUrl: row.sourceUrl,
    category: row.category,
    highlights: ["Официальный прайс", "Подбор Эвобокс"],
    tags: [row.category.toLowerCase(), row.slug],
  };
}

function mergeIntoImported(rows) {
  const importedPath = join(root, "src", "data", "products.imported.json");
  if (!existsSync(importedPath)) {
    console.error("products.imported.json missing — skip merge");
    return { changed: false, diff: [] };
  }

  const imported = JSON.parse(readFileSync(importedPath, "utf8"));
  const diff = [];
  let changed = false;

  for (const row of rows) {
    const idx = imported.findIndex((p) => p.slug === row.slug || p.sourceUrl === row.sourceUrl);

    if (idx === -1) {
      // Не тащим заглушки без цены (часто неполная карточка / SPA)
      if (!row.priceFromRub && !row.discontinued) continue;
      imported.push(stubFromRow(row));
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
  }

  if (changed) {
    writeFileSync(importedPath, JSON.stringify(imported, null, 2) + "\n");
  }

  const report = {
    changed,
    updatedAt: new Date().toISOString(),
    diff,
  };
  writeFileSync(join(root, "src", "data", "import-diff.json"), JSON.stringify(report, null, 2) + "\n");
  console.error(
    changed
      ? `Merged into products.imported.json (${diff.length} changes)`
      : "No catalog changes",
  );
  return report;
}

async function main() {
  const urls = await discoverProductUrls();
  console.error("urls", urls.length);

  const rows = [];
  for (const u of urls) {
    try {
      const row = await parsePage(u);
      rows.push(row);
      console.error("ok", row.slug, row.priceFromRub);
      await sleep(400);
    } catch (e) {
      console.error("skip", u, e.message || e);
    }
  }

  writeFileSync(join(root, "src", "data", "import-debug.json"), JSON.stringify(rows, null, 2) + "\n");
  const report = mergeIntoImported(rows);
  // CI reads this marker
  if (report.changed) {
    writeFileSync(join(root, "src", "data", ".import-changed"), "1\n");
  } else if (existsSync(join(root, "src", "data", ".import-changed"))) {
    writeFileSync(join(root, "src", "data", ".import-changed"), "0\n");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

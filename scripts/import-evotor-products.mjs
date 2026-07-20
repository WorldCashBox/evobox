#!/usr/bin/env node
/**
 * Импорт карточек с публичных страниц evotor.ru (без браузера).
 * Запуск: npm run import:products
 * Пишет src/data/import-debug.json. Цены/картинки сверяйте и мержите в products.imported.json.
 */

import { writeFileSync, readFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const URLS = [
  // Смарт-терминалы
  "https://evotor.ru/product/evotor-6/",
  "https://evotor.ru/product/evotor-5i/",
  "https://evotor.ru/product/evotor-5-st/",
  "https://evotor.ru/product/evotor-7-3/",
  "https://evotor.ru/product/evotor-10/",
  "https://evotor.ru/product/power-st/",
  "https://evotor.ru/product/power-pos-base/",
  "https://evotor.ru/product/evotor-7-2/",
  // Доп. позиции (если страница есть — обновит цену; если 404 — skip)
  "https://evotor.ru/product/evotor-6-lite/",
];

const CATEGORY_BY_SLUG = {
  "power-st": "Линейка Power",
  "power-pos-base": "Линейка Power",
  "evotor-6": "Смарт-терминалы",
  "evotor-5i": "Смарт-терминалы",
  "evotor-5-st": "Смарт-терминалы",
  "evotor-7-3": "Смарт-терминалы",
  "evotor-10": "Смарт-терминалы",
  "evotor-7-2": "Смарт-терминалы",
  "evotor-6-lite": "Смарт-терминалы",
};

async function parsePage(sourceUrl) {
  const res = await fetch(sourceUrl, {
    headers: { "user-agent": "Mozilla/5.0 (compatible; EVOBOX-import/1.1)" },
    redirect: "follow",
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const html = await res.text();
  const slug = sourceUrl.replace(/\/$/, "").split("/").pop() || "x";

  const priceMatch = html.match(/От\s+([\d\s]+)\s*₽/) || html.match(/(\d[\d\s]*)\s*₽/);
  const priceFromRub = priceMatch ? parseInt(priceMatch[1].replace(/\s/g, ""), 10) : 0;

  const imgs = Array.from(
    html.matchAll(/"(\/static\/[^"]+\.(jpg|jpeg|png|webp))"/gi),
    (m) => `https://evotor.ru${m[1]}`,
  );

  const cover = imgs.find((u) => /cover|view0|main/i.test(u)) || imgs[0] || "";
  const discontinued = /снят/i.test(html) && /производств/i.test(html);
  const titleMatch = html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
  const name = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : slug;

  return {
    id: slug.startsWith("evotor") || slug.startsWith("power") ? slug.replace(/^power/, "evotor-power") : slug,
    slug: slug === "power-st" ? "evotor-power-st" : slug === "power-pos-base" ? "evotor-power-pos-base" : slug,
    name,
    sourceUrl,
    priceFromRub,
    image: cover,
    discontinued,
    category: CATEGORY_BY_SLUG[slug] || "Смарт-терминалы",
    imageCandidates: Array.from(new Set(imgs)).slice(0, 8),
  };
}

function mergeIntoImported(rows) {
  const importedPath = join(root, "src", "data", "products.imported.json");
  if (!existsSync(importedPath)) {
    console.error("products.imported.json missing — skip merge");
    return;
  }
  const imported = JSON.parse(readFileSync(importedPath, "utf8"));
  let updated = 0;
  for (const row of rows) {
    const idx = imported.findIndex((p) => p.slug === row.slug || p.sourceUrl === row.sourceUrl);
    if (idx === -1) continue;
    if (row.priceFromRub > 0 && imported[idx].priceFromRub !== row.priceFromRub) {
      imported[idx].priceFromRub = row.priceFromRub;
      updated += 1;
    }
  }
  if (updated > 0) {
    writeFileSync(importedPath, JSON.stringify(imported, null, 2));
    console.error(`Merged prices into products.imported.json (${updated} updated)`);
  } else {
    console.error("No price changes to merge");
  }
}

async function main() {
  const rows = [];
  for (const u of URLS) {
    try {
      const row = await parsePage(u);
      rows.push(row);
      console.error("ok", u, row.priceFromRub);
    } catch (e) {
      console.error("skip", u, e.message || e);
    }
  }
  console.log(JSON.stringify(rows, null, 2));
  writeFileSync(join(root, "src", "data", "import-debug.json"), JSON.stringify(rows, null, 2));
  mergeIntoImported(rows);
  console.error("Wrote import-debug.json. Review and enrich descriptions manually if needed.");
}

main();

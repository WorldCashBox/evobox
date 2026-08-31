#!/usr/bin/env node
/**
 * Generate unique branded product plates when vendor CDN is blocked.
 * Distinct per SKU — stops terminal-photo reuse for accessories/services.
 */
import { mkdirSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "public", "images", "products");
mkdirSync(outDir, { recursive: true });

const W = 900;
const H = 675;

const plates = [
  { file: "fn-15.png", title: "ФН 15", subtitle: "Фискальный накопитель", accent: "#0d8a4a" },
  { file: "fn-36.png", title: "ФН 36", subtitle: "Фискальный накопитель", accent: "#0d8a4a" },
  { file: "scanner-2d.png", title: "2D", subtitle: "Сканер штрихкодов", accent: "#ff6600" },
  { file: "evoskan-012d-bt.png", title: "ЭвоСкан", subtitle: "012D BT", accent: "#ff6600" },
  { file: "cash-drawer.png", title: "Ящик", subtitle: "Денежный ящик", accent: "#3d3832" },
  { file: "customer-display.png", title: "Дисплей", subtitle: "Экран покупателя", accent: "#ff6600" },
  { file: "scales-trade.png", title: "Весы", subtitle: "Торговые весы", accent: "#161311" },
  { file: "receipt-paper.png", title: "Лента", subtitle: "Чековая лента", accent: "#9a3f00" },
  { file: "evotor-pay.png", title: "PAY", subtitle: "Эвотор.PAY", accent: "#ff6600" },
  { file: "ofd-evotor.png", title: "ОФД", subtitle: "Оператор фискальных данных", accent: "#0d8a4a" },
  { file: "marking-app.png", title: "Маркировка", subtitle: "Приложения Маркета", accent: "#0d8a4a" },
  { file: "inventory-app.png", title: "Учёт", subtitle: "Управление ассортиментом", accent: "#161311" },
  { file: "power-pos-optimum.png", title: "Optimum", subtitle: "Power-POS", accent: "#ff6600" },
  { file: "evotor-6-lite.png", title: "6 lite", subtitle: "Смарт-терминал", accent: "#ff6600" },
  { file: "evotor-power-fr.png", title: "Power-ФР", subtitle: "Фискальный регистратор", accent: "#ff6600" },
];

function escapeXml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function makePlate({ file, title, subtitle, accent }) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f7f6f4"/>
      <stop offset="100%" stop-color="#ebe9e4"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect x="48" y="48" width="${W - 96}" height="${H - 96}" rx="24" fill="#ffffff" stroke="rgba(22,19,17,0.1)" stroke-width="2"/>
  <circle cx="180" cy="260" r="72" fill="${accent}" fill-opacity="0.12"/>
  <circle cx="180" cy="260" r="44" fill="${accent}"/>
  <text x="180" y="268" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">${escapeXml(title.slice(0, 4))}</text>
  <text x="290" y="245" font-family="Arial, sans-serif" font-size="42" font-weight="700" fill="#161311">${escapeXml(title)}</text>
  <text x="290" y="295" font-family="Arial, sans-serif" font-size="24" fill="#3d3832">${escapeXml(subtitle)}</text>
  <text x="290" y="360" font-family="Arial, sans-serif" font-size="18" fill="#9a3f00">EVOBOX — Эвотор</text>
  <rect x="48" y="${H - 48 - 8}" width="${W - 96}" height="8" rx="4" fill="${accent}"/>
</svg>`;

  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  writeFileSync(join(outDir, file), buf);
  console.log("plate", file, buf.length);
}

for (const p of plates) {
  await makePlate(p);
}
console.log("done", plates.length);

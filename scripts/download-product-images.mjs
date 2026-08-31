#!/usr/bin/env node
/**
 * Download KSO / product images into public/images.
 * Usage: node scripts/download-product-images.mjs
 *
 * Evotor.ru CDN may return 403 from some networks — KSO assets come from
 * retail.evotor.ru (Tilda). For accessory plates when CDN is blocked:
 *   node scripts/generate-product-plates.mjs
 */
import { mkdirSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

/** dest relative to public/ → absolute URL */
const DOWNLOADS = {
  "images/kso/hero.jpg":
    "https://static.tildacdn.com/tild3133-6266-4738-b335-613136666661/__2-2.jpg",
  "images/kso/kiosk-front.jpg":
    "https://static.tildacdn.com/tild3462-3062-4765-b764-306532653136/__1-3.jpg",
  "images/kso/config-floor.jpg":
    "https://static.tildacdn.com/tild6632-6663-4532-a536-383337643163/__2.jpg",
  "images/kso/config-counter.jpg":
    "https://static.tildacdn.com/tild3865-3861-4237-b931-663464346264/__.jpg",
  "images/kso/config-shelves.jpg":
    "https://static.tildacdn.com/tild6138-3234-4137-a235-373434323335/___.jpg",
  "images/kso/detail-screen.jpg":
    "https://static.tildacdn.com/tild3362-6531-4966-b464-316165303731/____.jpg",
  "images/kso/detail-body.jpg":
    "https://static.tildacdn.com/tild6134-3366-4132-a137-633065666562/__.jpg",
  "images/kso/led.jpg":
    "https://static.tildacdn.com/tild3436-3161-4634-b635-373563366433/__.jpg",
  "images/products/evotor-kso-kiosk.jpg":
    "https://static.tildacdn.com/tild3462-3062-4765-b764-306532653136/__1-3.jpg",
  "images/products/evotor-kso-kiosk-2.jpg":
    "https://static.tildacdn.com/tild3133-6266-4738-b335-613136666661/__2-2.jpg",
  "images/products/evotor-kso-kiosk-3.jpg":
    "https://static.tildacdn.com/tild6632-6663-4532-a536-383337643163/__2.jpg",
  "images/products/evotor-kso-kiosk-4.jpg":
    "https://static.tildacdn.com/tild3865-3861-4237-b931-663464346264/__.jpg",
};

async function download(rel, url) {
  const dest = join(root, "public", rel);
  mkdirSync(dirname(dest), { recursive: true });
  const res = await fetch(url, {
    headers: {
      "user-agent": UA,
      accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      referer: "https://retail.evotor.ru/",
    },
    redirect: "follow",
  });
  if (!res.ok) {
    console.error("FAIL", res.status, rel, url);
    return false;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1000) {
    console.error("TOO SMALL", buf.length, rel);
    return false;
  }
  writeFileSync(dest, buf);
  console.log("OK", rel, buf.length);
  return true;
}

let ok = 0;
let fail = 0;
for (const [rel, url] of Object.entries(DOWNLOADS)) {
  const success = await download(rel, url);
  if (success) ok++;
  else fail++;
}
console.log(`Done: ${ok} ok, ${fail} fail`);
process.exit(fail ? 1 : 0);

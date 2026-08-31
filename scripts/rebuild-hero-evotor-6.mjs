#!/usr/bin/env node
/**
 * Rebuild hero-evotor-6 assets WITHOUT flood-fill knockout.
 * Flood-fill on white plastic terminals eats the body — do not use knockout-hero-white.mjs on Evotor 6.
 *
 * Places the studio JPG on brand ink so dark UI sections get a clean plate (no jagged cutout).
 */
import { copyFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(root, "public/images/hero-evotor-6.jpg");
const PNG_OUT = join(root, "public/images/hero-evotor-6.png");
const PRODUCT = join(root, "public/images/products/evotor-6.jpg");

const INK = { r: 22, g: 19, b: 17, alpha: 1 };

const meta = await sharp(SRC).metadata();
const size = Math.max(meta.width || 2000, meta.height || 2000);

const png = await sharp({
  create: {
    width: size,
    height: size,
    channels: 4,
    background: INK,
  },
})
  .composite([
    {
      input: await sharp(SRC)
        .resize(Math.round(size * 0.92), Math.round(size * 0.92), {
          fit: "contain",
          background: { r: 255, g: 255, b: 255, alpha: 1 },
        })
        .png()
        .toBuffer(),
      gravity: "center",
    },
  ])
  .png({ compressionLevel: 9 })
  .toBuffer();

writeFileSync(PNG_OUT, png);
copyFileSync(SRC, PRODUCT);
console.log("rebuilt", PNG_OUT, png.length, `${size}x${size}`);

// One-off asset pipeline: ./assets (originals) -> ./public/images (web sources)
// plus the app favicon/apple icon. Re-run with: npm run images
// next/image still serves AVIF/WebP at the right size at request time;
// this just keeps the source files lean.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "assets";
const OUT = "public/images";
await mkdir(OUT, { recursive: true });

await sharp(`${SRC}/logo-mark.png`)
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toFile(`${OUT}/logo-mark.png`);

await sharp(`${SRC}/logo-full.png`)
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toFile(`${OUT}/logo-full.png`);

await sharp(`${SRC}/family.jpg`)
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(`${OUT}/family.jpg`);

await sharp(`${SRC}/ceo-sanjay-mittal.jpg`)
  .resize(960, 960, { fit: "cover" })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(`${OUT}/ceo-sanjay-mittal.jpg`);

// Square favicon (transparent) from the DQ mark.
await sharp(`${SRC}/logo-mark.png`)
  .resize(192, 192, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png({ compressionLevel: 9, palette: true })
  .toFile("src/app/icon.png");

// Apple touch icon needs an opaque background.
const mark = await sharp(`${SRC}/logo-mark.png`)
  .resize(148, 148, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 0 } })
  .toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: "#ffffff" } })
  .composite([{ input: mark, gravity: "center" }])
  .png()
  .toFile("src/app/apple-icon.png");

console.log("Images optimised.");

// Optimises the project cover artwork copied from the previous portfolio.
// Run with: node scripts/optimize-images.mjs
import { readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.join(process.cwd(), "public", "projects");
const files = (await readdir(dir)).filter((f) => f.endsWith(".webp"));

for (const file of files) {
  const full = path.join(dir, file);
  const before = (await stat(full)).size;
  const image = sharp(full);
  const meta = await image.metadata();
  const buffer = await image
    .resize({ width: Math.min(meta.width ?? 1600, 1600), withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();
  await writeFile(full, buffer);
  console.log(`${file}: ${Math.round(before / 1024)}KB -> ${Math.round(buffer.length / 1024)}KB`);
}

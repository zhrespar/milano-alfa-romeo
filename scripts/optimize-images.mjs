// Generates responsive AVIF/WebP from rights-cleared originals in assets/originals (git-ignored).
// Usage: node scripts/optimize-images.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const OUT = "public/images/optimized";
const jobs = [
  // Team photo from the client's current About page (rights + consent confirmed 2026-12-11). Source is 609×309.
  { src: "assets/originals/milano-alfa-ekip-original.jpg", name: "milano-alfa-ekip", widths: [400, 609] },
];

await mkdir(OUT, { recursive: true });
for (const job of jobs) {
  const meta = await sharp(job.src).metadata();
  for (const w of job.widths.filter((w) => w <= meta.width)) {
    const base = sharp(job.src).resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: 60, effort: 6 }).toFile(`${OUT}/${job.name}-${w}.avif`);
    await base.clone().webp({ quality: 78 }).toFile(`${OUT}/${job.name}-${w}.webp`);
    console.log(`${job.name}-${w} (${meta.width}×${meta.height} source)`);
  }
}

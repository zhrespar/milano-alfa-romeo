// Generates responsive AVIF/WebP from rights-cleared originals in assets/originals (git-ignored).
// Usage: node scripts/optimize-images.mjs
// Every output must be registered in docs/ASSET_LICENSES.md and src/data/images.ts.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const OUT = "public/images/optimized";
const AI = ["hero-alfa-romeo", "mekanik-motor", "kaporta-boya-kabini", "ekspertiz-boya-olcum", "ekspertiz-obd", "lastik-otel",
  "arac-teslim-anahtar", "yol-yardim-cekici", "oto-kuafor-pasta-cila", "yedek-parca", "yenilenmis-klasik"];

const jobs = [
  // Team photo from the client's current About page (rights + consent confirmed 2026-12-11). Source is 609×309.
  { src: "assets/originals/milano-alfa-ekip-original.jpg", name: "milano-alfa-ekip", widths: [400, 609] },
  // Real photos from the client's current site (home "other brands" banner + Galeri page; rights confirmed 2026-12-11).
  { src: "assets/originals/work/servis-cephe.png", name: "servis-cephe", widths: [800] },
  ...["atolye-giris", "bmw-4-serisi", "mercedes-e-coupe", "audi-a6-allroad", "bmw-3-serisi", "kia-sorento"].map((n) => ({
    src: `assets/originals/work/is-${n}.jpg`, name: `is-${n}`, widths: [640, 960],
  })),
  // AI-generated illustrative imagery (Figma AI, 2026-12-11) — atmospheric only, never presented as the client's facility.
  ...AI.map((n) => ({ src: `assets/originals/ai/${n}.png`, name: n, widths: [640, 1024, 1536] })),
];

await mkdir(OUT, { recursive: true });
const only = process.argv[2];
for (const job of jobs.filter((j) => !only || j.name.startsWith(only))) {
  const meta = await sharp(job.src).metadata();
  for (const w of job.widths.filter((w) => w <= meta.width)) {
    const base = sharp(job.src).resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: 55, effort: 6 }).toFile(`${OUT}/${job.name}-${w}.avif`);
    await base.clone().webp({ quality: 74 }).toFile(`${OUT}/${job.name}-${w}.webp`);
  }
  console.log(`${job.name}: ${meta.width}×${meta.height}`);
}

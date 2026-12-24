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

// Licence plates to anonymise, in original pixels: [left, top, width, height]. Add new photos here before publishing them.
const PLATES = {
  "servis-cephe": [[139, 223, 28, 13], [238, 223, 34, 15], [427, 217, 34, 15], [574, 220, 28, 13], [699, 219, 23, 13], [745, 204, 22, 12], [351, 148, 21, 9]],
  "is-atolye-giris": [[187, 285, 38, 16], [338, 289, 53, 18], [610, 271, 45, 19], [768, 269, 29, 16], [895, 267, 20, 15], [923, 252, 20, 13], [456, 181, 26, 12]],
  "is-bmw-4-serisi": [[290, 66, 28, 15], [619, 569, 35, 37], [354, 238, 22, 14], [56, 333, 22, 13]],
  "is-mercedes-e-coupe": [[15, 329, 26, 16], [531, 514, 20, 14]],
  "is-audi-a6-allroad": [[289, 76, 39, 18]],
  "is-bmw-3-serisi": [[90, 490, 28, 69]],
};

/** Replaces each plate with a 3x1 average of its own pixels, so the characters cannot be recovered. */
async function anonymise(src, name) {
  const patches = await Promise.all((PLATES[name] ?? []).map(async ([left, top, width, height]) => {
    const tiny = await sharp(src).extract({ left, top, width, height }).resize(3, 1, { fit: "fill", kernel: "cubic" }).png().toBuffer();
    return { input: await sharp(tiny).resize(width, height, { fit: "fill", kernel: "cubic" }).png().toBuffer(), left, top };
  }));
  return patches.length ? sharp(src).composite(patches).png().toBuffer() : src;
}

await mkdir(OUT, { recursive: true });
const only = process.argv[2];
for (const job of jobs.filter((j) => !only || j.name.startsWith(only))) {
  const meta = await sharp(job.src).metadata();
  const input = await anonymise(job.src, job.name);
  for (const w of job.widths.filter((w) => w <= meta.width)) {
    const base = sharp(input).resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: 55, effort: 6 }).toFile(`${OUT}/${job.name}-${w}.avif`);
    await base.clone().webp({ quality: 74 }).toFile(`${OUT}/${job.name}-${w}.webp`);
  }
  console.log(`${job.name}: ${meta.width}×${meta.height}`);
}

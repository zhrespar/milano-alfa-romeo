// Full-page screenshots for QA. Usage: node scripts/screenshots.mjs [baseUrl]
// Uses reduced motion so every section is captured in its final (static) state.
import { chromium, devices } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3000";
const targets = [
  { name: "desktop", options: { viewport: { width: 1440, height: 900 } } },
  { name: "tablet", options: { ...devices["iPad (gen 7)"] } },
  { name: "mobile", options: { ...devices["iPhone 13"] } },
];

const pages = [["markalar", "/markalar"], ["calismalarimiz", "/calismalarimiz"], ["home", "/"], ["hizmetler", "/hizmetler"], ["hizmet-ekspertiz", "/hizmetler/ekspertiz"], ["hakkimizda", "/hakkimizda"], ["iletisim", "/iletisim"], ["sss", "/sss"]];

const browser = await chromium.launch();
for (const t of targets) {
  const ctx = await browser.newContext({ ...t.options, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  for (const [slug, path] of pages) {
  await page.goto(base + path, { waitUntil: "networkidle" });
  // Scroll through the page so lazy images load.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: `docs/reports/screenshots/${slug}-${t.name}.png`, fullPage: true });
  console.log(`${slug}-${t.name}.png`);
  }
  await ctx.close();
}
await browser.close();

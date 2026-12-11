import { test, expect } from "@playwright/test";

const routes = [
  "/",
  "/hizmetler",
  "/hizmetler/periyodik-bakim-mekanik",
  "/hizmetler/kaporta-boya",
  "/hizmetler/ekspertiz",
  "/hizmetler/lastik-otel",
  "/hizmetler/arac-teslim-alma",
  "/hizmetler/yol-yardim",
  "/hizmetler/oto-kuafor-boya-koruma",
  "/hizmetler/yedek-parca",
  "/markalar",
  "/calismalarimiz",
  "/hakkimizda",
  "/iletisim",
  "/sss",
];

test.describe("every page", () => {
  const titles = new Set<string>();
  for (const route of routes) {
    test(`${route}: 200, one h1, unique title, canonical, valid JSON-LD`, async ({ page }) => {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      expect(titles.has(title), `duplicate title: ${title}`).toBe(false);
      titles.add(title);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(new URL(canonical!).pathname.replace(/\/$/, "") || "/").toBe(route);
      for (const block of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        expect(() => JSON.parse(block)).not.toThrow();
      }
    });
  }
});

test("internal links resolve (no broken links)", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!));
    hrefs.forEach((h) => seen.add(h.split("#")[0] || "/"));
  }
  for (const href of seen) {
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
  }
});

test("unknown service slug is a 404", async ({ page }) => {
  const res = await page.goto("/hizmetler/olmayan-hizmet");
  expect(res?.status()).toBe(404);
});

test("sitemap lists all pages", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const route of routes.slice(1)) expect(xml).toContain(`${route}</loc>`);
});

test("legacy URLs 301 to their new equivalents", async ({ request }) => {
  const cases: [string, string][] = [
    ["/?page=ABT", "/hakkimizda"],
    ["/?page=CNT", "/iletisim"],
    ["/?page=SVC&id=MEK", "/hizmetler/periyodik-bakim-mekanik"],
    ["/?page=SVC&id=CAS", "/hizmetler/yol-yardim"],
    ["/Home/ServiceDetail/EKS", "/hizmetler/ekspertiz"],
    ["/Home/Contact", "/iletisim"],
  ];
  for (const [from, to] of cases) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(301);
    expect(new URL(res.headers()["location"], "http://x").pathname, from).toBe(to);
  }
});

test("brands page lists brands and only confirmed partners", async ({ page }) => {
  await page.goto("/markalar");
  for (const name of ["Alfa Romeo", "BMW", "Allianz Sigorta", "Castrol Service Point"]) {
    await expect(page.getByRole("main").getByText(name, { exact: true }).first()).toBeAttached();
  }
  // Held back until the client confirms them (src/data/brands.ts).
  await expect(page.getByText("Güneş Sigorta")).toHaveCount(0);
  await expect(page.getByText("ERGO Sigorta")).toHaveCount(0);
});

test("work gallery shows real photos with captions", async ({ page }) => {
  await page.goto("/calismalarimiz");
  await expect(page.locator("main figure figcaption")).toHaveCount(6);
});

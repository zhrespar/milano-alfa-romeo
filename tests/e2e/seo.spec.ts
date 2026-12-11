import { test, expect } from "@playwright/test";

test("metadata: title, description, canonical, OG image", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Milano Alfa/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
});

test("non-production builds are noindex and robots disallows all", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /");
});

test("sitemap.xml is served", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.status()).toBe(200);
  expect(await res.text()).toContain("<urlset");
});

test("JSON-LD is valid JSON and matches visible business data", async ({ page }) => {
  await page.goto("/");
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const data = blocks.map((b) => JSON.parse(b));
  const types = data.map((d) => d["@type"]);
  expect(types).toEqual(expect.arrayContaining(["AutoRepair", "WebSite", "FAQPage"]));
  const biz = data.find((d) => d["@type"] === "AutoRepair");
  expect(biz.telephone).toBe("+902122865270");
  expect(biz.openingHours).toBeUndefined(); // hours not confirmed yet
  expect(biz.aggregateRating).toBeUndefined(); // never fabricate ratings
  await expect(page.locator(`a[href="tel:${biz.telephone}"]`).first()).toBeAttached();
  const faq = data.find((d) => d["@type"] === "FAQPage");
  for (const q of faq.mainEntity) {
    await expect(page.getByText(q.name, { exact: true })).toBeAttached();
  }
});

import { test, expect } from "@playwright/test";

test("content stays visible with reduced motion", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await page.getByRole("heading", { name: "Lastik otel" }).scrollIntoViewIfNeeded();
  await expect(page.getByRole("heading", { name: "Lastik otel" })).toBeVisible();
  await ctx.close();
});

test("content is in the HTML without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("geri veriyoruz");
  await expect(page.getByRole("heading", { name: "Periyodik bakım ve mekanik" })).toBeAttached();
  await ctx.close();
});

test("skip link, images have alt, zoom is not disabled", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "İçeriğe geç" })).toBeFocused();
  for (const img of await page.locator("img").all()) {
    expect(await img.getAttribute("alt")).toBeTruthy();
  }
  const viewport = await page.locator('meta[name="viewport"]').getAttribute("content");
  expect(viewport).not.toMatch(/user-scalable=no|maximum-scale=1/);
});

test("mobile menu opens, closes with Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menüyü aç" });
  await button.click();
  await expect(page.locator("#mobil-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobil-menu")).toBeHidden();
});

test("multi-line headings keep word spacing for screen readers", async ({ page }) => {
  await page.goto("/");
  const text = (await page.locator("h1").textContent())?.replace(/\s+/g, " ").trim();
  expect(text).toBe("Aracınıza ilk günkü ruhunu geri veriyoruz.");
});

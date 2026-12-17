import { test, expect } from "@playwright/test";

test.describe("contact form", () => {
  test("shows field errors and keeps the values", async ({ page }) => {
    await page.goto("/iletisim");
    await page.getByLabel("Ad soyad *").fill("A");
    await page.getByLabel("Telefon *").fill("123");
    await page.getByRole("button", { name: /Gönder/ }).click();
    await expect(page.getByText("Lütfen adınızı ve soyadınızı yazın.")).toBeVisible();
    await expect(page.getByText("Lütfen geçerli bir telefon numarası yazın.")).toBeVisible();
    await expect(page.getByText("Devam etmek için onay vermeniz gerekiyor.")).toBeVisible();
    await expect(page.getByLabel("Telefon *")).toHaveValue("123");
  });

  test("never claims success when no delivery provider is configured", async ({ page }) => {
    await page.goto("/iletisim");
    await page.getByLabel("Ad soyad *").fill("Deneme Kullanıcı");
    await page.getByLabel("Telefon *").fill("0532 000 00 00");
    await page.getByLabel("Mesajınız *").fill("Periyodik bakım için randevu almak istiyorum.");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: /Gönder/ }).click();
    await expect(page.locator("form [role=alert]")).toContainText("Mesajınız gönderilemedi.");
    await expect(page.getByText("Mesajınız bize ulaştı.")).toHaveCount(0);
  });
});

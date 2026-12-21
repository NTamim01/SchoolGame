import { test, expect } from "@playwright/test";
test("responsive SchoolGame cover and curriculum links", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const lang of ["en", "bn"]) {
    for (const width of [1200, 375, 820, 320]) {
      await page.setViewportSize({ width, height: 950 });
      await expect(page.locator(".explorer")).toBeVisible();
      expect(
        await page
          .locator(".explorer")
          .evaluate((img) => (img as HTMLImageElement).naturalWidth),
      ).toBeGreaterThan(0);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      await expect(page.locator(".begin")).toBeInViewport();
    }
    if (lang === "en")
      await page.getByRole("button", { name: "বাংলা", exact: true }).click();
  }
  await page.locator(".indexPanel a").last().click();
  await expect(page.locator(".ukPicker")).toBeVisible();
});

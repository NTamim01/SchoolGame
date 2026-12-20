import { test, expect } from "@playwright/test";
test("student journey", async ({ page }) => {
  await page.goto("/");
  async function widths() {
    for (const width of [
      320, 360, 375, 390, 414, 480, 768, 820, 1024, 1280, 1440, 1920,
    ]) {
      await page.setViewportSize({ width, height: 800 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
  }
  await widths();
  await page.getByText("Start Your Adventure").click();
  await page.getByLabel("Username").fill("student.sun");
  await page.getByLabel("Password").fill("Explore!2026");
  await page.getByText("Continue").click();
  await page.getByText("My adventure").waitFor();
  await widths();
  await page.getByText("গণিত", { exact: true }).click();
  await page.getByText("Check", { exact: true }).waitFor();
  await widths();
  await page.locator(".entry input").fill("৩৯");
  await page.getByText("Check", { exact: true }).click();
  await expect(page.getByText(/Try again/)).toBeVisible();
  await page.locator(".entry input").fill("৪০");
  await page.getByText("Check", { exact: true }).click();
  await expect(page.getByText("পরের বিষয়", { exact: false })).toBeVisible();
  await page.getByText("একই বিষয়ের অন্য প্রশ্ন").click();
  await page.locator(".entry input").fill("6");
  await page.getByText("Check", { exact: true }).click();
  await page.getByText("পরের বিষয়", { exact: false }).click();
  await page
    .locator(".choices button")
    .filter({ hasText: "রোদ ও বাতাসে" })
    .click();
  await widths();
  await page.getByText("Check", { exact: true }).click();
  await page.getByText("পরের বিষয়", { exact: false }).click();
  await page.locator(".entry input").fill("An");
  await page.getByText("Check", { exact: true }).click();
  await expect(page.getByText(/vowel sound/)).toBeVisible();
  await page.reload();
  await page.getByText("Global games", { exact: false }).click();
  await page.getByText("Math Kingdom").click();
  await page.getByText("Check", { exact: true }).waitFor();
  await widths();
  await page.locator(".entry input").fill("18");
  await page.getByText("Check", { exact: true }).click();
  await expect(page.getByText("Next world", { exact: false })).toBeVisible();
  await page.reload();
  await expect(
    page.getByText("Replay", { exact: false }).first(),
  ).toBeVisible();
});

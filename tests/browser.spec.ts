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
  for (const name of ["১/৪", "১/২", "৩/৪", "১", "Check"])
    await page.getByRole("button", { name, exact: true }).click();
  await expect(page.getByText("পরের বিষয়", { exact: false })).toBeVisible();
  await page.reload();
  await page.getByText("Global games", { exact: false }).click();
  await page.getByText("Math Kingdom").click();
  await page.getByText("Check", { exact: true }).waitFor();
  await widths();
  for (const name of ["1/4", "1/2", "3/4", "1", "Check"])
    await page.getByRole("button", { name, exact: true }).click();
  await expect(page.getByText("Next world", { exact: false })).toBeVisible();
  await page.reload();
  await expect(
    page.getByText("Replay", { exact: false }).first(),
  ).toBeVisible();
});

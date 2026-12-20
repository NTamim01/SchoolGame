import { test, expect } from "@playwright/test";
test("manage both schools without signing in again", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Start Your Adventure").click();
  await page.getByLabel("Username").fill("platform.sun");
  await page.getByLabel("Password", { exact: true }).fill("Explore!2026");
  await page.getByText("Continue").click();
  for (const [name, student] of [
    ["Green Valley Academy", "student.green"],
    ["Sunrise Model School", "student.sun"],
  ]) {
    await page
      .locator(".box")
      .filter({ hasText: name })
      .getByRole("button")
      .click();
    await expect(page.getByText(student, { exact: true })).toBeVisible();
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
    await page.locator("summary").click();
    await expect(page.getByText(/platform.sun · view/).first()).toBeVisible();
    await page.getByText("All schools").click();
  }
  await page.getByText("Sign out").click();
});

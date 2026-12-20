import { test, expect } from "@playwright/test";
test("settings and password change", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.getByText("Start Your Adventure").click();
  const login = async (password: string) => {
    await page.locator('[name="handle"]').fill("password.test");
    await page.locator('[name="password"]').fill(password);
    await page.getByText("Continue").click();
    await page.getByText("Settings").click();
  };
  const first = "original test phrase",
    second = "new test phrase only";
  for (const [current, next] of [
    [first, second],
    [second, first],
  ]) {
    await login(current);
    await page.locator("#current").fill(current);
    await page.locator("#password").fill(next);
    await page.locator("#confirm").fill("mismatch");
    await page.getByText("Save Changes").click();
    await expect(page.getByText("Passwords do not match.")).toBeVisible();
    await page.locator("#confirm").fill(next);
    await page.getByRole("button", { name: "Show New Password" }).click();
    await expect(page.locator("#password")).toHaveAttribute("type", "text");
    await page.getByText("Save Changes").click();
    await expect(page.getByText(/Password changed/)).toBeVisible();
  }
});

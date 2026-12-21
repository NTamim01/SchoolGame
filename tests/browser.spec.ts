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
  const art = page.locator(".card .lessonArt");
  await expect(art).toHaveCount(10);
  const first = await art.first().evaluate((node) => node.outerHTML);
  await page.getByText("Start Your Adventure").click();
  await page.getByLabel("Username").fill("student.sun");
  const pass = page.locator("#login-password");
  await pass.fill("Explore!2026");
  await page.getByLabel("Show password").click();
  await expect(pass).toHaveAttribute("type", "text");
  await page.getByLabel("Hide password").click();
  await expect(pass).toHaveAttribute("type", "password");
  await page.getByText("Continue").click();
  await page.getByText("My adventure").waitFor();
  await widths();
  expect(await art.first().evaluate((node) => node.outerHTML)).toEqual(first);
  await page.getByText("Math", { exact: true }).click();
  await page.getByText("Check", { exact: true }).waitFor();
  await widths();
  await page.locator(".entry input").fill("৩৯");
  await page.getByText("Check", { exact: true }).click();
  await expect(page.getByText(/Try again/)).toBeVisible();
  await page.locator(".entry input").fill("৪০");
  await page.getByText("Check", { exact: true }).click();
  await page.getByText("Next question", { exact: false }).click();
  await expect(page.locator(".questionInfo strong")).toHaveText("Math");
  await page.locator(".entry input").fill("6");
  await page.getByText("Check", { exact: true }).click();
  await page.getByText("Next question", { exact: false }).click();
  await expect(page.locator(".questionInfo")).toContainText("Question 3");
  await page.getByRole("button", { name: "বাংলা", exact: true }).click();
  await expect(page.locator(".questionInfo strong")).toHaveText("গণিত");
  await page.getByText("প্রশ্নটি বাদ দাও", { exact: false }).click();
  await expect(page.locator(".questionInfo")).toContainText("প্রশ্ন ৪");
  await page.getByText("সব বিষয়", { exact: false }).click();
  await page.getByText("বিজ্ঞান", { exact: true }).click();
  await page
    .locator(".choices button")
    .filter({ hasText: "বাতাসের জলীয় বাষ্প" })
    .click();
  await page.getByText("যাচাই", { exact: true }).click();
  await page.getByText("পরের প্রশ্ন", { exact: false }).click();
  await expect(page.locator(".questionInfo strong")).toHaveText("বিজ্ঞান");
  await page.getByText("সব বিষয়", { exact: false }).click();
  await page.getByRole("button", { name: "English", exact: true }).click();
  await page.getByText("English", { exact: true }).first().click();
  await page.locator(".entry input").fill("goes");
  await page.getByText("Check", { exact: true }).click();
  await page.getByText("Next question", { exact: false }).click();
  await expect(page.locator(".questionInfo strong")).toHaveText("English");
  await page.reload();
  await page.getByText("My adventure").waitFor();
  await page.getByRole("button", { name: /Global games/ }).click();
  await page.getByText("Math Kingdom").click();
  await page.locator(".entry input").fill("18");
  await page.getByText("Check", { exact: true }).click();
  await page.getByText("Next question", { exact: false }).click();
  await expect(page.locator(".questionInfo strong")).toHaveText("Math Kingdom");
  await page.reload();
  await expect(
    page.getByText("Replay", { exact: false }).first(),
  ).toBeVisible();
});

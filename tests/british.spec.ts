import { test, expect } from "@playwright/test";
test("British classes, brand and NTDevs contact links", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/SchoolGame/);
  await expect(page.locator(".sgMark")).toBeVisible();
  for (const url of [
    "mailto:nasrullahtamim@gmail.com",
    "https://github.com/NTamim01",
    "https://ntamim01.github.io/my-portfolio/",
  ])
    await expect(page.locator('footer a[href="' + url + '"]')).toBeVisible();
  await page.getByRole("button", { name: /British Curriculum/ }).click();
  const select = page.locator(".ukPicker select");
  await expect(select.locator("option")).toHaveCount(10);
  await select.selectOption("10");
  await expect(page.locator(".card")).toHaveCount(5);
  await page.getByText("Mathematics", { exact: true }).click();
  await expect(page.locator(".loginArt svg")).toBeVisible();
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
  await page.locator("[name=handle]").fill("student.green");
  await page.locator("[name=password]").fill("Explore!2026");
  await page.getByText("Continue").click();
  await expect(page.locator(".questionInfo")).toContainText("Class 10");
  await page.locator(".entry input").fill("5");
  await page.getByText("Check", { exact: true }).click();
  await page.getByText(/Next question/).click();
  await expect(page.locator(".questionInfo")).toContainText(
    "Mathematics · Class 10",
  );
  await page.getByText(/All subjects/).click();
  await select.selectOption("1");
  await page.getByText("Science", { exact: true }).click();
  await expect(page.locator(".questionInfo")).toContainText(
    "Science · Class 1",
  );
  await page.getByRole("button", { name: "বাংলা", exact: true }).click();
  await expect(page.locator(".panel h2")).toContainText("জীবিত");
});

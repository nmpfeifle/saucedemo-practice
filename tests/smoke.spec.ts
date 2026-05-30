import { test, expect } from "@playwright/test";

test("site loads successfully", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await expect(page).toHaveTitle(/Swag Labs/);
  await expect(page.getByRole("textbox", { name: /username/i })).toBeVisible();
});

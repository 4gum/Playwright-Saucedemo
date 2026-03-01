// spec: specs/saucedemo.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Product & Cart Functionality", () => {
  test("Add product to cart", async ({ page }) => {
    // 1. Login as 'standard_user'.
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();
    // 2. Click 'Add to cart' for 'Sauce Labs Backpack'.
    await page
      .getByRole("button", { name: "Add to cart", exact: false })
      .first()
      .click();
    // 3. Cart icon updates to show 1 item.
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "1",
    );
  });
});

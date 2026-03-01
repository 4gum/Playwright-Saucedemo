// spec: specs/saucedemo.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Product & Cart Functionality", () => {
  test("View cart contents", async ({ page }) => {
    // 1. Login as 'standard_user' and add 'Sauce Labs Backpack' to cart.
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();
    await page
      .getByRole("button", { name: "Add to cart", exact: false })
      .first()
      .click();
    // 2. Click the cart icon.
    await page.locator('[data-test="shopping-cart-link"]').click();
    // 3. Cart page displays 'Sauce Labs Backpack' with correct price and quantity.
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.getByText("$29.99")).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(
      "1",
    );
  });
});

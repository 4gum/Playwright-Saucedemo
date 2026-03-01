// spec: specs/saucedemo.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Product & Cart Functionality", () => {
  test("Remove product from cart", async ({ page }) => {
    // 1. Login as 'standard_user', add 'Sauce Labs Backpack' to cart, and go to cart page.
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();
    await page
      .getByRole("button", { name: "Add to cart", exact: false })
      .first()
      .click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    // 2. Click 'Remove' next to the product.
    await page.getByRole("button", { name: "Remove" }).click();
    // 3. Product is removed from cart. Cart is empty.
    await expect(page.getByText("Sauce Labs Backpack")).not.toBeVisible();
    await expect(
      page.locator('[data-test="shopping-cart-badge"]'),
    ).not.toBeVisible();
  });
});

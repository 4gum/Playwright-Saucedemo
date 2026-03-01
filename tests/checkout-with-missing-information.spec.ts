// spec: specs/saucedemo.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Checkout Flow", () => {
  test("Checkout with missing information", async ({ page }) => {
    // 1. Login as 'standard_user', add product to cart, and go to checkout information page.
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();
    await page
      .getByRole("button", { name: "Add to cart", exact: false })
      .first()
      .click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByRole("button", { name: "Checkout" }).click();
    // 2. Leave one or more fields empty and click 'Continue'.
    await page.getByRole("button", { name: "Continue" }).click();
    // 3. Error message is displayed indicating required fields.
    await expect(page.getByText("Error")).toBeVisible();
  });
});

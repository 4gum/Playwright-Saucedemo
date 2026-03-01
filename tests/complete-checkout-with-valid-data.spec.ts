// spec: specs/saucedemo.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Checkout Flow", () => {
  test("Complete checkout with valid data", async ({ page }) => {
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
    // 2. Click 'Checkout'.
    await page.getByRole("button", { name: "Checkout" }).click();
    // 3. Enter First Name, Last Name, and Zip/Postal Code.
    await page.getByPlaceholder("First Name").fill("John");
    await page.getByPlaceholder("Last Name").fill("Doe");
    await page.getByPlaceholder("Zip/Postal Code").fill("12345");
    // 4. Click 'Continue'.
    await page.getByRole("button", { name: "Continue" }).click();
    // 5. Overview page is displayed with order summary.
    await expect(page.getByText("Checkout: Overview")).toBeVisible();
    // 6. Click 'Finish'.
    await page.getByRole("button", { name: "Finish" }).click();
    // 7. Thank you page is displayed with confirmation message.
    await expect(page.getByText("Thank you for your order!")).toBeVisible();
  });
});

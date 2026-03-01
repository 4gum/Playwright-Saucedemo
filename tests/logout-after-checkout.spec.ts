// spec: specs/saucedemo.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Logout & Navigation", () => {
  test("Logout after checkout", async ({ page }) => {
    // 1. Login as 'standard_user', complete a checkout, and open the side menu.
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
    await page.getByPlaceholder("First Name").fill("John");
    await page.getByPlaceholder("Last Name").fill("Doe");
    await page.getByPlaceholder("Zip/Postal Code").fill("12345");
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByRole("button", { name: "Finish" }).click();
    // 2. Click 'Logout'.
    await page.getByRole("button", { name: "Open Menu" }).click();
    await page.getByRole("link", { name: "Logout" }).click();
    // 3. User is redirected to login page.
    await expect(page).toHaveURL("https://www.saucedemo.com/");
    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  });
});

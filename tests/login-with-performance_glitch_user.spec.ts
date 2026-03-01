// spec: specs/saucedemo.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication & Login', () => {
  test('Login with performance_glitch_user', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');
    // 2. Enter username 'performance_glitch_user' and password 'secret_sauce'.
    await page.getByPlaceholder('Username').fill('performance_glitch_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    // 3. Click the Login button.
    await page.getByRole('button', { name: 'Login' }).click();
    // 4. User is redirected to the inventory page (may experience delay).
    await expect(page).toHaveURL(/.*inventory/);
    await expect(page.getByText('Products')).toBeVisible();
  });
});

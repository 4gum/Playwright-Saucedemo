// spec: specs/saucedemo.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication & Login', () => {
  test('Login with empty credentials', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');
    // 2. Leave both fields empty and click Login.
    await page.getByRole('button', { name: 'Login' }).click();
    // 3. Error message: 'Epic sadface: Username is required'
    await expect(page.getByText('Epic sadface: Username is required')).toBeVisible();
  });
});

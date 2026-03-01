// spec: specs/saucedemo.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication & Login', () => {
  test('Login with only password', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');
    // 2. Leave username empty and enter password 'secret_sauce'.
    await page.getByPlaceholder('Password').fill('secret_sauce');
    // 3. Click the Login button.
    await page.getByRole('button', { name: 'Login' }).click();
    // 4. Error message: 'Epic sadface: Username is required'
    await expect(page.getByText('Epic sadface: Username is required')).toBeVisible();
  });
});

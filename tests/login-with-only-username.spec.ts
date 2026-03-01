// spec: specs/saucedemo.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication & Login', () => {
  test('Login with only username', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');
    // 2. Enter username 'standard_user' and leave password empty.
    await page.getByPlaceholder('Username').fill('standard_user');
    // 3. Click the Login button.
    await page.getByRole('button', { name: 'Login' }).click();
    // 4. Error message: 'Epic sadface: Password is required'
    await expect(page.getByText('Epic sadface: Password is required')).toBeVisible();
  });
});

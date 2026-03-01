// spec: specs/saucedemo.test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication & Login', () => {
  test('Login with invalid credentials', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');
    // 2. Enter username 'invalid_user' and password 'wrong_password'.
    await page.getByPlaceholder('Username').fill('invalid_user');
    await page.getByPlaceholder('Password').fill('wrong_password');
    // 3. Click the Login button.
    await page.getByRole('button', { name: 'Login' }).click();
    // 4. Error message: 'Epic sadface: Username and password do not match any user in this service'
    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
  });
});

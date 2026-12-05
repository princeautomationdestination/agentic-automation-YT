import { test, expect } from '@playwright/test';

const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

test('US-HRM-001-TC-01: Open the login page', async ({ page }) => {
  await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });

  await expect(page).toHaveURL(loginUrl);
  await expect(page.locator('input[name="username"]')).toBeVisible();
  await expect(page.locator('input[name="password"]')).toBeVisible();
  await expect(page.locator('button[type="submit"]')).toBeVisible();
});

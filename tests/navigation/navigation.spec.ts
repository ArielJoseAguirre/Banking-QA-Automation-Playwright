import { test, expect } from '@playwright/test';

test('NAV-001 - Acceso a Overview sin autenticación', async ({ page }) => {
  await page.goto('/overview');

  await expect(page).toHaveURL(/login/);

  await expect(
    page.getByTestId('login-username')
  ).toBeVisible();
});
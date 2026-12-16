import { test, expect } from '@playwright/test';

test('NAV-001 - Acceso a Overview sin autenticación', async ({ page }) => {
  await page.goto('/overview');

  await expect(page).toHaveURL(/login/);

  await expect(
    page.getByTestId('login-username')
  ).toBeVisible();
});

test('NAV-002 - Acceso a Login con sesión autenticada', async ({ page }) => {
  await page.goto('/login');

  await page.getByTestId('login-username').fill('demo');
  await page.getByTestId('login-password').fill('demo123');
  await page.getByTestId('login-submit').click();

  await expect(page).toHaveURL(/overview/);

  await page.goto('/login');

  await expect(page).toHaveURL(/overview/);
  await expect(
    page.getByRole('heading', { name: 'Overview' })
  ).toBeVisible();
});

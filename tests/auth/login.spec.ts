
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('AUTH-001 - Inicio de sesión con credenciales válidas', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.abrir();
  await loginPage.ingresar('demo', 'demo123');

  await expect(page).toHaveURL(/overview/);
  await expect(page.getByRole('heading', { name: 'Overview' })).toBeVisible();
});

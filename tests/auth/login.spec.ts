
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('AUTH-001 - Inicio de sesión con credenciales válidas', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.abrir();
  await loginPage.ingresar('demo', 'demo123');

  await expect(page).toHaveURL(/overview/);
  await expect(page.getByRole('heading', { name: 'Overview' })).toBeVisible();
});

test('AUTH-002 - Inicio de sesión con credenciales inválidas', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.abrir();
  await loginPage.ingresar('usuario_invalido', 'clave_incorrecta');

  await expect(loginPage.mensajeError).toHaveText(
    'Invalid username or password.'
  );

  await expect(page).toHaveURL(/login/);
});

test('AUTH-003 - Inicio de sesión con campos vacíos', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.abrir();
  await loginPage.ingresar('', '');

  await expect(loginPage.mensajeError).toHaveText(
    'Invalid username or password.'
  );

  await expect(page).toHaveURL(/login/);
});

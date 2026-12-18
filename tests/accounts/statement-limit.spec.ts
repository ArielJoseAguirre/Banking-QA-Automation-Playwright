import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AccountPage } from '../../pages/AccountPage';

test('ACC-003 - Cambiar la cantidad de movimientos visualizados', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);

  await loginPage.abrir();
  await loginPage.ingresar('demo', 'demo123');

  await expect(page).toHaveURL(/overview/);

  await accountPage.abrir();

  // Verificar la cantidad inicial de movimientos
  await expect(accountPage.filasMovimientos).toHaveCount(10);

  // Cambiar el límite de movimientos a 5
  await accountPage.cambiarCantidad('5');

  // Verificar que el selector refleje el cambio
  await expect(accountPage.selectorCantidad).toHaveValue('5');

  // Verificar que se muestren exactamente 5 movimientos
  await expect(accountPage.filasMovimientos).toHaveCount(5);
});
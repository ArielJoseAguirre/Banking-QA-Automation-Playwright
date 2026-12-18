
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AccountPage } from '../../pages/AccountPage';

test('ACC-002 - Consultar movimientos bancarios', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);

  // 1. Iniciar sesión
  await loginPage.abrir();
  await loginPage.ingresar('demo', 'demo123');

  await expect(page).toHaveURL(/overview/);

  // 2. Abrir información de la cuenta
  await accountPage.abrir();

  // 3. Verificar tabla de movimientos
  await expect(accountPage.tablaMovimientos).toBeVisible();

  // 4. Verificar que existan movimientos
  await expect(accountPage.filasMovimientos).not.toHaveCount(0);

  // 5. Verificar cantidad de movimientos iniciales
  await expect(accountPage.filasMovimientos).toHaveCount(10);

  // 6. Verificar información del primer movimiento
  const primerMovimiento = accountPage.filasMovimientos.first();

  await expect(primerMovimiento.locator('td')).toHaveCount(4);
  await expect(primerMovimiento).toContainText('Salary');
  await expect(primerMovimiento).toContainText('Acme Corp');
});

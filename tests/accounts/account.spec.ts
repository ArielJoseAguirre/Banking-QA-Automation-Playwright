import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AccountPage } from '../../pages/AccountPage';

test('ACC-001 - Consultar información de la cuenta', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);

  // 1. Iniciar sesión
  await loginPage.abrir();
  await loginPage.ingresar('demo', 'demo123');

  await expect(page).toHaveURL(/overview/);

  // 2. Abrir información de la cuenta
  await accountPage.abrir();

  // 3. Verificar pantalla Overview
  await expect(accountPage.pantallaOverview).toBeVisible();

  // 4. Verificar IBAN
  await expect(accountPage.ibanCuenta).toContainText('IBAN:');
  await expect(accountPage.ibanCuenta).not.toHaveText('IBAN:');

  // 5. Verificar saldo
  await expect(accountPage.tarjetaSaldo).toBeVisible();
  await expect(accountPage.saldoActual).toBeVisible();
  await expect(accountPage.saldoActual).not.toBeEmpty();
});
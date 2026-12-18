import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AccountPage } from '../../pages/AccountPage';

test('ACC-004 - Exportar extracto bancario a PDF', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);

  await loginPage.abrir();
  await loginPage.ingresar('demo', 'demo123');

  await expect(page).toHaveURL(/overview/);

  await accountPage.abrir();

  await expect(accountPage.botonExportarPdf).toBeVisible();

  const descarga = page.waitForEvent('download');

  await accountPage.exportarPdf();

  const archivo = await descarga;

  expect(archivo.suggestedFilename()).toMatch(
    /^statement-\d{4}-\d{2}-\d{2}\.pdf$/
  );
});
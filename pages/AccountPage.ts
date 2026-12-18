
import { Page, Locator } from '@playwright/test';

export class AccountPage {
  readonly page: Page;

  // Información de la cuenta
  readonly pantallaOverview: Locator;
  readonly ibanCuenta: Locator;
  readonly tarjetaSaldo: Locator;
  readonly saldoActual: Locator;

  // Movimientos bancarios
  readonly tablaMovimientos: Locator;
  readonly filasMovimientos: Locator;
  readonly selectorCantidad: Locator;
  // Exportación de movimientos
readonly botonExportarPdf: Locator;
readonly botonExportarExcel: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pantallaOverview = page.getByTestId('overview-page');
    this.ibanCuenta = page.getByTestId('account-iban');
    this.tarjetaSaldo = page.getByTestId('balance-card');
    this.saldoActual = page.getByTestId('balance-value');

    this.tablaMovimientos = page.getByTestId('statement-table');
    this.filasMovimientos = page.getByTestId('transaction-row');
    this.selectorCantidad = page.getByTestId('statement-limit');
    this.botonExportarPdf = page.getByTestId('export-pdf');
    this.botonExportarExcel = page.getByTestId('export-excel');
  }

  async abrir() {
    await this.page.goto('/overview');
    
  }
  async cambiarCantidad(cantidad: string) {
  await this.selectorCantidad.selectOption(cantidad);
}
async exportarPdf() {
        await this.botonExportarPdf.click();
}
async exportarExcel() {
  await this.botonExportarExcel.click();
}
}


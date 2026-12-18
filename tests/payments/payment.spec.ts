
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { PaymentPage } from '../../pages/PaymentPage';

test('PAY-001 - Realizar un pago válido', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const paymentPage = new PaymentPage(page);

  // 1. Iniciar sesión
  await loginPage.abrir();
  await loginPage.ingresar('demo', 'demo123');

  await expect(page).toHaveURL(/overview/);

  // 2. Abrir formulario de pagos
  await paymentPage.abrir();

  // 3. Completar datos del pago
  await paymentPage.completarPago({
    destinatario: 'jose',
    iban: 'EE382200221020145685',
    importe: '50',
    descripcion: 'venta',
    referencia: 'jose'
  });

  // 4. Verificar resumen del pago
  await expect(paymentPage.resumenPago).toBeVisible();
  await expect(paymentPage.nombreConfirmacion).toHaveText('jose');
  await expect(paymentPage.ibanConfirmacion).toHaveText(
    'EE382200221020145685'
  );
  await expect(paymentPage.importeConfirmacion).toHaveText('€50.00');
  await expect(paymentPage.descripcionConfirmacion).toHaveText('venta');

  // 5. Confirmar el pago
  await paymentPage.confirmarPago();

  // 6. Verificar pantalla de firma
  await expect(paymentPage.codigoSMS).toBeVisible();
  await expect(paymentPage.campoCodigo).toBeVisible();

  // 7. Firmar el pago
  await paymentPage.firmarPago();

  // 8. Verificar resultado final
  await expect(paymentPage.mensajeResultado).toBeVisible();
  await expect(page.getByTestId('success-recipient')).toHaveText('jose');
  await expect(page.getByTestId('success-amount')).toHaveText('€50.00');
});


import { Page, Locator } from '@playwright/test';

export class PaymentPage {
  readonly page: Page;

  // Formulario de nuevo pago
  readonly campoDestinatario: Locator;
  readonly campoIBAN: Locator;
  readonly campoImporte: Locator;
  readonly campoDescripcion: Locator;
  readonly campoReferencia: Locator;
  readonly botonContinuar: Locator;

  // Pantalla de confirmación
  readonly resumenPago: Locator;
  readonly nombreConfirmacion: Locator;
  readonly ibanConfirmacion: Locator;
  readonly importeConfirmacion: Locator;
  readonly descripcionConfirmacion: Locator;
  readonly botonConfirmar: Locator;

  // Pantalla de firma
  readonly codigoSMS: Locator;
  readonly campoCodigo: Locator;
  readonly botonFirmar: Locator;
  readonly mensajeResultado: Locator;

  constructor(page: Page) {
    this.page = page;

    this.campoDestinatario = page.getByTestId('payment-recipient-name');
    this.campoIBAN = page.getByTestId('payment-recipient-iban');
    this.campoImporte = page.getByTestId('payment-amount');
    this.campoDescripcion = page.getByTestId('payment-description');
    this.campoReferencia = page.getByTestId('payment-reference');
    this.botonContinuar = page.getByTestId('payment-continue');

    this.resumenPago = page.getByTestId('payment-preview');
    this.nombreConfirmacion = page.getByTestId('preview-recipient-name');
    this.ibanConfirmacion = page.getByTestId('preview-recipient-iban');
    this.importeConfirmacion = page.getByTestId('preview-amount');
    this.descripcionConfirmacion = page.getByTestId('preview-description');
    this.botonConfirmar = page.getByTestId('preview-confirm');

    this.codigoSMS = page.getByTestId('sms-code');
    this.campoCodigo = page.getByTestId('sign-code-input');
    this.botonFirmar = page.getByTestId('sign-submit');
    this.mensajeResultado = page.getByTestId('payment-success');
  }

  async abrir() {
    await this.page.goto('/payment/new');
  }

  async completarPago(datos: {
    destinatario: string;
    iban: string;
    importe: string;
    descripcion: string;
    referencia?: string;
  }) {
    await this.campoDestinatario.fill(datos.destinatario);
    await this.campoIBAN.fill(datos.iban);
    await this.campoImporte.fill(datos.importe);
    await this.campoDescripcion.fill(datos.descripcion);

    if (datos.referencia) {
      await this.campoReferencia.fill(datos.referencia);
    }

    await this.botonContinuar.click();
  }

  async confirmarPago() {
    await this.botonConfirmar.click();
  }

  async firmarPago() {
    const codigo = await this.codigoSMS.innerText();
    await this.campoCodigo.fill(codigo);
    await this.botonFirmar.click();
  }
}


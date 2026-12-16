
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly campoUsuario: Locator;
  readonly campoContrasena: Locator;
  readonly botonIngresar: Locator;
  readonly mensajeError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.campoUsuario = page.getByTestId('login-username');
    this.campoContrasena = page.getByTestId('login-password');
    this.botonIngresar = page.getByTestId('login-submit');
    this.mensajeError = page.getByTestId('login-error');
  }

  async abrir() {
    await this.page.goto('/login');
  }

  async ingresar(usuario: string, contrasena: string) {
    await this.campoUsuario.fill(usuario);
    await this.campoContrasena.fill(contrasena);
    await this.botonIngresar.click();
  }
}

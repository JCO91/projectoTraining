import { Page, expect } from "@playwright/test";

/**
 * HomePage - Page Object Model para la página principal.
 *
 * Buenas prácticas aplicadas:
 * - Documentación con JSDoc para cada clase y método.
 * - No exponer la instancia de `Page` innecesariamente; mantenerla como propiedad readonly.
 * - Evitar valores mágicos en el código (URL hardcodeado): preferible usar `baseURL` en la configuración
 *   de Playwright o una variable de entorno. Se mantiene aquí por simplicidad.
 */
export class HomePage {
  /** Instancia de Playwright Page inyectada desde el test */
  readonly page: Page;

  /**
   * Construye el objeto de la página.
   * @param page - instancia de Playwright `Page` provista por el test
   */
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navega a la página principal de la aplicación.
   * Nota: evitar hardcodear la URL en tests reales; usar `test.use({ baseURL })`
   * o `process.env.BASE_URL` para mayor flexibilidad.
   */
  async navigate(): Promise<void> {
    await this.page.goto("http://automationexercise.com");

    // Comprobación básica de visibilidad: espera a que el body esté visible.
    await expect(this.page.locator("body")).toBeVisible();
  }

  /**
   * Pulsar el enlace de "Signup / Login" y verificar que aparece la cabecera de registro.
   *
   * Observaciones y buenas prácticas:
   * - Los selectores accesibles (`getByRole`) son preferibles porque son más resistentes
   *   a cambios en el markup y mejoran la mantenibilidad.
   * - Si el texto puede cambiar o soporta i18n, considerar usar atributos `data-testid` o
   *   una estrategia de localización en los selectores.
   */
  async clickSingUp(): Promise<void> {
    await this.page.getByRole("link", { name: " Signup / Login" }).click();

    await expect(
      this.page.getByRole("heading", { name: "New User Signup!" })
    ).toBeVisible();
  }
}

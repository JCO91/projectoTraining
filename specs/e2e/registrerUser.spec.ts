import { test } from "@playwright/test";
import { HomePage } from "../../components/home";
import { LoginPage } from "../../components/loginPage";

test.describe("Registro de usuario ", () => {
  let homePage: HomePage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page, browserName, browser }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);

    await test.step("Navegar a la home", async () => {
      await homePage.navigate();
    });
  });

  test("Registrar Usuario", async ({ page }) => {
    await test.step("Clic en singup/login", async () => {
      await homePage.clickSingUp();
    });

    await test.step("Registro de usuario", async () => {
      await loginPage.navigate();
      await loginPage.singup();
    });

    await test.step("Eliminar Usuario", async () => {
      await loginPage.deleteUser();
    });

    await test.step("Registro de usuario", async () => {
      await loginPage.navigate();
      await loginPage.singup();
    });
  });

  test("Login Usuario", async ({ page }) => {
    await test.step("Clic en singup/login", async () => {
      await homePage.clickSingUp();
    });

    await test.step("Login usuario", async () => {
      await loginPage.login();
    });

    await test.step("Eliminar Usuario", async () => {
      await loginPage.deleteUser();
    });
  });

  test("Login incorrecto", async ({ page }) => {
    await test.step("Clic en singup/login", async () => {
      await homePage.clickSingUp();
    });

    await test.step("Login incorrecto", async () => {
      await loginPage.loginError();
    });
  });

  test("Cerrar Sesión", async ({ page }) => {
    await test.step("Clic en singup/login", async () => {
      await homePage.clickSingUp();
    });

    await test.step("Registro de usuario", async () => {
      await loginPage.navigate();
      await loginPage.singup();
    });

    await test.step("Cerramos sesion", async () => {
      await loginPage.closeSesion();
    });
  });

  test("Registro usuario existente", async ({ page }) => {
    await test.step("Clic en singup/login", async () => {
      await homePage.clickSingUp();
    });

    await test.step("Registro de usuario", async () => {
      await loginPage.navigate();
      await loginPage.firstSingup();
    });
  });

  test("Segundo Login Usuario", async ({ page }) => {
    await test.step("Clicd en singup/login", async () => {
      await homePage.clickSingUp();
    });

    await test.step("Login dusuario", async () => {
      await loginPage.login();
    });

    await test.step("Eliminar dUsuario", async () => {
      await loginPage.deleteUser();
    });
  });
});

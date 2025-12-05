import { test } from "@playwright/test";
import { HomePage } from "../../components/home";
import { ContacUsPage } from "../../components/contactUsPage";

test.describe("Funcionalidades Formulario de contacto", () => {
  let homePage: HomePage;
  let contactUsPage: ContacUsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    contactUsPage = new ContacUsPage(page);

    await test.step("Navegar a la pagina contact us", async () => {
      await homePage.navigate();
      await contactUsPage.navigateContactUs();
    });
  });

  test("Rellenar campos formulario contacto", async ({ page }) => {
    await contactUsPage.fillContactForm();
  });
});

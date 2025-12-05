import { test } from "@playwright/test";
import { HomePage } from "../../components/home";
import { ProductsPage } from "../../components/productsPage";

test.describe("Buscador de productos en la pagina Productos", () => {
  let homePage: HomePage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);

    await test.step("Navegar a la page productos", async () => {
      await homePage.navigate();
      await productsPage.navigateProducts();
    });
  });

  test("Visualizar productos", async ({ page }) => {
    await productsPage.scrollDown();
    await productsPage.scrollUp();
    await productsPage.visualizarProductos();
  });

  test("Buscar productos", async ({ page }) => {
    await productsPage.buscadorProductos();
  });
});

import { test } from "@playwright/test";
import { HomePage } from "../../components/home";
import { CartPage } from "../../components/cartPage";
import { ProductsPage } from "../../components/productsPage";

test.describe("Funcionalidades del carrito y pago", () => {
  let homePage: HomePage;
  let cartPage: CartPage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    cartPage = new CartPage(page);
    productsPage = new ProductsPage(page);

    await test.step("Navegar a la  pagina carrito", async () => {
      await homePage.navigate();
      await cartPage.navigateCart();
    });
  });

  test("Enviar mail subscripcion ", async ({ page }) => {
    await cartPage.scrollDown();
    await cartPage.subscription();
  });

  test("Añadir productos al carrito", async ({ page }) => {
    await test.step("Navegar hacia page productos", async () => {
      await productsPage.navigateProducts();
    });
    await test.step("Añadir primer producto al carrito", async () => {
      await productsPage.añadirPrimerProductoCarrito();
    });
    await test.step("Añadir segundo producto al carrito", async () => {
      await productsPage.añadirSegundoProductoCArrito();
    });
  });
});

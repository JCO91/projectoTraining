import { test } from "@playwright/test";
import { HomePage } from "../../components/home";
import { TestCasespage } from "../../components/testCasesPage";

test.describe("Funcionalidades pagina test cases", () => {
  let homePage: HomePage;
  let testCasesPage: TestCasespage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    testCasesPage = new TestCasespage(page);

    await test.step("Navegar a la home", async () => {
      await homePage.navigate();
    });
  });

  test("Verficiar que se visualiza pagina test cases", async ({ page }) => {
    await testCasesPage.navigateTestCases();
  });
});

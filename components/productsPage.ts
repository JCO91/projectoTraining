import { Locator, Page } from "playwright";
import { expect } from "playwright/test";
import { setTimeout } from "timers/promises";

export class ProductsPage {
  readonly page: Page;
  readonly buttonProducts: Locator;
  readonly txtCategory: Locator;
  readonly buttonViewProduct: Locator;
  readonly txtNameProduct: Locator;
  readonly txtCategoryProduct: Locator;
  readonly txtPriceProduct: Locator;
  readonly txtAvailabilityProduct: Locator;
  readonly txtConditionProduct: Locator;
  readonly txtBrandProduct: Locator;
  readonly inputSearchProduct: Locator;
  readonly buttonSearchProduct: Locator;
  readonly txtNameProductMIni: Locator;
  readonly txtSubscription: Locator;
  readonly buttonAddToCartFirstProduct: Locator;
  readonly buttonContinueShopping: Locator;
  readonly buttonViewProductMini: Locator;
  readonly buttonAddTodCArtSecondProduct: Locator;

  constructor(page: Page) {
    this.page = page;
    this.buttonProducts = page.getByRole("link", { name: " Products" });
    this.txtCategory = page.getByRole("heading", { name: "Category" });
    this.buttonViewProduct = page
      .getByRole("link", { name: " View Product" })
      .first();
    this.txtNameProduct = page.getByRole("heading", { name: "Blue Top" });
    this.txtCategoryProduct = page.getByText("Category: Women > Tops");
    this.txtPriceProduct = page.getByText("Rs.");
    this.txtAvailabilityProduct = page.getByText("Availability: In Stock");
    this.txtConditionProduct = page.getByText("Condition: New");
    this.txtBrandProduct = page.getByText("Brand: Polo");
    this.inputSearchProduct = page.getByRole("textbox", {
      name: "Search Product",
    });
    this.buttonSearchProduct = page.locator("#submit_search");
    this.txtNameProductMIni = page.getByText("Blue Top").nth(1);
    this.txtSubscription = page.getByRole("heading", { name: "Subscription" });
    this.buttonAddToCartFirstProduct = page.getByText("Add to cart").first();
    this.buttonContinueShopping = page.getByRole("button", {
      name: "Continue Shopping",
    });
    this.buttonViewProductMini = page.getByRole("link", { name: "View Cart" });
    this.buttonAddTodCArtSecondProduct = page.getByText("Add to cart").nth(2);
  }

  async navigateProducts(): Promise<void> {
    await this.buttonProducts.click();
    await expect(this.txtCategory).toBeVisible();
  }

  async scrollDown(): Promise<void> {
    await setTimeout(1000);
    await this.page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
  }

  async scrollUp(): Promise<void> {
    await setTimeout(1000);
    await this.page.evaluate(() => {
      window.scroll(0, document.body.scrollTop);
    });
  }

  async visualizarProductos(): Promise<void> {
    await this.buttonViewProduct.click();
    await expect(this.txtNameProduct).toBeVisible();
    await expect(this.txtCategoryProduct).toBeVisible();
    await expect(this.txtPriceProduct).toBeVisible();
    await expect(this.txtAvailabilityProduct).toBeVisible();
    await expect(this.txtConditionProduct).toBeVisible();
    await expect(this.txtBrandProduct).toBeVisible();
  }

  async buscadorProductos(): Promise<void> {
    await this.inputSearchProduct.fill("Blue Top");
    await this.buttonSearchProduct.click();
    await expect(this.txtNameProductMIni).toBeVisible();
  }

  async añadirPrimerProductoCarrito(): Promise<void> {
    await this.buttonAddToCartFirstProduct.click();
    await this.buttonContinueShopping.click();
  }
  async añadirSegundoProductoCArrito(): Promise<void> {
    await this.buttonAddTodCArtSecondProduct.click();
    await this.buttonViewProductMini.click();
  }
}

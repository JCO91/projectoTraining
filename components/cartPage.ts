import { Page, expect, Locator } from "@playwright/test";
import { setTimeout } from "timers/promises";
export class CartPage {
  readonly page: Page;
  readonly buttonCartPage: Locator;
  readonly inputMailSubcription: Locator;
  readonly buttonSubcription: Locator;
  readonly txtSubscription: Locator;
  readonly txtSubscriptionOkey: Locator;
  constructor(page: Page) {
    this.page = page;
    this.buttonCartPage = page.getByRole("link", { name: " Cart" });
    this.inputMailSubcription = page.getByRole("textbox", {
      name: "Your email address",
    });
    this.buttonSubcription = page.locator("#subscribe");
    this.txtSubscription = page.getByRole("heading", { name: "Subscription" });
    this.txtSubscriptionOkey = page.getByText("You have been successfully");
  }

  async navigateCart(): Promise<void> {
    await this.buttonCartPage.click();
  }

  async scrollDown(): Promise<void> {
    await setTimeout(1000);

    await this.page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
    await expect(this.txtSubscription).toBeVisible();
  }

  async subscription(): Promise<void> {
    await this.inputMailSubcription.fill("javier.criado@gmail.com");
    await this.buttonSubcription.click();
    await expect(this.txtSubscriptionOkey).toBeVisible();
  }
}

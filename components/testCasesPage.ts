import { Locator, Page } from "playwright";
import { expect } from "playwright/test";

export class TestCasespage {
  readonly page: Page;
  readonly buttonTestCAses: Locator;
  readonly txtTestCases: Locator;

  constructor(page: Page) {
    this.page = page;
    this.buttonTestCAses = page.getByRole("link", { name: " Test Cases" });
    this.txtTestCases = page.locator("b");
  }

  async navigateTestCases(): Promise<void> {
    await this.buttonTestCAses.click();
    await expect(this.txtTestCases).toBeVisible();
  }
}

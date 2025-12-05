import { Page, expect, Locator } from "@playwright/test";

export class ContacUsPage {
  readonly page: Page;
  readonly buttonContactPage: Locator;
  readonly txtGetInTouch: Locator;
  readonly inputName: Locator;
  readonly inputEmail: Locator;
  readonly inputSubject: Locator;
  readonly inputMessage: Locator;
  readonly inputFile: Locator;
  readonly buttonSubmit: Locator;

  constructor(page: Page) {
    this.page = page;
    this.buttonContactPage = page.getByRole("link", { name: " Contact us" });
    this.txtGetInTouch = page.getByRole("heading", { name: "Get In Touch" });
    this.inputName = page.getByRole("textbox", { name: "Name" });
    this.inputEmail = page.getByRole("textbox", { name: "Email", exact: true });
    this.inputSubject = page.getByRole("textbox", { name: "Subject" });
    this.inputMessage = page.getByRole("textbox", {
      name: "Your Message Here",
    });
    this.inputFile =  page.getByRole('button', { name: 'Choose File' });
    this.buttonSubmit = page.getByRole('button', { name: 'Submit' });
  }

  //Navegar a Contact Us
  async navigateContactUs(): Promise<void> {
    await this.buttonContactPage.click();
    await expect(this.txtGetInTouch).toBeVisible();
  }

  //Rellenamos formulario de contacto
  async fillContactForm(): Promise<void> {
    await this.inputName.fill("javier");
    await this.inputEmail.fill("javier.criado@gmail.com");
    await this.inputSubject.fill("duda");
    await this.inputMessage.fill(
      "akjhasdkfjhakljdshfiuehhasdkjfhakluehflkjadhf"
    );

    await this.inputFile.setInputFiles("sample.txt");
    await this.buttonSubmit.click()
  }

  
}

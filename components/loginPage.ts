import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly textUsuario: Locator;
  readonly textEmail: Locator;
  readonly buttomSingup: Locator;
  readonly textAccountInformation: Locator;
  readonly password: Locator;
  readonly day: Locator;
  readonly month: Locator;
  readonly year: Locator;
  readonly buttonSingupNewsletter: Locator;
  readonly buttonReciveoferts: Locator;
  readonly inputFirstName: Locator;
  readonly inputSeconName: Locator;
  readonly inputCompany: Locator;
  readonly inputAddress1: Locator;
  readonly inputAddress2: Locator;
  readonly selectCountry: Locator;
  readonly inputState: Locator;
  readonly inputCity: Locator;
  readonly inputZipCode: Locator;
  readonly inputMobileNumber: Locator;
  readonly buttonCreateAccount: Locator;
  readonly txtAccountCreated: Locator;
  readonly buttonContinue: Locator;
  readonly loggedUser: Locator;
  readonly buttonDeleteAccount: Locator;
  readonly txtAccountDelete: Locator;
  readonly inputEmailAdrresLoging: Locator;
  readonly inputPasswordLoging: Locator;
  readonly buttonLogin: Locator;
  readonly txtLoginError: Locator;
  readonly buttonLogout: Locator;
  readonly txtEmailExist: Locator;

  constructor(page: Page) {
    this.page = page;
    this.textUsuario = page.getByRole("textbox", { name: "Name" });
    this.textEmail = page
      .locator("form")
      .filter({ hasText: "Signup" })
      .getByPlaceholder("Email Address");

    this.buttomSingup = page.getByRole("button", { name: "Signup" });
    this.textAccountInformation = page.getByText("Enter Account Information");
    this.password = page.getByRole("textbox", { name: "Password *" });
    this.day = page.locator("#days");
    this.month = page.locator("#months");
    this.year = page.locator("#years");
    this.buttonSingupNewsletter = page.getByRole("checkbox", {
      name: "Sign up for our newsletter!",
    });
    this.buttonReciveoferts = page.getByRole("checkbox", {
      name: "Receive special offers from",
    });
    this.inputFirstName = page.getByRole("textbox", { name: "First name *" });
    this.inputSeconName = page.getByRole("textbox", { name: "Last name *" });
    this.inputCompany = page.getByRole("textbox", {
      name: "Company",
      exact: true,
    });
    this.inputAddress1 = page.getByRole("textbox", {
      name: "Address * (Street address, P.",
    });
    this.inputAddress2 = page.getByRole("textbox", { name: "Address 2" });
    this.selectCountry = page.getByLabel("Country *");
    this.inputState = page.getByRole("textbox", { name: "State *" });
    this.inputCity = page.getByRole("textbox", { name: "City * Zipcode *" });
    this.inputZipCode = page.locator("#zipcode");
    this.inputMobileNumber = page.getByRole("textbox", {
      name: "Mobile Number *",
    });
    this.buttonCreateAccount = page.getByRole("button", {
      name: "Create Account",
    });
    this.txtAccountCreated = page.getByText("Account Created!");
    this.buttonContinue = page.getByRole("link", { name: "Continue" });
    this.loggedUser = page.getByText(`Logged in as ${process.env.NOMUSUARIO}`);
    this.buttonDeleteAccount = page.getByRole("link", {
      name: " Delete Account",
    });
    this.txtAccountDelete = page.getByText("Account Deleted!");
    this.inputEmailAdrresLoging = page
      .locator("form")
      .filter({ hasText: "Login" })
      .getByPlaceholder("Email Address");
    this.inputPasswordLoging = page.getByRole("textbox", { name: "Password" });
    this.buttonLogin = page.getByRole("button", { name: "Login" });
    this.txtLoginError = page.getByText("Your email or password is");
    this.buttonLogout = page.getByRole("link", { name: " Logout" });
    this.txtEmailExist = page.getByText("Email Address already exist!");
  }

  // Navega a la URL principal donde se encuentra el login
  async navigate(): Promise<void> {
    await this.page.goto("https://automationexercise.com/login");
  }
  //Registro inicial
  async firstSingup(): Promise<void> {
    await this.textUsuario.fill(process.env.NOMUSUARIO ?? "");
    await expect(this.textUsuario).toHaveValue(process.env.NOMUSUARIO ?? "");
    await this.textEmail.fill(process.env.EMAIL ?? "");
    await expect(this.textEmail).toHaveValue(process.env.EMAIL ?? "");
    await this.buttomSingup.click();
  }

  //Registro
  async singup(): Promise<void> {
    await this.textUsuario.fill(process.env.NOMUSUARIO ?? "");
    await expect(this.textUsuario).toHaveValue(process.env.NOMUSUARIO ?? "");

    await this.textEmail.fill(process.env.EMAIL ?? "");
    await expect(this.textEmail).toHaveValue(process.env.EMAIL ?? "");

    await this.buttomSingup.click();
    await expect(this.textAccountInformation).toBeVisible();

    await this.password.fill(process.env.PASSWORD ?? "");

    await this.day.selectOption("22");
    await this.month.selectOption("April");
    await this.year.selectOption("2001");

    await this.buttonSingupNewsletter.check();
    await this.buttonReciveoferts.check();

    await this.inputFirstName.fill("Javier");
    await this.inputSeconName.fill("Criado");
    await this.inputCompany.fill("Itec");
    await this.inputAddress1.fill("c/Valencia 1");
    await this.inputAddress2.fill("c/Republica Argentina 2");

    await this.selectCountry.selectOption("Canada");
    await this.inputState.fill("Catalunya");
    await this.inputCity.fill("Barcelona");
    await this.inputZipCode.fill("08950");
    await this.inputMobileNumber.fill("617984524");

    await this.buttonCreateAccount.click();
    await expect(this.txtAccountCreated).toBeVisible();

    await this.buttonContinue.click();

    await expect(this.loggedUser).toHaveText(
      "Logged in as " + (process.env.NOMUSUARIO ?? "")
    );
  }

  //DeleteUser
  async deleteUser(): Promise<void> {
    await this.buttonDeleteAccount.click();

    await expect(this.txtAccountDelete).toBeVisible();
  }

  //Login
  async login(): Promise<void> {
    await this.inputEmailAdrresLoging.fill(process.env.EMAIL ?? "");
    await this.inputPasswordLoging.fill(process.env.PASSWORD ?? "");
    await this.buttonLogin.click();
    await expect(this.loggedUser).toHaveText(
      "Logged in as " + (process.env.NOMUSUARIO ?? "")
    );
  }

  //Creamos un login con usuario erroneo
  async loginError(): Promise<void> {
    await this.inputEmailAdrresLoging.fill("pepe@gmail.com");
    await this.inputPasswordLoging.fill("kjhadskfhj");
    await this.buttonLogin.click();
    await expect(this.txtLoginError).toBeVisible();
  }

  //Cerramos sesion
  async closeSesion(): Promise<void> {
    await this.buttonLogout.click();
    await expect(this.buttonLogin).toBeVisible();
  }

  //registro mail existente
  async singupEmailExist(): Promise<void> {
    await expect(this.txtEmailExist).toBeVisible();
  }
}

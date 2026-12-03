import { Locator, Page, expect } from "@playwright/test";
export class LoginPage {
  userName: Locator;
  password: Locator;
  login_Btn: Locator;
  errorMessage: Locator;
  page: Page;

  constructor(page: Page) {
    this.userName = page.locator("#user-name");
    this.password = page.getByPlaceholder("Password");
    this.login_Btn = page.getByRole("button");
    this.errorMessage = page.locator(".error-message-container");
    this.page = page;
  }

  async navigate(url: string) {
    await this.page.goto(url);
  }

  async login(UN: string, PASS: string) {
    await this.userName.fill(UN);
    await this.password.fill(PASS);
    await this.login_Btn.click();
  }
  async assert() {
    await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
  }
}

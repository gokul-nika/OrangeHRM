import { Page } from "@playwright/test";

export class LoginPage {
  private readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async gotoLoginPage() {
    await this.page.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    );
  }

  async login(userName: string, password: string) {
    await this.page.getByPlaceholder("Username").fill(userName);
    await this.page.getByPlaceholder("Password").fill(password);
    await this.page.getByRole("button", { name: "Login" }).click();
  }
}

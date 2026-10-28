import { expect, Locator, Page } from "@playwright/test";

export class PimPage {
  private readonly page: Page;
  private readonly firstNameTextBox: Locator;
  private readonly middleNameTextBox: Locator;
  private readonly lastNameTextBox: Locator;
  private readonly saveBtn: Locator;
  constructor(page: Page) {
    this.page = page;
    this.firstNameTextBox = this.page.getByPlaceholder("First Name");
    this.middleNameTextBox = this.page.getByPlaceholder("Middle Name");
    this.lastNameTextBox = this.page.getByPlaceholder("Last Name");
    this.saveBtn = this.page.getByRole("button", { name: "Save" });
  }

  async clickAddBtn() {
    await this.page.getByRole("link", { name: "Add" }).click();
    await expect(this.page.getByText("Create Login Details")).toBeVisible();
  }

  async createEmployee(empDetails: {
    firstName: string;
    middleName?: string;
    lastName: string;
  }) {
    await this.firstNameTextBox.fill(empDetails.firstName);
    if (empDetails.middleName) {
      await this.middleNameTextBox.fill(empDetails.middleName);
    }
    await this.lastNameTextBox.fill(empDetails.lastName);
    await this.saveBtn.click();
  }

  async validateSuccessMessage(message: { title: string; textMsg: string }) {
    const toaster = this.page.locator(".oxd-toast-container");
    const title = toaster.locator(".oxd-text--toast-title");
    const textMsg = toaster.locator(".oxd-text--toast-message");
    await expect(title).toHaveText(message.title);
    await expect(textMsg).toHaveText(message.textMsg);
  }
}

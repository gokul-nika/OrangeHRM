import { expect, Page } from "@playwright/test";

export class SideBar {
  private readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async goto(menu: "PIM") {
    await this.page.getByRole("link", { name: menu }).click();
  }
}

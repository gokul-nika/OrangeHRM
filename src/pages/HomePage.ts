import { expect, Page } from "@playwright/test";

export class HomePage {
  private readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async validateSideBarPresent() {
    await expect(this.page.locator("aside")).toBeVisible();
  }
}

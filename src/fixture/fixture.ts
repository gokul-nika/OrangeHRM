import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { SideBar } from "../pages/SideBar";
import { PimPage } from "../pages/PimPage";

type Fixture = {
  loginPage: LoginPage;
  homePage: HomePage;
  sideBar: SideBar;
  pimPage: PimPage;
};

export const test = base.extend<Fixture>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
  sideBar: async ({ page }, use) => {
    const sideBar = new SideBar(page);
    await use(sideBar);
  },
  pimPage: async ({ page }, use) => {
    const pimPage = new PimPage(page);
    await use(pimPage);
  },
});

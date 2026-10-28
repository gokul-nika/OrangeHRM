import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { SideBar } from "../pages/SideBar";
import { PimPage } from "../pages/PimPage";

test("Login Sceanrio", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);
  const sidebar = new SideBar(page);
  const pimPage = new PimPage(page);
  await loginPage.gotoLoginPage();
  await loginPage.login("Admin", "admin123");
  await homePage.validateSideBarPresent();
  await sidebar.goto("PIM");
  await pimPage.clickAddBtn();
  await pimPage.createEmployee({
    firstName: "Guna",
    lastName: "Vellingiri",
  });
  await pimPage.validateSuccessMessage({
    title: "Success",
    textMsg: "Successfully Saved",
  });
});

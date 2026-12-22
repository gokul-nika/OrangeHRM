import { test } from "../fixture/fixture";

test("Login Sceanrio", async ({ loginPage, homePage, pimPage, sideBar }) => {
  await loginPage.gotoLoginPage();
  await loginPage.login("Admin", "admin123");
  await homePage.validateSideBarPresent();
  await sideBar.goto("PIM");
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

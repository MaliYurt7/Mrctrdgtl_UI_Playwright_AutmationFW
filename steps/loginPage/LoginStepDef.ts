import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { checkoutCompletePage, checkoutOverviewPage, checkoutYourInformationPage, loginPage, page, productsPage, yourCartPage } from "../../globalPagesSetup";

Given("user is on the login page", async function () {
  await page.goto(process.env.QA_URL!);
});

When("user enters {string} as username", async function (usernameEnv: string) {
  console.log("usernameEnv: ", usernameEnv);
  await loginPage.userName.fill(usernameEnv ? process.env[usernameEnv]! : "");
});

When("user enters {string} as password", async function (passwordEnv: string) {
  await loginPage.password.fill(passwordEnv ? process.env[passwordEnv]! : "");
});

When("user click the {string} button", async function (buttonText: string) {
  if (buttonText === "Login") {
    await loginPage.loginButton.press("Enter");
  } else if (buttonText === "Checkout") {
    await yourCartPage.checkoutButton.click();
  } else if (buttonText === "Continue") {
    await checkoutYourInformationPage.getContinueBtn.click();
  } else if (buttonText === "Finish") {
    await checkoutOverviewPage.getFinishBtn.click();
  } else if (buttonText === "Back Home") {
    await checkoutCompletePage.getBackHomeBtn.click();
  }
});

Then("login result should be {string}", async function (expectedResult: string) {
  if (expectedResult === "Products") {
    await page.waitForSelector(".title");
    await page.waitForTimeout(2000);
    await expect(productsPage.getPageName).toHaveText("Products", {
      timeout: 10_000,
    });
  } else {
    await expect(page.locator('[data-test="error"]')).toHaveText(expectedResult, {
      timeout: 10_000,
    });
  }
});

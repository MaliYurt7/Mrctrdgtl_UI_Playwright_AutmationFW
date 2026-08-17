import { Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { checkoutCompletePage } from "../../globalPagesSetup";

Then("user should see the {string} message", async function (expectedMessage: string) {
  await expect(checkoutCompletePage.getThankYouMsg).toHaveText(expectedMessage);
});




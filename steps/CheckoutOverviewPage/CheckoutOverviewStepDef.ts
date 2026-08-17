import { Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { checkoutOverviewPage } from "../../globalPagesSetup";

// Then("the total price should be {string}", async function (expectedItemTotalPrice: number) {
//   const itemTotalText = await checkoutOverviewPage.getItemTotalPrice.textContent();

//   console.log(" itemTotalText " + itemTotalText);

//   const actualItemTotalPrice = Number(itemTotalText?.split("$")[1].trim());
//   console.log(" expectedItemTotalPrice " + expectedItemTotalPrice);
//   console.log(" actualItemTotalPrice " + actualItemTotalPrice);

//   expect(actualItemTotalPrice).toBe(expectedItemTotalPrice);
// });


Then("the total price should be Item total: {string}", async function (expectedItemTotalPrice: string) {
  const itemTotalText = await checkoutOverviewPage.getItemTotalPrice.textContent();

  const actualItemTotalPrice = Number(itemTotalText?.replace("Item total: $", ""));

  const expectedPrice = Number(expectedItemTotalPrice.replace("$", ""));

  expect(actualItemTotalPrice).toBe(expectedPrice);
});

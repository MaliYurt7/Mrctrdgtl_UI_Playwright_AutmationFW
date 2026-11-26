
import { DataTable, Then, } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { yourCartPage } from "../../globalPagesSetup";


Then("{int} products should be displayed on the {string} page", async function (unexpectedCount, pageName) {
    console.log(unexpectedCount + " unexpectedCount" );
    await expect(yourCartPage.getSelectedProductNumbers).toHaveCount(unexpectedCount, {
      timeout: 10_000,
    });


});


Then("the cart should not contain the following products", async function (dataTable: DataTable) {
  const productNames = dataTable.raw().map((row) => row[0]);


  console.log("Products currently in the cart:");
  const actualProductNames = await yourCartPage.getActualProductNames();
  

  for (const productName of productNames) {
    expect(actualProductNames).not.toContain(productName);
  }

});
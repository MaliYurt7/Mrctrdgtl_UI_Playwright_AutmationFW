
import { Then, } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { yourCartPage } from "../../globalPagesSetup";


Then("{int} products should be displayed on the {string} page", async function (int, string) {

    await expect(yourCartPage.getSelectedProductNumbers).toHaveCount(2, {
      timeout: 10_000,
    });


});
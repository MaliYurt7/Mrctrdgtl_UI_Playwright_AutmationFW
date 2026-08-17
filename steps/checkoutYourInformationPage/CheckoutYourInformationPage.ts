import { DataTable, Then } from "@cucumber/cucumber";
import { checkoutYourInformationPage } from "../../globalPagesSetup";

Then("user enters the following details", async function (dataTable: DataTable) {
  const details = dataTable.rowsHash();

  await checkoutYourInformationPage.getFirstNameInputSection.fill(details.FirstName);
  await checkoutYourInformationPage.getLastNameInputSection.fill(details.LastName);
  await checkoutYourInformationPage.getPostCodeInputSection.fill(details["Zip/PostalCode"]);
});



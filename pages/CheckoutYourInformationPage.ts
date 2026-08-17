import { Locator } from "playwright";
import { BasePage } from "./BasePage";

export class CheckoutYourInformationPage extends BasePage {
  public readonly getFirstNameInputSection: Locator = this.page.locator("#first-name");
  public readonly getLastNameInputSection: Locator = this.page.locator("#last-name");
  public readonly getPostCodeInputSection: Locator = this.page.locator("#postal-code");
  public readonly getContinueBtn: Locator = this.page.locator("#continue");
}

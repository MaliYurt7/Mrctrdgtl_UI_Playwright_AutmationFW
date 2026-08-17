import { Locator } from "playwright";
import { BasePage } from "./BasePage";

export class CheckoutCompletePage extends BasePage {
  public readonly getThankYouMsg: Locator = this.page.locator(".complete-header");
  public readonly getBackHomeBtn: Locator = this.page.locator("#back-to-products");
}

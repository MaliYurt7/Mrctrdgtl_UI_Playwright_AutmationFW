import { Locator } from "playwright";
import { BasePage } from "./BasePage";

export class YourCartPage extends BasePage {
  public readonly getSelectedProductNumbers: Locator = this.page.locator(
    ".inventory_item_name",
  );
  public readonly checkoutButton: Locator = this.page.getByRole("button", {
    name: "Checkout",
  });
}

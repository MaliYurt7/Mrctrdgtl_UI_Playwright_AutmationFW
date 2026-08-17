import { Locator } from "playwright";
import { BasePage } from "./BasePage";

export class CheckoutOverviewPage extends BasePage {
  public readonly getProductNumbers: Locator = this.page.locator(
    ".inventory_item_name",
  );
  public readonly getItemTotalPrice: Locator = this.page.locator(
    ".summary_subtotal_label",
  );
  public readonly getFinishBtn: Locator = this.page.locator("#finish");
}

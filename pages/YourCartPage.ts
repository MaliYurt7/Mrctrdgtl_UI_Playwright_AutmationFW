import { Locator } from "playwright";
import { BasePage } from "./BasePage";

export class YourCartPage extends BasePage {
  public readonly getSelectedProductNumbers: Locator = this.page.locator(".inventory_item_name");
  public readonly checkoutButton: Locator = this.page.getByRole("button", {
    name: "Checkout",
  });

  public readonly getAllProducts: Locator = this.page.locator(".inventory_item_name");

  /** Sepetteki tüm ürün adlarını döndürür. */
  async getActualProductNames(){
    return (await this.getAllProducts.allTextContents()).map((n) => n.trim());
  }
 
}

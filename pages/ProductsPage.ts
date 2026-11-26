import { Locator } from "playwright";
import { BasePage } from "./BasePage";

export class ProductsPage extends BasePage {
  public readonly getPageName: Locator = this.page.locator(".title");
  public readonly getPictureLinkLocator: Locator = this.page.locator("[src='/assets/sl-404-Cq1a9k9X.jpg']");
  public readonly getTheNumberOfSelectedProduct: Locator = this.page.locator("[data-test='shopping-cart-badge']");
  public readonly getAddToCard: Locator = this.page.getByRole("button", {
    name: "Add to cart",
  });

  public readonly getProductsLists: Locator = this.page.locator(".inventory_item");

  getAddToCart(productName: string): Locator {
    return this.page.locator(".inventory_item").filter({ hasText: productName }).getByRole("button", { name: "Add to cart" });
  }

  getProduct(productName: string): Locator {
    const formatted = productName.toLowerCase().replace(/\s+/g, "-");
    return this.page.locator(`#add-to-cart-${formatted}`);
  }
}

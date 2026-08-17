import { Locator } from "playwright";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  public readonly userName: Locator = this.page.locator("#user-name");
  public readonly password: Locator = this.page.locator("#password");
  public readonly loginButton: Locator = this.page.locator("#login-button");
}

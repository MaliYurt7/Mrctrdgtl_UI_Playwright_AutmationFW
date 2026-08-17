import { Page } from "playwright";
import { CheckoutCompletePage } from "./pages/CheckoutCompletePage";
import { CheckoutOverviewPage } from "./pages/CheckoutOverviewPage";
import { CheckoutYourInformationPage } from "./pages/CheckoutYourInformationPage";
import { LoginPage } from "./pages/LoginPage";
import { ProductsPage } from "./pages/ProductsPage";
import { YourCartPage } from "./pages/YourCartPage";

// Import OTHER PAGES CLASSES HERE...

/**
 * Global page object declarations
 * These are exported to be accessible throughout the test suite
 */
export let page: Page;
export let loginPage: LoginPage;
export let productsPage: ProductsPage;
export let yourCartPage: YourCartPage;
export let checkoutYourInformationPage: CheckoutYourInformationPage;
export let checkoutOverviewPage: CheckoutOverviewPage;
export let checkoutCompletePage: CheckoutCompletePage;
// ADD OTHER PAGE CLASS REFERENCES HERE...

/**
 * Initializes all page objects with the provided Playwright Page instance
 * @param argPage - The Playwright Page object to be used for all page instances
 */
export const initElements = (argPage: Page): void => {
  // Set the global page object
  page = argPage;

  // Initialize page objects

  
  loginPage = new LoginPage(page);
  productsPage = new ProductsPage(page);
  yourCartPage = new YourCartPage(page);
  checkoutYourInformationPage = new CheckoutYourInformationPage(page);
  checkoutOverviewPage= new CheckoutOverviewPage(page);
  checkoutCompletePage = new CheckoutCompletePage(page);
  // INITIALIZE OTHER PAGE INSTANCES HERE...
};

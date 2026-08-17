import { DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { Locator, Page } from "playwright";

/**
 * BasePage class represents common functionality for all page objects
 */
export class BasePage {
  protected page: Page;

  /**
   * Constructs a BasePage instance
   * @param page - The Playwright Page object
   */
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a URL (defaults to SEP_QA_URL) and wait for network to be idle
   * @param url - optional URL to navigate to
   */
  async goto(url: string = process.env.SEP_QA_URL as string): Promise<void> {
    await this.page.goto(url);
    await this.page.waitForLoadState("networkidle");
  }

  get rejectAllCookies() {
    return this.page.locator("#onetrust-reject-all-handler");
  }

  async handleCookies() {
    await this.rejectAllCookies.click();
    await this.page.waitForTimeout(1000);
  }

  getPhoneNumber(phone: string): Locator {
    return this.page.locator("a", { hasText: phone });
  }

  async navigatingToFeature(table: DataTable): Promise<void> {
    const data = table.hashes();

    for (const item of data) {
      const moduleLocator = this.page.locator(`header div a:has-text("${item.module_name}")`);
      await moduleLocator.click();

      // Normalize spaces in the expected page title (replace multiple spaces with single space)
      const normalizedTitle = item.page_title.replace(/\s+/g, " ").trim();

      // Verify page title by normalizing spaces in the actual title as well
      await expect(this.page).toHaveTitle(new RegExp(normalizedTitle.replace(/ /g, "\\s+"), "i"));
    }
  }

  async verifyContactDetail(value: string) {
    await expect(this.page.locator(`text=${value}`)).toBeAttached();
    await expect(this.page.locator(`text=${value}`)).toBeVisible();
  }

  getEstagooLink(): Locator {
    return this.page.locator("header span.flex");
  }

  async navigatingToSingleFeature(targetPage: string): Promise<void> {
    const moduleLocator = this.page.locator(`header div a:has-text("${targetPage}")`);
    await moduleLocator.click();

    // Normalize spaces in the expected page title (replace multiple spaces with single space)
    const normalizedTitle = targetPage.replace(/\s+/g, " ").trim();
    //  await expect(this.page).toHaveTitle(normalizedTitle);
  }

  getSubtitleHeading(headings: string): Locator {
    return this.page.getByRole("heading", {
      name: headings,
      level: 1,
    });
  }

  async pageNavigation(module: string): Promise<string> {
    const moduleLocator = `//span[text()='${module}']`;
    return (await this.page.locator(moduleLocator).textContent()) ?? "";
  }
}

import { Then, When } from "@cucumber/cucumber";
import { expect } from "playwright/test";
import { productsPage } from "../../globalPagesSetup";

When("user should navigate to the {string} page", async function (pages) {
  if (pages === "Products") {
    await expect(productsPage.getPageName).toHaveText(pages, {
      timeout: 10_000,
    });
  } else if (pages === "Your Cart") {
    const pageName = await productsPage.pageNavigation(pages);

    await expect(productsPage.getPageName).toHaveText(pages, {
      timeout: 10_000,
    });
  } else if (pages === "Checkout: Your Information") {
    const pageName = await productsPage.pageNavigation(pages);

    await expect(productsPage.getPageName).toHaveText(pages, {
      timeout: 10_000,
    });
  } else if (pages === "Checkout: Overview") {
    const pageName = await productsPage.pageNavigation(pages);

    await expect(productsPage.getPageName).toHaveText(pages, {
      timeout: 10_000,
    });
  } else if (pages === "Checkout: Complete!") {
    const pageName = await productsPage.pageNavigation(pages);

    await expect(productsPage.getPageName).toHaveText(pages, {
      timeout: 10_000,
    });
  } else {
  }
});

  When("users adds the highest priced product to the cart", async function () {
    
const products = await productsPage.getProductsLists.all();
let highestPrice = 0;
let highestPricedProduct: any;

for (const product of products) {
  const priceText = await product.locator(".inventory_item_price").textContent();
  const price = parseFloat(priceText?.replace("$", "") || "0");

  if (price > highestPrice) {
    highestPrice = price;
    highestPricedProduct = product;
  }
}

if (highestPricedProduct) {
  await highestPricedProduct.getByRole("button", { name: "Add to cart" }).click();
} 

  });

When("user should see the different product pictures", async function () {
  const productPictures = await productsPage.getPictureLinkLocator.count();
  expect(productPictures).toBe(1);
});

Then("user adds the following product to cart successfully", async function (dataTable) {
  for (const product of dataTable.hashes()) {
    await productsPage.getAddToCart(product.productName).click();
  }
});

When("user adds the following products to cart", async function (table) {
  for (const product of table.hashes()) {
    await productsPage.getProduct(product.productName).click();
  }
});

When("user should see number {int} on  the shopping card link", async function (expectedCount: number) {
  await expect(productsPage.getTheNumberOfSelectedProduct).toHaveText(String(expectedCount));
});

Then("click the shopping cart link", async function () {
  await productsPage.getTheNumberOfSelectedProduct.click();
});


Then("user should see {int} {string} button", async function (int, string) {
const addToCartButtonCount = await productsPage.getAddToCard.count();
console.log("int " + int);

console.log("addToCartButtonCount " + addToCartButtonCount);
expect(addToCartButtonCount).toBe(int);

});

import { expect, Locator, Page } from "@playwright/test";
export class ProductsPage {
  product1: Locator;
  addTocartBtn: Locator;
  sortOption: Locator;
  shoppingCartLink: Locator;
  constructor(page: Page) {
    this.sortOption = page.locator(".product_sort_container");
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
    this.product1 = page.getByText(`Sauce Labs Backpack`);
    this.addTocartBtn = page.getByRole("button").first();
  }

  async addProductTocart() {
    await expect(this.product1).toBeVisible();
    await this.sortOption.selectOption({ value: "lohi" });
    await this.addTocartBtn.click();
    await this.shoppingCartLink.click();
  }
}

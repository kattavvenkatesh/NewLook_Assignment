import type { Page } from '@playwright/test';

/** Product listing for a category, e.g. /desktops. */
export function categoryPage(page: Page) {
  const title = page.locator('.page-title h1');
  const productItems = page.locator('.product-grid .product-item, .product-list .product-item');

  function productTitleLink(productName: string) {
    return page.locator('.product-title').getByRole('link', { name: productName, exact: true });
  }

  function productItem(productName: string) {
    return productItems.filter({ has: productTitleLink(productName) });
  }

  async function goto(categoryPath: string) {
    await page.goto(`/${categoryPath.replace(/^\//, '')}`);
  }

  async function openProduct(productName: string) {
    await productTitleLink(productName).click();
  }

  return { title, productItems, productTitleLink, productItem, goto, openProduct };
}

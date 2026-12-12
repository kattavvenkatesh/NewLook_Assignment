import type { Page } from '@playwright/test';

/** Product listing for a category, e.g. Desktops. */
export function categoryPage(page: Page) {
  async function openProduct(productName: string) {
    await page.locator('.product-title').getByRole('link', { name: productName, exact: true }).click();
  }

  return { openProduct };
}

export type CategoryPage = ReturnType<typeof categoryPage>;

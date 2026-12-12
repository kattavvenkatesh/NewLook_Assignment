import type { Page } from '@playwright/test';

/** Order information page for one order. */
export function orderDetailsPage(page: Page) {
  const productRows = page.locator('.order-details-page .products .data-table tbody tr');

  function productRow(productName: string) {
    return productRows.filter({ has: page.locator('td.name a', { hasText: productName }) });
  }

  /** Text is "Quantity: <number>"; the label is part of the cell. */
  function productQuantityCell(productName: string) {
    return productRow(productName).locator('td.quantity');
  }

  return { productRow, productQuantityCell };
}

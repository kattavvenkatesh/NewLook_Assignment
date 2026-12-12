import type { Page } from '@playwright/test';

/** Order information page (/orderdetails/<id>). */
export function orderDetailsPage(page: Page) {
  const root = page.locator('.order-details-page');

  const orderNumber = root.locator('.order-number');
  const productRows = root.locator('.products .data-table tbody tr');

  function productRow(productName: string) {
    return productRows.filter({ has: page.locator('td.name a', { hasText: productName }) });
  }

  function productQuantityCell(productName: string) {
    return productRow(productName).locator('td.quantity');
  }

  /** The quantity cell also contains a hidden "Quantity:" label, so read just the number. */
  async function getProductQuantity(productName: string): Promise<number> {
    const text = await productQuantityCell(productName).innerText();
    const match = text.match(/\d+/);
    if (!match) throw new Error(`No quantity found for "${productName}" in "${text}"`);
    return Number(match[0]);
  }

  async function goto(orderId: string) {
    await page.goto(`/orderdetails/${orderId}`);
  }

  return { orderNumber, productRows, productRow, productQuantityCell, getProductQuantity, goto };
}

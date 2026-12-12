import type { Page } from '@playwright/test';

/** My account → Orders (/customer/orders). */
export function ordersPage(page: Page) {
  const root = page.locator('.order-list-page');

  const orders = root.locator('.order-item');

  function order(orderNumber: string) {
    return orders.filter({ hasText: `Order Number: ${orderNumber}` });
  }

  async function goto() {
    await page.goto('/customer/orders');
  }

  async function openOrderDetails(orderNumber: string) {
    await order(orderNumber).getByRole('button', { name: 'Details' }).click();
  }

  /** Orders are listed newest first. */
  async function openLatestOrderDetails() {
    await orders.first().getByRole('button', { name: 'Details' }).click();
  }

  return { orders, order, goto, openOrderDetails, openLatestOrderDetails };
}

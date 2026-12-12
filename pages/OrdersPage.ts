import type { Page } from '@playwright/test';

/** My account → Orders. */
export function ordersPage(page: Page) {
  async function openOrderDetails(orderNumber: string) {
    await page
      .locator('.order-list-page .order-item')
      .filter({ hasText: `Order Number: ${orderNumber}` })
      .getByRole('button', { name: 'Details' })
      .click();
  }

  return { openOrderDetails };
}

export type OrdersPage = ReturnType<typeof ordersPage>;

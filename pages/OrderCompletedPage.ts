import type { Page } from '@playwright/test';

/** Shown after confirming an order. */
export function orderCompletedPage(page: Page) {
  const root = page.locator('.order-completed');

  const title = root.locator('.title');
  const orderNumberText = root.locator('.details li').filter({ hasText: 'Order number:' });
  const continueButton = root.getByRole('button', { name: 'Continue' });

  /** Reads the number from "Order number: 1234567". */
  async function getOrderNumber(): Promise<string> {
    const text = await orderNumberText.innerText();
    const match = text.match(/\d+/);
    if (!match) throw new Error(`No order number found in "${text}"`);
    return match[0];
  }

  async function continueShopping() {
    await continueButton.click();
  }

  return { title, getOrderNumber, continueShopping };
}

export type OrderCompletedPage = ReturnType<typeof orderCompletedPage>;

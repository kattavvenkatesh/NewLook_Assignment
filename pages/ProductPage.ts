import { expect, type Page } from '@playwright/test';
import { barNotification } from '../components/BarNotification';

/** Product details page, e.g. "Build your own cheap computer". */
export function productPage(page: Page) {
  const addToCartButton = page.locator('.product-essential input.add-to-cart-button');
  const notification = barNotification(page);

  /** Clicks "Add to cart" and waits for the success bar, since the cart is updated in the background. */
  async function addToCart() {
    await addToCartButton.click();
    await expect(notification.success).toBeVisible();
  }

  return { addToCart };
}

export type ProductPage = ReturnType<typeof productPage>;

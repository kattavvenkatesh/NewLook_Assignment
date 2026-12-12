import { expect, type Page } from '@playwright/test';
import { barNotification } from '../components/BarNotification';

/** Product details page, e.g. /build-your-cheap-own-computer. */
export function productPage(page: Page) {
  const root = page.locator('.product-essential');

  const name = root.locator('.product-name h1');
  const price = root.locator('.product-price').first();
  const quantityInput = root.locator('input.qty-input');
  const addToCartButton = root.locator('input.add-to-cart-button');
  const notification = barNotification(page);

  async function goto(productPath: string) {
    await page.goto(`/${productPath.replace(/^\//, '')}`);
  }

  async function setQuantity(quantity: number) {
    await quantityInput.fill(String(quantity));
  }

  /** Clicks "Add to cart" and waits for the success bar, since the cart is updated with AJAX. */
  async function addToCart() {
    await addToCartButton.click();
    await expect(notification.success).toBeVisible();
  }

  return { name, price, quantityInput, addToCartButton, notification, goto, setQuantity, addToCart };
}

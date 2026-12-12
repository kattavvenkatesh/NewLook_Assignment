import type { Page } from '@playwright/test';
import { header } from './Header';

/** Mini cart that drops down when hovering "Shopping cart" in the header. */
export function flyoutCart(page: Page) {
  const root = page.locator('#flyout-cart');

  const summary = root.locator('.count');
  const items = root.locator('.mini-shopping-cart .item');
  const goToCartButton = root.getByRole('button', { name: 'Go to cart' });

  async function open() {
    await header(page).hoverCart();
  }

  async function goToCart() {
    await open();
    await goToCartButton.click();
  }

  return { root, summary, items, goToCartButton, open, goToCart };
}

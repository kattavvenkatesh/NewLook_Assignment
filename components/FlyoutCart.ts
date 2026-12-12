import type { Page } from '@playwright/test';
import { header } from './Header';

/** Mini cart that drops down when hovering "Shopping cart" in the header. */
export function flyoutCart(page: Page) {
  const goToCartButton = page.locator('#flyout-cart').getByRole('button', { name: 'Go to cart' });

  async function goToCart() {
    await header(page).hoverCart();
    await goToCartButton.click();
  }

  return { goToCart };
}

import type { Page } from '@playwright/test';

export function cartPage(page: Page) {
  const root = page.locator('.shopping-cart-page');

  const countrySelect = root.getByLabel('Country:');
  const termsOfServiceCheckbox = root.locator('#termsofservice');
  const checkoutButton = root.getByRole('button', { name: 'Checkout' });

  /** Sets the country, accepts the terms of service and clicks Checkout. */
  async function checkout(country: string) {
    await countrySelect.selectOption({ label: country });
    await termsOfServiceCheckbox.check();
    await checkoutButton.click();
  }

  return { checkout };
}

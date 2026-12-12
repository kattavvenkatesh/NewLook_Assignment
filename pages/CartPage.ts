import type { Page } from '@playwright/test';

export function cartPage(page: Page) {
  const root = page.locator('.shopping-cart-page');

  const countrySelect = root.getByLabel('Country:');
  const termsOfServiceCheckbox = root.locator('#termsofservice');
  const checkoutButton = root.getByRole('button', { name: 'Checkout' });

  async function selectCountry(country: string) {
    await countrySelect.selectOption({ label: country });
  }

  async function acceptTermsOfService() {
    await termsOfServiceCheckbox.check();
  }

  async function checkout() {
    await checkoutButton.click();
  }

  return { selectCountry, acceptTermsOfService, checkout };
}

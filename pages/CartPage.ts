import type { Page } from '@playwright/test';

export function cartPage(page: Page) {
  const root = page.locator('.shopping-cart-page');

  const rows = root.locator('table.cart tbody tr');
  const countrySelect = root.getByLabel('Country:');
  const termsOfServiceCheckbox = root.locator('#termsofservice');
  const checkoutButton = root.getByRole('button', { name: 'Checkout' });
  const emptyCartMessage = root.locator('.order-summary-content');

  function productRow(productName: string) {
    return rows.filter({ has: page.locator('a.product-name', { hasText: productName }) });
  }

  function productQuantityInput(productName: string) {
    return productRow(productName).locator('input.qty-input');
  }

  async function goto() {
    await page.goto('/cart');
  }

  async function selectCountry(country: string) {
    await countrySelect.selectOption({ label: country });
  }

  async function acceptTermsOfService() {
    await termsOfServiceCheckbox.check();
  }

  async function checkout() {
    await checkoutButton.click();
  }

  return {
    rows,
    countrySelect,
    termsOfServiceCheckbox,
    checkoutButton,
    emptyCartMessage,
    productRow,
    productQuantityInput,
    goto,
    selectCountry,
    acceptTermsOfService,
    checkout,
  };
}

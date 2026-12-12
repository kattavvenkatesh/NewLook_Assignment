import type { Page } from '@playwright/test';

/** Header links shown on every page: register, account and shopping cart. */
export function header(page: Page) {
  const root = page.locator('.header-links');

  const registerLink = root.getByRole('link', { name: 'Register' });
  /** Shown after login; its text is the customer's email address. */
  const accountLink = root.locator('a.account');
  const cartLink = root.locator('#topcartlink a.ico-cart');

  async function openRegister() {
    await registerLink.click();
  }

  async function openAccount() {
    await accountLink.click();
  }

  async function hoverCart() {
    await cartLink.hover();
  }

  return { openRegister, openAccount, hoverCart };
}

export type Header = ReturnType<typeof header>;

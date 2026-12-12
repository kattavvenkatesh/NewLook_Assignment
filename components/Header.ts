import type { Page } from '@playwright/test';

/** Header links shown on every page: register / log in, account, cart and wishlist. */
export function header(page: Page) {
  const root = page.locator('.header-links');

  const registerLink = root.getByRole('link', { name: 'Register' });
  const loginLink = root.getByRole('link', { name: 'Log in' });
  const logoutLink = root.getByRole('link', { name: 'Log out' });
  /** Shown after login; its text is the customer's email address. */
  const accountLink = root.locator('a.account');
  const cartLink = root.locator('#topcartlink a.ico-cart');
  const cartQuantity = root.locator('.cart-qty');

  async function openRegister() {
    await registerLink.click();
  }

  async function openLogin() {
    await loginLink.click();
  }

  async function logout() {
    await logoutLink.click();
  }

  async function openAccount() {
    await accountLink.click();
  }

  async function hoverCart() {
    await cartLink.hover();
  }

  async function openCart() {
    await cartLink.click();
  }

  return {
    registerLink,
    loginLink,
    logoutLink,
    accountLink,
    cartLink,
    cartQuantity,
    openRegister,
    openLogin,
    logout,
    openAccount,
    hoverCart,
    openCart,
  };
}

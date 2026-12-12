import type { Page } from '@playwright/test';

export type AccountSection =
  | 'Customer info'
  | 'Addresses'
  | 'Orders'
  | 'Downloadable products'
  | 'Back in stock subscriptions'
  | 'Reward points'
  | 'Change password';

/** Side menu on the "My account" pages. */
export function accountNavigation(page: Page) {
  const root = page.locator('.block-account-navigation');

  function link(section: AccountSection) {
    return root.getByRole('link', { name: section, exact: true });
  }

  async function open(section: AccountSection) {
    await link(section).click();
  }

  return { root, link, open };
}

export type AccountNavigation = ReturnType<typeof accountNavigation>;

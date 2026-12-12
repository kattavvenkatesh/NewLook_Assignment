import type { Page } from '@playwright/test';

/** Category menu under the header (Books, Computers, Electronics, ...). */
export function topMenu(page: Page) {
  const root = page.locator('.header-menu ul.top-menu');

  /** Hover a top-level category, then click a subcategory in its dropdown, e.g. Computers → Desktops. */
  async function selectSubcategory(category: string, subcategory: string) {
    await root.getByRole('link', { name: category, exact: true }).hover();
    await root
      .locator('li')
      // `has` is matched inside each <li>, so the inner locator must not start from the menu root.
      .filter({ has: page.getByRole('link', { name: category, exact: true }) })
      .locator('ul.sublist')
      .getByRole('link', { name: subcategory, exact: true })
      .click();
  }

  return { selectSubcategory };
}

export type TopMenu = ReturnType<typeof topMenu>;

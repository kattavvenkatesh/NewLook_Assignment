import type { Page } from '@playwright/test';

/** Category menu under the header (Books, Computers, Electronics, ...). */
export function topMenu(page: Page) {
  const root = page.locator('.header-menu ul.top-menu');

  function categoryLink(name: string) {
    return root.getByRole('link', { name, exact: true });
  }

  async function hoverCategory(category: string) {
    await categoryLink(category).hover();
  }

  async function openCategory(category: string) {
    await categoryLink(category).click();
  }

  /** Hover a top-level category, then click a subcategory in its dropdown, e.g. Computers → Desktops. */
  async function selectSubcategory(category: string, subcategory: string) {
    await hoverCategory(category);
    await root
      .locator('li')
      // `has` is matched inside each <li>, so the inner locator must not start from the menu root.
      .filter({ has: page.getByRole('link', { name: category, exact: true }) })
      .locator('ul.sublist')
      .getByRole('link', { name: subcategory, exact: true })
      .click();
  }

  return { categoryLink, hoverCategory, openCategory, selectSubcategory };
}

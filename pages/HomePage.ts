import type { Page } from '@playwright/test';

export function homePage(page: Page) {
  const logo = page.locator('.header-logo a');

  async function goto() {
    await page.goto('/');
  }

  return { logo, goto };
}

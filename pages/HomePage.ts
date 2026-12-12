import type { Page } from '@playwright/test';

export function homePage(page: Page) {
  async function goto() {
    await page.goto('/');
  }

  return { goto };
}

import type { Page } from '@playwright/test';

/** Green/red bar at the top of the page, e.g. "The product has been added to your shopping cart". */
export function barNotification(page: Page) {
  const root = page.locator('#bar-notification');

  const success = page.locator('#bar-notification.success');
  const error = page.locator('#bar-notification.error');
  const message = root.locator('.content');
  const closeButton = root.locator('.close');

  async function close() {
    await closeButton.click();
  }

  return { root, success, error, message, close };
}

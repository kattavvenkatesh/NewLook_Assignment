import type { Page } from '@playwright/test';

/** Bar at the top of the page, e.g. "The product has been added to your shopping cart". */
export function barNotification(page: Page) {
  const success = page.locator('#bar-notification.success');

  return { success };
}

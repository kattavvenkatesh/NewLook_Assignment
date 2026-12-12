import { defineConfig, devices } from '@playwright/test';
import { config } from './utils/config';

/**
 * Playwright configuration.
 * See https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // The site is live and public, so retry once locally (twice on CI) to absorb slow responses.
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : undefined,
  // Tests run full user journeys against a live site, so each test gets up to 90 seconds.
  timeout: 90_000,
  expect: { timeout: 10_000 },

  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],

  use: {
    baseURL: config.baseUrl,
    headless: config.headless,
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    // UI tests in tests/, run in Chromium against the web shop.
    { name: 'chromium', testDir: './tests', use: { ...devices['Desktop Chrome'] } },
    // API tests in api/tests/, no browser; requests use paths such as '/booking'.
    {
      name: 'api',
      testDir: './api/tests',
      use: {
        baseURL: config.apiBaseUrl,
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
  ],
});

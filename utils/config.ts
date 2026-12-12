import 'dotenv/config';

/** Read a variable from the environment (or .env), falling back to a default. */
function read(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${name} (set it in .env)`);
  }
  return value;
}

export const config = {
  baseUrl: read('BASE_URL', 'https://demowebshop.tricentis.com'),
  apiBaseUrl: read('API_BASE_URL', 'https://restful-booker.herokuapp.com'),
  // The browser window is shown by default; set HEADLESS=true in .env to hide it.
  // CI machines have no screen, so the browser is always headless there.
  headless: process.env.CI ? true : read('HEADLESS', 'false') === 'true',
};

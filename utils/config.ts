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
  baseUrl: read('BASE_URL', 'https://www.newlook.com'),
  headless: read('HEADLESS', 'true') !== 'false',
};

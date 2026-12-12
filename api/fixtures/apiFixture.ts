import { test as base } from '@playwright/test';

import { bookingClient } from '../clients/BookingClient';

type ApiClients = {
  bookingClient: ReturnType<typeof bookingClient>;
};

/** Custom `test` for API specs: request any client by name, e.g. `async ({ bookingClient }) => {}`. */
export const test = base.extend<ApiClients>({
  bookingClient: async ({ request }, use) => {
    await use(bookingClient(request));
  },
});

export { expect } from '@playwright/test';

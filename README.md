# Test Automation – Playwright (TypeScript)

UI and API test automation written in TypeScript with [`@playwright/test`](https://playwright.dev).

| Suite | System under test                                                         | What is covered                                                                    |
| ----- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| UI    | [Demo Web Shop](https://demowebshop.tricentis.com/)                       | A new user registers, buys a desktop computer and finds the order in their account |
| API   | [Restful Booker](https://restful-booker.herokuapp.com/) – `POST /booking` | Creating a booking, and error responses for bad requests                           |

## Prerequisites

- Node.js and npm (developed with Node 26)

## Tech stack

| Tool                                 | Used for                                       |
| ------------------------------------ | ---------------------------------------------- |
| [Playwright](https://playwright.dev) | Test runner, browser automation, HTTP requests |
| TypeScript                           | All test code                                  |
| [Zod](https://zod.dev)               | Schema validation of API responses             |
| dotenv                               | Reading settings from `.env`                   |
| ESLint (with the Playwright plugin)  | Linting                                        |
| Prettier                             | Formatting                                     |

## Setup

```bash
npm install
npx playwright install chromium   # browser used by the UI tests
cp .env.example .env              # optional: only needed to change the defaults below
```

| Variable       | Default                                | Purpose                                                       |
| -------------- | -------------------------------------- | ------------------------------------------------------------- |
| `BASE_URL`     | `https://demowebshop.tricentis.com`    | Site for the UI tests                                         |
| `API_BASE_URL` | `https://restful-booker.herokuapp.com` | API for the API tests                                         |
| `HEADLESS`     | `false`                                | Set to `true` to hide the browser window. Always `true` on CI |

`.env` is git-ignored. Settings are read through `utils/config.ts`.

## Running tests

| Command              | What it does                                      |
| -------------------- | ------------------------------------------------- |
| `npm test`           | Run all tests (UI and API)                        |
| `npm run test:web`   | Run only the UI tests (Chromium, browser visible) |
| `npm run test:api`   | Run only the API tests (no browser)               |
| `npm run test:ui`    | Open Playwright's interactive UI mode             |
| `npm run test:debug` | Step through tests with the Playwright Inspector  |
| `npm run report`     | Open the HTML report of the last run              |

Run a single file or a single test:

```bash
npx playwright test tests/placeOrder.spec.ts
npx playwright test -g "malformed JSON"
```

### Run settings (`playwright.config.ts`)

- Two projects: `chromium` runs `tests/`, `api` runs `api/tests/`.
- Tests run in parallel.
- Each test may take up to 90 seconds, because the UI test is a full journey on a live site.
- Failed tests are retried once locally and twice on CI.
- An HTML report is written to `playwright-report/`. On failure, a trace, screenshot and video are kept in `test-results/`. Open a trace with `npx playwright show-trace <path>/trace.zip`.

## Project structure

```
├── tests/                      # UI specs
│   └── placeOrder.spec.ts
├── pages/                      # one file per screen: locators and actions
├── components/                 # UI shared across pages (header, top menu, flyout cart, ...)
├── flows/                      # journey stages that cross several pages (add to cart, open order)
├── fixtures/
│   └── baseFixture.ts          # UI `test`: gives specs their pages and components
├── test-data/                  # UI inputs and expected values
│
├── api/
│   ├── tests/                  # API specs
│   │   └── createBooking.spec.ts
│   ├── clients/                # one file per endpoint group: the HTTP requests
│   ├── models/                 # request and response types
│   ├── schemas/                # Zod schemas that validate response bodies
│   ├── fixtures/
│   │   └── apiFixture.ts       # API `test`: gives specs their clients
│   └── test-data/              # API request bodies
│
├── utils/
│   ├── config.ts               # environment settings
│   └── random.ts               # random strings and numbers for test data
├── playwright.config.ts
├── .env.example
├── package.json
├── README.md
├── FINDINGS.md                 # defects found in both targets
└── AI_USAGE.md                 # where AI assistance was used
```

## UI tests

`tests/placeOrder.spec.ts` follows the scenario step by step. Single-page steps call a page method; steps that cross several pages call a flow.

| Stage          | What happens                                                                                     | Called in the test                                         |
| -------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| Open the shop  | Home page                                                                                        | `homePage.goto()`                                          |
| Register       | Click **Register** in the header and submit the form                                             | `header.openRegister()`, `registerPage.register(customer)` |
| Add to cart    | **Computers** → **Desktops** → **Build your own cheap computer** → **Add to cart**               | `addProductToCart(...)` (flow)                             |
| Go to cart     | Hover over **Shopping cart** → **Go to cart**                                                    | `flyoutCart.goToCart()`                                    |
| Start checkout | Set the country to United Kingdom, accept the terms, click **Checkout**                          | `cartPage.checkout(cartCountry)`                           |
| Checkout       | Billing address, default shipping address and method, **Credit Card**, card details, **Confirm** | `checkoutPage.completeCheckout(...)`                       |
| Find the order | Note the order number, **Continue**, then **My account → Orders** → that order                   | `openCompletedOrderInAccount(...)` (flow)                  |

The site asks for a shipping address after the billing address; `completeCheckout` keeps the default (same as billing).

Checks made: the registration success message, the order success message, and that the order details show the product with quantity 1.

## API tests

`api/tests/createBooking.spec.ts` covers `POST /booking` in three `describe` groups: valid requests, error responses and known defects.

**Create booking - valid requests**

| Test                                                      | Checks                                                         |
| --------------------------------------------------------- | -------------------------------------------------------------- |
| returns status 200 and a response that matches the schema | Status `200`; the body passes the Zod schema                   |
| returns the same details that were sent                   | The returned `booking` equals the random booking that was sent |
| each new booking gets a different booking id              | Two bookings get different ids                                 |

**Create booking - error responses**

| Test                              | Sends                                | Checks                  |
| --------------------------------- | ------------------------------------ | ----------------------- |
| malformed JSON returns 400        | `{"firstname": `                     | `400` and `Bad Request` |
| body that is not JSON returns 400 | `not a booking`                      | `400` and `Bad Request` |
| malformed XML returns 400         | `<booking><firstname>` as `text/xml` | `400` and `Bad Request` |

**Create booking - known defects**

These tests assert what the API should do and are marked with `test.fail()`, because the API currently gets it wrong (see [FINDINGS.md](FINDINGS.md)). They pass while the defect exists, show as expected failures in the report, and fail the run once the API is fixed, as a reminder to remove `test.fail()`.

| Test                                        | Sends                       | Should return | API currently              |
| ------------------------------------------- | --------------------------- | ------------- | -------------------------- |
| missing a required field returns 400        | booking without `firstname` | `400`         | `500`                      |
| totalprice that is not a number is rejected | `totalprice: "abc"`         | `400`         | `200`, stores `null`       |
| checkout before checkin is rejected         | check-out before check-in   | `400`         | `200`                      |
| invalid date is rejected                    | `checkin: "2027-13-45"`     | `400`         | `200`, stores `0NaN-aN-aN` |

Every test sends its own request with new random data, so tests are independent and run in parallel.

### Schema validation

`api/schemas/bookingSchemas.ts` holds [Zod](https://zod.dev) schemas for the booking responses. They check:

- every field is present and has the right type
- `checkin` and `checkout` are real `YYYY-MM-DD` dates
- `bookingid` is a positive whole number
- there are no unexpected fields (strict objects)

If the response does not match, the test fails with a message naming the field, for example
`booking.totalprice: Invalid input: expected number, received null`.

## Design

- **Page objects are functions.** A page, component or API client is a function that takes `page` (or `request`) and returns its actions, e.g. `cartPage(page).checkout('United Kingdom')`. No classes.
- **Fixtures.** Specs ask for page objects and clients by name: `async ({ cartPage, checkoutPage }) => {}` or `async ({ bookingClient }) => {}`.
- **Pages vs flows.** An action that happens on one page is a method on that page, e.g. `cartPage.checkout(country)` or `checkoutPage.completeCheckout(details)`. A flow in `flows/` is used only when a stage crosses several pages or components: `addProductToCart` (top menu → category → product) and `openCompletedOrderInAccount` (order completed → header → My account → Orders). Flows and page methods only perform actions; every assertion stays in the test.
- **Locators.** Accessible roles and labels (`getByRole`, `getByLabel`) first; ids and CSS only where the site offers nothing better.
- **Test data is generated.** Customer names, emails and bookings are random on every run (`createNewCustomer()`, `createNewBooking()`), and tests check the response against the data they sent. Values the scenario prescribes (address, card) are fixed.
- **API responses are validated with schemas.** Zod schemas live in `api/schemas/`, separate from the tests, so they can be reused across tests and endpoints.
- **No hard-coded settings in tests.** Timeouts, retries and URLs live in `playwright.config.ts` and `utils/config.ts`.

## Extending

- **New UI page:** add `pages/<Name>Page.ts`, register it in `fixtures/baseFixture.ts`, then request it in a spec.
- **New journey stage:** if it stays on one page, add a method to that page. If it crosses several pages, add a function in `flows/` that takes the page objects it needs. Either way, perform actions only and keep the checks in the test.
- **New API request on `/booking`:** add a function to `api/clients/BookingClient.ts` and, if needed, a type to `api/models/Booking.ts` and a response schema to `api/schemas/bookingSchemas.ts`.
- **New API endpoint group (e.g. `/auth`):** add `api/models/<Name>.ts`, `api/schemas/<name>Schemas.ts` and `api/clients/<Name>Client.ts`, register the client in `api/fixtures/apiFixture.ts`, and add `api/tests/<name>.spec.ts`.

## Code quality

| Command                | What it does                              |
| ---------------------- | ----------------------------------------- |
| `npm run typecheck`    | Type-check with TypeScript                |
| `npm run lint`         | Lint with ESLint (incl. Playwright rules) |
| `npm run lint:fix`     | Lint and auto-fix                         |
| `npm run format`       | Format all files with Prettier            |
| `npm run format:check` | Check formatting without changing files   |

## Notes

- Both systems under test are public demo sites. Each run registers a new account and places an order on Demo Web Shop, and creates bookings on Restful Booker.
- Defects found in both targets are listed in [FINDINGS.md](FINDINGS.md). The main API defects (missing fields, invalid price, impossible dates, invalid dates) are covered by the known-defects tests; the rest are documented only.

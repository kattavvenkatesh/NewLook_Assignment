# AI Assistance Log

I designed the overall framework architecture, test strategy, and project structure myself, using an AI coding assistant selectively to accelerate repetitive boilerplate, inspect live DOM attributes, and bounce around edge-case ideas. Every piece of code was written or critically reviewed by me and verified via `npm run typecheck`, `npm run lint`, and full test runs.

## How I Used AI Selectively

| Area | My Role vs. AI Assistance |
| :--- | :--- |
| **Architecture & Design** | **My design:** Chose the functional Page Object pattern (no classes), custom Playwright fixtures, separate `chromium` and `api` projects, and the `flows/` abstraction. Used AI as a sounding board to double-check folder organization. |
| **DOM & Locator Inspection** | **Targeted lookup:** Used AI to help inspect the Demo Web Shop checkout DOM quickly so I could verify multi-step checkout transitions and pick resilient locators. |
| **Boilerplate Scaffolding** | **Time-saver:** Used AI to generate initial skeletons for repetitive page objects, TypeScript models, and the initial `README.md` outline, which I then refactored to match my coding style. |
| **Test Data & Schemas** | **Guided drafting:** Asked AI to draft initial test data helpers and Zod response schemas, then rewrote the data generation to be fully randomized and aligned the schemas with my explicit model types. |
| **API Edge-Case Exploration** | **Quick probing:** Used AI to probe how Restful-Booker handles malformed payloads (`400`, `418`, `500`) before I finalized which negative test cases belonged in the suite. |

## What I Accepted (and Why It Fit My Design)

- **Multi-step checkout transition waits:** DOM inspection confirmed Demo Web Shop includes an extra shipping-address step and asynchronous accordion transitions. Adding explicit step-readiness waits eliminated flakiness on the live site.
- **Separate `chromium` and `api` Playwright projects:** Kept UI and API execution isolated so each suite can run independently (`npm run test:web`, `npm run test:api`) or together in CI.
- **Auto-retrying assertions & CI config:** Adopted Playwright's web-first assertions for final order verification, automatic headless mode on CI, and a single retry locally to handle live-site latency.
- **Reusable Zod schemas (`api/schemas/`):** Kept runtime contract validation isolated in `api/schemas/` so schemas stay clean and reusable without cluttering the test specs.

## What I Rejected or Refactored (and Why)

| AI Suggestion | My Decision | Engineering Rationale |
| :--- | :--- | :--- |
| **Placing live orders during exploration without asking** | Stopped and set boundaries | Automated side effects on external public sites should always be deliberate and controlled. |
| **Over-engineered TypeScript (`as const satisfies ...`)** | Simplified to standard type annotations | Readability and maintainability for the team matter more than complex type gymnastics. |
| **Static lists of test names** | Replaced with dynamic random generators | Every run should generate unique data (`createNewCustomer`, `createNewBooking`) and assert against the exact payload sent. |
| **Inline `test.setTimeout(90_000)` inside specs** | Moved to `playwright.config.ts` | Execution timeouts and retry policies belong in global configuration, not individual test files. |
| **Long monolithic test with `test.step` blocks** | Refactored into a clean `completeCheckout` flow | Extracting multi-step business journeys into `flows/` keeps the spec concise and readable. |
| **Splitting valid and error API tests into separate files** | Consolidated into `createBooking.spec.ts` | Keeping `describe` blocks for valid and error cases together makes single-endpoint coverage easier to follow. |
| **Asserting `500` (missing field) and `418` (Accept header)** | Replaced with three `400 Bad Request` tests | Tests should assert meaningful client-error contracts; `500` is a known Restful-Booker bug and `418` is non-standard. |
| **Standalone status `200` test** | Merged into the response/schema test | Avoids an unnecessary extra `POST` call against the live API just to check an HTTP status code. |
| **Switching card-type locators to `getByLabel`** | Rejected; kept explicit IDs | I verified the DOM and found the site's `<label>` points to the wrong input element; IDs are more reliable here. |
| **Generating TypeScript types via `z.infer`** | Rejected; kept explicit interfaces | Keeping `api/models/` explicit separates compile-time contracts from runtime validation rules. |
| **Adding a GitHub Actions workflow** | Rejected | Out of scope for this exercise; kept the repository focused on the requested deliverables. |

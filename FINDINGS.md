# Findings

Everything below was checked on the live sites on 14 December 2026.

## Demo Web Shop (UI)

- Checkout has an extra **Shipping address** step between Billing address and Shipping method that the scenario does not mention; the test continues with the default (the billing address).

## Restful-Booker – `POST /booking` (API)

- A missing required field returns `500` instead of `400`. _(tested)_
- An empty body `{}` returns `500` instead of `400`.
- A wrong field type (`firstname: 123`) returns `500` instead of `400`.
- `totalprice: "abc"` is accepted with `200` and stored as `null`. _(tested)_
- `totalprice: 99.99` is accepted and stored as `99`.
- A check-out date before the check-in date is accepted. _(tested)_
- An invalid date (`2027-13-45` or `tomorrow`) is accepted and stored as `0NaN-aN-aN`. _(tested)_
- An unsupported `Content-Type` returns `500` instead of `415`.
- An unsupported `Accept` header returns `418` instead of `406`.

_(tested)_ = covered by the **Create booking - known defects** tests. Each one asserts the correct behaviour and is marked with `test.fail()`, so it passes while the defect exists and fails once the API is fixed.

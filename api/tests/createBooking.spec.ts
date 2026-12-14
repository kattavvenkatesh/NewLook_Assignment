import { test, expect } from '../fixtures/apiFixture';
import type { CreateBookingResponse } from '../models/Booking';
import { createBookingResponseSchema } from '../schemas/bookingSchemas';
import { createNewBooking } from '../test-data/bookings';

// Each test sends its own request with new random data, so tests do not depend on each other.

test.describe('Create booking - valid requests', () => {
  test('returns status 200 and a response that matches the schema', async ({ bookingClient }) => {
    const response = await bookingClient.createBooking(createNewBooking());
    const body = await response.json();

    expect(response.status()).toBe(200);

    // Checks every field and type, including that bookingid is a positive whole number.
    // On failure, the message lists which fields broke the schema.
    const result = createBookingResponseSchema.safeParse(body);
    expect(result.success, String(result.error)).toBe(true);
  });

  test('returns the same details that were sent', async ({ bookingClient }) => {
    const booking = createNewBooking();

    const response = await bookingClient.createBooking(booking);
    const body: CreateBookingResponse = await response.json();

    expect(body.booking).toEqual(booking);
  });

  test('each new booking gets a different booking id', async ({ bookingClient }) => {
    const firstResponse = await bookingClient.createBooking(createNewBooking());
    const secondResponse = await bookingClient.createBooking(createNewBooking());
    const first: CreateBookingResponse = await firstResponse.json();
    const second: CreateBookingResponse = await secondResponse.json();

    expect(first.bookingid).not.toBe(second.bookingid);
  });
});

test.describe('Create booking - error responses', () => {
  test('malformed JSON returns 400', async ({ bookingClient }) => {
    const response = await bookingClient.sendCreateBookingRequest('{"firstname": ');

    expect(response.status()).toBe(400);
    expect(await response.text()).toBe('Bad Request');
  });

  test('body that is not JSON returns 400', async ({ bookingClient }) => {
    const response = await bookingClient.sendCreateBookingRequest('not a booking');

    expect(response.status()).toBe(400);
    expect(await response.text()).toBe('Bad Request');
  });

  test('malformed XML returns 400', async ({ bookingClient }) => {
    const response = await bookingClient.sendCreateBookingRequest('<booking><firstname>', {
      'Content-Type': 'text/xml',
    });

    expect(response.status()).toBe(400);
    expect(await response.text()).toBe('Bad Request');
  });
});

// Known API defects (see FINDINGS.md). Each test asserts the correct behaviour and is marked with
// test.fail(), so it passes while the defect exists and Playwright reports it once the API is fixed.
test.describe('Create booking - known defects', () => {
  test('missing a required field returns 400', async ({ bookingClient }) => {
    test.fail(true, 'Known defect (FINDINGS.md): the API returns 500 instead of 400');

    // Setting firstname to undefined leaves it out of the JSON body.
    const bookingWithoutFirstName = { ...createNewBooking(), firstname: undefined };
    const response = await bookingClient.sendCreateBookingRequest(bookingWithoutFirstName);

    expect(response.status()).toBe(400);
  });

  test('totalprice that is not a number is rejected', async ({ bookingClient }) => {
    test.fail(true, 'Known defect (FINDINGS.md): the API returns 200 and stores totalprice as null');

    const response = await bookingClient.sendCreateBookingRequest({ ...createNewBooking(), totalprice: 'abc' });

    expect(response.status()).toBe(400);
  });

  test('checkout before checkin is rejected', async ({ bookingClient }) => {
    test.fail(true, 'Known defect (FINDINGS.md): the API accepts check-out before check-in');

    const booking = { ...createNewBooking(), bookingdates: { checkin: '2027-03-10', checkout: '2027-03-01' } };
    const response = await bookingClient.sendCreateBookingRequest(booking);

    expect(response.status()).toBe(400);
  });

  test('invalid date is rejected', async ({ bookingClient }) => {
    test.fail(true, 'Known defect (FINDINGS.md): the API stores the date as "0NaN-aN-aN"');

    const booking = { ...createNewBooking(), bookingdates: { checkin: '2027-13-45', checkout: '2027-03-05' } };
    const response = await bookingClient.sendCreateBookingRequest(booking);

    expect(response.status()).toBe(400);
  });
});

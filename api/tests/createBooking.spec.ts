import { test, expect } from '../fixtures/apiFixture';
import type { CreateBookingResponse } from '../models/Booking';
import { createNewBooking } from '../test-data/bookings';

// Each test sends its own request with new random data, so tests do not depend on each other.

test.describe('Create booking - valid requests', () => {
  test('returns status 200 and a new booking id', async ({ bookingClient }) => {
    const response = await bookingClient.createBooking(createNewBooking());
    const body: CreateBookingResponse = await response.json();

    expect(response.status()).toBe(200);
    expect(typeof body.bookingid).toBe('number');
    expect(body.bookingid).toBeGreaterThan(0);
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

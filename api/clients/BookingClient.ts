import type { APIRequestContext } from '@playwright/test';
import type { Booking } from '../models/Booking';

const BOOKING_PATH = '/booking';

/** Requests for the /booking endpoints. Add get, update and delete here when they are needed. */
export function bookingClient(request: APIRequestContext) {
  /** POST /booking. Returns the raw response so tests can check the status and body. */
  async function createBooking(booking: Booking) {
    return request.post(BOOKING_PATH, { data: booking });
  }

  /**
   * POST /booking with any body and extra headers, for checking how the API handles bad requests.
   * Use `createBooking` for valid bookings.
   */
  async function sendCreateBookingRequest(body: string | object, headers: Record<string, string> = {}) {
    return request.post(BOOKING_PATH, {
      data: body,
      headers: { 'Content-Type': 'application/json', ...headers },
    });
  }

  return { createBooking, sendCreateBookingRequest };
}

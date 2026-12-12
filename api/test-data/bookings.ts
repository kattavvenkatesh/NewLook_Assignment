import type { Booking } from '../models/Booking';
import { randomNumber, randomString } from '../../utils/random';

/** Returns the date `days` from today as YYYY-MM-DD, the format the API expects. */
function dateFromToday(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

/**
 * Returns a new booking with random values, so each test run sends different data.
 * Use the returned object for the request and for checking the response.
 */
export function createNewBooking(): Booking {
  const daysUntilCheckin = randomNumber(1, 60);
  const nights = randomNumber(1, 14);

  return {
    firstname: randomString(8),
    lastname: randomString(10),
    totalprice: randomNumber(50, 1000),
    depositpaid: Math.random() < 0.5,
    bookingdates: {
      checkin: dateFromToday(daysUntilCheckin),
      checkout: dateFromToday(daysUntilCheckin + nights),
    },
    additionalneeds: randomString(12),
  };
}

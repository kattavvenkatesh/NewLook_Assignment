import { z } from 'zod';

/** Zod schemas for the /booking responses. Strict objects fail if the API adds or drops a field. */

export const bookingSchema = z.strictObject({
  firstname: z.string(),
  lastname: z.string(),
  totalprice: z.number(),
  depositpaid: z.boolean(),
  bookingdates: z.strictObject({
    checkin: z.iso.date(), // YYYY-MM-DD
    checkout: z.iso.date(),
  }),
  additionalneeds: z.string(),
});

/** Response from POST /booking. */
export const createBookingResponseSchema = z.strictObject({
  bookingid: z.number().int().positive(),
  booking: bookingSchema,
});

/** Request and response shapes for the /booking endpoints. */

export type BookingDates = {
  checkin: string;
  checkout: string;
};

/** Body sent when creating a booking, and the booking returned by the API. */
export type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds: string;
};

/** Response from POST /booking. */
export type CreateBookingResponse = {
  bookingid: number;
  booking: Booking;
};

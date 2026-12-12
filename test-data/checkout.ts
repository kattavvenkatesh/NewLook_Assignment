import type { BillingAddress, CreditCard, PaymentMethod } from '../pages/CheckoutPage';

const country = 'United Kingdom';

/** Country chosen on the cart page; the same as the billing country. */
export const cartCountry = country;

export const billingAddress: BillingAddress = {
  country: country,
  city: 'london',
  address1: 'hounslow',
  zipPostalCode: 'tw74fr',
  phoneNumber: '07777444444',
};

export const paymentMethod: PaymentMethod = 'Credit Card';

export const creditCard: CreditCard = {
  type: 'Visa',
  cardholderName: 'test card',
  number: '4111 1111 1111 1111',
  expiryYear: 2029,
  cardCode: '123',
};

export const orderSuccessMessage = 'Your order has been successfully processed!';

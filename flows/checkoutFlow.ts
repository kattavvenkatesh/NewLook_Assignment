import type { BillingAddress, CheckoutPage, CreditCard, PaymentMethod } from '../pages/CheckoutPage';

/** Goes through every checkout step, from the billing address to confirming the order. */
export async function completeCheckout(
  checkoutPage: CheckoutPage,
  details: {
    billingAddress: BillingAddress;
    paymentMethod: PaymentMethod;
    creditCard: CreditCard;
  },
) {
  await checkoutPage.fillBillingAddress(details.billingAddress);
  await checkoutPage.continueFromBilling();
  // The site also asks for a shipping address; keep the default (same as billing).
  await checkoutPage.continueFromShippingAddress();
  await checkoutPage.continueFromShippingMethod();

  await checkoutPage.selectPaymentMethod(details.paymentMethod);
  await checkoutPage.continueFromPaymentMethod();

  await checkoutPage.fillCreditCard(details.creditCard);
  await checkoutPage.continueFromPaymentInfo();

  await checkoutPage.confirm();
}

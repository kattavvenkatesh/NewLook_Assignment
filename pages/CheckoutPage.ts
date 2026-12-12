import { expect, type Locator, type Page } from '@playwright/test';

export type BillingAddress = {
  country: string;
  city: string;
  address1: string;
  zipPostalCode: string;
  phoneNumber: string;
};

export type PaymentMethod = 'Cash On Delivery (COD)' | 'Check / Money Order' | 'Credit Card' | 'Purchase Order';

export type CreditCard = {
  type: 'Visa' | 'Master card' | 'Discover' | 'Amex';
  cardholderName: string;
  number: string;
  expiryYear: number;
  cardCode: string;
};

/**
 * One-page checkout. Each step is a section that opens after the previous step's "Continue";
 * every `continueFrom...` action waits for the next section to open.
 */
export function checkoutPage(page: Page) {
  const billingStep = page.locator('#opc-billing');
  const shippingAddressStep = page.locator('#opc-shipping');
  const shippingMethodStep = page.locator('#opc-shipping_method');
  const paymentMethodStep = page.locator('#opc-payment_method');
  const paymentInfoStep = page.locator('#opc-payment_info');
  const confirmOrderStep = page.locator('#opc-confirm_order');

  /** A step is open when it has the `active` class. */
  async function waitForStep(step: Locator) {
    await expect(step).toHaveClass(/\bactive\b/);
  }

  async function fillBillingAddress(address: BillingAddress) {
    await waitForStep(billingStep);
    await billingStep.getByLabel('Country:').selectOption({ label: address.country });
    await billingStep.getByLabel('City:').fill(address.city);
    await billingStep.getByLabel('Address 1:').fill(address.address1);
    await billingStep.getByLabel('Zip / postal code:').fill(address.zipPostalCode);
    await billingStep.getByLabel('Phone number:').fill(address.phoneNumber);
  }

  async function continueFromBilling() {
    await billingStep.getByRole('button', { name: 'Continue' }).click();
    await waitForStep(shippingAddressStep);
  }

  async function continueFromShippingAddress() {
    await shippingAddressStep.getByRole('button', { name: 'Continue' }).click();
    await waitForStep(shippingMethodStep);
  }

  async function continueFromShippingMethod() {
    await shippingMethodStep.getByRole('button', { name: 'Continue' }).click();
    await waitForStep(paymentMethodStep);
  }

  async function selectPaymentMethod(method: PaymentMethod) {
    await paymentMethodStep.getByLabel(method).check();
  }

  async function continueFromPaymentMethod() {
    await paymentMethodStep.getByRole('button', { name: 'Continue' }).click();
    await waitForStep(paymentInfoStep);
  }

  async function fillCreditCard(card: CreditCard) {
    await paymentInfoStep.locator('#CreditCardType').selectOption({ label: card.type });
    await paymentInfoStep.locator('#CardholderName').fill(card.cardholderName);
    await paymentInfoStep.locator('#CardNumber').fill(card.number);
    await paymentInfoStep.locator('#ExpireYear').selectOption(String(card.expiryYear));
    await paymentInfoStep.locator('#CardCode').fill(card.cardCode);
  }

  async function continueFromPaymentInfo() {
    await paymentInfoStep.getByRole('button', { name: 'Continue' }).click();
    await waitForStep(confirmOrderStep);
  }

  async function confirm() {
    await confirmOrderStep.getByRole('button', { name: 'Confirm' }).click();
    await page.waitForURL(/\/checkout\/completed/);
  }

  /** Goes through every checkout step, from the billing address to confirming the order. */
  async function completeCheckout(details: {
    billingAddress: BillingAddress;
    paymentMethod: PaymentMethod;
    creditCard: CreditCard;
  }) {
    await fillBillingAddress(details.billingAddress);
    await continueFromBilling();
    // The site also asks for a shipping address; keep the default (same as billing).
    await continueFromShippingAddress();
    await continueFromShippingMethod();

    await selectPaymentMethod(details.paymentMethod);
    await continueFromPaymentMethod();

    await fillCreditCard(details.creditCard);
    await continueFromPaymentInfo();

    await confirm();
  }

  return { completeCheckout };
}

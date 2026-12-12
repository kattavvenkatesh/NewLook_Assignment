import { expect, type Page } from '@playwright/test';

export type BillingAddress = {
  country: string;
  city: string;
  address1: string;
  zipPostalCode: string;
  phoneNumber: string;
  /** Pre-filled from the account; only set these to override. */
  firstName?: string;
  lastName?: string;
  email?: string;
};

export type PaymentMethod = 'Cash On Delivery (COD)' | 'Check / Money Order' | 'Credit Card' | 'Purchase Order';

export type CreditCard = {
  type?: 'Visa' | 'Master card' | 'Discover' | 'Amex';
  cardholderName: string;
  /** Spaces are allowed, e.g. "4111 1111 1111 1111". */
  number: string;
  /** 1–12. */
  expiryMonth?: number;
  expiryYear: number;
  cardCode: string;
};

/**
 * One-page checkout (/onepagecheckout). Each step is a section that opens after the previous
 * step's "Continue"; every `continue...` action waits for the next section to open.
 */
export function checkoutPage(page: Page) {
  const billingStep = page.locator('#opc-billing');
  const shippingAddressStep = page.locator('#opc-shipping');
  const shippingMethodStep = page.locator('#opc-shipping_method');
  const paymentMethodStep = page.locator('#opc-payment_method');
  const paymentInfoStep = page.locator('#opc-payment_info');
  const confirmOrderStep = page.locator('#opc-confirm_order');

  const billing = {
    addressSelect: billingStep.locator('#billing-address-select'),
    firstNameInput: billingStep.getByLabel('First name:'),
    lastNameInput: billingStep.getByLabel('Last name:'),
    emailInput: billingStep.getByLabel('Email:'),
    countrySelect: billingStep.getByLabel('Country:'),
    cityInput: billingStep.getByLabel('City:'),
    address1Input: billingStep.getByLabel('Address 1:'),
    zipPostalCodeInput: billingStep.getByLabel('Zip / postal code:'),
    phoneNumberInput: billingStep.getByLabel('Phone number:'),
    continueButton: billingStep.getByRole('button', { name: 'Continue' }),
  };

  const shippingAddress = {
    addressSelect: shippingAddressStep.locator('#shipping-address-select'),
    continueButton: shippingAddressStep.getByRole('button', { name: 'Continue' }),
  };

  const shippingMethod = {
    options: shippingMethodStep.getByRole('radio'),
    continueButton: shippingMethodStep.getByRole('button', { name: 'Continue' }),
  };

  const paymentMethod = {
    options: paymentMethodStep.getByRole('radio'),
    continueButton: paymentMethodStep.getByRole('button', { name: 'Continue' }),
  };

  const paymentInfo = {
    cardTypeSelect: paymentInfoStep.locator('#CreditCardType'),
    cardholderNameInput: paymentInfoStep.locator('#CardholderName'),
    cardNumberInput: paymentInfoStep.locator('#CardNumber'),
    expiryMonthSelect: paymentInfoStep.locator('#ExpireMonth'),
    expiryYearSelect: paymentInfoStep.locator('#ExpireYear'),
    cardCodeInput: paymentInfoStep.locator('#CardCode'),
    continueButton: paymentInfoStep.getByRole('button', { name: 'Continue' }),
  };

  const confirmOrder = {
    productRows: confirmOrderStep.locator('table.cart tbody tr'),
    orderTotal: confirmOrderStep.locator('.order-total'),
    confirmButton: confirmOrderStep.getByRole('button', { name: 'Confirm' }),
  };

  /** A step is open when it has the `active` class. */
  async function waitForStep(step: typeof billingStep) {
    await expect(step).toHaveClass(/\bactive\b/);
  }

  // Billing address

  async function fillBillingAddress(address: BillingAddress) {
    await waitForStep(billingStep);
    // Returning customers get an address picker; choose "New Address" to show the form.
    if (await billing.addressSelect.isVisible()) {
      await billing.addressSelect.selectOption({ label: 'New Address' });
    }
    if (address.firstName) await billing.firstNameInput.fill(address.firstName);
    if (address.lastName) await billing.lastNameInput.fill(address.lastName);
    if (address.email) await billing.emailInput.fill(address.email);
    await billing.countrySelect.selectOption({ label: address.country });
    await billing.cityInput.fill(address.city);
    await billing.address1Input.fill(address.address1);
    await billing.zipPostalCodeInput.fill(address.zipPostalCode);
    await billing.phoneNumberInput.fill(address.phoneNumber);
  }

  async function continueFromBilling() {
    await billing.continueButton.click();
    await waitForStep(shippingAddressStep);
  }

  // Shipping address (defaults to the billing address)

  async function continueFromShippingAddress() {
    await shippingAddress.continueButton.click();
    await waitForStep(shippingMethodStep);
  }

  // Shipping method

  async function selectShippingMethod(name: string) {
    await shippingMethodStep.getByLabel(name).check();
  }

  async function continueFromShippingMethod() {
    await shippingMethod.continueButton.click();
    await waitForStep(paymentMethodStep);
  }

  // Payment method

  async function selectPaymentMethod(method: PaymentMethod) {
    await paymentMethodStep.getByLabel(method).check();
  }

  async function continueFromPaymentMethod() {
    await paymentMethod.continueButton.click();
    await waitForStep(paymentInfoStep);
  }

  // Payment information

  async function fillCreditCard(card: CreditCard) {
    if (card.type) await paymentInfo.cardTypeSelect.selectOption({ label: card.type });
    await paymentInfo.cardholderNameInput.fill(card.cardholderName);
    await paymentInfo.cardNumberInput.fill(card.number);
    if (card.expiryMonth) {
      await paymentInfo.expiryMonthSelect.selectOption(String(card.expiryMonth));
    }
    await paymentInfo.expiryYearSelect.selectOption(String(card.expiryYear));
    await paymentInfo.cardCodeInput.fill(card.cardCode);
  }

  async function continueFromPaymentInfo() {
    await paymentInfo.continueButton.click();
    await waitForStep(confirmOrderStep);
  }

  // Confirm order

  function confirmProductRow(productName: string) {
    return confirmOrder.productRows.filter({ has: page.locator('a.product-name', { hasText: productName }) });
  }

  async function confirm() {
    await confirmOrder.confirmButton.click();
    await page.waitForURL(/\/checkout\/completed/);
  }

  return {
    billingStep,
    shippingAddressStep,
    shippingMethodStep,
    paymentMethodStep,
    paymentInfoStep,
    confirmOrderStep,
    billing,
    shippingAddress,
    shippingMethod,
    paymentMethod,
    paymentInfo,
    confirmOrder,
    fillBillingAddress,
    continueFromBilling,
    continueFromShippingAddress,
    selectShippingMethod,
    continueFromShippingMethod,
    selectPaymentMethod,
    continueFromPaymentMethod,
    fillCreditCard,
    continueFromPaymentInfo,
    confirmProductRow,
    confirm,
  };
}

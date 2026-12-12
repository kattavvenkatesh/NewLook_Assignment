import type { Page } from '@playwright/test';

export type NewCustomer = {
  gender?: 'Male' | 'Female';
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export function registerPage(page: Page) {
  const form = page.locator('.registration-page');

  const firstNameInput = form.getByLabel('First name:');
  const lastNameInput = form.getByLabel('Last name:');
  const emailInput = form.getByLabel('Email:');
  const passwordInput = form.getByLabel('Password:', { exact: true });
  const confirmPasswordInput = form.getByLabel('Confirm password:');
  const registerButton = form.getByRole('button', { name: 'Register' });

  /** Shown after a successful registration. */
  const resultMessage = page.locator('.registration-result-page .result');
  const continueButton = page.locator('.registration-result-page').getByRole('button', { name: 'Continue' });

  async function goto() {
    await page.goto('/register');
  }

  async function fillForm(customer: NewCustomer) {
    if (customer.gender) {
      await form.getByRole('radio', { name: customer.gender, exact: true }).check();
    }
    await firstNameInput.fill(customer.firstName);
    await lastNameInput.fill(customer.lastName);
    await emailInput.fill(customer.email);
    await passwordInput.fill(customer.password);
    await confirmPasswordInput.fill(customer.password);
  }

  async function submit() {
    await registerButton.click();
  }

  async function register(customer: NewCustomer) {
    await fillForm(customer);
    await submit();
  }

  async function continueAfterRegistration() {
    await continueButton.click();
  }

  return {
    firstNameInput,
    lastNameInput,
    emailInput,
    passwordInput,
    confirmPasswordInput,
    registerButton,
    resultMessage,
    continueButton,
    goto,
    fillForm,
    submit,
    register,
    continueAfterRegistration,
  };
}

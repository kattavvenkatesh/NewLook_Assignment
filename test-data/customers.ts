import type { NewCustomer } from '../pages/RegisterPage';

/** Returns a new customer with a unique email, so each test registers its own account. */
export function createNewCustomer(): NewCustomer {
  const uniqueId = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

  return {
    gender: 'Male',
    firstName: 'Test',
    lastName: 'User',
    email: `testuser.${uniqueId}@example.com`,
    password: 'Test@12345',
  };
}

export const registrationSuccessMessage = 'Your registration completed';

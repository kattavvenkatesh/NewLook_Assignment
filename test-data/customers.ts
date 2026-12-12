import type { NewCustomer } from '../pages/RegisterPage';
import { randomString } from '../utils/random';

/** Returns a new customer with random names and a unique email, so each test registers its own account. */
export function createNewCustomer(): NewCustomer {
  const firstName = randomString(8);
  const lastName = randomString(10);

  return {
    gender: 'Male',
    firstName: firstName,
    lastName: lastName,
    email: `${firstName}.${lastName}.${Date.now()}@example.com`.toLowerCase(),
    password: 'Test@12345',
  };
}

export const registrationSuccessMessage = 'Your registration completed';

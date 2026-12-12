/** Returns a random string of letters, starting with a capital, e.g. "Kqzrmet". */
export function randomString(length: number): string {
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += letters[Math.floor(Math.random() * letters.length)];
  }
  return result.charAt(0).toUpperCase() + result.slice(1);
}

/** Returns a random whole number from min to max (both included). */
export function randomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

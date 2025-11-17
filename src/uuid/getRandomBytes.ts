/**
 * Generates an array of cryptographically secure random bytes.
 * @param length - Length of the generated array (in bytes)
 * @returns Array with random bytes (0-255)
 */
export function getRandomBytes(length: number): Uint8Array {
  // Validate input parameters
  if (length <= 0 || !Number.isInteger(length)) {
    throw new Error('Length must be a positive integer.');
  }

  // Create a new array to fill with random values
  const array = new Uint8Array(length);

  // Fill the array with cryptographically secure random values
  crypto.getRandomValues(array);

  return array;
}

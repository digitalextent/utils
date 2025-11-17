/**
 * Generates a cryptographically secure random integer in the specified range [min, max].
 * @param min - The lower bound of the range (inclusive)
 * @param max - The upper bound of the range (inclusive)
 * @returns A random integer in the specified range
 */
export function getRandomInt(min: number, max: number): number {
  if (!Number.isInteger(min) || !Number.isInteger(max) || min > max) {
    throw new Error('Min and max must be integers, and min must be less than max.');
  }

  // Calculate the range
  const range = max - min + 1;

  // The maximum integer that is a multiple of the range to avoid bias
  const maxValidValue = Math.floor(0x100000000 / range) * range;
  let randomValue: number;

  do {
    // Generate 4 random bytes (32 bits)
    const randomArray = new Uint32Array(1);
    crypto.getRandomValues(randomArray);
    randomValue = randomArray[0];
  } while (randomValue >= maxValidValue);

  return min + (randomValue % range);
}

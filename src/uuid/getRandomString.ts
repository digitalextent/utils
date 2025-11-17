import { getRandomBytes } from './getRandomBytes';

/**
 * Generates a cryptographically secure random string of the given length.
 * @param length - Length of the generated string (in bytes).
 *                 For visual string, usually need length 1.5-2 times greater than the desired number of characters.
 * @param encoding - Encoding for the output string (default 'base64url')
 * @returns Random string in the specified encoding
 */
export function getRandomString(
  length: number,
  encoding: 'base64' | 'base64url' | 'hex' = 'base64url'
): string {
  const bytes = getRandomBytes(length);

  // Convert bytes to string depending on the required encoding
  const byteString = String.fromCharCode(...bytes);

  switch (encoding) {
    case 'base64':
      return btoa(byteString).slice(0, length);

    case 'base64url':
      // Base64url replaces '+' with '-', '/' with '_' and removes padding '='
      return btoa(byteString)
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=/g, '')
        .slice(0, length);

    case 'hex':
      // Convert each byte to hexadecimal representation
      return Array.from(bytes)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .slice(0, length);

    default:
      throw new Error(`Unknown encoding: ${encoding as string}`);
  }
}

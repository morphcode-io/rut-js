export { clean } from './clean.js';
export { validate } from './validate.js';
export { format, formatSafe } from './format.js';
export { getCheckDigit } from './getCheckDigit.js';
export { InvalidRUTError, EmptyRUTError } from './errors.js';
export type { RUT, FormatOptions, ParsedRUT } from './types.js';

import { clean } from './clean.js';
import { validate } from './validate.js';
import { format } from './format.js';
import type { ParsedRUT } from './types.js';

/**
 * Parses a RUT string into its components.
 * The input RUT is first validated and cleaned. If the RUT is valid, it returns an object containing the body, check digit, and formatted version of the RUT. If the RUT is invalid, it returns null.
 * Example usage:
 * ```typescript
 * const parsed = parse('12.345.678-5');
 * if (parsed) {
 *   console.log(parsed.body); // '12345678'
 *   console.log(parsed.checkDigit); // '5'
 *   console.log(parsed.formatted); // '12.345.678-5'
 * } else {
 *   console.log('Invalid RUT');
 * }
 * ```
 * @param rut 
 * @returns 
 */
export function parse(rut: string): ParsedRUT | null {
  if (!validate(rut)) return null;
  const cleaned = clean(rut);
  return {
    body: cleaned.slice(0, -1),
    checkDigit: cleaned.slice(-1),
    formatted: format(rut),
  };
}

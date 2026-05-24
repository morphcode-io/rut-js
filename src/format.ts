import { clean } from './clean.js';
import { InvalidRUTError } from './errors.js';
import type { FormatOptions } from './types.js';
import { validate } from './validate.js';

/**
 * Formats a RUT string with optional dots and hyphen.
 * The input RUT is first cleaned to remove any non-alphanumeric characters. The function then checks if the cleaned RUT has at least 2 characters (body and check digit). If the cleaned RUT is valid, it formats the body with dots every three digits and appends the check digit with a hyphen. If the cleaned RUT is invalid, it throws an InvalidRUTError.
 * Example usage:
 * ```typescript
 * console.log(format('12345678-5')); // '12.345.678-5'
 * console.log(format('123456785', { dots: false })); // '12345678-5'
 * ```
 * @param rut
 * @param options
 * @returns
 */
export function format(rut: string, options: FormatOptions = {}): string {
  const { dots = true } = options;

  const cleaned = clean(rut);

  if (cleaned.length < 2) throw new InvalidRUTError(rut);
  const body = cleaned.slice(0, -1);
  const dv = cleaned.slice(-1);

  if (!dots) return `${body}-${dv}`;

  const withDots = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${withDots}-${dv}`;
}

/**
 * Safely formats a RUT string with optional dots and hyphen, returning null if the RUT is invalid.
 * This function wraps the `format` function in a try-catch block. If the `format` function throws an error (e.g., due to an invalid RUT), this function catches the error and returns null instead. This allows you to attempt to format a RUT without having to handle exceptions, and simply check for a null return value to determine if the formatting was successful.
 * Example usage:
 * ```typescript
 * console.log(formatSafe('12345678-5')); // '12.345.678-5'
 * console.log(formatSafe('invalid-rut')); // null
 * ```
 * @param rut 
 * @param options 
 * @returns 
 */
export function formatSafe(rut: string, options?: FormatOptions): string | null {
  try {
    return format(rut, options);
  } catch {
    return null;
  }
}

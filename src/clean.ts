/**
 * Cleans a RUT string by removing any non-alphanumeric characters and converting it to uppercase.
 * The function takes an input of any type and checks if it is a string. If the input is not a string, it returns an empty string. If the input is a string, it uses a regular expression to remove any leading zeros and any characters that are not digits or the letter 'K' (case-insensitive). Finally, it converts the cleaned string to uppercase and returns it.
 * Example usage:
 * ```typescript
 * console.log(clean('  12.345.678-k ')); // '12345678K'
 * console.log(clean(12345678)); // ''
 * console.log(clean(null)); // ''
 * ```
 * @param rut 
 * @returns 
 */
export function clean(rut: unknown): string {
  if (typeof rut !== 'string') return '';
  return rut.replace(/^0+|[^0-9kK]/g, '').toUpperCase();
}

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

export function parse(rut: string): ParsedRUT | null {
  if (!validate(rut)) return null;
  const cleaned = clean(rut);
  return {
    body: cleaned.slice(0, -1),
    checkDigit: cleaned.slice(-1),
    formatted: format(rut),
  };
}

import { clean } from './clean.js';
import { EmptyRUTError, InvalidRUTError } from './errors.js';
import { computeCheckDigit } from './utils.js';

export function getCheckDigit(rut: string): string {
  if (/[^0-9.]/.test(rut)) throw new InvalidRUTError(rut);
  const cleaned = clean(rut);

  if (!cleaned) throw new EmptyRUTError();
  if (cleaned.split('').some((c) => isNaN(Number(c)))) throw new InvalidRUTError(rut);
  
  return computeCheckDigit(cleaned);
}

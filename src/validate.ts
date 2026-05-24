import { clean } from './clean.js';
import { computeCheckDigit } from './utils.js';

export function validate(rut: unknown): boolean {
  if (typeof rut !== 'string' || /^0+/.test(rut)) return false;
  if (!/^0*(\d{1,3}(\.?\d{3})*)-?([\dkK])$/.test(rut)) return false;
  const cleaned = clean(rut);
  if (cleaned.length < 2) return false;
  const body = cleaned.slice(0, -1);
  const dv = cleaned.slice(-1).toUpperCase();

  return computeCheckDigit(body) === dv;
}

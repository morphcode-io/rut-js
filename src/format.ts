import { clean } from './clean.js';
import { InvalidRUTError } from './errors.js';
import type { FormatOptions } from './types.js';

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

export function formatSafe(rut: string, options?: FormatOptions): string | null {
  try {
    return format(rut, options);
  } catch {
    return null;
  }
}

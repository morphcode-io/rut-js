export function clean(rut: unknown): string {
  if (typeof rut !== 'string') return '';
  return rut.replace(/^0+|[^0-9kK]/g, '').toUpperCase();
}

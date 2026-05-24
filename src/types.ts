// Branded type: garantiza que solo pases RUTs ya validados
export type RUT = string & { readonly __brand: 'RUT' };

export interface FormatOptions {
  dots?: boolean; // default: true → "12.345.678-9"
  uppercase?: boolean; // default: true → dígito K mayúscula
}

export interface ParsedRUT {
  body: string; // "12345678"
  checkDigit: string; // "9" | "K"
  formatted: string; // "12.345.678-9"
}

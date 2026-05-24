export type RUT = string & { readonly __brand: 'RUT' };

export interface FormatOptions {
  dots?: boolean;
  uppercase?: boolean;
}

export interface ParsedRUT {
  body: string;
  checkDigit: string;
  formatted: string;
}

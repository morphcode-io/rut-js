export class InvalidRUTError extends Error {
  constructor(input: unknown) {
    super(`"${String(input)}" no es un RUT válido`);
    this.name = 'InvalidRUTError';
  }
}

export class EmptyRUTError extends Error {
  constructor() {
    super('El RUT no puede estar vacío');
    this.name = 'EmptyRUTError';
  }
}

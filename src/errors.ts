export class InvalidRUTError extends Error {
  constructor(input: unknown) {
    super(`"${String(input)}" its not a valid RUT`);
    this.name = 'InvalidRUTError';
  }
}

export class EmptyRUTError extends Error {
  constructor() {
    super('The RUT cannot be empty');
    this.name = 'EmptyRUTError';
  }
}

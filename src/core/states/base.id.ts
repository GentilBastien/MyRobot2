export type BaseId<Token extends string> = Readonly<string> & {
  readonly __brand: Token;
};

export function createId<ID extends BaseId<string>>(value: string): ID {
  if (!value.trim()) {
    throw new Error('ID cannot be empty.');
  }

  return value as ID;
}

export function generateId<ID extends BaseId<string>>(): ID {
  return createId<ID>(crypto.randomUUID());
}

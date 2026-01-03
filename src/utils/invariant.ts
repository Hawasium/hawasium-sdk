import { HawasiumInvariantError } from '../errors/index.js';

export function invariant(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new HawasiumInvariantError(message);
  }
}

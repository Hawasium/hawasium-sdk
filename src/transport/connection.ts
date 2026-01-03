import type { Connection } from '@solana/web3.js';

import { HawasiumInvalidArgumentError } from '../errors/index.js';

export type SolanaConnection = Connection;

export function assertSolanaConnection(value: unknown): asserts value is Connection {
  const candidate = value as Partial<Connection> | null;
  const hasMethods =
    !!candidate &&
    typeof candidate.getLatestBlockhash === 'function' &&
    typeof candidate.getSlot === 'function';

  if (!hasMethods) {
    throw new HawasiumInvalidArgumentError('Invalid Solana Connection provided.');
  }
}

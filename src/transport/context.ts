import type { Commitment, Connection } from '@solana/web3.js';

import { HawasiumConfigurationError } from '../errors/index.js';
import { assertSolanaConnection } from './connection.js';

export interface HawasiumContext {
  readonly connection: Connection;
  readonly commitment?: Commitment;
}

export interface CreateContextArgs {
  readonly connection: Connection;
  readonly commitment?: Commitment;
}

export function createContext(args: CreateContextArgs): HawasiumContext {
  if (!args || typeof args !== 'object') {
    throw new HawasiumConfigurationError('Context args are required.');
  }

  assertSolanaConnection(args.connection);

  const ctx: HawasiumContext = {
    connection: args.connection,
  };

  if (args.commitment !== undefined) {
    return {
      ...ctx,
      commitment: args.commitment,
    };
  }

  return ctx;
}

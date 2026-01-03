import type { HawasiumContext } from '../transport/context.js';
import type { ExecutionSurface } from './types.js';

export interface ExecutionDescribeArgs {
  readonly finality?: ExecutionSurface['finality'];
}

export interface ExecutionPrimitive {
  /**
   * Describes execution as an infrastructure surface.
   *
   * Rules (enforced by design intent, not by runtime):
   * - No instruction builders
   * - No program calls
   * - No on-chain writes
   */
  describe(ctx: HawasiumContext, args?: ExecutionDescribeArgs): Promise<ExecutionSurface>;
}

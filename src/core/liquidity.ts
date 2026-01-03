import type { HawasiumContext } from '../transport/context.js';
import type { LiquiditySurface } from './types.js';

export interface LiquidityDescribeArgs {
  /**
   * Integrations can optionally scope the description (e.g. a venue, a market, a policy).
   * This SDK does not interpret or enforce the meaning of these strings.
   */
  readonly scope?: readonly string[];
}

export interface LiquidityPrimitive {
  /**
   * Describes liquidity access as an infrastructure surface.
   *
   * Rules:
   * - No AMM logic
   * - No swap math
   * - No pricing assumptions
   */
  describe(ctx: HawasiumContext, args?: LiquidityDescribeArgs): Promise<LiquiditySurface>;
}

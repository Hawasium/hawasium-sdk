import type { HawasiumContext } from '../transport/context.js';
import type { YieldSurface } from './types.js';

export interface YieldDescribeArgs {
  /**
   * Optional scoping labels for downstream integrations.
   *
   * This SDK intentionally does not encode economics.
   */
  readonly scope?: readonly string[];
}

export interface YieldPrimitive {
  /**
   * Describes yield as an emergent infrastructure property.
   *
   * Rules:
   * - No APR
   * - No numbers
   * - No incentives
   * - No promises
   */
  describe(ctx: HawasiumContext, args?: YieldDescribeArgs): Promise<YieldSurface>;
}

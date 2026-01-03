export type Finality = 'processed' | 'confirmed' | 'finalized';

export type PrimitiveId = string;

export interface PrimitiveMetadata {
  readonly id: PrimitiveId;
  readonly name: string;
  readonly description: string;
}

export type SurfaceKind = 'execution' | 'liquidity' | 'yield';

export interface SurfaceDescriptor {
  readonly kind: SurfaceKind;
  readonly metadata: PrimitiveMetadata;
  readonly assumptions: readonly string[];
  readonly nonGoals: readonly string[];
}

export interface ExecutionSurface extends SurfaceDescriptor {
  readonly kind: 'execution';
  readonly finality: Finality;
  readonly constraints: {
    readonly deterministicOnly: true;
    readonly instructionBuilders: false;
    readonly onChainWrites: false;
  };
}

export interface LiquiditySurface extends SurfaceDescriptor {
  readonly kind: 'liquidity';
  readonly constraints: {
    readonly deterministicOnly: true;
    readonly ammLogic: false;
    readonly pricingAssumptions: false;
  };
}

export interface YieldSurface extends SurfaceDescriptor {
  readonly kind: 'yield';
  readonly constraints: {
    readonly deterministicOnly: true;
    readonly aprOrNumbers: false;
    readonly incentivesOrPromises: false;
  };
}

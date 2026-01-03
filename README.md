# hawasium-sdk

Hawasium SDK is a production-intent, infrastructure-first TypeScript SDK that models **Solana execution** and **liquidity access** as foundational primitives, and treats **yield** as an emergent property described through explicit, auditable abstractions.

This repository is intentionally **non-consumer** and **non-UI**. It is designed for protocol teams and infrastructure engineers who need stable interface contracts and strong typing for long-term composability.

## Positioning (for technical stakeholders)

Hawasium SDK is built to reduce long-term integration and review cost by keeping the surface area small, deterministic, and explicit.

It is not a product wrapper or a growth SDK. It is an infrastructure contract layer intended to remain stable as downstream protocols evolve.

## Who this is for

- Protocol engineers integrating Solana infrastructure components
- Infrastructure teams standardizing execution/liquidity abstractions across services
- Security auditors reviewing integration boundaries and failure modes

## Design constraints (strict)

- Production-grade only
- No mock data
- No hardcoded program IDs
- No instruction builders
- No program calls
- No wallet instantiation, signing, custody, or key management
- No testnet utilities (no faucet logic)
- No economic logic (no pricing, no swap math, no APR, no incentives)

## What this SDK is

- An interface-oriented toolkit for describing execution, liquidity, and yield surfaces
- A minimal, explicit public API with deterministic behavior
- A transport layer that accepts externally provided Solana `Connection` objects

## What this SDK is NOT

- Not a wallet SDK (no key management, no signing, no wallet auto-connect)
- Not an instruction builder (no program calls, no CPI helpers, no hardcoded program IDs)
- Not an AMM / swap library (no pricing, no swap math, no routing assumptions)
- Not a yield product (no APR, no incentives, no performance promises)
- Not a testnet toolkit (no faucet logic)

## Installation

```bash
npm install hawasium-sdk
```

## Runtime requirements

- Node.js >= 18
- ESM-first package with CJS compatibility output

## Conceptual usage (interfaces only)

Hawasium SDK does not perform on-chain writes and does not instantiate wallets. You provide the Solana connection and your own adapters.

```ts
import { Connection } from '@solana/web3.js';
import {
	createContext,
	type ExecutionPrimitive,
	type LiquidityPrimitive,
	type YieldPrimitive,
} from 'hawasium-sdk';

const connection = new Connection(process.env.SOLANA_RPC_URL!, 'confirmed');
const ctx = createContext({ connection });

// Implement these interfaces in your integration layer.
declare const execution: ExecutionPrimitive;
declare const liquidity: LiquidityPrimitive;
declare const yieldPrimitive: YieldPrimitive;

await execution.describe(ctx);
await liquidity.describe(ctx);
await yieldPrimitive.describe(ctx);
```

## Why this architecture (investor lens)

From an infrastructure perspective, composability is primarily constrained by:

- **Interface stability** (small surface area, strong typing, SemVer discipline)
- **Auditability** (explicit boundaries, typed errors, deterministic behavior)
- **Non-custodial posture** (no keys, no signing, no hidden state)

Hawasium SDK focuses on these properties rather than embedding protocol-specific logic, so integrations can evolve without the SDK accumulating implicit assumptions.

## Public API (minimal surface)

Core primitives (interfaces):

- `ExecutionPrimitive` (execution surface description)
- `LiquidityPrimitive` (liquidity surface description)
- `YieldPrimitive` (yield surface description)

Core types:

- `ExecutionSurface`, `LiquiditySurface`, `YieldSurface`
- `SurfaceDescriptor`, `PrimitiveMetadata`

Transport:

- `createContext({ connection, commitment? })`

Errors and utilities:

- `HawasiumError` (base error) and specific subclasses
- `invariant(condition, message)`

## Error model

The SDK uses typed errors with stable error codes. There are no silent fallbacks.

- `HawasiumConfigurationError`: invalid SDK configuration or missing required context
- `HawasiumInvalidArgumentError`: invalid argument at a boundary
- `HawasiumTransportError`: transport-level failures (when used by adapters)
- `HawasiumInvariantError`: invariant violations

Integrations should treat errors as deterministic signals and decide how to handle retries, backoff, or circuit breaking outside the SDK.

## Determinism and side effects

This SDK aims to be deterministic by construction:

- No hidden state
- No global mutations
- Explicit context passing
- Interface-only primitives (adapters live in integration code)

## Documentation index

- Architecture: [docs/architecture.md](docs/architecture.md)
- Execution: [docs/execution.md](docs/execution.md)
- Liquidity: [docs/liquidity.md](docs/liquidity.md)
- Yield: [docs/yield.md](docs/yield.md)
- Security: [docs/security.md](docs/security.md)
- Audit checklist: [docs/audit-checklist.md](docs/audit-checklist.md)
- Versioning policy: [docs/versioning.md](docs/versioning.md)

## Versioning

This SDK follows semantic versioning with a stability-first posture. See [docs/versioning.md](docs/versioning.md).

## Security posture

- Non-custodial: this SDK never handles private keys
- Deterministic: no hidden state and no silent fallbacks
- Explicit boundaries: integrations own RPC reliability, key management, and on-chain effects

See [docs/security.md](docs/security.md) and [docs/audit-checklist.md](docs/audit-checklist.md).

## Audit readiness

The SDK is intentionally structured to make review straightforward:

- No custody of keys and no signing
- No on-chain writes
- No embedded economic logic
- Explicit transport boundary (externally provided Solana connection)
- Typed error model and invariant checks

Use the checklist in [docs/audit-checklist.md](docs/audit-checklist.md) as the baseline for internal review and third-party audits.

## Testing strategy

- Unit tests cover invariants and pure utilities
- No RPC calls in tests
- No blockchain integration tests
- Deterministic outcomes
 

## License

MIT. See [LICENSE](LICENSE).


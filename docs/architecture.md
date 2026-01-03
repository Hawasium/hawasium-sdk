# Architecture

Hawasium SDK is an infrastructure SDK that provides **interface-only primitives** for describing Solana execution and liquidity surfaces, and a conceptual surface for yield.

The SDK is designed for protocol engineers who need auditable boundaries. It does not ship instruction builders, program integrations, pricing logic, or any form of wallet management.

## Scope

- **Execution**: deterministic abstraction for describing execution constraints and assumptions
- **Liquidity**: infrastructure abstraction for describing liquidity access constraints and assumptions
- **Yield**: descriptive-only surface for expressing how yield may emerge from infrastructure surfaces

## Non-goals

- On-chain writes
- Program invocations or builders
- AMM logic, pricing, or routing
- Wallet management, signing, custody
- Testnet utilities (faucets)

## Determinism and side effects

The SDK itself aims to be deterministic:

- No global state
- No implicit singletons
- Explicit context passing
- Errors are explicit and typed

## Transport

The transport layer accepts externally provided Solana `Connection` instances. The SDK does not create wallets and does not manage keys.

## Public API

The public API is intentionally small and explicit. The primary exported entities are:

- Context creation (`createContext`)
- Core interfaces (`ExecutionPrimitive`, `LiquidityPrimitive`, `YieldPrimitive`)
- Strongly typed surfaces (`ExecutionSurface`, `LiquiditySurface`, `YieldSurface`)
- Typed errors

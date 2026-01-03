# Execution

The execution module models Solana execution throughput and finality as an infrastructure surface.

## Principles

- Deterministic behavior
- Interface-only primitives
- No instruction builders
- No program calls
- No on-chain writes

## Integration responsibility

Downstream integrations are responsible for:

- Choosing RPC providers
- Handling RPC reliability and performance
- Implementing any runtime observation of execution

The SDK only defines the surface description contract.

# Security

This SDK is designed to be non-custodial and deterministic.

## Security posture

- No private key handling
- No wallet instantiation
- No signing
- No on-chain writes
- No silent fallbacks

## Explicit non-goals

- Wallet security guarantees
- RPC reliability guarantees
- Yield guarantees
- Economic safety assumptions

## Integration responsibilities

Integrators are responsible for:

- Key custody and signing
- RPC provider selection and monitoring
- Rate limiting and retries
- Any on-chain effects

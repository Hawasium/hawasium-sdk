# Liquidity

The liquidity module models liquidity access and persistence as an infrastructure surface.

## Principles

- No AMM logic
- No swap math
- No pricing assumptions
- No venue-specific policy embedded in the SDK

## Integration responsibility

Integrations supply their own definitions of "liquidity" based on their venue or protocol context, and expose an auditable description of constraints and assumptions.

# Audit Checklist

This checklist is intended to support review by protocol teams and professional auditors.

## 1. Architecture & scope

- [ ] SDK has no custody of keys
- [ ] SDK never instantiates wallets
- [ ] SDK performs no on-chain writes
- [ ] SDK contains no economic logic (no pricing, no swap math, no incentive math)
- [ ] SDK has no implicit trust assumptions (explicit responsibilities are documented)

## 2. Dependency review

- [ ] Dependency footprint is minimal
- [ ] Each dependency is justified and used
- [ ] No deprecated or unmaintained packages
- [ ] Lockfile is present and consistent with `package.json`

## 3. Determinism & side effects

- [ ] No hidden state (no singletons, no global caches)
- [ ] No global mutations
- [ ] Pure functions where possible
- [ ] Explicit context passing for transport state

## 4. Error handling

- [ ] All failure paths are explicit
- [ ] No silent error swallowing
- [ ] Typed error classes with stable codes
- [ ] Clear error boundaries between transport and primitives

## 5. Input validation

- [ ] Invariants enforced at boundaries
- [ ] Defensive checks on externally supplied inputs (e.g. connection object)
- [ ] Clear, deterministic failure semantics

## 6. Security non-goals (explicit)

- [ ] No wallet security guarantees
- [ ] No RPC reliability guarantees
- [ ] No yield guarantees
- [ ] No economic safety assumptions

## 7. Documentation completeness

- [ ] Architecture documented
- [ ] Security assumptions documented
- [ ] Versioning policy documented
- [ ] Integration responsibilities documented

## 8. Release readiness

- [ ] `CHANGELOG.md` maintained
- [ ] Version tagged
- [ ] No debug code
- [ ] No TODOs in production paths

## Testing strategy

- [ ] Unit tests cover invariants and pure utilities
- [ ] No RPC calls in tests
- [ ] No blockchain integration tests
- [ ] Deterministic test outcomes

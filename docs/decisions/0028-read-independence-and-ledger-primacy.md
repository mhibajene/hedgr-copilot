# ADR 0028 — Read independence and ledger primacy

**Status:** Accepted
**Date:** 2026-12-04
**Accepted:** 2026-12-04. Founder acceptance receipt SHA-256 `9aeeed60a09b8a65884310511d9ed9296214130951dc969bb8688294e71562fa`.
**Decision ID:** Internal **D-153** ↔ ADR **0028** (`docs/ops/HEDGR_STATUS.md` **§485**)
**Decision Type:** Architecture
**Strategic Horizon:** Short-term (MVP), with continuing relevance for Stability Engine reads
**Visibility:** Public. The Founder confirmed public export of this ADR with ARCH-GUARD-001 PR A.
**Owners:** Hedgr Core
**Ticket of record:** ARCH-GUARD-001
**Reversibility:** Governed revert or superseding ADR, with a compatible RAP and fresh fetched-main strict proof.

## Context

Stability Engine reads interpret enumerated financial facts within the user-selected allocation envelope. Their output must remain reproducible as the system acquires new sources. The ledger remains the authority for displayed financial state. Existing projections and advisory reads retain their own semantics under ADRs 0010, 0013, 0014, 0015 and 0027.

## Decision

1. **Read independence.** Stability Engine reads are pure functions of enumerated, versioned financial facts. Code under `apps/frontend/lib/engine/**` has no import path to provider, adapter, payment, deposit, rate-feed, route or server code, distributor or holding-provider identity, or commercial data. G1 enforces the import boundary. Each new or version-bumped read carries its engine version, `asOf` and provenance for every input so the read can be reproduced and verified.
2. **Bounded facts and ownership.** The Stability Engine owns `Money`, `Fact`, the closed `FactSource` set and `FACT_SCHEMA_VERSION`. Field and source-set changes are methodology changes. The engine ticket that changes them bumps the version and requires its own governed activation.
3. **Ledger primacy.** The ledger is the sole source of financial state shown to the user. Provider and holding balances are inputs reconciled into the ledger. Displays and engine reads have no direct provider-balance input. Allocation projections remain informational under ADR 0013.
4. **Currency-tagged amounts.** Each amount in new shared code is a `Money` value with integer minor units and a currency code. Shared types support an open set of currencies. Conversions are explicit facts with a rate, source and observation time.
5. **Future ledger direction.** A future ledger generalisation targets N currencies directly. A migration, schema change or build requires separately authorised scope.
6. **Compatibility.** Existing engine reads, `Tx`, `TxUpdate`, `LEDGER_SCHEMA_VERSION`, `BalanceProjection` and slice-specific currency literal unions are preserved. The shared types apply to new code.
7. **Recorded flag.** `EngineState.yieldCapPct` is an illustrative posture target whose yield dimension merits a later Founder decision because yield is outside MVP scope. This record leaves the field, its behaviour and the existing pins intact.
8. **Scope.** Provider integrations, custody, holding adapters, rails, chains, FX execution, multi-tenant surfaces and yield logic stay outside this decision. ADRs 0011, 0013, 0014, 0015 and 0027 continue to govern.

## Rationale and trade-offs

An import allowlist bounds the Engine's dependencies, while currency and provenance types give new readers a common input contract. The type module lives outside roots protected by historical pins. The versioning and provenance duty applies when a read is introduced or version-bumped, which allows current reads to retain their evidence contracts. The import guard and schema contract have separate acceptance tests under ARCH-GUARD-001.

## Assumptions and consequences

Facts carry source and observation metadata at the point they are supplied to a new or version-bumped read. Future changes to the source set or input contract require a version change under the engine ticket. This ADR preserves the allocation envelope and advisory scope. Binding acceptance and export require the Founder's own words. PR B requires separate activation effectivity and its own gates.

## Related decisions

ADRs 0010, 0011, 0013, 0014, 0015 and 0027. STATUS §485, §6f.49 and §7 / §7a govern the bounded ticket.

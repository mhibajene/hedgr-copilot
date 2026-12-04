# Sprint 2 ADR Index

## Purpose

This index lists the architecture decisions that govern Sprint 2 of Hedgr's Stability Engine Foundation.

Sprint 2 is read-only, posture-first, and non-executing. These ADRs exist to ensure implementation remains aligned with Hedgr's Stability-Engine-led roadmap, trust-first UX doctrine, and ledger-first architecture.

**Interpretation (index scope).** This index organizes Sprint 2 doctrinal context for readers and sequencing reference within that sprint. It does not, by itself, authorize Sprint 3 continuation, Sprint 3 ticket ordering, or any implementation work.

**Traceability — post-foundation boundary readiness (MC-S3-001).** The canonical transition-readiness taxonomy, classification-not-authorization rule, and inherited Phase 4/5 inventory framing live in `docs/ops/HEDGR_STATUS.md` **§6b**. That section does not authorize work; **`HEDGR_STATUS.md` §7** names approved implementation tickets.

**Traceability — governance continuity (MC-S3-002).** Sprint and transition **ticket sequencing** and the **approved next** implementation ticket are authoritative only in **`HEDGR_STATUS.md` §7** (brief in **§7a** when active). **§6b** remains classification and scrutiny input, not authorization—do not treat inventory rows or disposition labels as approval.

**Traceability — ADR 0016 acceptance (MC-S3-003).** ADR **0016** is **Accepted** as a boundary reference for constrained retail presentation during the read-only engine phase; **`HEDGR_STATUS.md` §7** / **§7a** still govern any **implementation** ticket. Acceptance is **not** a substitute for **§7**-named scoped work.

**Traceability — shipped-trust regression contract (MC-S3-004).** The Vitest lock for **`ENGINE_NOTICE_COPY`** and **`getMockEngineState`** notice wiring is recorded in **`HEDGR_STATUS.md` §35** and **ADR 0021**; it is **test-only** and does **not** add engine states or widen execution posture. Sequencing remains **§7** / **§7a** only.

**Traceability — Warmth Layer v1 presentation refinement (MC-S3-005).** First **§7**-authorized **presentation-only** Warmth pass on shipped Stability Engine trust surfaces is recorded in **`HEDGR_STATUS.md` §36** and **ADR 0022**; it does **not** change read-only engine authority, allocation-as-informational posture, or ADR **0017** seam boundaries. Sequencing remains **§7** / **§7a** only.

**Traceability — regression resistance tranche 3 (MC-S3-007).** Test-only Vitest copy contracts for protective guidance and stability explainer presentation modules are recorded in **`HEDGR_STATUS.md` §38** and **§6** (`MC-S3-007`); **no** ticket-intent repo ADR; **not** Warmth v2 or presentation-track expansion. Sequencing remains **§7** / **§7a** only.

**Traceability — regression resistance tranche 4 (MC-S3-008).** Test-only Vitest copy contract for **`stability-review-snapshot-copy`** is recorded in **`HEDGR_STATUS.md` §39** and **§6** (`MC-S3-008`); **no** ticket-intent repo ADR; **not** Warmth v2 or presentation-track expansion. Sequencing remains **§7** / **§7a** only.

**Transition Readiness closeout records (ADR 0018–0022).** Repo-native **closeout notes** for **`MC-S3-001`**–**`MC-S3-005`** mirror completed governance, test, or presentation scoped work; they **do not** name the next ticket or supersede **`HEDGR_STATUS.md` §7**. See **`0018-mc-s3-001-post-foundation-boundary-readiness-documented.md`**, **`0019-mc-s3-002-governance-continuity-and-handoff-traceability-documented.md`**, **`0020-mc-s3-003-adr-0016-accepted-and-authority-surfaces-reconciled.md`**, **`0021-mc-s3-004-regression-resistance-for-shipped-trust-surfaces.md`**, **`0022-mc-s3-005-warmth-layer-v1-constrained-presentation-refinement-closeout.md`**.

---

## Sprint 2 Doctrine Summary

- Stability Engine is the system center
- Sprint 2 engine surfaces are read-only
- Allocation bands are informational, not accounting
- Ledger remains canonical
- UX must communicate posture calmly and truthfully
- No execution semantics should enter Sprint 2

---

## Governing ADRs

### ADR 0016 — Warmth Layer as a doctrine-constrained retail refinement track during the read-only Stability Engine phase
**Meta:** Accepted · UX/Trust · Short-term (MVP / immediate sprint) · Internal

**Why it matters**  
Frames the **Warmth Layer** as a *doctrinal reference* for how retail presentation (layout, typography, microcopy, discoverability) may be refined while the Stability Engine remains read-only—without reframing product truth. **Accepted:** this decision is institutionally binding for *scope and red lines* on warmth work; it is **not** a substitute for **`HEDGR_STATUS.md` §7** naming an implementation ticket.

**Notes**  
Constrained UI warmth work may proceed only when **§7** / **§7a** authorize a scoped ticket and the work stays presentation-only: no execution semantics, no allocation-as-accounting, no engine or Copilot authority widening (see **Constrains** / **Prevents** below).

**Constrains**
- intended scope of presentation and trust-legibility work that might run alongside the read-only engine phase when ops posture and accepted ADRs align
- doctrine review for constrained surfaces called out in the ADR (e.g. Action Strip, Activity, onboarding warmth, context/review), if and when that ADR is accepted or reflected in ops authority

**Prevents**
- execution semantics and hidden fund movement
- allocation as accounting truth and ledger duplication
- APY-led framing and gamified stability language
- engine authority beyond current phase posture

**File**  
`docs/decisions/0016-warmth-layer-doctrine-constrained-retail-refinement-track.md`

---

### ADR 0015 — Stability Engine Is the System Center
**Why it matters**  
Defines the Stability Engine as Hedgr's product core and re-centers roadmap, backlog, and architecture around it.

**Constrains**
- Sprint 2 planning
- ticket sequencing
- UX role
- Copilot role
- release framing

**Prevents**
- wallet-first drift
- feature-led sequencing
- Copilot overreach
- APY-led framing

**File**  
`docs/decisions/0015-stability-engine-is-the-system-center.md`

---

### ADR 0014 — Stability Engine Is Read-Only in Sprint 2
**Why it matters**  
Defines the read-only architectural boundary for Sprint 2 engine work.

**Constrains**
- `EngineState` contract
- mock provider
- simulator behavior
- UI responsibilities

**Prevents**
- execution leakage
- premature backend coupling
- treasury instruction semantics in frontend state
- routing/mutation creep

**File**  
`docs/decisions/0014-stability-engine-read-only-in-sprint-2.md`

---

### ADR 0013 — Allocation Bands Are Informational, Not Accounting
**Why it matters**  
Protects against using engine posture and allocation bands as accounting truth.

**Constrains**
- allocation band UI
- `EngineState` semantics
- explanatory copy
- dashboard interpretation

**Prevents**
- shadow accounting
- ledger duplication
- misleading "funds already moved" UX
- balance-like misuse of target percentages

**File**  
`docs/decisions/0013-allocation-bands-informational-not-accounting.md`

---

### ADR 0017 — Transaction review simulator dev seam (MC-S2-021 boundary note)
**Why it matters**  
Documents boundaries for the dev-only deposit/withdraw URL review seam so it is not mistaken for product semantics, fallback pricing, or an open-ended simulation control plane.

**Constrains**
- `apps/frontend/lib/tx/tx-review-simulator.ts`
- `apps/frontend/lib/dev/local-simulation-guard.ts`
- deposit/withdraw pages when review params are present

**Prevents**
- treating review bypass as precedent for prod execution or pricing
- undocumented expansion of tx simulation query flags

**File**  
`docs/decisions/0017-transaction-review-simulator-dev-seam-mc-s2-021.md`

---

## Ticket Mapping

### MC-S2-001 — Canonical EngineState contract
**Governed by**
- ADR 0014
- ADR 0013
- ADR 0015

### MC-S2-002 — Mock engine state provider
**Governed by**
- ADR 0014
- ADR 0015

### MC-S2-003 — Posture badge + notice banner
**Governed by**
- ADR 0014
- ADR 0015

### MC-S2-004 — Allocation bands UI
**Governed by**
- ADR 0013
- ADR 0014
- ADR 0015

### MC-S2-005 — Governance linkage for engine-facing changes
**Governed by**
- ADR 0013
- ADR 0014
- ADR 0015

Documentation and review-path alignment only (e.g. `AGENTS.md`, PR template, handoff). No runtime or product-behavior change by itself.

### MC-S2-006 — Stability communication copy
**Governed by**
- ADR 0013
- ADR 0014
- ADR 0015

Product-facing trust copy for posture context, notices, and allocation panel; read-only informational framing only. See `docs/ops/HEDGR_STATUS.md` §6 (MC-S2-006).

### MC-S3-005 — Warmth Layer v1 (constrained presentation refinement)
**Governed by**
- ADR 0016 (presentation boundary and red lines)
- ADR 0013
- ADR 0014
- ADR 0015

Presentation-only refinement on shipped dashboard Stability Engine trust surfaces; **no** new trust states or execution semantics. Canonical merged truth: `docs/ops/HEDGR_STATUS.md` §6 (`MC-S3-005`); closeout: **§36**, **ADR 0022**.

### MC-S2-019 — Withdrawal fallback-path clarity
**Governed by**
- ADR 0013
- ADR 0014
- ADR 0015

Read-only, frontend-centered withdrawal trust-surface refinement; clarifies constrained / slower non-final withdrawal path meaning; no new public transaction states; no backend fallback logic; no support workflow integration; no execution or accounting semantics.

**Index posture:** Merged / shipped. Canonical merged truth: `docs/ops/HEDGR_STATUS.md` §6 (`MC-S2-019`); shipped summary: §25.

### MC-S2-021 — Transaction mock-state observability seam
**Governed by**
- ADR 0014 (read-only / non-executing posture, by analogy)
- ADR 0017 (seam boundaries)

Dev-only, review-only URL seam for deposit/withdraw mock flows; not customer-facing; no new `PublicTxStatus`; no backend changes.

**Index posture:** Merged / shipped. Canonical merged truth: `docs/ops/HEDGR_STATUS.md` §6 (`MC-S2-021`); shipped summary: §27.

### Merged implementation ids (canonical merged truth)

The following shipped under **`MC-S4-*`** ids; see **`docs/ops/HEDGR_STATUS.md`** for merged file lists and posture.

#### MC-S4-001 — Canonical Stability notice copy contract
**Governed by**
- ADR 0013
- ADR 0014
- ADR 0015

#### MC-S4-002 — Local posture simulator (hard dev-only boundaries)
**Governed by**
- ADR 0014
- ADR 0015

#### MC-S4-003 — Stability Engine trust-surface test coverage
**Governed by**
- ADR 0014
- ADR 0015

**Planning note:** Early drafts sometimes labeled simulator / notice work as `MC-S2-005` / `MC-S2-006`. **Merged truth** uses **`MC-S4-001`** / **`MC-S4-002`** / **`MC-S4-003`** as above. **`MC-S2-005`** is reserved for the Sprint 2 **governance-linkage** ticket in this index.

---

## Adjacent institutional architecture decisions

### ADR 0023 — Governed Progress Under Uncertainty

Accepted governance operating philosophy. Evidence and assumptions remain subordinate to repo-native authority and explicit activation.

### ADR 0024 — MVP Acceptance Is Evidence-Gated, Not Feature-Gated

Accepted institutional evidence principle. Acceptance does not activate implementation or accept evidence by itself.

### ADR 0025 — Repo-Native Green Lane Delegation Pilot

Accepted historical time-bounded Class A translation / disposition pilot. The operational **§6g** envelope was retired on 2026-08-25 under Internal **D-085** / **§217**; no active Green Lane delegation remains. Green Lane classification does not activate work or create standing parallelism.

### ADR 0026 — HedgrOps Bridge as Read-Only Institutional Evidence Infrastructure

Accepted principle for a read-only, source-bound institutional evidence transport layer. Repo authority remains controlling; Bridge output remains non-authoritative; mandatory sources and common revision binding are required for `CURRENT`; missing or conflicting context fails closed; material fields require direct provenance; conflict precedence classifies but does not resolve; Phase 1 and later phases require separate authorization.

**Ticket of record:** `BRIDGE-P0-001`

**Detailed contract:** `docs/ops/bridge/HEDGROPS_BRIDGE_CAPABILITY_CONTRACT.md`

**Phase 0 contracts:** `apps/bridge-worker/contracts/phase0/`

No endpoint, route, action schema, snapshot, runtime allow-list, deployed Worker behavior, evidence acceptance, mutation, activation, sequencing, financial, or customer-money authority is created by ADR 0026.

### ADR 0027 — Stability Engine Scope Is the User-Selected Allocation Envelope

Accepted engine-authority boundary (Internal **D-152** / `HEDGR_STATUS.md` **§336**). Stability Engine scope and Invariant 5 are limited to the user's Hedgr allocation envelope — the portion of capital the user intentionally places under Hedgr's stability reasoning. The Default Allocation Policy and Internal Stability Model split applies within that envelope. The envelope defines what Hedgr may reason about and grants no authority to move, rebalance or act on capital. "Allocation envelope" is distinct from D05 constitutional risk envelopes.

ADRs 0011 / 0013 / 0014 / 0015 are unchanged. No runtime, `EngineState`, execution, custody, ticket or sequencing authority is created by ADR 0027.

### ADR 0028 — Read independence and ledger primacy

[Accepted](./0028-read-independence-and-ledger-primacy.md) (Internal **D-153** / STATUS **§485**). Stability Engine read independence, Engine-owned fact schema versioning, ledger primacy and currency-tagged amounts. The Founder confirmed public export. §7 / §7a govern the bounded implementation.

---

## Usage Rule

Even where this index is only indirectly relevant, engine-facing work remains subject to `AGENTS.md` and current authority in `docs/ops/HEDGR_STATUS.md`.

Before implementing any Sprint 2 ticket, or Warmth-layer / adjacent presentation work that cites this index:

1. Check the relevant ADRs in this index.
2. Confirm the ticket does not violate read-only boundaries.
3. Confirm the ticket does not introduce accounting or execution semantics.
4. Confirm the output supports calm, trust-first, posture-based UX.
5. **Defer to current authority in `docs/ops/HEDGR_STATUS.md`** for what is in scope, merged, and allowed in the repo right now—especially **§7** / **§7a** for the approved next ticket; **§6b** is taxonomy only. This index and any **Proposed** ADR are not sufficient on their own to authorize implementation.
6. For Warmth Layer or adjacent retail presentation refinement on ADR 0016 constrained surfaces, with **0016** **Accepted**, treat it as a binding *boundary* input—but still require **`HEDGR_STATUS.md` §7** / **§7a** for scoped implementation; stay presentation-only with no truth or execution widening.

If a ticket conflicts with one of these ADRs, stop and escalate before implementing.

---

## Follow-up

Update this index whenever:

- a new Sprint 2 ADR is accepted
- a ticket gains or loses doctrinal dependencies
- Sprint 2 scope materially changes

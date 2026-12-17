Status: Canonical hand-off file
Purpose: Strategic continuity, merged implementation truth, and next-ticket authority for Cursor execution
Last updated: 2026-12-14

**Current authority:** Start at [§7 / §7a](#7-current-sequence-and-active-status). Historical records preserve decisions and evidence; they do not supply current sequencing or occupancy. Repo precedence, accepted ADRs, active doctrine and AGENTS remain controlling. Fork 1 delivery/effect is recorded in §292; bounded, inactive Fork 2 implementation authority is recorded in §293.

History lookup: [relocation index](history/RELOCATION_INDEX.md), only when relevant.

---

## Institutional operating model

The repository is the sole canonical institutional authority and durable institutional-memory surface for doctrine, governance, accepted decisions, implementation posture, and material institutional truth.

Cursor is the primary repo operating interface. Codex and other governed agents remain bounded operators, not authority surfaces. HedgrOps remains the governance, strategic-deliberation, and execution-translation layer within its established authority boundaries.

Obsidian may continue as the founder cognition and journaling environment, including governed Narrative Steward review of emerging observations. It is not a successor institutional knowledge base. Material concepts become institutional truth only through the established deliberation, decision, and repo-native governance process.

**Notion is retired.** It is not an active Hedgr governance, institutional-memory, or operating-system surface. Historical Notion-related records remain as history and must not be treated as a live closeout or publishing requirement. See Internal **D-078** / **§207** and `docs/ops/governance/HEDGR_NOTION_RETIREMENT_CLOSEOUT.md`.

---

## 1. Current strategic posture

Hedgr is being built as a **financial stability operating system** centered on the **Hedgr Stability Engine**.

The wallet is not the conceptual center of the system. The wallet is proof of the system thesis.

Current doctrinal framing:

- Hedgr is not a wallet; the wallet is proof.
- The Stability Engine is the system center.
- Governance is the moat.
- Liquidity comes before yield.
- Withdrawal integrity comes before optimization.
- Risk must remain visible.
- Allocation communication must not become shadow accounting.
- Copilot remains advisory and subordinate.

Core operating principle:

**Capital preservation above all.**

---

## 2. Current phase posture

The repo is currently governed by the read-only Stability Engine foundation and governance-hardening posture established across Sprint 2 through Sprint 4.

**Foundation release (repo):** For **Stability Engine™️ - Foundation** as bounded by merged work through `MC-S2-022` and closeout ticket `MC-S2-023`, the canonical assessment in **§6a** records **Ready to mark Shipped** (criteria, evidence table, verdict). That does **not** relax the read-only or non-execution constraints below; it closes governance on the Foundation-scoped body of work only.

**Next release / track (repo canon):** **Stability Engine™️ - Transition Readiness.** Foundation is **closed** as the shipped repo baseline (**§6a**). This track is **not** a continuation of Foundation implementation scope; it exists to define **post-foundation boundary readiness** before any execution, automation, or deeper operational authority expansion is approved. Until future doctrine and approved sequencing explicitly widen the boundary, the **read-only / non-executing** constraints below remain in force.

Current posture:

- read-only
- posture-first
- non-executing
- trust-first
- conservative and reversible
- frontend-centered for current engine work
- governance-constrained

Important active constraints:

- the Stability Engine remains **read-only and informational**
- allocation bands remain **informational**, not accounting truth
- no hidden execution, fund movement, or autonomous reallocation may be introduced
- no ledger duplication or balance truth should be implied by engine UI
- no live backend engine coupling should be introduced in the current phase
- runtime policy and trust constraints remain first-class control layers
- local simulation may exist only as a dev-safe validation aid, not as runtime authority
- **Warmth Layer (ADR 0016, Accepted):** parallel, doctrine-constrained **presentation** refinement only; does not alter read-only Stability Engine posture and must not introduce execution semantics, accounting truth, hidden reallocation, ledger duplication, yield-first emphasis, or gamified stability language (see `docs/decisions/0016-warmth-layer-doctrine-constrained-retail-refinement-track.md`). **Acceptance** is a boundary reference; **§7** / **§7a** still govern any implementation ticket.

**Sprint 3** is framed here as **Transition Readiness** (named track above), not as Foundation continuation: governance defines the explicit standard for any later boundary widening; execution architecture remains out of scope until explicitly approved.

**Sequencing authority:** Only **§7** / **§7a** name approved active ticket(s). **Default posture:** one active implementation ticket. Concurrent lanes require an accepted, active and unambiguous Founder-approved pass under §6f and explicit live lane/ticket naming, authority class, exclusions, independent stop conditions and rollback. §6e is lane-model only; §6b is Transition Readiness taxonomy, not backlog approval. Historical passes and completed briefs cannot supply current occupancy or sequencing. No lane may widen another lane's authority without a separate Founder decision and repo-native update. §6e / §6f / §6g do not widen Class B execution, custody, rails, conversion, settlement or customer-money authority. Green classification does not activate work or override §7 / §7a; no active Green delegation exists. Accepted ADRs, active doctrine, AGENTS and other current higher-precedence sources remain controlling under repo precedence. Stop and escalate genuine current-source disagreement; do not silently reconcile it.

**Retained direction, not activation:** D-146 / §278 governs Protected Pace with Continuous Evidence. D-081 / §213 retains the weekly-review and two-dimension North Star reporting disposition and stops additional standing review frameworks. D-060 / §179, D-065 / §188 and D-067–D-069 / §§191–193 retain the dual-layer validation and institutional product-evaluation principles; they supply no current ticket or public category naming. D-087 / §219 and the active doctrine index retain Familiar Financial Grammar and Infrastructure Abstraction. Current strategic dispositions are §285 / §286 / §290; live scope remains §7 / §7a.

**Historical presentation:** Superseded sequencing summaries, including the former §2 NARRATIVE-007 narrative, are preserved verbatim in [the pre-Fork 1 archive](HEDGR_AUTHORITY_HISTORY_PRE_FORK_1.md). This explicit §292 relocation removes subordinate historical lag; it does not resolve or override a current-source conflict.

**MVP phased alignment (interpretation aid):** See **`docs/ops/governance/mvp/HEDGR_MVP_PHASE_ALIGNMENT.md`** for how **`docs/doctrine/hedgr-mvp-project-specification.md`** governance-gated phases and success criteria map to the posture stated in this section and in **§6a–§6c**. That readout is **subordinate** to this file and to **§7** / **§7a**; it does **not** widen execution authority or substitute for **§7** naming.

**MVP acceptance principle (ADR 0024, Accepted):** Institutional MVP acceptance is evidence-gated, not feature-gated. Canonical criteria and evidence recording live in **`docs/ops/governance/mvp/HEDGR_MVP_ACCEPTANCE_FRAMEWORK.md`** and **`docs/ops/governance/mvp/HEDGR_MVP_EVIDENCE_REGISTER.md`**. **Acceptance** of ADR **0024** is a boundary reference only; it does **not** authorize implementation, ticket activation, Evidence Register dispositions, institutional MVP “done,” Class B / Class C execution, or customer-money activity. **§7** / **§7a** still govern any implementation ticket.

**Green Lane delegation pilot (ADR 0025, Accepted historical; operational envelope retired):** The time-bounded HedgrOps translation / disposition pilot concluded under Internal **D-085** / **§217**. No active Green Lane delegation envelope remains in **§6g**. ADR **0025** remains a historical deny-by-default guardrail: Green Lane classification does **not** activate product experiments, create standing parallelism, authorize HedgrOps independent repo mutation, or override **§7** / **§7a**.

---

## 3. Governing references that must be read first

Before implementing or reviewing continuation work, read in this order:

1. `AGENTS.md`
2. `docs/ops/HEDGR_STATUS.md`
3. `docs/decisions/SPRINT-2-ADR-INDEX.md`
4. `docs/decisions/0015-stability-engine-is-the-system-center.md`
5. `docs/decisions/0014-stability-engine-read-only-in-sprint-2.md`
6. `docs/decisions/0013-allocation-bands-informational-not-accounting.md`
7. `docs/ops/stability-engine/HEDGR_STABILITY_ENGINE_UI_EXPLORATION_NOTE.md` — retail UI critique / conformance frame for this lane only; subordinate to doctrine, accepted ADRs, and `HEDGR_STATUS.md`; does **not** sequence or approve implementation
8. `docs/ops/stability-engine/HEDGR_STABILITY_ENGINE_UI_VARIANT_DISPOSITION.md` — verdict on the current retail UI variant artifact and Replace / Retire discipline for this lane only; subordinate to doctrine, accepted ADRs, the exploration note, and `HEDGR_STATUS.md`; does **not** sequence or approve implementation
9. `docs/ops/governance/mvp/HEDGR_MVP_PHASE_ALIGNMENT.md` — MVP phased alignment readout (maps MVP spec phased roadmap and success criteria to current repo posture in this file); subordinate to doctrine, accepted ADRs, and **`HEDGR_STATUS.md` §7** / **§7a**; does **not** widen execution authority, sequence work beyond **§7**, or substitute for **§7** naming
10. `docs/ops/stability-engine/HEDGR_STABILITY_CONDITION_INTERFACE_REFERENCE.md` — Stability Condition Interface interpretation reference; non-authoritative preservation aid for condition / posture / evidence communication framing; subordinate to doctrine, accepted ADRs, and `HEDGR_STATUS.md`; does **not** sequence or approve implementation

Items **1–6** are the core binding references for current implementation posture. Items **7–10** are discoverability / interpretation inputs only; they do **not** sequence or approve implementation. Items **7–8** are lane-specific governance references for retail UI critique and variant disposition only. Item **9** is a phase-alignment readout only. Item **10** is a Stability Condition Interface reference only. **`HEDGR_STATUS.md` §7** / **§7a** remain the sole surfaces that authorize implementation work. Concurrent lanes require an accepted Founder-approved parallelism decision per **§6e** / **AGENTS.md** deny-by-default exception; otherwise the singular-ticket default applies.

For **post-foundation boundary readiness** (taxonomy, classification rules, sequencing discipline), see **§6b** and **§32** (`MC-S3-001`). For **§6b / §7 handoff** continuity (`MC-S3-002`), see **§33**. **§7** authorizes the next implementation ticket.

**Accepted companion ADR:** `docs/decisions/0016-warmth-layer-doctrine-constrained-retail-refinement-track.md` — Warmth Layer parallel refinement track (presentation only, read-only engine posture unchanged). Read when implementing or reviewing work on surfaces scoped in that ADR; **§7** / **§7a** authorize implementation, not ADR acceptance alone.

Do not silently reconcile conflicts. Surface them explicitly.

---

## 4. Governance stack in force

Current repo governance hierarchy:

1. `.cursorrules` - doctrine, architecture, UX/policy posture, anti-drift authority
2. `.cursor/rules.md` - patch execution discipline
3. `AGENTS.md` - repo workflow, CI posture, engineering conventions
4. `.github/PULL_REQUEST_TEMPLATE/agent.md` - review and evidence workflow
5. `README.md` - repo front door and current implementation posture

Cursor should behave as a **doctrine-constrained co-architect**, not a generic coding assistant.

---

## 5. Product and architecture framing

Hedgr has three product surfaces:

- **Hedgr Wallet** - consumer stability wallet
- **Hedgr Pro** - treasury platform for SMEs and professional users
- **Hedgr APIs** - infrastructure layer for fintechs and partners

All product surfaces are downstream interfaces into the shared core:

- Hedgr Stability Engine
- Yield Routing Engine
- wallet infrastructure
- payment rails
- AI Copilot

The **Hedgr Stability Engine** is the canonical allocator of capital in Hedgr's target system design.

In the current implemented phase, it remains read-only and informational.

Yield routing is subordinate to engine safety constraints.

---

## 6. Merged implementation state

Non-authoritative orientation: completed implementation evidence is indexed in [history](history/RELOCATION_INDEX.md). Current permissions and constraints are §7 / §7a and the continuing records below.

## 6b. Post-foundation boundary readiness (MC-S3-001)

**Status:** Canonical **Transition Readiness** standard for what may exist *as a document taxonomy* after **Stability Engine™️ - Foundation** (§6a). **This section does not authorize implementation, sequencing, or boundary widening.**

For the **approved next ticket** and active execution brief, see **§7** and **§7a** only.

**Authority:** Repo truth governs. Notion, roadmap prose, Cursor plans, or other external surfaces may explain where a label came from, but they do not create queue order, approval, or repo truth.

### Classification is not authorization

- Rows in the **Inherited Phase 4 / Phase 5 inventory** table describe evidence and *abstract* boundary posture. They **do not** approve work, prioritize backlog, reserve capacity, or substitute for ticket review.
- **`could-be-admitted-later`** means only: not ruled out by evidence *as a type*; it **does not** mean **approved next**, queued, sequenced, or ready to implement.
- **Only §7** in this file (as updated by governance) names the next approved ticket. The §6b taxonomy is input to human judgment, not a substitute for §7 or the active brief in §7a.

### Boundary categories (document taxonomy only)

**Boundary class** labels describe the **nature** of a class of work under current doctrine. They are **not** blanket approval to start work. Even an `admissible` class still needs a named §7 ticket and a bounded §7a brief before execution. Categories **6–8** remain **blocked** at the framework level until explicit doctrine and §7 sequencing widen the boundary.

| # | Category | Boundary class | Notes |
|---|----------|----------------|-------|
| 1 | Governance and repo truth | admissible (as **documentation / process** only) | e.g. §7 discipline, cross-links, PR hygiene. `Admissible` means the class is not blocked; it is still subject to normal review and §7 / §7a activation. |
| 2 | Documentation and ADR hygiene | admissible (as **doc / process** only) | *Proposed* → *Accepted* ADRs follow normal ADR governance **outside** this section; MC-S3-001 does not accept ADRs or change ADR status. |
| 3 | Read-only trust expression and constrained retail presentation refinement | prerequisite-gated | Must preserve ADR **0013** / **0014**. Requires a scoped ticket, doctrine review, and tests if touching shipped trust surfaces. |
| 4 | Dev-only / review tooling | prerequisite-gated | Narrow seams with written boundaries (pattern: ADR **0017**); requires a per-seam ADR or status-doc boundary note before implementation. |
| 5 | Regression resistance | admissible | Tests/selectors for **already-shipped** trust surfaces only. Must not introduce **new states**, **new product behavior**, or semantics that smuggle execution/accounting/policy meaning. |
| 6 | Backend / live engine / treasury execution / ledger mutation from engine | blocked | Definition work here does **not** unblock; requires future explicit ADRs and §7. |
| 7 | Policy-engine convergence; runtime policy inside posture objects | blocked | Aligns with §9 “must not include” and §10. |
| 8 | Copilot runtime binding; directive Copilot; customer-facing automation; agentic finance | blocked | Aligns with §7a, §9, ADR **0015** containment. |

### ADR 0016 (Warmth Layer) — classification only

- **ADR 0016** is **Accepted** as the Warmth Layer *boundary* document. **§6b does not ratify** any specific implementation scope or ticket; **classification is not authorization** remains in force; only **§7** authorizes implementation work.
- **Narrow, low-risk presentation refinement** (e.g. geometry, spacing, typography, terminology swaps, calm microcopy **where meaning is unchanged**) is the only Warmth-related work that may be discussed as *hypothetically* compatible with a **future**, separately governed, prerequisite-gated ticket—still **not** “approved next.”
- **Broader** trust-surface, information-architecture, Action Strip, Activity, onboarding, or v2/v3-style explorations in ADR **0016** remain **prerequisite-gated** with a **higher** bar; they must **not** be treated as default or automatic follow-on work.

### Readiness checklist (for governance when evaluating a *future* ticket)

Use as **scrutiny**, not auto-approval. A "yes" answer on this checklist means the ticket can be reviewed further; it does not itself admit the work:

1. **§7** — Is this ticket **explicitly named** as approved next (or otherwise authorized) in §7?
2. **§7a** — Does the active brief define objective, in-scope surfaces, exclusions, acceptance shape, and validation before any work starts?
3. **Doctrine / ADRs** — Does it respect **0013**, **0014**, **0015**, and **0017** where applicable? If touching Warmth-scoped surfaces, is **0016** status and scope explicit?
4. **Red lines** — Does it avoid execution semantics, accounting semantics, backend/live engine coupling, policy merge in posture, directive Copilot, customer automation, and simulation-as-runtime-authority (§9)?
5. **Foundation** — Does it avoid reopening Foundation scope or treating §6b inventory rows as commitments?

### Illustrative ticket *shapes* (not admissibility guarantees)

Examples of **forms** a future §7-approved ticket *might* take during Transition Readiness: governance doc edits, ADR index traceability, narrowly scoped read-only copy/layout refinement, dev-seam documentation, regression tests **without** new states or new product behavior. **§7 must name any real ticket** and **§7a must bound it**; these shapes are examples for classification only, not guarantees of approval or pending queue items.

### Inherited Phase 4 / Phase 5 inventory (reference labels)

Rows may cite **Notion / external planning reference labels** only to identify source vocabulary; repo remains canonical for evidence and boundaries. Empty rows are acceptable until a separately scoped inventory pass is approved. Do not add a row unless it is clearly marked as evidence/reference, not a work request.

| External label | Repo grounding | Evidence state | Boundary class | Current disposition | Unblock requirement |
|----------------|----------------|----------------|----------------|---------------------|---------------------|
| *Example: Phase 4 “governance hardening” (generic)* | §4, §8; `AGENTS.md` | external-only | prerequisite-gated | deferred | §7-named ticket and §7a brief; scope must stay doc/process or read-only trust refinement per category 3—no category 6–8. |
| *Example: Phase 5 “Copilot binding” / runtime Copilot authority* | §9 “must not”; ADR **0015** | contradicted-or-superseded (for execution-style binding) | blocked | deferred | New ADR(s), explicit doctrine widening, §7 sequencing, and §7a brief—out of Transition Readiness definition scope. |
| *Example: Warmth Layer (ADR 0016)* | `docs/decisions/0016-warmth-layer-doctrine-constrained-retail-refinement-track.md` | repo-grounded (ADR 0016 **Accepted**) | prerequisite-gated | could-be-admitted-later (narrow v1-style presentation only) | §7-named scoped ticket + doctrine review; **0016** does not ratify from this table. **Anti-misread:** ADR 0016 **Acceptance removes only** the prerequisite that the ADR be **Accepted**; it **does not** remove the requirement for a **§7**-named scoped implementation ticket (or other **§7** / **§7a** gates). |

**Evidence state** values: `repo-shipped` · `repo-grounded` · `external-only` · `contradicted-or-superseded`  
**Boundary class** values: `admissible` · `prerequisite-gated` · `blocked`  
**Current disposition** values: `not-needed` · `could-be-admitted-later` · `deferred`

Interpretation rules:

- `admissible` means the class can be considered under normal governance; it does not approve a ticket.
- `prerequisite-gated` means required doctrine, ADR, scope, review, or validation conditions must be satisfied before §7 can safely name work.
- `blocked` means current doctrine or repo posture rejects the class unless future governance explicitly changes the boundary.
- `deferred` means no current action is approved.

### Ready for documentation-only implementation

Subsequent work that **only** edits governance/docs to refine this § (e.g. clearer examples, less ambiguous inventory wording, or stricter classification notes) remains **documentation-only** and must **not** introduce runtime, backend, product, or execution authority. **§7** still governs any named ticket, and **§7a** must carry the active brief before work starts.

---

## 6d. Brand System Governance Spine

**Status:** Approved as a governance-only infrastructure spine. This section records the approved Brand System Governance ticket set and the boundaries for sequencing it through **§7** / **§7a**.

**Governance domain:** Brand System Governance.

**Classification:** Cross-functional infrastructure governance.

**Authority model:**

- **`DESIGN.md`** is the machine-readable brand authority.
- **Brand Guidelines PDF** is the human-readable brand authority when present in governed repo assets or attached review materials.
- No implementation may reinterpret approved brand behavior without governance approval.
- This spine is subordinate to **AGENTS.md**, this file, accepted ADRs, repo-native doctrine, and **§7** / **§7a** sequencing authority.

**Non-authorization boundary:** This governance spine does **not** authorize broad UI redesign, marketing repositioning, speculative visual systems, Stability Engine posture changes, non-governed AI-generated UI behavior, runtime UI changes, frontend theme changes outside a future scoped ticket, token changes, palette expansion, generated variants, gradients, shadows, glows, or implementation reinterpretation of approved brand assets.

### Approved ticket set

| Ticket | Name | Classification | Sequencing posture |
| ------ | ---- | -------------- | ------------------ |
| `BRAND-001` | Govern and normalize existing brand asset authority | governance / asset-infrastructure normalization | completed record **§66** |
| `BRAND-002` | Create brand governance documentation spine | documentation-only governance | completed record **§67** |
| `BRAND-003` | Wire governed design tokens into frontend theme architecture | frontend theme-governance integration | completed record **§70** |
| `BRAND-004` | Add logo and icon usage validation rules | brand asset governance hardening | completed record **§71** |
| `BRAND-005` | Add brand governance QA checklist to PR process | governance-workflow hardening | completed record **§68** |
| `BRAND-006` | Audit and reconcile existing UI against governed brand system | audit-first governance reconciliation | completed record **§72** |
| `BRAND-007` | Add Codex/Cursor implementation constraints | operator-governance hardening | completed record **§69** |
| `BRAND-008` | Governed semantic status token definition (`BRAND-006` remediation #1 / `BRAND-006-FU-001`) | documentation-only brand authority prerequisite | completed record **§105** |
| `BRAND-009` | Shared UI semantic token normalization (`BRAND-006` remediation #2 / `BRAND-006-FU-002`) | brand remediation / shared-UI presentation normalization | completed record **§107** |

### Recommended sequence

`BRAND-001` -> `BRAND-002` -> `BRAND-005` -> `BRAND-007` -> `BRAND-003` -> `BRAND-004` -> `BRAND-006` -> `BRAND-008` -> `BRAND-009` (remediation lane).

This sequence is a governance spine ordering aid. `BRAND-001`, `BRAND-002`, `BRAND-003`, `BRAND-004`, `BRAND-005`, `BRAND-006`, `BRAND-007`, `BRAND-008`, and `BRAND-009` are complete. Any further brand remediation successor beyond `BRAND-009` appears only when **§7** / **§7a** name it. Brand-lane work remains singular unless a future **§7** / **§7a** ticket is named under the Brand System Governance domain. Concurrent multi-lane activation outside Brand is governed only by **§6e** and the tickets explicitly named in **§7** / **§7a**.

### BRAND-001 boundaries

`BRAND-001` may validate existing **`DESIGN.md`**, verify token structure, verify asset references, create **`assets/brand/`** and its governed subdirectories, normalize approved assets into that structure if present, and add **`assets/brand/README.md`** documenting approved inventory, intended usage, light / dark guidance, favicon / social usage, prohibited modifications, machine-readable authority rules, and AI implementation constraints.

`BRAND-001` must not modify frontend styling, modify tokens, redesign logos, generate variants, wire themes, alter runtime UI, introduce gradients / shadows / glows, expand brand scope beyond governance normalization, or treat missing assets as permission to recreate them.

### BRAND-002 boundaries

`BRAND-002` created the canonical repo-native Brand System Governance documentation spine under **`docs/brand/`**. The spine documents brand system authority, asset rules, design token governance, UI application constraints, and brand QA expectations.

`BRAND-002` must remain documentation-only. It must not modify `apps/`, `packages/`, backend code, frontend runtime UI, `DESIGN.md` tokens, brand assets, frontend theme wiring, CI tooling, ADR status, or successor ticket sequencing.

### BRAND-005 boundaries

`BRAND-005` integrated Brand System Governance validation into repo PR review surfaces. Review checks now cover `DESIGN.md` usage, approved token / typography / asset usage, missing-asset handling, WCAG AA consideration, calm institutional UX posture, speculative styling prohibitions, and AI-generation governance constraints.

`BRAND-005` must remain governance-workflow hardening only. It must not modify `apps/`, `packages/`, backend code, frontend runtime UI, `DESIGN.md` tokens, brand assets, theme wiring, CI automation, lint tooling, ADR status, or successor ticket sequencing.

### BRAND-007 boundaries

`BRAND-007` added Brand System Governance implementation constraints to repo-native operator guidance for Cursor, Codex, and future AI-assisted brand-facing implementation workflows. The constraints require `DESIGN.md` usage, approved token usage, approved typography usage, governed asset usage, missing-asset logging, anti-drift enforcement, and calm institutional UX posture.

`BRAND-007` must remain operator-governance hardening only. It must not modify `apps/`, `packages/`, backend code, frontend runtime UI, `DESIGN.md` token values, brand assets, theme wiring, CI tooling, lint tooling, runtime validation systems, ADR status, or successor ticket sequencing.

### BRAND-003 boundaries

`BRAND-003` wired governed `DESIGN.md` color tokens and approved typography stack into frontend theme architecture through the root Tailwind configuration and frontend global theme tokens. The integration creates deterministic `hedgr-*` token names without redesigning shipped screens or restructuring layouts.

`BRAND-003` must remain frontend theme-governance integration only. It must not introduce broad UI redesign, layout restructuring, runtime semantic changes, backend coupling, execution-layer changes, CI tooling, runtime theme switching, `DESIGN.md` token modifications, asset generation, ADR status changes, or successor ticket sequencing.

### BRAND-004 boundaries

`BRAND-004` operationalized governed logo and icon usage validation rules across brand asset governance references. The rules require approved governed assets, approved filenames, approved variants, correct light / dark usage, contrast-safe placement, legibility, missing-asset logging, and calm institutional presentation.

`BRAND-004` must remain brand asset governance hardening only. It must not modify `apps/`, `packages/`, backend code, frontend runtime UI, `DESIGN.md` token values, assets, image-processing systems, heavy validation tooling, CI automation, lint tooling, ADR status, or successor ticket sequencing.

### BRAND-006 boundaries

`BRAND-006` created the canonical governed UI reconciliation audit at **`docs/brand/HEDGR_BRAND_UI_RECONCILIATION_AUDIT.md`**. The audit inventories existing frontend token usage, typography posture, asset-governance posture, gradients / shadows / motion, accessibility concerns, spacing / radius patterns, and calm institutional UX doctrine alignment against governed Brand System authority.

`BRAND-006` must remain audit-first governance reconciliation only. It must not redesign shipped screens, restructure layouts, widen runtime semantics, modify backend code, introduce CI or lint tooling, modify `DESIGN.md` token values, generate assets, create competing authority layers, or convert recommended remediation into approved implementation without a future **§7** / **§7a** ticket.

### BRAND-008 boundaries

`BRAND-008` implements **`BRAND-006`** audit remediation recommendation #1 (`BRAND-006-FU-001`): governed semantic status-token definition subordinate to `DESIGN.md`. It may add or extend `docs/brand/**` semantic-token documentation and, if governance approves within **§7a**, additive `DESIGN.md` governance extensions for semantic status meanings (info, success, warning, error, neutral, focus, disabled, trust-disclosure).

`BRAND-008` must remain documentation-only brand authority prerequisite work. It must not modify `apps/`, `packages/`, backend code, shipped or prototype routes, tests, CI tooling, broad UI redesign, token mass-conversion, palette expansion, Stability Engine trust surfaces, Class B authority, Copilot runtime, or successor remediation tickets `BRAND-006-FU-002` through `BRAND-006-FU-006` unless a future **§7** ticket names them explicitly.

Implementation truth:

- `DESIGN.md` now contains additive `semanticStatus` aliases for info, success, warning, error, neutral, focus, disabled, and trust-disclosure roles, all mapped to existing governed color tokens only.
- `docs/brand/HEDGR_SEMANTIC_STATUS_TOKENS.md` is the canonical semantic status-token governance artifact defining role meaning, mapping discipline, raw palette utility prohibitions, trust-disclosure boundaries, and non-authorization.
- `docs/brand/HEDGR_DESIGN_TOKENS.md` cross-references the semantic aliases and preserves `DESIGN.md` as machine-readable authority.
- `BRAND-006-FU-001` is satisfied as documentation-only prerequisite work via `BRAND-008`.
- `BRAND-006-FU-002` is satisfied as shared-UI presentation normalization work via `BRAND-009`.
- `BRAND-006-FU-003` through `BRAND-006-FU-006` remain unimplemented recommendations until separately named.

Implementation posture preserved:

- documentation-only brand authority prerequisite
- no `apps/`
- no `packages/`
- no backend
- no frontend runtime UI changes
- no shipped or prototype route edits
- no tests
- no CI tooling
- no token mass-conversion
- no `DESIGN.md` color-value changes
- no palette expansion
- no asset generation
- no broad UI redesign
- no Stability Engine trust-surface changes
- no Class B authority
- no Copilot runtime
- no ADR status changes

### BRAND-009 boundaries

`BRAND-009` implements **`BRAND-006`** audit remediation recommendation #2 (`BRAND-006-FU-002`): shared-UI semantic token normalization subordinate to `DESIGN.md` and `docs/brand/HEDGR_SEMANTIC_STATUS_TOKENS.md`. It may normalize governed `hedgr-*` and `semanticStatus` token references in scoped `@hedgr/ui` shared components.

`BRAND-009` must remain brand remediation / shared-UI presentation normalization only. It must not modify `apps/frontend/**` shipped or prototype routes, `apps/frontend/lib/engine/**`, backend code, `DESIGN.md` color values, palette expansion, broad UI redesign, layout restructuring, runtime or product semantic changes, Stability Engine trust surfaces, Class B authority, Copilot runtime, CI workflow changes, ADR status, or successor remediation tickets `BRAND-006-FU-003` through `BRAND-006-FU-006` unless a future **§7** ticket names them explicitly.

Implementation truth:

- `packages/ui/src/Banner.tsx` now uses governed `hedgr-100` / `hedgr-200` / `hedgr-800` token classes for the shared banner surface and retires the stale `from-hedgr-start` / `via-hedgr-middle` / `to-hedgr-end` gradient pattern.
- `packages/ui/src/EmptyState.tsx` now maps empty-state icon, copy, focus, primary action, and secondary action styling to governed `hedgr-*` token classes instead of raw gray / blue Tailwind palettes.
- `packages/ui/src/ErrorState.tsx` now maps error-state icon, callout, copy, focus, primary action, and secondary action styling to governed `hedgr-*` token classes instead of raw red / gray Tailwind palettes.
- `packages/ui/src/DarkModeToggle.tsx` now maps light / dark toggle surfaces and copy to governed `hedgr-*` token classes instead of raw gray Tailwind palettes.
- The changed text / background pairings use governed `DESIGN.md` token relationships aligned with `semanticStatus.info`, `semanticStatus.neutral`, `semanticStatus.focus`, and `semanticStatus.error` role intent. WCAG AA contrast was considered for changed text/background pairings in the PR.
- `BRAND-006-FU-002` is satisfied as shared-UI presentation normalization; `BRAND-006-FU-003` through `BRAND-006-FU-006` remain unimplemented recommendations only.

Implementation posture preserved:

- shared-UI presentation normalization only
- no `apps/frontend/**`
- no `apps/frontend/lib/engine/**`
- no backend
- no CI workflow changes
- no `DESIGN.md` color-value changes
- no palette expansion
- no broad UI redesign
- no layout restructuring
- no runtime or product semantic changes
- no Stability Engine trust-surface changes
- no Class B authority
- no Copilot runtime
- no successor remediation ticket implementation
- no ADR status changes

### DOC-SE-REF-001 - Stability Condition Interface Reference Preservation Closeout

Implementation truth:

- `docs/ops/stability-engine/HEDGR_STABILITY_CONDITION_INTERFACE_REFERENCE.md` is preserved as a repo-native, non-authoritative Stability Condition Interface interpretation reference.
- The artifact was already merged via PR **#216** and is now discoverable in **§3** as item **10**.
- The reference preserves condition / posture / outcome-evidence / signature-cue framing as communication interpretation only.
- The reference preserves `Balanced`, `Monitoring`, and `Protected` as exploration outputs only; they are not runtime state authority.
- The reference remains subordinate to doctrine, accepted ADRs, and this file.
- This closeout records governance placement only and does not create implementation, runtime, UI, ADR, or sequencing authority.
- No `apps/`, no `packages/`, no `scripts/`, no `.github/`, no tests, no CI workflow changes, no engine logic, no posture-state changes, no mock values, no simulator changes, no product copy edits, and no ADR status changes are introduced.

SE-GOV-001 Paper assessment alignment:

- The Paper governance assessment classified the reference as viable only with explicit non-authorizing boundaries.
- Boundary language must travel with the reference.
- Condition labels must not become activation rules.
- Nothing in the exploration or reference can infer engine semantics, thresholds, runtime behavior, execution semantics, ledger truth, product commitments, implementation sequencing, runtime obligations, or status / ticket activation.

### SE-VAL-001 - Condition / Posture Language Validation Readout

Implementation truth:

- `docs/ops/stability-engine/HEDGR_STABILITY_CONDITION_POSTURE_LANGUAGE_VALIDATION_READOUT.md` validates Stability Condition Interface exploration labels and posture terms against shipped Stability Engine posture contracts and trust-surface copy.
- The readout classifies `Within Expected Range` and `Conservative Yield` as `promote` for future governance discussion only, because both are already repo-grounded as non-runtime language patterns.
- The readout classifies `Balanced`, `Monitoring`, and `Monitoring Volatility` as `hold`, preserving them as reference-only candidates that require future bounded governance before any implementation.
- The readout classifies `Protected` and `Protective Mode Active` as `reject` for exact shipped state / badge / primary condition language under current authority because they overstate protection or imply activation semantics.
- The readout preserves the runtime `EnginePosture` contract (`normal`, `tightening`, `tightened`, `recovery`) and does not rename, extend, or reinterpret posture states.
- No `apps/`, no `packages/`, no `scripts/`, no `.github/`, no tests, no CI workflow changes, no shipped UI copy changes, no engine logic, no posture-state changes, no mock values, no simulator changes, and no ADR status changes are introduced.

Validation-readout boundary:

- Validation does not equal implementation approval.
- Reference language remains non-authoritative unless a future ticket is explicitly named in §7 with a bounded §7a brief.
- Any future posture-header or terminology implementation must map to existing shipped posture semantics unless a separate, future governed architecture change widens the contract.

### SE-POSTURE-001 - Narrow posture secondary-copy refinement pass

Changed files:

- `apps/frontend/lib/engine/posture-context.ts`
- `apps/frontend/lib/engine/stability-review-snapshot-copy.ts`
- `apps/frontend/__tests__/engine-posture-context-contract.test.ts`
- `apps/frontend/__tests__/engine-stability-review-snapshot-copy-contract.test.ts`
- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/NOTION_GOVERNANCE_STAGING.md`

Implementation truth:

- shipped posture-header secondary copy now uses repo-grounded `Within expected range`, `Conservative yield`, and protective-posture language patterns from `SE-VAL-001` outcomes.
- stability-review stance copy now uses `Within expected range` for `normal` / `recovery` and protective-posture language for `tightening` / `tightened`.
- Vitest copy contracts now lock promoted / already-grounded posture-language patterns and guard against exact held or rejected primary terms (`Balanced`, `Monitoring`, `Monitoring Volatility`, `Protected`, `Protective Mode Active`) on the scoped shipped copy paths.
- posture badges remain technical uppercase labels (`NORMAL`, `TIGHTENING`, `TIGHTENED`, `RECOVERY`).

Implementation posture preserved:

- presentation / copy only.
- no `apps/frontend/lib/engine/types.ts`, no `notices.ts`, no `mock.ts`, no `simulator.ts`, no `useEngineState.ts`.
- no new `EnginePosture` values, no runtime state machine changes, no mock values, no simulator behavior changes, no backend, no policy, no engine logic, no execution semantics, no accounting truth, no Class B authority, no Copilot runtime, no CI / workflow changes, and no ADR status changes.
- The successor candidate referenced at `SE-POSTURE-001` closeout was later completed as `MC-S3-021`; live sequencing remains governed only by §7 / §7a.

### MC-S3-021 - Regression resistance tranche 7 for Stability Engine posture copy (test-only)

Changed files:

- `apps/frontend/tests-e2e/smoke-pack.spec.ts`
- `docs/ops/stability-engine/HEDGR_STABILITY_ENGINE_TRUST_SURFACE_TEST_COVERAGE_MATRIX.md`
- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/NOTION_GOVERNANCE_STAGING.md`

Implementation truth:

- Playwright smoke coverage now asserts that the shipped dashboard default posture context renders the `SE-POSTURE-001` promoted / already-grounded secondary-copy patterns after mock login.
- Playwright smoke coverage now asserts that the shipped dashboard default stability-review stance renders `Where things stand: within expected range`.
- Playwright smoke coverage now asserts that the scoped rendered posture context and stance do not expose exact held or rejected primary condition terms (`Balanced`, `Monitoring`, `Monitoring Volatility`, `Protected`, `Protective Mode Active`).
- the trust-surface coverage matrix records the new rendered-route smoke coverage as additional regression resistance for `SE-POSTURE-001` outputs.

Implementation posture preserved:

- test-only regression resistance.
- no production UI or copy changes.
- no `apps/frontend/lib/engine/**` changes.
- no new `EnginePosture` values, no badge-label changes, no notice changes, no mock values, no simulator behavior changes, no backend, no policy, no engine logic, no execution semantics, no accounting truth, no Class B authority, no Copilot runtime, no CI / workflow changes, and no ADR status changes.

### MC-S3-022 - Regression resistance tranche 8 for shipped dashboard allocation-band informational framing (test-only)

Changed files:

- `apps/frontend/tests-e2e/smoke-pack.spec.ts`
- `docs/ops/stability-engine/HEDGR_STABILITY_ENGINE_TRUST_SURFACE_TEST_COVERAGE_MATRIX.md`
- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/NOTION_GOVERNANCE_STAGING.md`

Implementation truth:

- Playwright smoke coverage now asserts that the shipped dashboard allocation-band panel renders `Target posture`, the Stable balance / Conservative yield / Reserve lane labels, and the Targets / Balances / Movement framing after mock login.
- Playwright smoke coverage now locks the rendered allocation-band informational semantics from `UI-ALG-001`, including `Informational system targets only`, ledger-vs-target distinction, spendable-balance distinction, and the statement that targets do not mean funds have already moved.
- Playwright smoke coverage now guards against rendered phrases that would imply executed allocation, settled allocation / position, or customer-specific allocation partitioning.
- the trust-surface coverage matrix records the new rendered-route smoke coverage as additional regression resistance for shipped allocation-band informational framing.

Implementation posture preserved:

- test-only regression resistance.
- no production UI or source-copy changes.
- no `apps/frontend/lib/engine/**` changes.
- no `EnginePosture` values, posture badge labels, notice copy, mock values, simulator behavior, allocation calculations, backend, policy, engine logic, accounting semantics, ledger truth, settled balances, executable allocation framing, Class B authority, Copilot runtime, CI / workflow changes, or ADR status changes.

### HOPS-BRIDGE-001 - HedgrOps Read-Only Review Evidence Bridge (Class A informational support infrastructure)

Changed files:

- `apps/bridge-worker/README.md`
- `apps/bridge-worker/VERIFICATION.md`
- `apps/bridge-worker/openapi.yaml`
- `apps/bridge-worker/package.json`
- `apps/bridge-worker/src/index.js`
- `apps/bridge-worker/tests/worker.test.mjs`
- `apps/bridge-worker/wrangler.toml`
- `docs/ops/bridge/README.md`
- `docs/ops/bridge/current-status.json`
- `docs/ops/bridge/latest-mvp-process-review.json`
- `docs/ops/bridge/latest-weekly-review.json`
- `docs/ops/bridge/review-index.json`

Implementation truth:

- implemented a read-only Cloudflare Worker bridge for bounded review-evidence and authority-snapshot retrieval.
- implemented an allowlisted route-to-file endpoint model with API key authentication and a governance response envelope (`mode: READ_ONLY`, `execution_authority: false`, `mutation_allowed: false`, `ticket_activation_allowed: false`).
- implemented snapshot retrieval for `GET /health`, `GET /hedgr/status/authority-summary`, `GET /hedgr/reviews/latest-weekly`, `GET /hedgr/reviews/latest-mvp-process`, and `GET /hedgr/reviews/index`.
- added OpenAPI schema for GPT Actions and static JSON snapshot contracts under `docs/ops/bridge/`.
- recorded closeout assessment, verification controls, and post-closeout operating rules in `apps/bridge-worker/VERIFICATION.md`.
- completed ticket record reconciled in **§109**; operational verification evidence remains in `apps/bridge-worker/VERIFICATION.md` and does not create sequencing authority.

Implementation posture preserved:

- Class A informational support infrastructure only.
- read-only evidence retrieval; no POST, PUT, PATCH, or DELETE behavior; no dynamic file paths; no arbitrary repository browsing; no markdown parsing; no review summarization; no active-ticket inference; no next-work naming; no repo mutation; no ADR or governance authority creation.
- no `apps/frontend/**`, no `apps/frontend/lib/engine/**`, no backend runtime expansion, no customer-money movement, no evidence intake, no evidence acceptance, no provider selection, no market selection, no implementation authority, no sequencing authority, no Class B authority, no Copilot runtime authority, and no ADR status changes.

### OFFRAMP-GOV-001 - Off-Ramp Governance Framework (documentation-only governance / framework checkpoint)

Changed files:

- `docs/ops/governance/offramp/HEDGR_OFFRAMP_GOVERNANCE_FRAMEWORK.md`
- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/NOTION_GOVERNANCE_STAGING.md`

Implementation truth:

- established off-ramp as a doctrine-informed cross-cutting governance framework subordinate to the Constitutional Charter, MVP doctrine, Stability Engine read-only boundaries, `HEDGR_STATUS.md`, and the closed Class B governance / evidence program.
- recorded the institutional model that places off-ramp beside market strategy under Class B governance, with future evidence records remaining the subordinate implementation surface if separately authorized.
- defined constitutional alignment, responsibility model, Stability Engine relationship, Market Strategy relationship, Trust UX relationship, Class B evidence architecture, implementation gate model, dependency map, canonical terminology, and non-accepting ADR candidate domains.
- preserved the active ticket close order: research artifacts remain review drafts / decision-support inputs until the framework is merged, after which promotion may proceed as the next `OFFRAMP-GOV-001` closeout step.

Implementation posture preserved:

- documentation-only governance framework.
- no evidence intake, evidence acceptance, provider selection, market selection, provider outreach, ADR acceptance, implementation-preflight, implementation, staging, sandbox use, internal testing, live operations, custody, rails, stablecoin conversion, treasury operations, reconciliation operations, support operations, audit operations, ledger truth, accounting truth, Copilot execution, Class C automation, or customer fund movement authority.
- no `apps/`, `packages/`, `scripts/`, `.github/`, tests, backend, frontend implementation, `apps/frontend/lib/engine/**`, CI workflows, Copilot runtime, or ADR status changes.

### OFFRAMP-GOV-001 - Research promotion and closeout (documentation-only governance / supporting references)

Changed files:

- `docs/research/HEDGR_OFFRAMP_STRATEGY_AGENCY_AND_PAYOUT_INFRASTRUCTURE_RESEARCH.md`
- `docs/research/HEDGR_MVP_WALLET_RAILS_MARKET_STRATEGY_PAPER.md`
- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/NOTION_GOVERNANCE_STAGING.md`

Implementation truth:

- promoted the two review-draft research artifacts to canonical research paths only after the Off-Ramp Governance Framework was merged.
- marked both research artifacts as canonical decision-support research / supporting references under the framework, not governance authority.
- added explicit cross-links between the off-ramp framework, off-ramp companion research artifact, wallet/rails market strategy paper, and Class B evidence architecture.
- closed `OFFRAMP-GOV-001` as documentation-only governance after framework establishment plus research promotion.

Implementation posture preserved:

- documentation-only research promotion and governance closeout.
- no provider selection, no market selection, no evidence intake, no evidence acceptance, no evidence-state or registry-state change, no provider outreach, no ADR acceptance, no implementation-preflight, no implementation, no staging, no sandbox use, no internal testing, no live operations, no custody, no rails, no stablecoin conversion, no deposits, no withdrawals, no remittance, no treasury operations, no reconciliation operations, no support operations, no audit operations, no ledger truth, no accounting truth, no Copilot execution, no Class C automation, and no customer fund movement authority.

### OFFRAMP-GOV-002 - Off-Ramp Evidence Matrix Preparation Posture Mirror (documentation-only governance / status mirror)

Changed files:

- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/NOTION_GOVERNANCE_STAGING.md`

Implementation truth:

- mirrored the existence and non-authorizing posture of `docs/ops/governance/offramp/HEDGR_OFFRAMP_EVIDENCE_MATRIX_PREP_DRAFT.md` in repo-native authority without promoting the matrix beyond review-draft status.
- recorded Founder / HedgrOps approved response posture from the preparation draft §6A: same-name withdrawal hypothesis only; third-party remittance, payroll, supplier payout, and bulk disbursement out of scope; Hedgr-managed MNO prefunding rejected for MVP unless separately authorized; market evidence before provider preference; off-ramp evidence quality over general crypto adoption in market selection; chain selection open until endpoint/provider evidence exists; cash pickup as fallback/inclusion infrastructure, not default; providers lacking failure, refund, and reconciliation evidence disqualified from further consideration; the matrix remains a non-authorizing preparation / review-draft artifact, and later `EVID-INTAKE-B-002` source-pointer preservation does not promote it into evidence review or evidence acceptance.
- preserved **no** evidence intake, **no** provider outreach, **no** legal reliance, **no** market selection, **no** provider selection, **no** sandbox testing, **no** implementation, **no** ADR drafting, **no** Class B readiness, and **no** customer-money movement authority.

Implementation posture preserved:

- documentation-only status mirror and governance housekeeping.
- no evidence intake, evidence acceptance, evidence-state or registry-state change, provider outreach, legal reliance, market selection, provider selection, ADR acceptance, implementation-preflight, implementation, staging, sandbox use, internal testing, live operations, custody, rails, stablecoin conversion, treasury operations, reconciliation operations, support operations, audit operations, ledger truth, accounting truth, Copilot execution, Class C automation, or customer fund movement authority.
- no `apps/`, `packages/`, `scripts/`, `.github/`, tests, backend, frontend implementation, `apps/frontend/lib/engine/**`, CI workflows, Copilot runtime, or ADR status changes.

### EVID-INTAKE-B-002 - Bounded Class B Off-Ramp Market / Endpoint Source-Pointer Brief (documentation-only governance / intake-support)

Changed files:

- `docs/ops/governance/offramp/HEDGR_CLASS_B_OFFRAMP_MARKET_ENDPOINT_EVIDENCE_BRIEF.md`
- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/NOTION_GOVERNANCE_STAGING.md`

Implementation truth:

- created the governed Market / Endpoint Source-Pointer Brief for the Class B off-ramp readiness lane.
- preserved source pointers from repo-native governance artifacts, canonical decision-support research, and already-cited public provider / payment-system / regulatory sources without refreshing, requesting, reviewing, accepting, or scoring evidence.
- classified unordered candidate market / endpoint hypotheses by market / corridor, user class, primary endpoint, fallback endpoint, source class, source date, confidentiality tier, and `preserved_source_pointer_only` intake state.
- classified provider / endpoint source-pointer classes and future review placeholders for governance visibility only.
- restored **§7** / **§7a** to no-active-ticket posture on closeout.

Implementation posture preserved:

- documentation-only source-pointer preservation and classification.
- no evidence review, evidence acceptance, evidence rejection, evidence scoring, evidence evaluation, evidence sufficiency determination, blocker closure, gap closure, Evidence Registry modification, registry-row movement, evidence-state change, provider outreach, external evidence request, legal reliance, market selection, endpoint selection, provider selection, jurisdiction selection, chain selection, ADR drafting readiness, implementation-preflight, implementation, staging, sandbox use, internal testing, live operations, custody, rails, stablecoin conversion, deposits, withdrawals, treasury operations, reconciliation operations, support operations, complaint handling, incident handling, audit operations, ledger truth, accounting truth, Copilot execution, Class C automation, or customer fund movement authority.
- no `apps/`, `packages/`, `scripts/`, `.github/`, tests, backend, frontend implementation, `apps/frontend/lib/engine/**`, CI workflows, Copilot runtime, product copy, shipped route, prototype route, or ADR status changes.

### EVID-INTAKE-B-003 - Bounded Class B Off-Ramp Single-Hypothesis Evidence Intake Authority Entry (documentation-only governance / intake authority envelope)

Changed files:

- `docs/ops/governance/offramp/HEDGR_CLASS_B_OFFRAMP_KENYA_KES_MPESA_INTAKE_AUTHORITY_ENTRY.md`
- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/NOTION_GOVERNANCE_STAGING.md`

Implementation truth:

- created the governed single-hypothesis intake authority-entry artifact for `FRQ-OFFRAMP-001` — Kenya / KES same-name M-Pesa-primary withdrawal hypothesis.
- recorded a bounded authority envelope for what a subsequent governed intake ticket may preserve, receive, and classify under Layer A of the Class B Evidence Intake Authorization Brief.
- named exactly one hypothesis with explicit non-authorization boundaries: no market selection, no endpoint selection, no provider selection, no evidence review, no evidence acceptance, no registry-state change, no provider outreach, no legal reliance, no implementation, and no customer-money activity.
- restored **§7** / **§7a** to no-active-ticket posture on closeout.

Implementation posture preserved:

- documentation-only intake authority envelope.
- Kenya is an evidence-intake hypothesis frame only, not a launch-market decision; M-Pesa is a primary endpoint hypothesis only, not an approved endpoint.
- no evidence review, evidence acceptance, evidence rejection, evidence scoring, evidence evaluation, evidence sufficiency determination, blocker closure, gap closure, Evidence Registry modification, registry-row movement, evidence-state change, provider outreach, external evidence request, legal reliance, market selection, endpoint selection, provider selection, jurisdiction selection, chain selection, stablecoin selection, ADR drafting readiness, implementation-preflight, implementation, staging, sandbox use, internal testing, live operations, custody, rails, stablecoin conversion, deposits, withdrawals, treasury operations, reconciliation operations, support operations, audit operations, ledger truth, accounting truth, Copilot execution, Class C automation, or customer fund movement authority.
- no `apps/`, `packages/`, `scripts/`, `.github/`, tests, backend, frontend implementation, `apps/frontend/lib/engine/**`, CI workflows, Copilot runtime, product copy, shipped route, prototype route, or ADR status changes.

### EVID-INTAKE-B-004 - Kenya / KES M-Pesa Thesis Stress-Test Source-Pointer Classification (documentation-only evidence-intake tranche)

Changed files:

- `docs/ops/governance/offramp/HEDGR_CLASS_B_OFFRAMP_KENYA_KES_MPESA_SOURCE_POINTER_CLASSIFICATION.md`
- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/NOTION_GOVERNANCE_STAGING.md`

Implementation truth:

- created the governed source-pointer classification artifact for `FRQ-OFFRAMP-001` - Kenya / KES same-name M-Pesa-primary withdrawal hypothesis.
- preserved and classified already-available public, repo-native, and founder-provided non-confidential source pointers only.
- added a Kenya / KES / M-Pesa source register, domain classification table, provider-confirmation-needed map, legal-review-needed map, operational-evidence-needed map, trust UX risk notes, cash-pickup fallback / inclusion note, friction profile, no-go / defer signals, and founder / HedgrOps next-decision options.
- restored **§7** / **§7a** to no-active-ticket posture on closeout.

Implementation posture preserved:

- documentation-only source-pointer classification and thesis stress-test support.
- no evidence review, evidence acceptance, evidence rejection, evidence scoring, evidence evaluation, evidence sufficiency determination, blocker closure, gap closure, Evidence Registry modification, registry-row movement, registry-state change, evidence-state change, provider outreach, external evidence request, provider-specific review, provider ranking, provider preference formation, legal reliance, market selection, endpoint selection, endpoint approval, provider selection, jurisdiction selection, chain selection, stablecoin selection, ADR drafting readiness, implementation-preflight, implementation, staging, sandbox use, API keys, internal testing, live operations, production use, custody, deposits, withdrawals, stablecoin conversion, fiat payout, treasury operations, liquidity buffer operations, reconciliation operations, support operations, complaint handling, incident handling, audit operations, Class B execution, or customer fund movement authority.
- no `apps/`, `packages/`, `scripts/`, `.github/`, tests, backend, frontend implementation, `apps/frontend/lib/engine/**`, CI workflows, Copilot runtime, product copy, shipped route, prototype route, Evidence Registry state files, or ADR status changes.

### HOPS-REVIEW-B-001 - Founder / HedgrOps Kenya / KES M-Pesa Thesis Stress-Test Synthesis Review (documentation-only synthesis review)

Changed files:

- `docs/ops/governance/offramp/reviews/HEDGR_KENYA_KES_MPESA_THESIS_STRESS_TEST_SYNTHESIS_REVIEW.md`
- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/NOTION_GOVERNANCE_STAGING.md`

Implementation truth:

- created the Founder / HedgrOps synthesis review of the completed `EVID-INTAKE-B-004` Kenya / KES M-Pesa thesis stress-test findings.
- synthesized friction lessons across endpoint support, commercial permission, liquidity / prefunding, legal / regulatory perimeter, identity / same-name validation, cost / limits, status truth / reconciliation, support / dispute ownership, cash-pickup fallback, and Trust UX language.
- recommended `C. Authorize legal-review preflight` as the immediate next governed move, with `D. Authorize comparison against another market hypothesis, such as Philippines` as an optional later decision-support move only.
- restored **§7** / **§7a** to no-active-ticket posture on closeout.

Implementation posture preserved:

- documentation-only Founder / HedgrOps synthesis review / decision-support only.
- no new source evidence, evidence review, evidence acceptance, evidence rejection, evidence scoring, evidence evaluation, evidence sufficiency determination, blocker closure, gap closure, Evidence Registry modification, registry-row movement, registry-state change, evidence-state change, provider outreach, external evidence request, provider-specific review, provider ranking, provider preference formation, legal reliance, legal opinion, market selection, endpoint approval, endpoint selection, provider selection, jurisdiction selection, chain selection, stablecoin selection, ADR drafting readiness, implementation-preflight, implementation, staging, sandbox use, API keys, internal testing, live operations, production use, custody, deposits, withdrawals, stablecoin conversion, fiat payout, treasury operations, liquidity buffer operations, reconciliation operations, support operations, complaint handling, incident handling, audit operations, Class B execution, or customer fund movement authority.
- no `apps/`, `packages/`, `scripts/`, `.github/`, tests, backend, frontend implementation, `apps/frontend/lib/engine/**`, CI workflows, Copilot runtime, product copy, shipped route, prototype route, Evidence Registry state files, or ADR status changes.

### LEGAL-PREFLIGHT-B-001 - Kenya / KES M-Pesa Legal / Regulatory Preflight Review (documentation-only legal-preflight review)

Changed files:

- `docs/ops/governance/offramp/reviews/HEDGR_KENYA_KES_MPESA_LEGAL_REGULATORY_PREFLIGHT_REVIEW.md`
- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/NOTION_GOVERNANCE_STAGING.md`

Implementation truth:

- created the Founder / HedgrOps legal / regulatory preflight review for the Kenya / KES / M-Pesa same-name withdrawal thesis stress-test path.
- mapped issue-spotting and perimeter questions across authority basis, Kenya jurisdictional perimeter, VASP / digital asset perimeter, stablecoin usage, custody, non-custodial role claims, provider-of-record responsibility, conversion, fiat payout, payment / remittance / mobile-money, same-name validation, user class, KYC / AML / sanctions, liquidity, prefunding, fees / FX / spread, settlement finality, failed payout / refunds, complaint / dispute / consumer protection, privacy, audit / retention, Trust UX disclosure, provider outreach boundary, legal reliance boundary, implementation boundary, and Class B execution boundary.
- recommended either `B. Authorize counsel engagement / formal legal opinion under a separate ticket` if founder / HedgrOps wants to continue the Kenya hypothesis, or `A. No-go / defer Kenya hypothesis`; preserved comparison and source-pointer preservation as optional later decision-support options only.
- restored **§7** / **§7a** to no-active-ticket posture on closeout.

Implementation posture preserved:

- documentation-only legal / regulatory issue-spotting and perimeter mapping / decision-support only.
- no new external research, counsel contact, provider contact, formal legal opinion, legal reliance, legal sign-off, jurisdictional conclusion, evidence review, evidence acceptance, evidence rejection, evidence scoring, evidence sufficiency determination, blocker closure, gap closure, Evidence Registry modification, registry-row movement, registry-state change, evidence-state change, provider outreach, external evidence request, provider-specific review, provider ranking, provider preference formation, market selection, endpoint approval, endpoint selection, provider selection, chain selection, stablecoin selection, ADR drafting readiness, implementation-preflight, implementation, staging, sandbox use, API keys, internal testing, live operations, production use, custody, deposits, withdrawals, stablecoin conversion, fiat payout, treasury operations, liquidity buffer operations, reconciliation operations, support operations, complaint handling, incident handling, audit operations, Class B execution, or customer fund movement authority.
- no `apps/`, `packages/`, `scripts/`, `.github/`, tests, backend, frontend implementation, `apps/frontend/lib/engine/**`, CI workflows, Copilot runtime, product copy, shipped route, prototype route, Evidence Registry state files, or ADR status changes.

### COUNSEL-SCOPE-B-001 - Kenya / KES M-Pesa Counsel Scope Brief (documentation-only counsel-scope preparation)

Changed files:

- `docs/ops/governance/offramp/legal/HEDGR_KENYA_KES_MPESA_COUNSEL_SCOPE_BRIEF.md`
- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/NOTION_GOVERNANCE_STAGING.md`

Implementation truth:

- created the bounded counsel-scope preparation brief for the Kenya / KES / M-Pesa same-name withdrawal thesis stress-test path.
- organized existing repo-native issue-spotting material into counsel-ready factual assumptions, facts counsel must not assume, open factual dependencies, proposed counsel questions, provider fact dependencies, source packet pointers, requested counsel output types, reliance / non-reliance boundaries, and founder decision options.
- restored **§7** / **§7a** to no-active-ticket posture on closeout.

Implementation posture preserved:

- documentation-only counsel-scope preparation and founder decision-support only.
- no new external research, public-source refresh, counsel contact, provider contact, legal advice, formal legal opinion, legal reliance, legal sign-off, jurisdictional conclusion, counsel engagement, provider outreach, provider-specific review, commercial engagement, evidence review, evidence acceptance, evidence rejection, evidence scoring, evidence sufficiency determination, blocker closure, gap closure, Evidence Registry modification, registry-row movement, registry-state change, evidence-state change, market selection, endpoint approval, endpoint selection, provider selection, provider ranking, provider preference formation, chain selection, stablecoin selection, ADR drafting readiness, implementation-preflight, implementation, staging, sandbox use, API keys, internal testing, live operations, production use, custody, deposits, withdrawals, stablecoin conversion, fiat payout, treasury operations, liquidity buffer operations, reconciliation operations, support operations, complaint handling, incident handling, audit operations, Class B execution, or customer fund movement authority.
- no `apps/`, `packages/`, `scripts/`, `.github/`, tests, backend, frontend implementation, `apps/frontend/lib/engine/**`, CI workflows, Copilot runtime, product copy, shipped route, prototype route, Evidence Registry state files, or ADR status changes.

---

## 6e. Governed Parallelism — controlled Class B / backend / frontend lanes (GOV-PARALLEL-001)

**Status:** Accepted (Internal Decision Log **D-026**). Founder / co-architect review approved 2026-07-10, subject to `AGENTS.md` deny-by-default hardening (now recorded). Visibility remains **Internal** — not auto-exported as a public ADR.

**Governance ticket:** `GOV-PARALLEL-001` — documentation-only governance translation and lane activation (completed record **§120**).

**Procedural support (non-authorizing):** `docs/ops/governance/HEDGR_GOVERNED_PARALLEL_PASS_CHECKLIST.md` — reusable opening / execution / closeout checklist for Founder-approved governed-parallelism passes (`GOV-PARALLEL-002`, completed record **§124**). The checklist is subordinate procedural guidance only. It does **not** by itself authorize a parallel pass, activate tickets, preserve D-026 as standing concurrency authority, alter the singular-ticket default, or satisfy the convergence gate. **Controlled Parallelism v2** (active ticket naming) is recorded separately in **§6f** / Internal **D-029**.

**Authority model:** This section records the founder-approved operating position and the repo-native sequencing change required to run controlled parallel lanes. It is subordinate to `.cursorrules`, `AGENTS.md`, accepted ADRs **0013–0015** / **0017**, Class B non-execution posture, and **§7** / **§7a**. It does **not** widen Class B execution, custody, rails, conversion, settlement, legal reliance, or customer-money authority. A mutable status entry alone is not a general override of agent execution constraints.

### Founder-approved decision (quoted)

> Hedgr will run controlled parallel backend, frontend, and Class B governance lanes. Parallel engineering is limited to execution-neutral, reversible, provider-independent work. All provider-, rail-, custody-, conversion-, settlement-, legal-, and customer-money-dependent implementation remains gated by repo-native authorization.

### Founder / co-architect confirmation (2026-07-10)

Founder approval confirms concurrent activation of only these three explicitly named lanes:

- `PH-COMP-B-002` — Class B documentation and source-pointer preservation/classification
- `BE-FOUND-001` — Class A, execution-neutral backend foundation
- `FE-TRUST-001` — Class A, informational frontend and trust-surface

This approval does **not** establish unrestricted parallel ticket activation. Internal **D-026** is Accepted with Internal visibility and reversible posture. No public ADR export is required. The Kenya counsel path remains separate and unchanged (not paused, replaced, superseded, deprioritized, or closed by this decision).

### Decision (repo-native)

Hedgr will operate controlled parallel backend, frontend, and Class B governance lanes.

Backend and frontend work may progress only where it is:

- execution-neutral;
- reversible;
- provider-independent;
- market-independent;
- rail-independent;
- chain-independent;
- stablecoin-independent;
- custody-independent;
- incapable of moving or committing customer money;
- truth-preserving in product and system behaviour.

All provider-, rail-, custody-, conversion-, settlement-, legal-, and customer-money-dependent implementation remains separately gated.

### Rationale

The Class B governance lane is generating material product, operating-model, UX, and architecture intelligence. Serializing all engineering behind Class B would unnecessarily block reversible Class A and foundation work. Allowing unconstrained engineering would risk implicit provider selection, architecture lock-in, premature financial workflow assumptions, misleading product states, hidden execution authority, and governance being forced to ratify sunk-cost implementation. Controlled parallelism allows Hedgr to progress while preserving financial, legal, operational, and trust boundaries.

### Assumptions

- Class B work remains governance and evidence-led unless repo authority explicitly widens execution.
- Backend abstractions can remain independent of provider-specific semantics.
- Frontend trust and exception-state work can remain informational or synthetic.
- Synthetic states will not be presented as live operational truth.
- Future adapters and execution workflows may require material redesign after Class B findings.
- Repo-native governance can stop or narrow either engineering lane.

### Risks / trade-offs

- Abstractions may still encode hidden provider assumptions.
- Mock workflows may drift toward implied product commitments.
- Parallel work increases coordination requirements.
- Some foundation work may be discarded after provider or legal decisions.
- Database and API contracts may create premature lock-in.
- Ticket boundaries may be interpreted more broadly than intended.
- Frontend progress may create pressure to activate unavailable flows.

### Reversibility

**Reversible.** Backend and frontend work under this posture must be structured so it can be removed, replaced, refactored, feature-flagged, left disconnected from execution, or reverted without affecting customer funds. Deprecating this operating decision requires a new Decision Log row and restoration of prior singular **§7** posture; do not silently delete this record.

### Revisit / kill criteria

- A lane requires provider-specific behaviour to continue.
- A schema begins encoding custody, conversion, or settlement ownership.
- A frontend surface implies live execution or availability.
- Class B evidence contradicts a foundational assumption.
- Parallel lanes create material governance or review overload.
- Backend or frontend work begins driving market or provider selection.
- An unresolved legal dependency becomes necessary for implementation.
- The work cannot remain deny-by-default.
- Repo validation, security review, or trust review fails.

### Sequencing-model change (resolves singular-ticket conflict)

**Default rule (deny-by-default):** One active implementation ticket.

**Exception under this section (Accepted Founder-approved parallelism only):** **§7** may name **at most one active ticket per authorized lane** among:

1. **Lane A — Class B governance** (documentation / evidence / legal-preflight / comparison only, as already authorized);
2. **Lane B — Execution-neutral backend foundation** (Class A / foundation; non-executing);
3. **Lane C — Class A frontend and trust surfaces** (informational / synthetic; non-executing).

Each active lane ticket must carry its own bounded **§7a** brief with independent scope, stop conditions, verification, and rollback. Lanes may progress independently only inside their permitted scope. No active lane may widen, inherit, approve, or modify another lane’s authority without a separate Founder decision and repo-native governance update. No lane may connect to live Class B execution without satisfying the **convergence gate** below and a separate **§7** / **§7a** authority widening.

**Restore singular-ticket default when:** this decision is paused, deprecated, absent, or ambiguous; when lane naming or authority class/exclusions are incomplete; or when `AGENTS.md` deny-by-default exception conditions are not met.

Parallel authorization applies only to the explicitly named lanes. It does **not** authorize unrestricted multi-ticket execution. This change does **not** authorize additional Brand, Copilot-runtime, Class B execution, or Class C tickets by implication.

### Lane model

| Lane | Active ticket (when named in §7) | Execution class | Authority |
| ---- | -------------------------------- | --------------- | --------- |
| A — Class B governance | `PH-COMP-B-002` | Documentation-only Class B governance / evidence-intake tranche | Retains only authority already granted by **§7a** for `PH-COMP-B-002`; this section does not widen it |
| B — Backend foundation | `BE-FOUND-001` | Class A / execution-neutral backend foundation | Provider-independent stub/foundation only; deny-by-default; no customer-money path |
| C — Frontend trust surfaces | `FE-TRUST-001` | Class A informational / synthetic trust-surface | Truth-preserving presentation only; synthetic states must remain visibly non-live |

**Lane A may not:** select a market, provider, endpoint, rail, chain, or stablecoin; create legal reliance; authorize provider outreach, sandbox activity, custody, deposits, withdrawals, conversion, settlement, or Class B execution.

**Lane B may not:** live provider SDKs; provider-specific adapters; live webhooks; custody integration; wallet transaction execution; chain transactions; stablecoin conversion; treasury workers; payout orchestration; real-money reconciliation; production financial-provider credentials; automated compliance decisions; executable deposits/withdrawals; customer-money movement; production settlement logic; accounting claims; provider selection by architectural implication.

**Lane C may not:** enabled live withdrawal or deposit actions; provider branding; live provider availability; live fees / FX / limits; real payout timing; “instant” or “guaranteed” payout claims; endpoint / regulatory / chain / stablecoin selection; real-money receipts; executable transaction controls; production route activation of unavailable flows; misleading success states; customer-money activity.

### Convergence gate (Class B execution connection)

Engineering lanes remain disconnected from live financial activity until repo-native authority separately records the required decisions. Where applicable, the gate requires:

- market authorization; jurisdictional and legal posture; provider selection; provider legal-entity and licensing clarity; provider-of-record responsibility; endpoint approval; rail approval; chain approval; stablecoin approval; custody posture; conversion ownership; liquidity and prefunding ownership; same-name validation model; KYC/KYB/AML/sanctions allocation; source-of-funds and transaction-monitoring responsibility; quote / fee / spread / FX disclosure model; payout limits; failure and timeout semantics; cancellation rules; refund route; settlement finality; reconciliation source of truth; support ownership; complaint ownership; incident stop conditions; audit requirements; secrets and production-security posture; accepted ADRs where required; explicit **`HEDGR_STATUS.md`** authority widening.

**Explicit statements:**

- Completion of the backend or frontend lane does **not** satisfy the convergence gate.
- Architecture readiness is **not** execution readiness.
- UI completeness is **not** product availability.

### Non-authorization statement

This section does **not** authorize provider-specific implementation, legal reliance, market selection, endpoint / rail / chain / stablecoin selection, custody, conversion, settlement, provider outreach, sandbox or production integration, deposits, withdrawals, treasury or reconciliation operations, live financial support operations, customer-money movement, Class B execution, or Class C execution.

### Decision Log mirror (Internal D-026)

| Field | Value |
| ----- | ----- |
| **Decision ID** | D-026 |
| **Title** | Controlled parallel Class B governance, backend foundation, and Class A frontend lanes |
| **Status** | Accepted (Founder / co-architect confirmed 2026-07-10; `AGENTS.md` deny-by-default hardening required and recorded) |
| **Decision Type** | Ops / Architecture |
| **Strategic Horizon** | Short-term (MVP / immediate sprint) |
| **Visibility** | Internal (not auto-exported as public ADR) |
| **Date** | 2026-07-10 |
| **Repo authority** | This **§6e** section; activation in **§7** / **§7a**; closeout **§120**; `AGENTS.md` Ticket sequencing / governed parallelism exception |
| **Reversibility** | Reversible; singular-ticket default restores on pause / deprecation / absence / ambiguity |

**v1 pass status:** Completed. Named tickets `PH-COMP-B-002`, `BE-FOUND-001`, and `FE-TRUST-001` are closed (**§121**–**§123**). D-026 remains the lane-model / exception-framework authority; it is **not** standing concurrency for unnamed tickets. Active pass ticket naming lives in **§6f**.

---

## 6f. Founder dispositions (2026-07-10) — Kenya counsel defer + Controlled Parallelism v2

### 6f.1 Kenya counsel engagement — `COUNSEL-SEND-B-001` DEFER (Internal **D-028**)

**Status:** Accepted Founder disposition — **DEFER**  
**Visibility:** Internal  
**Date:** 2026-07-10  
**Decision Type:** Ops / Legal-path sequencing  
**Related artifacts:** `COUNSEL-B-001` packet draft (**§118**); `COUNSEL-SCOPE-B-001` (**§117**); `LEGAL-PREFLIGHT-B-001` (**§116**)

**Decision:** Defer authorization to send the Kenya counsel packet.

**Rationale (Founder):** Kenya work provided a valuable thesis stress test by exposing material legal, operational, support, liquidity, reconciliation, and trust-surface questions for a Class B same-name withdrawal path. Anticipated counsel-response lag and the absence of a near-term implementation or market-selection decision reduce the current value of initiating engagement. Sending now could create an open external dependency without a defined decision horizon and could incorrectly cause legal-process timing to influence UX research or Class B sequencing.

**Interpretation (binding):**

- does **not** reject Kenya;
- does **not** establish a negative legal conclusion;
- does **not** close the Kenya thesis;
- does **not** infer that Kenya is unsuitable;
- does **not** authorize reliance on internal legal interpretations;
- does **not** authorize Class B execution.

**Disposition:** Kenya remains the primary thesis stress test. Completed Kenya artifacts remain valid governance and evidence-preparation work but do **not** create implementation, legal-reliance, or market-selection authority.

**Revisit conditions** (any one may reopen Founder reconsideration):

- a named Kenya market or pilot decision requires legal input;
- a credible provider or operating model narrows the relevant questions;
- a partnership or regulatory development materially changes the evidence posture;
- counsel input can resolve a defined go/no-go decision within a useful sequencing window;
- the Founder explicitly reauthorizes engagement through repo-native governance.

**Current disposition:** `COUNSEL-SEND-B-001`: **DEFER**. No packet is authorized to be sent. No successor Kenya legal ticket is active unless separately named in **§7** / **§7a**.

| Field | Value |
| ----- | ----- |
| **Decision ID** | D-028 |
| **Title** | Defer Kenya counsel engagement (`COUNSEL-SEND-B-001`) |
| **Status** | Accepted — DEFER |
| **Visibility** | Internal |
| **Date** | 2026-07-10 |
| **Repo authority** | This **§6f.1**; mirrored in **§7** |
| **Reversibility** | Reversible under revisit conditions above; does not expire Kenya thesis |

### 6f.21 Controlled Parallelism v21 — `CLASS-A-VAL-002` + `NARRATIVE-007` + `SE-REASON-001` (Internal **D-076**)

**Status:** **Accepted; superseded as the current concurrency envelope by §6f.22 / v22 on its permanent-main activation.** Retained underlying authority for named tickets Lane V `CLASS-A-VAL-002` and Lane E `SE-REASON-001`. Founder-approved 2026-08-14; activation **§204**. Lane N `NARRATIVE-007` later completed under Internal **D-080** / **§212** without adding a fourth named lane or altering Lane V or Lane E. Visibility is **Internal** and is not auto-exported as a public ADR. Later Internal **D-077** / **§§205–206** supplied and closed `CLASS-A-VAL-002-ORIENT-001` inside Lane V without adding a fourth named lane. Later Internal **D-083** / **§215** activated nested `SE-REASON-001-EVID-001` inside Lane E; Internal **D-084** / **§216** records its Founder disposition and closes only that nested ticket. Internal **D-098** / **§230** separately activated nested `SE-REASON-001-RETEST-001` inside the unchanged Lane E parent; Internal **D-121** / **§253** accepts its qualifying fixed-instrument evidence and closes only that nested retest. Internal **D-142** / **§274** historically activated `SE-REASON-001-EVID-INTERP-001`; D-143 / §275 retains its bounded evidence and closes only that nested exercise. Lane V / Lane E parent concurrency remains unchanged; no additional lane or further successor is created.

**Current nested research authority:** Internal **D-145** / **§277** records verified technical closeout of nested Lane V `CLASS-A-VAL-002-REACT-TYPES-001` after PR #531 merged at `f85e1e07c57f44432df03917da3e431b9250e1b7`, required checks passed and the production deployment was verified. D-144 / §276 is completed historical activation authority. Both parent `CLASS-A-VAL-002` and parent `SE-REASON-001` remain open with no active nested ticket. D-143 / §275 bounded RETAIN evidence and Controlled Parallelism v21 remain unchanged. Participant distribution stays paused pending human protocol rehearsal/timing and explicit Founder disposition; About stays frozen/published. No successor, model acceptance, parent closeout, financial capability or cross-lane authority follows. `NO CROSS-LANE IMPACT`.

**Authority basis:** **§6e** / D-026 lane-model / exception-framework + Founder disposition of 14 August 2026 to activate a bounded parallel Stability Engine research lane while `CLASS-A-VAL-002` continues unchanged + Internal **D-076** + explicit **§7** / **§7a** naming + activation **§204** + governing frame `docs/ops/stability-engine/research/HEDGR_STABILITY_ENGINE_REASONING_RESEARCH_BRIEF.md`. Lane N `NARRATIVE-007` continues unchanged under Internal **D-074** / **§202** and Internal **D-075** / **§203**. Prior Controlled Parallelism v20 / D-074 remains historically valid for Lane N origin and is completed historical concurrency only.

**Founder-approved concurrent activation (only these named lanes/tickets):**

| Lane | Ticket | Authority class | Notes |
| --- | --- | --- | --- |
| V — Class A product validation | `CLASS-A-VAL-002` | Class A informational / synthetic product validation | Continues under its existing §7a authority; Internal **D-077** / **§§205–206** later supplied and closed `CLASS-A-VAL-002-ORIENT-001` inside this lane without changing D-076 named-lane concurrency |
| N — Human customer-narrative translation | `NARRATIVE-007` | Class A informational / non-authorising narrative governance and candidate translation | Completed under Internal **D-080** / **§212**; Lane N idle; Human Narrative Lead remains historical `PROPOSE_ONLY` origin; Customer One-Pager v2.0 Accepted / Frozen at the named vNext path; v1.0 superseded / frozen historical; publication remains unauthorized |
| E — Stability Engine reasoning research | `SE-REASON-001` | Class A informational research only; Yellow decision lane; no widening beyond informational concepts | Parent remains open; D-121 / §253 closes only the completed D-098 nested retest; research only; no product refinement, asset expansion, or execution authority |

**Lane E named files:**

- `docs/ops/stability-engine/research/HEDGR_STABILITY_ENGINE_REASONING_RESEARCH_BRIEF.md` — governing frame
- `docs/ops/stability-engine/research/HEDGR_STABILITY_FUNCTION_MODEL.md` — retained only as part of the non-canonical research architecture under Internal **D-084** / **§216**; not accepted as institutional or financial truth
- `docs/ops/stability-engine/research/HEDGR_STABILITY_STATE_MODEL.md` — retained only as part of the non-canonical research architecture under Internal **D-084** / **§216**; not accepted as institutional or financial truth
- `docs/ops/stability-engine/research/HEDGR_STABILITY_INTERPRETATION_TESTS.md` — retained only as part of the non-canonical research architecture under Internal **D-084** / **§216**; not accepted as institutional or financial truth
- `docs/ops/stability-engine/research/HEDGR_STABILITY_REASONING_EVIDENCE_REVIEW.md` — completed nested Internal **D-083** / **§215** evidence-review memo disposed under Internal **D-084** / **§216**; does not widen D-076 named-file authority into retest, product, engine, UX, Copilot, data, execution, or translation work
- `docs/ops/stability-engine/research/HEDGR_STABILITY_REASONING_INDEPENDENT_RETEST_INSTRUMENT.md` — immutable D-098 fixed reviewer-facing instrument; retained byte-unchanged at SHA-256 `0415084d50a3056e8d8faa0b9f532bc930271659391c3ff510ac9f1072c7bc43`
- `docs/ops/stability-engine/research/HEDGR_STABILITY_REASONING_INDEPENDENT_RETEST_READOUT.md` — qualifying ISO-A / ISO-B / ISO-C convergence evidence retained under Internal **D-121** / **§253**; contaminated cohort quarantined; BR-05 F1/F4 seam unresolved; not model acceptance or generalisable validity evidence
- `docs/ops/HEDGR_STATUS.md`
- `AGENTS.md`

**Lane independence (binding):**

- `SE-REASON-001` cannot alter Lane V research scope, participant instrument, distribution posture, evidence domains, thresholds, decision rule, timing, stop conditions, rollback, closeout, or the synthetic journey.
- `SE-REASON-001` cannot alter Lane N frozen sources, D-075 candidate-revision authority, publication posture, or closeout.
- `NARRATIVE-007` cannot alter Lane E research scope, artifacts, dispositions, or stop conditions.
- `CLASS-A-VAL-002` evidence cannot automatically trigger Lane E product translation, engine implementation, or architecture adoption.
- No lane widens, inherits, approves, modifies, pauses, or closes another.
- Completion of any lane does not satisfy the Class B convergence gate, accept institutional evidence, authorize public positioning, or authorize customer-money activity.
- Cross-lane default: `NO CROSS-LANE IMPACT`. Material assumption or authority change: `AUTHORITY CHANGE REQUIRED — STOP`.
- Closing or pausing Lane E restores the prior v20 two-lane V / N posture unless a later Founder decision explicitly names otherwise. Closing Lane N does not close Lane E.

**Non-authorization statement:** D-076 does not authorize modification of `CLASS-A-VAL-002`; nested refinement of the synthetic journey; new participant-facing Stability Engine functionality; live macro or market-data integrations; collection of new participant financial data; custody or customer-money activity; automated allocation or rebalancing; asset or provider admission; target portfolio weights; personalised investment instructions; live recommendations; production execution; expansion into property, infrastructure, private credit, gold, or other RWAs; legal, regulatory, provider, or liquidity claims; doctrine or ADR change; Evidence Register acceptance; Class B / Class C; or any financial execution-authority widening. Yellow classification does not authorize external commitments, customer-money behaviour, live financial integrations, or automated allocation. Kenya counsel remains **DEFER**. Green Lane classification does **not** independently activate or widen this pass (ADR **0025** / **§6g**).

**Reversibility:** Revert D-076 / §204 / §6f.21 / §7 / §7a Lane E naming, remove unaccepted Lane E research outputs if created, reconcile `AGENTS.md`, and restore Controlled Parallelism v20 / D-074 as the active two-lane V / N pass. Do not modify Lane V, Lane N, frozen narrative sources, or financial execution posture during rollback.

| Field | Value |
| --- | --- |
| **Decision ID** | D-076 |
| **Title** | Controlled Parallelism v21 — `CLASS-A-VAL-002` + `NARRATIVE-007` + `SE-REASON-001` |
| **Status** | Accepted and active |
| **Visibility** | Internal |
| **Date** | 2026-08-14 |
| **Repo authority** | This **§6f.21**; activation **§204**; §7 / §7a; `AGENTS.md` governed-parallelism exception |
| **Reversibility** | Reversible; close or pause Lane E and restore the prior V / N concurrency without altering Lane V, Lane N, or financial execution authority |

#### 6f.21a Completed temporary repo-adapter support amendment — `AGENT-SKILL-PARITY-001` (Internal **D-100**, closed under Internal **D-120** / **§252**)

**Status:** **COMPLETED — VERIFIED TECHNICAL CLOSEOUT.** Founder-approved 2026-08-29 as one bounded support-only amendment to Controlled Parallelism v21; implementation merged in PR **#480** and Internal **D-120** / **§252** closes the temporary amendment. It created no standing lane, reopened no Lane N or Lane R authority, and changed none of the underlying D-076 Lane V / Lane E contract.

**Authority basis:** Explicit Founder approval of `AGENT-SKILL-PARITY-001` on 29 August 2026 in the current governed command flow + **§6e** / Internal **D-026** deny-by-default parallelism framework + Controlled Parallelism v21 / Internal **D-076** / **§6f.21** + explicit **§7** / **§7a** naming + activation Internal **D-100** / **§232**.

**Founder-approved concurrent scope (historical; completed for repository support):**

| Track | Ticket | Authority class | Notes |
| --- | --- | --- | --- |
| Lane V | `CLASS-A-VAL-002` with no active nested refinement | Class A informational / synthetic product validation | Internal **D-113** / **§245** closes ABOUT-001 and its D-112 verification-only amendment as completed historical authority; participant distribution remains paused pending live-Form verification |
| Lane E | `SE-REASON-001` with nested `SE-REASON-001-RETEST-001` | Class A informational / Yellow research only | Continues unchanged under D-076 and D-098; D-099 remains direction only |
| Temporary repository support | `AGENT-SKILL-PARITY-001` | Class A / execution-neutral agent-adapter configuration | Completed under Internal **D-120** / **§252** after PR **#480**; no standing lane or product authority |

**Implementation files:**

- `.agents/skills/source-command-adversarial-review/SKILL.md`
- `.agents/skills/source-command-bridge-snapshot-refresh-handoff/SKILL.md`
- `.agents/skills/source-command-closeout/SKILL.md`
- `.agents/skills/source-command-execution/SKILL.md`
- `.agents/skills/source-command-governance/SKILL.md`
- `.agents/skills/source-command-mvp-process-review/SKILL.md`
- `.agents/skills/source-command-propose-next-ticket/SKILL.md`
- `.agents/skills/source-command-weekly-review/SKILL.md`
- `.agents/skills/README.md`

**Authority-reconciliation surfaces only:** `docs/ops/HEDGR_STATUS.md`, `AGENTS.md`, and `docs/ops/bridge/repo-authority-projection.json`.

**Canonical-source contract:** `.cursor/commands/*.md` remains canonical for the eight source commands. Each imported `SKILL.md` is an adapter wrapper whose embedded command body must remain semantically identical to its corresponding canonical command. The `.agents/skills` copies must not be independently edited. Parity and skill validity must be verified before commit. This ticket does not authorize a generator, sync script, CI integration, or command-source rewrite.

**Independent stop / rollback:** Stop if adoption requires changing canonical command meaning, adding scripts or CI, widening permissions, introducing credentials or external connections, or affecting any product, research, narrative, Bridge, or financial boundary. Rollback is removal of the nine adapter files plus revert of D-100 / **§232**, this **§6f.21a** amendment, current **§7** / **§7a** support naming, `AGENTS.md` reconciliation, and generated RAP provenance. Lane V and Lane E remain unchanged throughout.

**Closeout outcome:** Internal **D-120** / **§252** closes `AGENT-SKILL-PARITY-001`, removes it from current **§7** / **§7a** active naming, and returns the active parallelism statement to unamended Controlled Parallelism v21 without altering D-076, D-098, or D-099.

#### 6f.21b Completed temporary mobile-native readiness support amendment — `MOBILE-NATIVE-READINESS-001` (Internal **D-122**, closed under Internal **D-123** / **§255**)

**Status:** **COMPLETED — VERIFIED TECHNICAL CLOSEOUT.** Founder-approved 2026-09-04 as one bounded support-only amendment to Controlled Parallelism v21; implementation merged in PR **#487** and Internal **D-123** / **§255** closes the temporary amendment. It created no standing lane, reopened no completed lane or nested ticket, and changed none of the underlying D-076 Lane V / Lane E contract.

**Authority basis:** Explicit Founder approval of `MOBILE-NATIVE-READINESS-001` on 2026-09-04 in the current governed command flow + **§6e** / Internal **D-026** deny-by-default parallelism framework + Controlled Parallelism v21 / Internal **D-076** / **§6f.21** + explicit **§7** / **§7a** naming + activation Internal **D-122** / **§254**.

**Founder-approved concurrent scope:**

| Track | Ticket | Authority class | Notes |
| --- | --- | --- | --- |
| Lane V | `CLASS-A-VAL-002` with no active nested refinement | Class A informational / synthetic product validation | Unchanged; participant distribution remains paused pending live-Form verification |
| Lane E | `SE-REASON-001` with no active nested ticket | Class A informational / Yellow research only | Unchanged; D-121 closes only the D-098 nested retest and D-099 remains direction only |
| Temporary architecture-readiness support | `MOBILE-NATIVE-READINESS-001` | Class A / execution-neutral documentation and characterization | Completed under Internal **D-123** / **§255** after PR **#487**; no standing lane, architecture adoption, product mutation, or financial capability |

**Implementation files:**

- `docs/ops/mobile-native/HEDGR_NATIVE_READINESS_BASELINE.md`
- `docs/ops/mobile-native/HEDGR_PLATFORM_BOUNDARY_REGISTER.md`
- `docs/ops/mobile-native/HEDGR_NATIVE_DECISION_SCORECARD.md`
- `docs/ops/mobile-native/HEDGR_NATIVE_READINESS_CONTRACT_FIXTURE.json`
- `apps/frontend/__tests__/mobile-native-readiness-contract.test.ts`

**Authority-reconciliation surfaces only:** `docs/ops/HEDGR_STATUS.md`, `AGENTS.md`, and `docs/ops/bridge/repo-authority-projection.json`.

**Independent stop / rollback:** Stop if readiness characterization requires runtime code movement or mutation, a new dependency, an Expo / React Native / Capacitor / Swift / Kotlin adoption decision, a PWA manifest or service worker, UI or product-copy change, Form or participant-protocol change, live data or network access, CI or deployment change, or any engine, accounting, provider, custody, rail, settlement, recommendation, customer-money, Lane V, Lane E, Lane N, or Lane R change. Rollback is removal of the five implementation files plus revert of D-122 / **§254**, this **§6f.21b** amendment, current **§7** / **§7a** support naming, `AGENTS.md` reconciliation, and generated RAP provenance. Lane V and Lane E remain unchanged throughout.

**Closeout outcome:** Internal **D-123** / **§255** closes `MOBILE-NATIVE-READINESS-001`, removes it from current **§7** / **§7a** active naming, and returns the active parallelism statement to unamended Controlled Parallelism v21. The retained artifacts remain non-authorizing decision inputs; no framework selection, extraction ticket, or successor may be inferred from technical completion.

#### Dated temporary-support authorisation — Authority Legibility Hygiene (2026-09-16)

**Verified technical closeout (2026-09-16):** `AUTHORITY-LEGIBILITY-001` completed through PR #544 at `b3f08f753da671ecc7deafcd15d3fa0491b5eb3c`. The invariant is recorded in the existing AGENTS Authority Model. The existing RAP commands now report bounded, non-blocking narrative-lag and local-main-history diagnostics outside the generated projection. All 41 Bridge tests, full validation (including 876 frontend tests, TypeScript, lint and repo gates), production build, 96/96 local browser tests, required hosted checks and the automatic convergence review passed. After merge, the RAP command and all 41 Bridge tests passed again on permanent main. Identical-source comparison proved old/new generator RAP output byte-identical. No schema, validator, policy, source allow-list, Worker runtime, CI or dependency change occurred.

**Closeout effect:** On permanent-main merge of this closeout record, the temporary support exception expires and §7 / §7a name no further implementation ticket. Both parents remain open with no nested ticket. The dated authorisation and original brief below are retained as completed historical authority, not standing delegation. No D-number is assigned/reserved and no successor is inferred. The source's subordinate §2 `NARRATIVE-007` reference remains visible as `SUPERSEDED_LANE_NARRATIVE`, with effect on authority: none; arbitrary prose and external draft/review artefacts remain steward concerns. The transient source-revision warning on the squashed implementation projection is addressed only by the already-required permanent-main provenance rebind, not by source or decision repair. Historical records, D-150 / D-148 closeouts, D-146 direction, D-143 retained evidence, parent scope, participant-distribution pause, frozen About and financial classes remain unchanged. **NO CROSS-LANE IMPACT**.

**Closeout delivery / rollback:** Change only AGENTS.md, this status file, the existing Bridge README evidence and deterministic RAP. Commit authority before generation, run full validate and hosted checks, then deliver a separate one-file permanent-main rebind. Reversal remains a scoped diagnostic/operator revert and regenerated evidence with explicit governance disposition; no historical rewrite, migrated numbering, customer state or financial state is involved.


**Historical activation status:** Founder-approved governance delivery; implementation effective only on permanent-main merge of this record and the matching §7 / §7a brief. No D-number is assigned or reserved. This dated record is the decision reference.

**Authority:** In this Codex conversation, after the implementation start check found no permanent-main authority, the Founder explicitly instructed: “Approved follow governance process to authorise work. Implementation owner and scoping as per brief.” This authorises recording and delivering the bounded scope below; the earlier direction alone was not activation.

**Bounded exception:** Permit only temporary non-lane repository support `AUTHORITY-LEGIBILITY-001` alongside the existing Controlled Parallelism v21 parents `CLASS-A-VAL-002` and `SE-REASON-001`. This explicitly supplies the support exception; it is not inherited from D-100, D-122, a parent ticket, Green classification or stale narrative. Both parents retain their existing authority, exclusions, independent stop conditions and rollback, with no active nested ticket. No additional lane or standing concurrency is created. The support exception expires at this ticket's verified closeout or explicit revocation; it has no successor by inference. Parent scope, D-150 / D-148 closeouts, D-146 operating direction, D-143 retained evidence, paused participant distribution and frozen/published About remain unchanged. **NO CROSS-LANE IMPACT**.

**Owner / controls:** Founder owns the invariant. Codex is the bounded implementation owner. HedgrOps / repo steward retains existing governance review responsibility. Yellow operational/governance scrutiny; financial execution class unchanged / not applicable. Exact scope, validation, conflict escalation and independent rollback are in §7a. Implementation must wait for permanent-main verification; this branch or a fresh RAP cannot substitute.

---

### 6f.22 Controlled Parallelism v22 — retained V/E scope; Lane G deferred

**Current disposition (2026-09-19):** §285 defers the previously active Lane G addition and D-151 retest, without cancelling the research question or altering V/E authority. The 2026-09-18 §283 pass and 2026-09-19 D-151 / §284 activation remain historical provenance. Only V/E retain active scope in this envelope; D-076 remains their underlying contract. This deferral creates no new lane, ticket or D-number. Subsequent §287 activated one nested Lane E documentation exercise; §288 retains its output and closes that exercise. Subsequent §289 activated the scoped-interface documentary ticket; §290 retains it and closes that nested exercise with no successor within retained V/E concurrency. Founder Only decision classification; no public ADR export.

| Lane | Current ticket state | Authority class / current scope |
| --- | --- | --- |
| V — Class A product validation | `CLASS-A-VAL-002` | §299 closes only the bounded scenario stimulus on effective completion merge/rebind; no active nested ticket afterward. The §298 preflight remains RETAINed. `CLASS-A-VAL-002-WEEKEND-PREP-001` remains deferred with its released pulse and remaining duties preserved |
| E — Stability Engine reasoning research | `SE-REASON-001` | Existing Class A informational / Yellow parent; no active nested ticket after §290 RETAIN and closeout of `SE-REASON-001-INTERFACE-001`; no further authoring or successor; §288 retention and D-143 unchanged |
| G — GTM market discovery | None active; `GTM-MARKET-DISCOVERY-001` deferred | First desk brief retained; D-151 digital cycle deferred, not cancelled. No current research/intake/analysis authority; §285 working audience is strategic hypothesis only |

**Learning sequence:** Working audience hypothesis → coherent MVP → separately governed user exposure → observed behaviour → behavioural-market validation → retain/revise/narrow. Formal pre-MVP behavioural proof does not gate already-authorized productisation. Neither MVP coherence nor elapsed time automatically restarts G. Ghana/Kenya/Philippines remain unselected contexts; all exposure, data and financial gates remain separate.

**Review / restart:** Preserve the research question, prior decision and protocol with deferral notices. No D-151 evidence-supported terminal outcome is invented. Its old collection window and sample plan are inactive. Future G work requires explicit new §7 / §7a activation with current scope, consent/data/exposure controls and expiry. Independent V/E stop conditions, verification and rollback remain unchanged.

**Rollback:** Reverting this documentation does not automatically reactivate D-151 or restore its expired/currently deferred intake plan; any restart needs fresh Founder approval and recorded authority. Preserve historical evidence and applicable consent/retention duties. No completed ticket is revived. Class B convergence, Kenya counsel DEFER, retired Green delegation and all financial permissions remain unchanged. **NO CROSS-LANE EXECUTION IMPACT**.

---

### 6f.27 Finite non-lane security-support exception: `SEC-DEPS-002`

**EXPIRED — effective §447:** Source #1057, sole-JSON rebind #1058 and fetched-main RAP PASS completed at 9d108ac3. The endpoint below is fulfilled; it supplies no continuing support or lockfile permission.

**Closeout endpoint (§447):** Dependency batch #999, bridge removal #1016 and conditional D3 #1056 are delivered. Only this ticket's independently verified closeout source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS remain; those gates close SEC-DEPS-002 and expire §6f.27. No runtime, D3, dependency batch, lockfile work, standing support or continuing overlap permission resumes. Completed terms are indexed in [history](history/RELOCATION_INDEX.md).

**Continuing controls until expiry:** Governance source records serialise on main, with no same-file or lockfile work and research priority. A current-authority, scope or resource conflict stops for Founder disposition. Each ticket retains independent stops and rollback; one governed runtime revert with source occupancy reconciliation and separate §364 rebind where applicable remains rollback. SEC-DEPS-004 retains only its own §6f.34/§446 scope; CI-EFF-001 and IDENTITY-001 inherit no permission. Parent, bounded §437 research release, SME, §409 and §438 D1 controls remain. NO CROSS-LANE IMPACT.

### 6f.30 Finite non-lane governance/documentation exception: `OPS-GOV-STATUS-RESTRUCTURE-001`

**SEC-DEPS-007 closeout (§477/§6f.45):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain. Those gates close SEC-DEPS-007 and expire §6f.45 and its overlap permission. No implementation or lockfile authority transfers. Same-file, manifest and lockfile exclusion, serial governance sources, research priority, independent stops and rollback apply.

**SEC-DEPS-006 closeout (§475/§6f.44):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates close SEC-DEPS-006 and expire §6f.44/all overlap permission. No implementation/lockfile authority resumes or transfers; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority, independent stops and rollback.

**SEC-DEPS-003 Vitest closeout (§473/§6f.43):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates close SEC-DEPS-003 and expire §6f.43/all overlap permission. No implementation or lockfile authority resumes or transfers. No concurrent same-file, manifest or lockfile work; source records serialise on main with research priority, independent stops and rollback.

**SEC-DEPS-003 sharp closeout (§468/§6f.42):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates expire §6f.42 and all its overlap permission. No implementation permission resumes or transfers. No concurrent same-file, manifest or lockfile work; source records serialise on main with research priority, independent stops and rollback.

**ZOD-CVE-CI-001 closeout (§460/§6f.40):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates expire §6f.40 and all its overlap permission. No implementation permission resumes or transfers; this ticket retains only its own contract. No concurrent same-file work; governance source records serialise on main with research priority, independent stops and rollback.

**SEC-TEST-001 closeout effective (§456/§6f.38):** Source #1079, separate sole-JSON #1080 and fetched-main RAP PASS completed at 6922c516; SEC-TEST-001 is closed and §6f.38/all overlap permission expired. No former permission resumes; this ticket retains its own contract. No ticket holds pnpm-lock.yaml authority.

**SEC-DEPS-003 slice-1 closeout effective (§454/§6f.37):** Source #1074, separate sole-JSON #1075 and fetched-main RAP PASS completed at ee524fd6; slice 1 is closed and §6f.37 expired. SEC-DEPS-003 / #24 stay open; no former permission resumes. No ticket holds pnpm-lock.yaml authority.

**ZOD-CVE-001 closeout (§452/§6f.36):** Only its independently verified source closeout, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates expire all its overlap permission. No permission transfers; this ticket retains its own contract. No concurrent same-file work; source records serialise on main with research priority, independent stops and rollback. ZOD-CVE-001 has no lockfile authority.

**Closeout disposition (§441):** Implementation permission is consumed by #1030. Close OPS-GOV-STATUS-RESTRUCTURE-001 and expire this exception only after the independently verified §441 source closeout merge, its separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. The bounded terms below govern the remaining closeout lifecycle until expiry; no continuing support, overlap or successor permission follows. D1/D2 remain current in §438 and the §7a continuing statement; §439 retains the spec/brief provenance correction. No operation on SEC-DEPS-002 follows.

**Founder authority / placement (§438):** One finite non-lane ticket, separate from research. It creates no new lane, nested ticket, D-number, release gate or standing delegation. Source merge, a separate independently verified sole-JSON permanent-main §364 rebind and a fetched-main RAP PASS establish activation. V/E under §6f.22 and D-076 remain unchanged; G is deferred.

**Bounded overlap:** It may coexist with open SEC-DEPS-002 solely for that ticket's remaining conditional 27 Oct 2026 D3 PR and governed closeout.
- No same-file edits with D3 or closeout. This ticket does not touch `validate.yml`, manifests or the lockfile.
- Source records serialise on main. If a SEC-DEPS-002 record lands first, this ticket re-pins to the new `B_exec`, regenerates and re-verifies.
- Research keeps priority on any conflict, and this ticket stops.
- Neither ticket inherits the other's permission, tests, evidence or closeout.

**Expiry:** This exception expires only on the ticket's independently verified technical closeout source merge, its separate sole-JSON §364 rebind and a fetched-main RAP PASS. No continuing support or successor permission follows.

### 6f.31 Finite non-lane CI-support exception: `CI-EFF-001`

**SEC-DEPS-007 closeout (§477/§6f.45):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain. Those gates close SEC-DEPS-007 and expire §6f.45 and its overlap permission. No implementation or lockfile authority transfers. Same-file, manifest and lockfile exclusion, serial governance sources, research priority, independent stops and rollback apply.

**SEC-DEPS-006 closeout (§475/§6f.44):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates close SEC-DEPS-006 and expire §6f.44/all overlap permission. No implementation/lockfile authority resumes or transfers; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority, independent stops and rollback.

**SEC-DEPS-003 Vitest closeout (§473/§6f.43):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates close SEC-DEPS-003 and expire §6f.43/all overlap permission. No implementation or lockfile authority resumes or transfers. No concurrent same-file, manifest or lockfile work; source records serialise on main with research priority, independent stops and rollback.

**SEC-DEPS-003 sharp closeout (§468/§6f.42):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates expire §6f.42 and all its overlap permission. No implementation permission resumes or transfers. No concurrent same-file, manifest or lockfile work; source records serialise on main with research priority, independent stops and rollback.

**ZOD-CVE-CI-001 closeout (§460/§6f.40):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates expire §6f.40 and all its overlap permission. No implementation permission resumes or transfers; this ticket retains only its own contract. No concurrent same-file work; governance source records serialise on main with research priority, independent stops and rollback.

**SEC-TEST-001 closeout effective (§456/§6f.38):** Source #1079, separate sole-JSON #1080 and fetched-main RAP PASS completed at 6922c516; SEC-TEST-001 is closed and §6f.38/all overlap permission expired. No former permission resumes; this ticket retains its own contract. No ticket holds pnpm-lock.yaml authority.

**SEC-DEPS-003 slice-1 closeout effective (§454/§6f.37):** Source #1074, separate sole-JSON #1075 and fetched-main RAP PASS completed at ee524fd6; slice 1 is closed and §6f.37 expired. SEC-DEPS-003 / #24 stay open; no former permission resumes. No ticket holds pnpm-lock.yaml authority.

**ZOD-CVE-001 closeout (§452/§6f.36):** Only its independently verified source closeout, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates expire all its overlap permission. No permission transfers; this ticket retains its own contract. No concurrent same-file work; source records serialise on main with research priority, independent stops and rollback. ZOD-CVE-001 has no lockfile authority.

**SEC-DEPS-005 closeout (§450/§6f.35):** Its writer/overlap authority expires only on its independently verified closeout source merge, separate sole-JSON §364 rebind and fetched-main RAP PASS. No permission transfers; this ticket keeps its independent contract. Source records serialise, with same-file exclusion, research priority, independent stops and rollback.

**Effect / scope:** Only CI-EFF-001 activates after §442 source merge, a separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. §7a fixes its executable scope. This finite repository-support exception adds no lane, nested ticket, standing delegation or successor. The runtime PR cannot merge before the separate evidence-rule source record and its own rebind/RAP gates are effective.

**Coordination:** Coexistence with §6f.27 covers only the remaining conditional D3 under §446 and governed closeout. CI-EFF-001 never edits the `SEC-DEPS-001 dependency audit` step in `validate.yml`. D3 targets that named step alone. No concurrent open PRs edit `validate.yml`; whichever delivery merges second rebases and receives fresh exact-head verification. Governance source records serialise on main. A STATUS same-file conflict, research-priority conflict or wider need stops this work. Neither ticket operates on or inherits the other's scope. IDENTITY-001 Step 0 coexists only under §6f.32/§444, without operating on this ticket; validate.yml pinning waits for D3 and this ticket's scanner-switch disposition.

**Expiry / rollback:** Keep CI-EFF-001 open through seven full post-merge observation days, the named dry-runs and the separate conditional scanner blocking-switch disposition. Its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS expire only §6f.31. A governed implementation revert, occupancy reconciliation and separate §364 rebind where applicable provide rollback. Existing parent, research, SME and §409 controls remain. NO CROSS-LANE IMPACT.

### 6f.32 Finite non-lane repository-support exception: `IDENTITY-001` Step 0

**SEC-DEPS-007 closeout (§477/§6f.45):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain. Those gates close SEC-DEPS-007 and expire §6f.45 and its overlap permission. No implementation or lockfile authority transfers. Same-file, manifest and lockfile exclusion, serial governance sources, research priority, independent stops and rollback apply.

**SEC-DEPS-006 closeout (§475/§6f.44):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates close SEC-DEPS-006 and expire §6f.44/all overlap permission. No implementation/lockfile authority resumes or transfers; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority, independent stops and rollback.

**SEC-DEPS-003 Vitest closeout (§473/§6f.43):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates close SEC-DEPS-003 and expire §6f.43/all overlap permission. No implementation or lockfile authority resumes or transfers. No concurrent same-file, manifest or lockfile work; source records serialise on main with research priority, independent stops and rollback.

**SEC-DEPS-003 sharp closeout (§468/§6f.42):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates expire §6f.42 and all its overlap permission. No implementation permission resumes or transfers. No concurrent same-file, manifest or lockfile work; source records serialise on main with research priority, independent stops and rollback.

**ZOD-CVE-CI-001 closeout (§460/§6f.40):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates expire §6f.40 and all its overlap permission. No implementation permission resumes or transfers; this ticket retains only its own contract. No concurrent same-file work; governance source records serialise on main with research priority, independent stops and rollback.

**SEC-TEST-001 closeout effective (§456/§6f.38):** Source #1079, separate sole-JSON #1080 and fetched-main RAP PASS completed at 6922c516; SEC-TEST-001 is closed and §6f.38/all overlap permission expired. No former permission resumes; this ticket retains its own contract. No ticket holds pnpm-lock.yaml authority.

**SEC-DEPS-003 slice-1 closeout effective (§454/§6f.37):** Source #1074, separate sole-JSON #1075 and fetched-main RAP PASS completed at ee524fd6; slice 1 is closed and §6f.37 expired. SEC-DEPS-003 / #24 stay open; no former permission resumes. No ticket holds pnpm-lock.yaml authority.

**ZOD-CVE-001 closeout (§452/§6f.36):** Only its independently verified source closeout, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates expire all its overlap permission. No permission transfers; this ticket retains its own contract. No concurrent same-file work; source records serialise on main with research priority, independent stops and rollback. ZOD-CVE-001 has no lockfile authority.

**SEC-DEPS-005 closeout (§450/§6f.35):** Its writer/overlap authority expires only on its independently verified closeout source merge, separate sole-JSON §364 rebind and fetched-main RAP PASS. No permission transfers; this ticket keeps its independent contract. Source records serialise, with same-file exclusion, research priority, independent stops and rollback.

**Effect / scope:** Only IDENTITY-001 Step 0 activates after §444 source merge, a separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. The exact §7a deliverables A–D, allowlists, acceptance and stops control. This finite exception adds no lane, nested ticket, standing delegation or later-stage activation.

**Coordination:** Coexistence is limited to SEC-DEPS-002's remaining conditional D3 under §446 and governed closeout (§6f.27), and CI-EFF-001 (§6f.31). Neither ticket's scope is inherited or changed. Governance source records serialise on main, with research priority. Never have two open PRs editing validate.yml; the later delivery rebases and receives fresh exact-head verification. IDENTITY-001's validate.yml pins wait for D3 and the CI-EFF scanner-switch disposition. No D3 or scanner-switch operation occurs in this ticket. §445/§6f.33 permits Step 2 to coexist now while Step 0 remains open for deferred D and governed closeout; Step 2 neither performs D nor expires §6f.32.

**Expiry / rollback:** Keep Step 0 open through A–D, or an expressly recorded Founder disposition for D, then its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS expire only §6f.32. A governed single-PR revert with occupancy reconciliation and a separate §364 rebind where applicable provides rollback. Parent, research, SME, §409 and §438 D1 controls remain. No continuing support or successor follows. NO CROSS-LANE IMPACT.

### 6f.33 Finite non-lane identity-support exception: `IDENTITY-001` Step 2

**SEC-DEPS-007 closeout (§477/§6f.45):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain. Those gates close SEC-DEPS-007 and expire §6f.45 and its overlap permission. No implementation or lockfile authority transfers. Same-file, manifest and lockfile exclusion, serial governance sources, research priority, independent stops and rollback apply.

**SEC-DEPS-006 closeout (§475/§6f.44):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates close SEC-DEPS-006 and expire §6f.44/all overlap permission. No implementation/lockfile authority resumes or transfers; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority, independent stops and rollback.

**SEC-DEPS-003 Vitest closeout (§473/§6f.43):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates close SEC-DEPS-003 and expire §6f.43/all overlap permission. No implementation or lockfile authority resumes or transfers. No concurrent same-file, manifest or lockfile work; source records serialise on main with research priority, independent stops and rollback.

**SEC-DEPS-003 sharp closeout (§468/§6f.42):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates expire §6f.42 and all its overlap permission. No implementation permission resumes or transfers. No concurrent same-file, manifest or lockfile work; source records serialise on main with research priority, independent stops and rollback.

**ZOD-CVE-CI-001 closeout (§460/§6f.40):** Only its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates expire §6f.40 and all its overlap permission. No implementation permission resumes or transfers; this ticket retains only its own contract. No concurrent same-file work; governance source records serialise on main with research priority, independent stops and rollback.

**SEC-TEST-001 closeout effective (§456/§6f.38):** Source #1079, separate sole-JSON #1080 and fetched-main RAP PASS completed at 6922c516; SEC-TEST-001 is closed and §6f.38/all overlap permission expired. No former permission resumes; this ticket retains its own contract. No ticket holds pnpm-lock.yaml authority.

**SEC-DEPS-003 slice-1 closeout effective (§454/§6f.37):** Source #1074, separate sole-JSON #1075 and fetched-main RAP PASS completed at ee524fd6; slice 1 is closed and §6f.37 expired. SEC-DEPS-003 / #24 stay open; no former permission resumes. No ticket holds pnpm-lock.yaml authority.

**ZOD-CVE-001 closeout (§452/§6f.36):** Only its independently verified source closeout, separate sole-JSON §364 rebind and fetched-main RAP PASS remain; those gates expire all its overlap permission. No permission transfers; this ticket retains its own contract. No concurrent same-file work; source records serialise on main with research priority, independent stops and rollback. ZOD-CVE-001 has no lockfile authority.

**SEC-DEPS-005 closeout (§450/§6f.35):** Its writer/overlap authority expires only on its independently verified closeout source merge, separate sole-JSON §364 rebind and fetched-main RAP PASS. No permission transfers; this ticket keeps its independent contract. Source records serialise, with same-file exclusion, research priority, independent stops and rollback.

**Effect / scope:** Step 2 activates only after §445 source merge, a separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. The exact §7a identity, permission, comments-only conduct, trusted label-event handoff, cutover, acceptance and stop terms control. This authority record implements nothing. Step 1 remains cancelled. No new lane, standing delegation or replacement verifier follows.

**Coordination:** Founder direction permits Step 2 now alongside open Step 0 (§6f.32), including its deferred PR-D and closeout, and Step 0's existing coexistence with §6f.27 D3/closeout and §6f.31. This is an express sequencing exception for Step 2 only. Step 0 remains open until PR-D or its express Founder disposition and governed closeout; §6f.32 does not expire here. Step 2 performs no D3, scanner-switch or PR-D work and changes neither ticket's contract. Governance source records serialise on main, with research priority and no same-file overlap. Never have concurrent open validate.yml PRs; the later delivery rebases and receives fresh exact-head verification.

**Expiry / rollback:** Keep Step 2 open through both cutover dry-runs, the later-of gate for Founder code-owner-review activation, and its independently verified closeout source, separate sole-JSON §364 rebind and fetched-main RAP PASS. Then expire only this finite exception; the recorded identity and permission constraints remain current. No successor or wider permission follows. Founder rollback is to suspend hedgr-dex, return to the Founder-account path and keep code-owner review OFF; agents do not perform settings actions. A governed source revert with occupancy reconciliation and separate §364 rebind where applicable reverses the record. Independent parent, research, SME, §409 and §438 D1 controls remain. NO CROSS-LANE IMPACT.

### 6f.34 Finite non-lane security-support exception: `SEC-DEPS-004`

**EXPIRED — effective §448:** Source #1059, sole-JSON rebind #1060 and fetched-main RAP PASS completed at d8e2ac37, after effective §447. The endpoint below is fulfilled; its no-writer boundary lasts only until separate SEC-DEPS-005 activation. No former permission resumes.

**Closeout endpoint (§448):** Implementation #1055 is delivered, #1046 is closed superseded, and D3 #1056 is delivered. Only SEC-DEPS-004's independently verified closeout source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS remain; those gates close this ticket and expire §6f.34. No dependency, app, workflow, live-call, lockfile or continuing-support permission resumes. SEC-DEPS-002 closed under effective §447 and §6f.27 expired; the former lockfile-exclusivity clause has lapsed. No ticket holds lockfile authority until SEC-DEPS-005 is separately activated through its governed chain.

**Continuing controls until expiry:** Source records serialise on main, with no same-file/lockfile work and research priority. Independent §7a stops remain; any wider need, research-priority or current-authority conflict stops for Founder disposition. One governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remains rollback. CI-EFF-001 and IDENTITY-001 inherit no permission; SEC-DEPS-003 remains separate and unactivated here. Parent, bounded §437 research route/pool, SME, §409 and §438 D1 controls remain. No successor or standing delegation follows. NO CROSS-LANE IMPACT.

### 6f.35 Finite non-lane security-support exception: `SEC-DEPS-005`

**EXPIRED — effective §450:** Source #1064 merged 3d984ab8f98912d5460573467237dc3f7649e5ec; separate independently verified sole-JSON §364 rebind #1065 merged 0400c53e9943c24a6b64225df8bb3fe806d027da, followed by warning-free fetched-main RAP PASS. The endpoint below is fulfilled. SEC-DEPS-005 is closed and all its writer/overlap authority has expired; no permission resumes. No ticket holds lockfile authority.

**Closeout endpoint (§450):** Implementation #1063 is delivered. Only SEC-DEPS-005's independently verified closeout source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS remain; those gates close this ticket and expire §6f.35 and all its lockfile/overlap authority. No further dependency or lockfile work is authorised. No ticket holds lockfile authority afterward; every queued ticket requires separate governance, with lockfile tickets one at a time. No continuing support or successor follows. Complete consumed terms are indexed in [history](history/RELOCATION_INDEX.md).

**Continuing controls until expiry:** Source records serialise on main, with no concurrent same-file/lockfile work and research priority. Independent stops and rollback remain; a current-authority, scope, control, resource or research-priority conflict stops for Founder disposition. One governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remains rollback. CI-EFF-001, IDENTITY-001 Steps 0/2 and OPS-GOV-STATUS-RESTRUCTURE-001 retain only their own contracts. Parent, bounded §437 research route/pool and exclusive Founder custody, SME, §409/navigation and §438 D1 controls remain. NO CROSS-LANE IMPACT.

### 6f.36 Finite non-lane security-support exception: `ZOD-CVE-001`

**EXPIRED — effective §452:** Source #1069 merged 627d3ec43ee8d96ddd41c3a4e6be584c6b2f6f82; separate independently verified sole-JSON §364 rebind #1070 merged b9576b9b206e5b82db18009548ae4f53730fb3d0; fresh pinned fetched-main RAP passed. ZOD-CVE-001 is closed, §6f.36 and all its overlap permission expired. The conditional endpoint below is fulfilled and grants no continuing operation. No ticket holds pnpm-lock.yaml authority.

**Closeout endpoint (§452):** Implementation #1068 is delivered. Only ZOD-CVE-001's independently verified closeout source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS remain; those gates close this ticket and expire §6f.36 and all its overlap permission. No further implementation or continuing support follows. No ticket holds lockfile authority. Complete consumed terms are indexed in [history](history/RELOCATION_INDEX.md).

**Continuing controls until expiry:** Coexistence is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope; no permission transfers. No concurrent same-file work, including STATUS; source records serialise on main with research priority. A later delivery re-pins to fetched main and receives fresh exact-head verification. Existing validate.yml coordination remains; no workflow, manifest or lockfile work. Independent stops remain; any current-authority, scope, control, resource or research-priority conflict stops for Founder disposition. One governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable provides rollback. No successor follows. Existing parent, bounded §437 route/pool and exclusive Founder custody, SME, §409/navigation and §438 D1 controls remain. NO CROSS-LANE IMPACT.

### 6f.37 Finite non-lane repository-support exception: `SEC-DEPS-003` slice 1

**EXPIRED — effective §454:** Source #1074 merged 5d93ccdd44785ae81b6d3b3f8ea6d206395285b2; separate independently verified sole-JSON §364 rebind #1075 merged ee524fd63b220979d9571b22f5cfbe7664d18fb5; fresh pinned fetched-main RAP passed. SEC-DEPS-003 slice 1 is closed, §6f.37 and all its overlap permission expired. The conditional endpoint below is fulfilled and grants no continuing operation. SEC-DEPS-003 / #24 stay open; no ticket holds pnpm-lock.yaml authority.

**Closeout endpoint (§454):** Implementation #1073 is delivered at 9788be30. Only the independently verified slice-1 source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS remain. Those gates close only slice 1 and expire §6f.37 and all its overlap permission; SEC-DEPS-003 / #24 stay open. No further implementation, continuing support or successor follows. No ticket holds pnpm-lock.yaml authority. Completed terms are indexed in [history](history/RELOCATION_INDEX.md).

**Continuing controls until expiry:** Coexistence remains limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope; no permission transfers. No concurrent same-file work, including STATUS; governance source records serialise on main with research priority. A later delivery re-pins to fetched main and receives fresh exact-head verification. Existing validate.yml coordination remains; no workflow, manifest, app, application-test or pnpm lockfile change. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remain rollback. Four dev-only Vitest/tinypool critical alerts stay open; Vitest 1.6.1 → 4.1.0 requires separate activation, test-repair scope and finite pnpm-lockfile exception, with no cross-major tinypool override. Remaining queue stays unactivated. Parents open, no active nested successor, G deferred; bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. NO CROSS-LANE IMPACT.

### 6f.38 Finite non-lane test-support exception: `SEC-TEST-001`

**EXPIRED — effective §456:** Source #1079 merged cdb536ffa8333c4e1f2183fd1246b0d720adc0a2; separate independently verified sole-JSON §364 rebind #1080 merged 6922c516e32db63ad77d6e445027e6fa8d56aeae; fresh pinned fetched-main RAP passed. SEC-TEST-001 is closed, §6f.38 and all its overlap permission expired. The conditional endpoint below is fulfilled and grants no continuing operation. No ticket holds pnpm-lock.yaml authority.

**Closeout endpoint (§456):** The SEC-TEST-001 implementation is accepted and the ticket closes only after this independently verified §456 source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Those gates expire §6f.38 and all its overlap permission. Until then only closeout mechanics remain; no implementation permission resumes. The flake is resolved by test synchronisation, with no application change. Any future recurrence is a new ticket, not a reopening. No continuing support or successor follows. No ticket holds pnpm-lock.yaml authority. Completed terms are indexed in [history](history/RELOCATION_INDEX.md).

**Continuing controls until expiry:** Coexistence remains limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope; no permission transfers. No concurrent same-file work, including STATUS; governance source records serialise on main with research priority. A later delivery re-pins to fetched main and receives fresh exact-head verification. Existing validate.yml coordination remains. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remain rollback. REPLIT-PURGE-001 (#33) is complete and closed as a no-build ticket without activation; .replit was already deleted in SEC-DEPS-003 slice 1. After Founder go, Dex deleted the two empty -9qox GitHub environments. Only Barry's spec-v0 'Replit retired' note remains as hygiene. Remaining queue, none activated: DOCS-DRIFT-001 (#32), ZOD-CVE-001 follow-ups (#34; CI change needs separate approval), #24 sharp-alert slice (pending Founder decision), then #24 Vitest-major slice. Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G remains deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; both must close before the next research pass, with no research testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, financial capability or other ticket activation. NO CROSS-LANE IMPACT.

### 6f.39 Finite non-lane documentation-support exception: `DOCS-DRIFT-001`

**EXPIRED — effective §458:** Source #1085 merged 94b4011f43db2cb99ee6730e7403f8ad822c013e; separate independently verified sole-JSON §364 rebind #1086 merged c5456fb0ada5cf24c28b8c28d18f7521437e36b8, followed by fresh pinned fetched-main RAP PASS. DOCS-DRIFT-001 is closed; §6f.39 and all its overlap permission expired. The conditional endpoint below is fulfilled and grants no continuing operation. No ticket holds pnpm-lock.yaml authority.

**Closeout endpoint (§458):** DOCS-DRIFT-001 is delivered and closes only after the independently verified §458 source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Those gates expire §6f.39 and all its overlap permission. Until then only closeout mechanics remain; no implementation permission resumes. No continuing support or successor follows. No ticket holds pnpm-lock.yaml authority. Completed terms are indexed in [history](history/RELOCATION_INDEX.md).

**Continuing controls until expiry:** Coexistence remains limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope; no permission transfers. No concurrent same-file work, including STATUS; governance source records serialise on main with research priority. A later delivery re-pins to fetched main and receives fresh exact-head verification. Existing validate.yml coordination remains. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remain rollback. Remaining queue stays unactivated. Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G remains deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; both must close before the next research pass, with no research testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, financial capability or other ticket activation. NO CROSS-LANE IMPACT.

### 6f.40 ZOD-CVE-CI-001 — closeout endpoint (§460)

**EXPIRED — effective §460:** Source #1091 merged d4dfedeb093e5299fa3c0a04d6ceb33a82a49ded; separate independently verified sole-JSON §364 rebind #1092 merged cb514acb7305c6688d48446e5e0ef2c081b12a3b, followed by pinned fetched-main RAP PASS. ZOD-CVE-CI-001 is closed; §6f.40 and all its overlap permission expired. The conditional endpoint below is fulfilled and grants no continuing operation. No ticket holds pnpm-lock.yaml authority.

Implementation permission is consumed by #1090. Only this ticket's independently verified §460 closeout source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS remain; those gates close ZOD-CVE-CI-001 and expire §6f.40 and all its overlap permission. No implementation, continuing support or successor follows. Complete consumed terms are indexed in [history](history/RELOCATION_INDEX.md).

Until expiry, coexistence is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope. No permission transfers. No concurrent same-file work, including .github/workflows/e2e-smoke.yml and STATUS; governance source records serialise on main with research priority. A later delivery re-pins to fetched main and receives fresh exact-head verification. Existing validate.yml coordination stays unchanged. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remain rollback. Draft #1081 stays untouched and reserves no number; a non-draft same-file PR or #1081 leaving draft before source merge stops. Parent, bounded §437 route/pool and exclusive Founder custody, SME, §409/navigation and §438 D1 controls remain. Remaining queue is unactivated. NO CROSS-LANE IMPACT.

### 6f.41 OPS-RAP-BATCH-001 — closeout endpoint (§467)

**EXPIRED — effective §467:** OPS-RAP-BATCH-001 source closeout #1102 merged 30376fd4137b39a1068f8a2a4b342ef64ff2811a; separate sole-JSON rebind #1103 merged e8a60f39eefc4daaa81f83faa7a5aa6b2f596a4e, followed by fresh pinned fetched-main RAP PASS. OPS-RAP-BATCH-001 is closed and §6f.41/all overlap permission expired. The conditional endpoint below is fulfilled and grants no continuing operation. Separate rebinds continue under §364/§467; OPS-RAP-BIND-001 (#40) is queued, not activated.

Implementation permission is consumed by #1101. Only the independently verified §467 source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS remain. Those gates close only OPS-RAP-BATCH-001 and expire §6f.41 and all overlap permission. No implementation, continuing support or successor follows. Consumed terms are indexed in [history](history/RELOCATION_INDEX.md); the continuing §464 decision stays current with the explicit §467 operating disposition.

Coexistence until expiry is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope. No permission transfers. No concurrent same-file work, including STATUS; source records serialise on main with research priority. Existing validate.yml coordination stays unchanged. A later delivery re-pins to fetched main and receives fresh exact-head verification. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation revert with source occupancy reconciliation and separate §364 rebind where applicable remain rollback.

Every OPS-RAP-BATCH-001 record stays UNARMED under §461/§463 and the Founder ticket-scoped B go. Open from mhibajene as DRAFT with source:agent, neutral ticket-only technical wording and an Evidence pack linking #35 and #40; then mark ready and leave UNARMED. Independent exact-head verifier PASS comes first, then Wes's same-head security sign-off relayed on hedgr-ops #35; only after both and required checks succeed does the ticket go take effect for that PR, and Dex performs the Founder-account head-matched squash merge without admin bypass. The Steward does not merge or launch a competing verifier. A new commit voids both PASS and sign-off. Later tickets need their own Founder disposition; this go is not a precedent.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G stays deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. Actual TalkBack/fractional-ZMW speech stay INCOMPLETE, never PASS; both must close before the next research pass, with no testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, financial capability or other ticket activation. NO CROSS-LANE IMPACT.

### 6f.42 SEC-DEPS-003 sharp slice — closeout endpoint (§468)

Implementation permission is consumed by #1105. Only the independently verified §468 source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS remain. Those gates close only the sharp slice and expire §6f.42/all overlap permission. No implementation, continuing support or successor follows. SEC-DEPS-003 / #24 stays open for Vitest-major and the four dev-only critical instances; no activation or test-repair/lockfile authority. Slice 1 stays closed under §454 and §6f.37 expired. Consumed terms are indexed in [history](history/RELOCATION_INDEX.md).

Coexistence until expiry is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parents, each within its own contract. No permission transfers. Use separate branches/worktrees; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority. Existing validate.yml coordination remains. A later delivery re-pins to fetched main and receives fresh exact-head verification. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation-PR revert, source occupancy reconciliation and separate §364 rebind remain rollback; the retained override still pins 0.35.5.

Every sharp-slice PR, including this source and its separate rebind, stays UNARMED under §461/§463. Open from Founder account mhibajene as DRAFT with source:agent, neutral ticket-ID-only technical wording and an HTTP(S) Evidence pack link; then mark ready and leave autoMergeRequest null. Independent exact-head verifier PASS comes first, then Wes's same-head security sign-off on hedgr-ops #24 through his GitHub App. Only after both and required checks succeed does the slice-only Founder B go take effect for that PR; Dex performs the Founder-account head-matched squash with --match-head-commit, no admin and no auto-merge. The Steward never attests, arms, merges, launches verifiers or requests sign-offs. A new head voids PASS and sign-off; head/base updates require fresh checks and reviews. Vitest and later tickets need their own Founder disposition; this go is not a precedent.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G stays deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech stay INCOMPLETE, never PASS; both must close before the next research pass, with no testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, release or financial capability. NO CROSS-LANE IMPACT.

### 6f.43 SEC-DEPS-003 Vitest slice — closeout endpoint (§473)

Only the independently verified §473 source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS remain. Those gates close the final Vitest slice and SEC-DEPS-003 parent, and expire §6f.43/all overlap permission. Until then only closeout mechanics remain; implementation and lockfile authority are consumed by #1120. No continuing support or successor follows.

Finite coexistence until expiry is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parents, each within its own contract. No permission transfers. Use isolated branches/worktrees; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority; independent stops remain. Missing evidence or scope/control/resource/current-authority or research-priority conflict stops for Founder disposition. One governed implementation-PR revert, occupancy reconciliation and separate §364 rebind where applicable remain rollback.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor; E has no nested ticket and G stays deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech remain INCOMPLETE, never PASS; both close before the next research pass, without activating testing here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent/research/participant widening, release or financial capability. NO CROSS-LANE IMPACT.

### 6f.44 SEC-DEPS-006 — closeout endpoint (§475)

Only the independently verified §475 closeout source merge, separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS remain. Those gates close only SEC-DEPS-006 and expire §6f.44/all overlap permission. Until then only closeout mechanics remain; implementation and lockfile authority are consumed by #1128. No continuing support or successor follows.

Finite coexistence until expiry is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parents, each within its own contract. No permission transfers. Use isolated branches/worktrees; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority; independent stops remain. Missing/conflicting authority, evidence or resources, competing occupancy/research priority, a new high, needed override/major, test breakage or unreviewed graph change stops to the Founder; no bypass or settings repair. One governed implementation-PR revert, source occupancy reconciliation and separate §364 rebind where applicable remain rollback; old alerts may reopen.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor; E has no nested ticket and G stays deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech remain INCOMPLETE, never PASS; both close before the next research pass, without activating testing here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent/research/participant widening, release or financial capability. NO CROSS-LANE IMPACT.

### 6f.45 SEC-DEPS-007 — closeout endpoint (§477)

Implementation #1136 is delivered and the default-branch alert acceptance is met. The independently verified §477 closeout source merge, separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS close SEC-DEPS-007 and expire §6f.45 and its overlap permission. Until those gates pass, only closeout work remains. The implementation and lockfile authority were consumed by #1136. No continuing support or successor follows.

Until expiry, coexistence is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001 closeout (§6f.30) and unchanged V/E parents, each within its own contract. Use isolated worktrees. No concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority. Independent stops apply for conflicting authority, missing evidence, competing occupancy, new alerts, wider graph or test breakage. One governed implementation-PR revert, occupancy reconciliation and separate §364 rebind where applicable remain rollback. Old alerts may reopen.

CLASS-A-VAL-002 and SE-REASON-001 remain open with no exit verdict or active nested successor. E has no nested ticket and G stays deferred. Bounded §437 route/pool, exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation and §438 D1 remain. VoiceOver PASS stands. Actual TalkBack and fractional-ZMW speech remain INCOMPLETE and are required before the next research pass. No testing is activated. Post-invite fixes stay checksum-only and unactivated. No widening of research, participant exposure, release or financial capability. NO CROSS-LANE IMPACT.

### 6f.46 Finite non-lane RAP procedure exception (`OPS-RAP-BIND-001`)

**EXPIRED — §479 effective.** OPS-RAP-BIND-001 §479 effectivity receipt SHA-256 `3fdba3b31d0ca461b850a417deaaf129c69ba69b4092103923381a0be7babce4`, fresh detached main `b51a4bd3aadabdc8b0be93fbe3571d3ff5b6d8e4`, 29 Nov 2026 17:46:50 AWST. That strict receipt closes OPS-RAP-BIND-001, expires §6f.46 and lifts its pending-effectivity hold; the approved same-PR A-lite procedure now applies prospectively. Consumed implementation authority below does not resume.

**Effect and scope.** SEC-DEPS-007 is closed under effective §477 at `3340013687988584a1e64699f4ac8a7c9f276786` and §6f.45 is expired. This ticket alone takes the next non-lane slot after the independently verified §478 activation source and the final separate independently verified sole-JSON legacy §364 rebind merge, followed by fresh fetched-main RAP PASS. §7a and §478 set the finite scope and gates. A distinct Dex launch follows effective activation. Current queue is reconciled in §483; OPS-AGENTS-TRIM-001 stays unactivated.

**Controls.** Isolate the worktree and serialise governance records on main with research priority. Existing finite work under §6f.30–§6f.33 and the V/E parents retains its own independent gates and limits. This exception adds no concurrent same-file, STATUS/RAP, manifest or lockfile permission. For future records maintain their own pending-effectivity holds, §470 Tier 2, exact-head independent PASS, Wes same-head sign-off and separate Founder merge go. If controlling authority, occupancy, support, provenance, scope or acceptance diverges, stop for disposition. No release or product/research scope follows.

**Expiry.** EXPIRED at the §479 effectivity receipt above. No continuing support or successor. The continuing A-lite controls remain in §7a. NO CROSS-LANE IMPACT.

### 6f.47 Finite non-lane security exception (`SEC-DEPS-008`)

**Expired (§490).** The successful fresh detached fetched-main strict RAP receipt at `cc84090170c22cc23b1893b3dd60caaab1c07249` and the post-merge fixed-not-dismissed alert inventory consumed §6f.47. SEC-DEPS-008 receipt SHA-256 `454f276788d65eb2b5d82a43e30ffc2a864faaed0f5e878e5c66587dc42c551c`. The one-time §7a A-lite condition-5 departure covered #1156 only. The finite graph, gates and original endpoint are preserved in historical §483. No further lockfile work, continuing support, successor or permission transfer follows. NO CROSS-LANE IMPACT.

### 6f.48 Finite non-lane documentation-support exception (`OPS-AGENTS-TRIM-001`)

**Expired (§486).** §6f.48 ended on the fresh detached fetched-main strict RAP receipt at `9e964f0be54e2d3c402a342dcefc24ba6de9d2b3` plus the counted independent exact-head PASS for hedgr-copilot #1157. OPS-AGENTS-TRIM-001 receipt SHA-256 `4e00063ebed9f67ca079f2130a9b43e000f6ea0d187f6fd1c3a00d7bc6f47b86`. Before that endpoint this exception covered only the combined TRIM activation-and-moves PR. The §486 folded record records the endpoint. No further TRIM implementation, continuing support, successor or permission transfer follows. NO CROSS-LANE IMPACT.

### 6f.49 Finite non-lane architecture-support exception (`ARCH-GUARD-001`)

**Scope and endpoint (§485).** Following the verified TRIM endpoint in §486, this finite non-lane exception takes effect only on independently verified PR A merge and fresh detached fetched-main strict RAP proof. The separate §363 Implementer handoff covers only the four-path PR B in §7a. Implementation permission is consumed by the PR B merge. §6f.49 expires at the governed PR C closeout fresh detached fetched-main strict RAP receipt under §487. Serialise source records with research priority. Preserve all existing lane and release controls. No continuing support or successor follows. NO CROSS-LANE IMPACT.

### 6f.50 Finite non-lane security exception (`SEC-DEPS-009`)

**Scope and endpoint (§491).** After the verified §486 and §487 endpoints, this finite exception takes effect only on independently verified activation-record merge and fresh detached fetched-main strict RAP proof. It covers one separate, two-path fix under §7a. Serialise records on main with research priority and allow one lockfile PR at a time. §6f.50 expires on the fix PR's fetched-main effectivity. Governed revert of the two fix paths is the rollback. Fold closeout into the next records PR. No continuing support, successor or permission transfer follows. NO CROSS-LANE IMPACT.

## 7. Current sequence and active status

| Item | State | Controlling source (this file unless named) | Live brief |
|---|---|---|---|
| OPS-AGENTS-TRIM-001 | Closed; §6f.48 expired on strict receipt and PASS | §486; §6f.48 | History, §484 |
| ARCH-GUARD-001 | Closed at 26b9ef55; §6f.49 expired | §487; §491 | History, ARCH-GUARD-001 |
| SEC-DEPS-009 | Finite fix pending §491 activation effectivity | §491; §6f.50 | §7a, SEC-DEPS-009 |
| OPS-RAP-BIND-001 | Closed at b51a4bd3; §6f.46 EXPIRED | §479 effectivity receipt; §483 | §7a, A-lite controls |
| SEC-DEPS-007; SEC-DEPS-006; SEC-DEPS-003 Vitest / parent | Closed at 33400136/b95bd339/facdcaa0; §6f.45/§6f.44/§6f.43 expired | §477; §475; §473; §6f.46 | §7a, endpoint |
| SEC-DEPS-003 sharp slice | Delivered; §468 source/separate rebind/RAP closeout gates only | §468; §6f.42 | §7a, endpoint |
| OPS-RAP-BATCH-001 | Closed at e8a60f39; §6f.41 expired | §467; §364 | §7a |
| ZOD-CVE-CI-001 | Closed under effective §460 at cb514acb; §6f.40 expired | §460; §6f.40 | §7a, endpoint |
| DOCS-DRIFT-001 | Closed at c5456fb0; §6f.39 expired | §458; §6f.39 | §7a |
| SEC-TEST-001; SEC-DEPS-003 slice 1; ZOD-CVE-001; SEC-DEPS-005 | Closed under effective §456/§454/§452/§450; §6f.38/§6f.37/§6f.36/§6f.35 expired; SEC-DEPS-003 parent closed | §456; §454; §452; §450 | §7a |
| IDENTITY-001 Step 0 | Finite repository support; effective only on §444 source/rebind/RAP gates | §6f.32; §444 | §7a, Step 0 |
| IDENTITY-001 Step 2 | Finite identity support; §445 source/rebind/RAP gates | §6f.33; §445 | §7a, Step 2 |
| CI-EFF-001 | Finite CI support; runtime merge awaits §443 source/rebind/RAP gates | §6f.31; §442; §443 | §7a, CI support |
| OPS-GOV-STATUS-RESTRUCTURE-001 | §441 closeout gates; no successor | §6f.30; §441 | History; current §438/§439 |
| SEC-DEPS-002; SEC-DEPS-004 | Closed under effective §447/§448; §6f.27/§6f.34 expired | Source/rebind/fetched-main RAP at d8e2ac37 | History; §447/§448 |
| CLASS-A-VAL-002; SE-REASON-001 | Open parents; nested V: PLAN-INTENT-READ-001 R1, pending §495 effectivity | §6f.21-§6f.22; §288; §290; §481; §495 | §7a, V/E |
| Research route / authorised pool | §437 release only for named route/pool; exclusive Founder custody; SME held | §410; §437; §438 D1; §7a continuing statement | §7a |
| Lane G; other lanes; Green | Deferred / no activation; no active delegation | §285; §217; §7a | §7a, G |
| Frozen/public surfaces; retained direction | No activation | §7a; §212; §278; §286; §290 | §7a |
| Accessibility / observability follow-up | INCOMPLETE / unauthorised follow-up | §409; §437; §438 D1; sequencing below | §7a |
| Exclusions / stops / rollback | No inherited authority | §2; §6f; §7a; AGENTS §13/§15 | Assigned §7a brief |

Current active ticket status:

- **Lane V:** `CLASS-A-VAL-002` — controlling scope and holds: §7a Lane V; §437.
- **Lane E:** `SE-REASON-001` — controlling scope and holds: §7a Lane E; §288 / §290.
- EXAMPLE-DATE-YEAR-001 closed (§494).
- **Sequencing posture:** RESEARCH-RELEASE-001 closes only through §437 source/rebind/fetched-main RAP gates. §410 D3/D4/D7 lifts research-unreleased/participant-paused holds only for the named route and authorised pool; invitation/pause/withdrawal custody stays exclusively Founder-owned, SME held. CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict; E has no nested ticket, G deferred. §431 bounded VoiceOver PASS remains; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS. §438 D1 requires both closed before the next research pass, superseding the research-only non-blocking treatment for that pass only and activating no testing. §409/navigation limits remain. Post-invite fixes stay checksum-only, unactivated and not pre-staged; other QoL/§387 items queued only. Closed/expired security endpoints are in the table. OPS-RAP-BIND-001 closed at b51a4bd3; §6f.46 EXPIRED (§479 receipt, §483). Order: SEC-DEPS-008 effective; #1109 merged; TRIM expired before ARCH-GUARD-001; SEC-DEPS-009 follows §6f.49 expiry, gated by §491 effectivity. REPLIT spec-v0 hygiene stays queued. MERGE-TIERS-ACT-001 PR B build: §471, Tier 1 OFF. Queue, unactivated: ZOD-CVE-001 follow-ups (ZOD-CVE-FLASK-001 deferred, hash-lock pins, split backend-test job without statuses: write; pre-existing condition, no new privilege); env-name drift; Q2 hosted RAP-check step. OPS-RAP-BATCH-001 is closed under effective §467; §6f.41 expired. No permission transfers. CI-EFF-001 keeps §6f.31/§442 activation and §443 runtime prerequisites; docs-only requires classifier on main; otherwise full exact-head hosted E2E. IDENTITY-001 Step 0 keeps §6f.32/§444 gates and separate A/B/C/deferred-D PRs; Step 2 keeps §6f.33/§445 gates. D waits for the CI-EFF scanner switch; Step 0 stays open through D and closeout. Code-owner review stays OFF; only Founder enables after D3/scanner switch/PR-D and both cutover dry-runs pass. No concurrent open validate.yml PRs or same-file/lockfile work; source records serialise with research priority. OPS-GOV-STATUS-RESTRUCTURE-001 retains only §441 closeout gates and §6f.30 expiry; no continuing support/successor. §479 is effective at b51a4bd3: A-lite replaces §364(A)/§467 standalone rebinds prospectively; §464 carry remains unclaimed. KPI <10% window: 25 Nov 22:54 AWST to ~9 Dec, still running; result pending. Fork 2 stays inactive. §438 D1/D2 and §439 provenance correction stay current; completed material: history/RELOCATION_INDEX.md. BRIDGE-MCP-001 is closed/retired under §438 D2. observability.md:30 dev:docker remains an unauthorised follow-up. No permission inheritance, parent closure, Lane E/G activation, broader participant exposure or financial capability. NO CROSS-LANE IMPACT.

**Fork 2 implementation boundary:** §293 and the live §7a brief separately authorise one finite mechanical-provenance implementation exercise after source-first permanent-main merge and the current separate verified RAP rebind. This is governance/tooling work, not product/research occupancy. Fork 2 operating behaviour remains **INACTIVE**; the existing RAP procedure controls until implementation, verification and an explicit later repo-native activation. Fork 3 remains inactive.

Gating `evidence-pack` on `source:agent` under CI-EFF-001 is a stop condition for any future Fork 2 activation; `rap-provenance-rebind.yml` remains untouched.

---

## 7a. Execution tickets: SEC-DEPS-009 finite fix pending §491 effectivity; ARCH-GUARD-001 closed under §487; §6f.49 expired; OPS-AGENTS-TRIM-001 closed under §486; SEC-DEPS-008 closed under §490/§6f.47; OPS-RAP-BIND-001 closed at b51a4bd3, §6f.46 expired; SEC-DEPS-007 closed at 33400136 under §477; SEC-DEPS-006 closed under effective §475 at b95bd339; SEC-DEPS-003 Vitest/parent closed under §473; SEC-DEPS-003 sharp closeout under §468/§6f.42; OPS-RAP-BATCH-001 closed under §467; ZOD-CVE-CI-001 closed under §460; DOCS-DRIFT-001 closed under §458; SEC-TEST-001 closed under §456; SEC-DEPS-003 slice 1 closed under §454; SEC-DEPS-003 parent closed at facdcaa0; ZOD-CVE-001 closed under §452; SEC-DEPS-005 closed under §450; SEC-DEPS-004 closed under §448; IDENTITY-001 Steps 0 and 2 finite repository support; CI-EFF-001 finite CI support; V/E parents open; PLAN-INTENT-001 and VIS-SCALE-001 closed under §488/§489; JOURNEY-REVIEW-001 closed under §481; RESEARCH-RELEASE-001 closeout under §437; SEC-DEPS-002 closed under §447; OPS-GOV-STATUS-RESTRUCTURE-001 closeout under §441; SEC-NODE-001 closed under §436; Lane G deferred (Controlled Parallelism v22)

### SEC-DEPS-009: finite non-lane security fix (§491; §6f.50)

**Activation and handoff.** The signed hedgr-dex[bot] records PR remains DRAFT/UNARMED. Require Tier 2, independent exact-head PASS from a trusted account, Wes same-head sign-off, required hosted checks and separate Founder merge go. The fix may start after the records PR's governed merge, fresh detached fetched-main strict A-lite effectivity receipt and separate §363 Implementer handoff. One lockfile PR at a time; no concurrent non-draft STATUS/RAP or manifest/lockfile PR and no same-file overlap. Stop for scope, occupancy, digest, graph, gate or provenance drift.

**Scope and fix allowlist.** Dependabot alerts #91/#92: change root `devDependencies.turbo` from `^2.5.8` (resolved `2.5.8`) to the exact pin `"2.9.14"`. Only `package.json` and `pnpm-lock.yaml` may change.

**Lock and finite graph.** Regenerate with Node 24.22.1 and pnpm 9.12.0 using `pnpm install --lockfile-only --no-frozen-lockfile` with scripts disabled. Record a fresh build recheck. Expected `pnpm-lock.yaml` SHA-256 is `f6eaea050585466c5a38f7a53e34402c57d72590b8cede890bcf9816d1e6bd6f` at base and `847e8b175374b338f4cb3dae18337814abb419fb95aaeb73e636c8805ea2fec3` at the fix head. Require exactly the same seven removals and seven additions in both `packages` and `snapshots`. The root importer changes only the Turbo specifier and version. Keep the optional platform edges and their OS/CPU selectors; every retained record and other edge stays identical.

| Remove | Add |
|---|---|
| `turbo@2.5.8` | `turbo@2.9.14` |
| `turbo-darwin-64@2.5.8` | `@turbo/darwin-64@2.9.14` |
| `turbo-darwin-arm64@2.5.8` | `@turbo/darwin-arm64@2.9.14` |
| `turbo-linux-64@2.5.8` | `@turbo/linux-64@2.9.14` |
| `turbo-linux-arm64@2.5.8` | `@turbo/linux-arm64@2.9.14` |
| `turbo-windows-64@2.5.8` | `@turbo/windows-64@2.9.14` |
| `turbo-windows-arm64@2.5.8` | `@turbo/windows-arm64@2.9.14` |

**Fix acceptance.** Use the pinned toolchain, frozen install, uncached full validate, build, production audit exit 0 and full audit with no critical or high findings and a baseline comparison. Include `npm audit signatures` output for an install of the exact lock. The seven new records must have no `preinstall`, `install` or `postinstall` scripts. Recheck advisories, deprecations, maintainers, attestations and install hooks for all seven at exact-head review and after merge. CI logs must show the platform binary resolved from the lock and no wrapper `Installation has succeeded` fallback. Require full executed exact-head hosted E2E including backend pytest, with no §443 skip. No audit suppression, threshold, workflow or test changes.

**Fix publication and effectivity.** Use signed hedgr-dex[bot] Git Data API commits and publish READY/UNARMED. Keep the A-lite vector identical so hosted validation takes `UNCHANGED_FROM_BASE`; independently test evaluator acceptance and rejection under §7a condition 5. Require counted independent exact-head verifier PASS, Iris, Wes same-head sign-off, all required checks, separate Founder merge go and a head-matched squash. Repeat review on head movement. Fresh detached fetched-main strict proof with evaluator continuity establishes fix effectivity and expires §6f.50. Then record the fixed-not-dismissed main alert inventory and fold closeout into the next records PR. Roll back by governed revert of the two fix paths. NO CROSS-LANE IMPACT.

### OPS-RAP-BIND-001 — closeout gates and continuing A-lite controls (§479; §478; §6f.46)

**Endpoint and continuing controls.** Closed and §6f.46 EXPIRED under OPS-RAP-BIND-001 §479 effectivity receipt SHA-256 `3fdba3b31d0ca461b850a417deaaf129c69ba69b4092103923381a0be7babce4`, fresh detached main `b51a4bd3aadabdc8b0be93fbe3571d3ff5b6d8e4`, 29 Nov 2026 17:46:50 AWST. Its pending-effectivity hold is lifted. The conditions below remain the continuing A-lite procedure and rollback boundary; consumed activation/implementation permissions do not resume. No new ticket activates through that receipt.

**Authority and sequence.** The binding A-lite design is OPS-RAP-BIND-001 SHA-256 `10ff424080ac60196d7d261bd466d33dcb94e6770f08a09bc22bade89ba2036c`. It supersedes the original proposal, DESIGN_A and ADDENDUM_C. The §477 SEC-DEPS-007 closeout gates passed at `3340013687988584a1e64699f4ac8a7c9f276786`, expiring §6f.45. The §468 sharp closeout gates passed at `0b0ef7207b85c2665b0862281d6bb3ff994edf5c`, expiring §6f.42. Both revisions are ancestors of the activation base. Founder direction puts OPS-RAP-BIND-001 first. Current queue is reconciled in §483; OPS-AGENTS-TRIM-001 stays unactivated. Activation became effective at `de0344e3f12e42c51e0a694c51ff7df9e5bfd00a` on 25 Nov 2026 22:54:15 AWST; closeout effectivity is proven by the §479 receipt above.

**Founder own-words scope.**

> Authorised to proceed

OPS-RAP-BIND-001 SHA-256 `88e7de567b04f6eea6161d03f9c4deac37fe1307f1136f32dfe02ceb96dda7b2`. This covers the original two-file schema and validator scope.

> A-lite approved (Option A, ADR 0026 unchanged). In scope: package.json (three script entries), response-envelope.schema.json, scripts/rap/validate/rap-artifact.test.mjs, and rap-provenance-rebind.mjs + test only if needed for legacy compatibility.

OPS-RAP-BIND-001 SHA-256 `292706643c669162c6e4a9671c641e08f6f0c9bae3402f86724a4244a1b6fc07`.

> I wrote the A-lite comment; it should cover the shared RAP tests and fixtures, the `fork1-authority.test.mjs` digest change, and the runbook, Bridge README and verifier-skill doc edits; I accept the risk that a PR can edit its own check.

OPS-RAP-BIND-001 SHA-256 `1b3ee58615320c9f0800009291cb8dded30640742db3f913c231787e76efdcc8`.

> Hi team -  I approve the literal-only currentSequencing edit in fork1-authority.test.mjs for the §478 activation and closeout records, and the fixture decoupling (no hard-coded §7 copy) in the implementation scope.

OPS-RAP-BIND-001 SHA-256 `996b352b5e85850bd51b10723176ec02deb8a0d9536b3935b6139e554d63ea0c`.

**Tier and review.** §470 Tier 2, Wes sign-off required, for activation, the final legacy rebind, implementation and closeout. These paths are never Tier 1-eligible. Read the design review, Option A re-review, A-lite re-review and literal disposition as successively refined conditions, OPS-RAP-BIND-001 SHA-256 `a9562d0f342a7d78d6e26a28df23cb0b1790f8de71fb615a96d109547d19fad0`, `e9729e777196d6105c92a28fa13313cedbfb5cf70623d17eb25af9f3bf75ca29`, `00e53b9e4c7ca9b71b4e59493bfd404bff510d4372d021cc88ceab5151031a78` and `f81bcdee582bd93a832db5fee32d8940c511403e20343e28a24708fc34f0752f`. The Founder resolved original conditions 1–2 and A with the own-words scope above. Publication with verified design digests satisfies B. A-lite Ask 1 revises answer 1 and conditions 5 and C prospectively for unchanged PRs only. The narrow schema conditions from answer 3 and the other original conditions still apply as refined below. Design review is distinct from same-head PR sign-off.

**Binding conditions.**

1. **Fixed input vector and hosted tuple (A-lite Ask 1.1–3, 1.6–7).** F(X) is the raw bytes and regular Git file modes at X of `docs/ops/HEDGR_STATUS.md`, `AGENTS.md`, `docs/decisions/SPRINT-2-ADR-INDEX.md`, `docs/doctrine/HEDGR_ACTIVE_DOCTRINE_INDEX.md`, in generator order, plus `docs/ops/bridge/repo-authority-projection.json`. Pin N/B/H/C from the trusted full-depth `pull_request` run for this repo targeting main. Require `GITHUB_REF=refs/pull/<N>/merge`, `HEAD=GITHUB_SHA=C`, exactly two raw parents `B=C^1` and `H=C^2` matching event base/head and F(H)=F(C). Compare F(B) to F(C) before reading provenance. Assert exact root, clean input index/worktree, fixed path/blob and mode identity, no path substitutions or symlink traversal. Disable replacement objects, grafts and lazy fetch. Missing/renamed-away/unreadable paths or objects, non-regular entries and inconsistent context fail closed. Supported mode-only differences select strict. Labels, diff API, merge base, moving refs, S availability and author inputs do not select the route. Keep strict up-to-date validate and protected linear squash history. Any H/B movement requires fresh applicable evidence. Re-review before relying on A-lite if those controls are relaxed. Keep `pull_request` and unprivileged execution.
2. **Changed path (original conditions 3, 5, 9; Option A answers 1 and 4).** Any vector change, including RAP-only and byte-only index changes, requires strict Option A. Generate from the committed source S after governing edits and commit the generated artifact later. Require the exact stored lowercase full commit OID S without peeling, with S in H and C ancestry in hosted validate, and no fetch, substitution, discovery or fallback. Verify readable regular blobs, equal raw bytes at S, checkout and worktree, exact four paths and roles in generator order, independent lowercase 64-hex SHA-256 digests and strict UTF-8 without BOM. Derive the date from S's committer timestamp at UTC midnight. Preserve common S across envelope, both revisions per source and every material field with direct immutable provenance. Preserve paths, stable locators, source classifications and freshness, independently recorded dates only, conflict priority and all four false authority flags. Update source reason to describe verification against the named immutable source and raw bytes. Check complete deterministic JSON bytes including order and final newline. A supplied modern check S must equal stored S. The independent Verifier derives selection separately, reconstructs the evidence and reruns strict on clean detached H, names S in PASS and reviews the actual generation receipt. Equal-byte commits establish reproducibility for recorded S. Generation evidence establishes which S was actually used.
3. **Unchanged, content-only and CURRENT (A-lite Ask 1.2).** Equal F(B)/F(C) emits `UNCHANGED_FROM_BASE` with full N/B/H/C and does not probe S. It proves continuity only. The always-on shared suite independently verifies committed checkout bytes, digests, shape, internal provenance consistency and full in-memory rebuild using syntactically canonical asserted S and date. In shallow PR, eligible main-push and manual builds it needs neither parent nor S and emits `CONTENT_ONLY`. Remove the history-availability fallback. Both CI results are distinct from CURRENT and effectivity. Under ADR 0026 principles 4–6, the Bridge capability contract §§3.1, 4 and 6, and Phase 0 `current_requires`, CURRENT / COMPLETE requires four valid current sources, one verified immutable S and no unresolved conflict. Strict or serving proof with unavailable/invalid S or other missing or conflicting mandatory context fails closed with UNKNOWN / INSUFFICIENT and no current projection. A serialized `freshness: CURRENT` in RAP JSON is not a verdict. Put that statement explicitly in the Bridge documentation at closeout. No new serving integration.
4. **Schema/runtime parity (original condition 4, Option A answer 3).** Require one closed RAP entry shape with `content_sha256` only on `REPO_AUTHORITY_PROJECTION` envelope sources. Keep legacy and standalone source-manifest behavior and reject the new field on other authority classes. Preserve the common sources array type and byte-identical top-level required list, authority consts and `additionalProperties`. Mirror the narrow schema branch in the runtime validator and test parity. Policy, payload and provenance schemas remain outside scope.
5. **Evaluator integrity and tier (A-lite Ask 1.4, Ask 2.3–4; original condition 8).** At every exact-head review, the Verifier and Wes derive selection independently from B/C using reviewer-controlled code and diff the entire evaluator set from B to H. Include root `package.json`, `scripts/rap/**`, `scripts/bridge/**`, Phase 0 contracts, `.github/**`, `scripts/ci/**`, `.nvmrc`, `pnpm-lock.yaml`, `turbo.json` and every `.gitattributes`. Unreviewed evaluator changes break continuity. An approved evaluator change must re-establish the invariant with independent positive/negative checks, required hosted execution and fresh fetched-main proof. Records exclude evaluator changes except the bounded literal exception below. A PR can edit its own check. The Founder accepts that residual Medium risk with mitigation by Wes signing every such PR and independent same-head review. Re-review this route before any MERGE-TIERS-001 / MERGE-TIERS-ACT-001 or Tier 1 activation could allow these paths to merge without Wes. Protected execution is Founder-reserved.
6. **Pending effectivity and anchors (A-lite Ask 1.5).** After a record squash and until its fetched-main receipt, hold source, RAP and dependent merges. Equality can be green while governance stays pending. State the base anchor status in every verifier PASS. A base without a trusted anchor supplies no inherited evidence. Independently authorised, five-blob-identical work may continue only with permitted coexistence, independently demonstrated separation and ordinary gates. Prove contiguous first-parent equality and reviewed evaluator continuity from the trusted anchor, including any admitted intervening squash. Never inherit effectivity through a changed vector or unreviewed evaluator.
7. **Blocking dispatch (A-lite Ask 2.1–2).** Exactly three root script entries: `validate` keeps the existing chain and removes its duplicate direct RAP check, `trust:check` runs `node ./scripts/ci/trust-check.mjs && pnpm -w bridge:rap:test:strict`, and `bridge:rap:test:strict` runs `node --test scripts/rap/validate/rap-artifact.test.mjs`. Existing `.github/workflows/validate.yml:83` calls `pnpm -w trust:check` as a blocking step. Keep the strict suite outside both shared globs. Local dispatch runs strict without a synthetic PR context. Invalid Actions context fails. No environment skip, local-mode Actions retry, optional invocation or success masking. Hosted acceptance must show a deliberate strict negative turning required validate red at line 83, actual strict execution on a changed PR, and logs with route and tuple. The scratch dispatch probe is insufficient.
8. **Preservation and diagnostics (original conditions 7, 9–10).** Keep snapshot refresh code and outputs byte-identical. No discovery or external retrieval in the deterministic generator/checker. Draft mismatch to locally observed main is advisory after conflict priority, with absent/incomplete main reported as unknown. Preserve Fork 2's legacy output, classification and permanent-main ancestry guard. A necessary authorised helper-local adapter may remove only added digest entries after validation and preserve the legacy reason and historical serialization. Fork 2 stays inactive. No tags, workflows, rulesets, settings, protections, variables, secrets, credential actions or paid tooling.
9. **Ticket-only fork1 literal exception (Wes fork1 Ask 1.1–7).** Only activation §478 and this ticket's closeout before decoupling reaches main may use the exception. The implementation and legacy rebind never use it. Across the entire evaluator set, only `scripts/rap/tests/fork1-authority.test.mjs` may differ in such a record, with unchanged mode, exactly 1 addition/1 deletion, identical line count and only L132 different. Preserve prefix `  const currentSequencing = "` and suffix `";`. Reject backslash, double quote, backtick, `${`, CR, LF, U+2028 and U+2029 inside the literal. Independently parse both versions with a standard ECMAScript parser, proving only the literal value differs and token count is identical. The parsed value byte-equals extraction by the B generator and the head RAP value. Require exactly one §7 sequencing-posture line. Independently verify correctness of the B/H posture diff against the two specifically authorised stale removals and the Founder’s sequencing words. Byte equality alone establishes consistency. The exception lapses at closeout effectivity or when the decoupling merges, whichever comes first. After lapse any record need to edit `scripts/rap/**` stops for a new disposition.
10. **Permanent fixture decoupling (Wes fork1 Ask 2.1–5).** In the implementation PR use independent test extraction with fixed §7/§7a headings and field prefix, exactly one match and a single nonempty line with no leading/trailing whitespace. Compare that value to the projection. Keep or add pinned synthetic expected posture fixtures in `rap-generator.test.mjs`. A duplicate §7 posture line must fail both extraction acceptance and generator validation, which must reject the duplicate rather than taking the first match. Preserve all other fixture meaning, archive hash pins, L125–131 archive replacement checks, full equality for every other field with only `authority_boundaries` normalised, both authority boundary matches and all four false flags. Compare both fixture sets' independently computed digests before normalising only the added leaves for the existing equality assertion. Keep posture free prose with no enum. Any schema shape bound is limited to a nonempty single line with a byte bound and remains subject to the allowlist. Hosted acceptance shows the new test failing on a deliberately wrong posture and on duplicate posture lines.
11. **Effectivity and rollback (original condition 6, Option A answer 1).** On clean detached freshly fetched main at T, reconstruct the merged PR N, its approved B/H/C, exact signed H, S and squash M, approvals and exact-tuple runs. Check M on T's first-parent chain with parent B and F(M)=F(H)=F(C). The operator explicitly fetches S through the producing PR by number, outside the generator. Verify the transported ref equals recorded H, with exact S a commit in H ancestry. If unavailable, recover immutable H by full SHA and S explicitly as necessary with lineage intact. Stop on lost lineage. Verify invariant continuity through intervening merges, compare raw S/H/M/T inputs, recompute digests/date, run strict `pnpm bridge:rap:check` on T, and re-read main before declaring effectivity. Record PR/S/M/time, full B/H/C/T, operator, gate/run and approval references, exact transport/readback, first-parent and byte/mode proof, digests, tools and strict result. Reconcile on drift. If strict proof fails, STOP with effectivity unproven. Rollback is limited to jointly restoring the pre-migration generator, schemas, validator, scripts, affected tests and conditional helper, compatible regenerated legacy artifact and operative procedure within these paths. Preserve accepted history, independently rehearse the legacy gate on a clean restoration, meet actual required checks and obtain fresh exact-head PASS, Wes sign-off and Founder go, with requisite legacy rebind and fetched-main evidence. If these cannot coexist under active controls, stop for separately governed recovery. No general legacy fallback.
12. **Acceptance and stops.** Before implementation require effective activation and distinct Dex launch. Implement all A-lite §7 positive, strict negative, race/selection, contract/preservation and dispatch/real-gate acceptance, including absent S on unchanged PRs, each path, mode and type case, wrong and duplicate posture hosted negatives, shallow PR/push and docs-only push exclusions, and full executed exact-head hosted E2E with pytest when classified. Use Node 24.22.1 and pnpm 9.12.0, frozen install and uncached validate. Any scope, cap, lineage, control, occupancy, snapshot or dependency drift, unsupported provenance/rollback or failing required acceptance stops. Maintain pending holds and recover exact evidence or obtain a separate disposition.

**Consumed implementation allowlist — delivery reference only, no remaining execution authority.**

- `package.json` only the three script entries in condition 7.
- `scripts/rap/generate-repo-authority-projection.mjs` for strict attribution, hashing/serialization, local diagnostics and duplicate-posture rejection.
- `scripts/rap/contracts/phase0/source-manifest.schema.json`, `scripts/rap/contracts/phase0/response-envelope.schema.json` and `scripts/rap/contracts/phase0/validate.mjs` only for scoped RAP source-entry parity.
- New `scripts/rap/validate/rap-artifact.test.mjs` for live hosted routing and strict proof.
- `scripts/rap/tests/rap-artifact.test.mjs`, `scripts/rap/tests/rap-generator.test.mjs`, `scripts/rap/tests/phase0-contracts.test.mjs` and `scripts/rap/tests/fixtures/phase0-contract-fixtures.mjs` for shared content, generator and isolated selection/contract acceptance.
- `scripts/rap/tests/fork1-authority.test.mjs` only for digest comparison and independent extractor decoupling under condition 10.
- `docs/ops/bridge/repo-authority-projection.json` for the modern artifact in the same PR.
- `scripts/bridge/rap-provenance-rebind.mjs` and `scripts/bridge/rap-provenance-rebind.test.mjs` only if needed for narrow legacy compatibility under condition 8.

**Record allowlist.** Activation source changes `docs/ops/HEDGR_STATUS.md` only for the date, §6f.46, live §7/§7a and §478, and the exact fork1 literal under condition 9. Regenerate `docs/ops/bridge/repo-authority-projection.json` twice identically in its separate same-PR commit. The standalone legacy rebind is sole JSON. The closeout source changes STATUS for its exact record, expiry, live §7/§7a and prospective §364(A)/§464/§467 cross-references, and carries the generated modern RAP in the same PR. Its procedure changes are limited to the permanent-main passages in `docs/ops/runbook.md` (A-lite base lines 84–99), `docs/ops/bridge/README.md` (67–103, 109–111) and `docs/agents/skills/codex-verifier.md` (110–119), operative only at closeout effectivity. Any closeout literal use is subject to condition 9. Preserve §364(B), the locked §464/§467 historical evidence, all history files and the relocation index. Record PRs never change the generator, validator, contracts or package scripts. Keep AGENTS byte/mode-identical within 37,612 B. Measure §7 from heading through the bytes before §7a, at most 6,500 B. Any needed AGENTS change or §7 breach stops.

**Transition.** First merge the independently verified activation source with its branch RAP. Complete one final legacy separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS. Record the effective SHA and stop for Dex's separate Implementer launch under §363. Then the implementation lands code and the modern RAP together under the old governed merge procedure and completes the fetched-main modern seed receipt. Resolve outstanding legacy rebind obligations before migration. The closeout is expressly the first governed record without a standalone rebind, including the single transition exception to the existing §364(A) materiality rule. The closeout's own same-PR regeneration and successful fresh detached fetched-main strict proof with explicit S retrieval make closeout and its procedure replacements effective. A failed strict check stops with effectivity unproven. Only after that receipt does same-PR regeneration plus fetched-main effectivity replace future §364(A)/§467 standalone rebinds in this approved scope. No backdating or Fork 2 activation.

**Publication and merge gates.** READY/UNARMED, source:agent, area:docs, risk:low for this source. Use only valid signature hedgr-dex[bot] Git Data API commits (author 347652043 and web-flow 19864447), with force=false ref update. Use fresh full pinned local validate. For this docs-only closeout only, §479 records Wes’s six-condition disposition of the otherwise-required full exact-head hosted E2E including backend pytest: E2E SKIPPED (docs-only) under this disposition. Require independent `docs_only=true`, exact-head hosted strict validation, unchanged runtime, and Founder own-words acceptance before merge go. Any runtime/test/script/workflow or other non-docs path stops this exception. All other PRs retain their applicable executed-E2E gates. Retain strict required `validate`, `E2E smoke (@hedgr/frontend)` and `hedgr/verifier`, Actions 15368 under ruleset 26932204, linear history and no bypass. Option B requires independent exact-head PASS, Wes same-head sign-off, required checks and separate Founder merge go, then Dex head-matched squash with no sync. Tier 1 OFF under §471. A legacy policy failure waives no required gate. Recheck fetched main and complete open-PR paths before publication, readiness and STOP. Another non-draft STATUS/RAP or manifest/lockfile PR stops. Later sole-JSON legacy rebind can use §443 only with independent classifier confirmation and the exact SKIPPED wording. Closeout Steward stops at the green READY/UNARMED head; independent PASS, Wes same-head sign-off and Founder own-words acceptance/merge go remain later gates.

**KPI and carried findings.** The four-week main-merge baseline is 25 standalone rebinds out of 71 (35%). The steady-state replay projects 0 of 46, with 1 of 50 when the transition is included. Target < 10%. This is stricter than §464's wording. Report the actual two-week rebind share on the same first-parent basis starting at this activation record's fetched-main RAP PASS after the final legacy rebind, using the activation effectivity time recorded in its EFFECTIVE receipt. Separately report the steady-state rebind share starting at the closeout record's successful fetched-main strict check, which establishes closeout effectivity, in the next weekly review. Carried findings are the Medium for the unbound evaluator (Founder-accepted residual risk), Low process enforcement of the pending anchor and consistency versus posture correctness, Low serialized CURRENT semantics, Low historical object retrieval, Low event base mismatch requiring a fresh run, Low legacy availability fallback to remove and Low generator duplicate-posture behavior to fix. Strict Option A resolves the prior unverified S/date and inaccurate source reason in design. Carried High verifier provenance remains until the Iris pin cutover. Carried Medium requester allowlist remains open.

### SEC-DEPS-007 — closed at 33400136 (§477; §6f.45 expired)

SEC-DEPS-007 is closed under effective §477 at `3340013687988584a1e64699f4ac8a7c9f276786`; §6f.45 and its overlap permission are expired, as recorded by §6f.46. The source, separate legacy rebind and fetched-main RAP gates are complete. The remaining paragraphs retain delivery evidence and consumed closeout controls only; they grant no continuing implementation, lockfile, source or rebind permission. No support or successor follows.

Implementation #1136 squash-merged to default-branch commit `ced424e6e2020dfa9f5254067a542cfc4e8966a1` at 2026-11-24T08:41:28Z from reviewed head `cbed00cbb0577efdfde95995f288124593f7cbff`. The reviewed and merged trees both equal `a8332e5d995e2893d3e1ddfb7ff98b38a9ff4ee5`. The delivered change is exact `next` 15.5.28 → 15.5.29 in `apps/frontend/package.json` and its lock closure in `pnpm-lock.yaml`. Whole lock SHA-256 `453dec155c88f34bfe4406d2b23d598b11aa936ebb556847db3c88421ae946cf`. The two §476 resolver allowances were ticket-specific. Activation became effective at `fd02174e61843b928e6eb8206d7049dfaeaaf4b5` on 2026-11-23T15:00:32Z after the separate source/rebind/RAP gates.

SEC-DEPS-007 merge approval receipt SHA-256 `a15577f4627909c533055cbf8e900d04e679eda792240c55615ee82864a5e735`. SEC-DEPS-007 same-head security sign-off receipt SHA-256 `d8bc94755dcab214779b77039326f63247da12f3449f4c7bc3dbe727bd10a70d`.

Independent default-branch reads at 2026-11-24T09:46:43.425099+00:00 confirmed all six carried `next` medium alerts individually fixed, with populated fixed_at at 08:41:48–49Z on 24 Nov 2026 and null dismissal fields. The fixing default-branch revision is `ced424e6e2020dfa9f5254067a542cfc4e8966a1`. The open set in the complete 175-record inventory matches the pre-ticket open set minus those six. Open changed from 15 medium and 1 low to 9 medium and 1 low, with 0 high, 0 critical and no new alert. Remaining alerts are outside this closeout.

Every closeout PR stays READY/UNARMED under Option B. Independent current-head PASS precedes Wes same-head security sign-off and required checks, then Dex head-matched squash with no sync. A new head or base voids applicable evidence. Tier 1 stays OFF and §471 legacy staging remains. The expected legacy-path policy failure waives no required gate. Retain main-only ruleset 26932204, its no-bypass and strict checks, and the existing review and history controls. No self-attestation, verifier request, security contact, arming, merge, settings or credential action by this Steward.

Publish via installation-authenticated signed hedgr-dex[bot] Git Data API commits using message/tree/parents only. Require author 347652043, committer web-flow 19864447 and verified=true/reason=valid. Use force=false for ref updates and check the expected head. Fetch main and enumerate complete open-PR paths before publication, readiness and STOP. Any competing non-draft STATUS/RAP or manifest/lockfile PR stops. This fixture-bearing source requires pinned Node 24.22.1 / pnpm 9.12.0 frozen install and full uncached local validate, plus full executed exact-head hosted E2E with backend pytest. The later sole-JSON rebind may use the §443 docs-only disposition only after independent diff/classifier confirmation.

SEC-DEPS-007 occupancy disposition receipt SHA-256 `8cc0629767cda0d4d93fb73ea5a5996eb146323b26c9106cb0b8654313e554e4`. The `turbo` Dependabot PR is draft and reference-only for a separate future ticket. It supplies no concurrency or dependency authority.

Source maintenance covers STATUS date/§6f.45/reciprocal coexistence/§7/§7a/§477, append-only history and index preserving the complete §476 and consumed briefing and summaries byte-for-byte, and only the plain currentSequencing fixture literal. The deterministic RAP JSON goes in its own commit after two byte-identical explicit-source generations. AGENTS.md remains byte/mode-identical within 37,612 B. §7 stays within 6,500 B. No app, manifest, lockfile, other test, config, runbook, workflow or generator edit.

Until expiry, coexistence is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001 closeout (§6f.30) and unchanged V/E parents, each within its own contract. Use isolated worktrees. No concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority. Independent stops apply for conflicting authority, missing evidence, competing occupancy, new alerts, wider graph or test breakage. One governed implementation-PR revert, occupancy reconciliation and separate §364 rebind where applicable remain rollback. Old alerts may reopen.

STOP at the green source head. Separate §364 rebind and fetched-main RAP are later serial stages. The branch projection uses the source commit UTC date. Separate rebinds continue under §364/§467. §464 carry and Fork 2 remain inactive. OPS-AGENTS-TRIM-001 is next in the Founder sequence and remains unactivated, serialised with MERGE-TIERS-ACT-001. Other queue items remain unactivated.

CLASS-A-VAL-002 and SE-REASON-001 remain open with no exit verdict or active nested successor. E has no nested ticket and G stays deferred. Bounded §437 route/pool, exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation and §438 D1 remain. VoiceOver PASS stands. Actual TalkBack and fractional-ZMW speech remain INCOMPLETE and are required before the next research pass. No testing is activated. Post-invite fixes stay checksum-only and unactivated. No widening of research, participant exposure, release or financial capability. NO CROSS-LANE IMPACT.

### SEC-DEPS-006 — delivered; closeout gates only (§475; §6f.44)

Only the independently verified §475 closeout source merge, separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS remain. Those gates close only SEC-DEPS-006 and expire §6f.44/all overlap permission. Until then only closeout mechanics remain; implementation and lockfile authority are consumed by #1128. No continuing support or successor follows. Implementation merge, alert resolution, audit acceptance or this branch alone does not close the ticket.

Implementation #1128 squash-merged 8d752d8090a42962e1a0ffef2b27450996caef92 at 2026-11-20T13:17:14Z by the Founder from independently reviewed 417486ffa8bd36ff8357f55913cd0395f75b2470; both complete trees are 8a7517e4a167c5b43a5b804573bb528aaaf42cec. Only pnpm-lock.yaml changed against then-main, +195/-141; candidate B lock SHA-256 948b44bb32620268004a474ade5f9f55884bef760adb4820b2df17b4729535c4, patch SHA-256 2a45d78599b360615649946f20c417a725b45e9ed564824cc8cec46473772738. No manifest, new override, major, runtime/config/workflow change or test repair. Frozen whole-lock byte identity holds.

Founder acceptance of all five finite §474 allowances is bound to SEC-DEPS-006 receipt SHA-256 e3249c348dfb7796c81d9f00c1e50802a07cf817a96d226dd782dc8d685f2b48. Source #1126 merged ecb3fd87bf294c291142b4bdab315f636f695f8d; separate rebind #1127 merged d640d2ccbe4d82a6ab0cb5e430478987c01c4063. Fetched-main pinned RAP acceptance at d640d2cc completed 2026-11-20T09:50:45.491802+00:00, recorded in output/sec-deps-006/activation/ACTIVATION_EFFECTIVE.md. Those activation gates and the later implementation are fulfilled; their consumed permissions do not resume.

Rollup newly supported platform examples are corrected to the four actually added: android-x64, linux-loong64-musl, linux-ppc64-musl, openbsd-x64. Independent package-key comparison shows 22 → 26 platform variants, no removal. This restatement corrects the examples; complete historical activation/brief text is relocated byte-verbatim and not rewritten. The checksum-bound accepted graph is unchanged.

Fresh authenticated default-branch reads at 2026-11-20T23:19:56.148869+00:00 independently show open critical 0 and high 0; complete open inventory 16: 0 critical / 0 high / 15 medium / 1 low. All 27 high alerts (67, 73, 74, 75, 76, 77, 78, 79, 82, 83, 84, 101, 102, 103, 104, 112, 113, 114, 115, 117, 118, 126, 127, 138, 139, 140, 141) individually read state=fixed, with fixed_at between 2026-11-20T13:18:08Z and 2026-11-20T13:18:11Z, after the merge; dismissed_at/dismissed_by/dismissed_reason/dismissed_comment/auto_dismissed_at are null. All 26 baseline highs are included; 0 high dismissals since merge. No fixing SHA or separate rescan time is exposed or inferred. This is default-branch acceptance, not an audit-only closure claim. Medium/Low remain out of scope, with no remediation or dismissal authorised. Evidence retains counts, alert numbers, timestamps and dismissal fields only under output/sec-deps-006/closeout/raw/.

Fresh fetched-main full audit on 24a06efd82b2d1fbe6a43d0339df90325cf0c778, actual Node 24.22.1 / pnpm 9.12.0: 0 critical / 0 high / 11 moderate / 1 low; production: 0 critical / 0 high / 3 moderate / 0 low. Both exit 1 due to lower-severity findings; zero critical/high acceptance holds. Medium/Low findings remain out of scope. Local audit counts and default-branch alert inventory are separate observations. Full audit payloads are not published.

Every source/rebind/closeout PR stays READY/UNARMED, source:agent, with HTTP(S) evidence. Publish installation-authenticated signed hedgr-dex[bot] Git Data API commits, commit requests only message/tree/parents, no custom author/committer/signature or git push; require author 347652043, service committer web-flow 19864447 and verified=true/reason=valid. Ref updates use force=false and expected-head checks. Independent current-head verifier PASS first, then Wes same-head security sign-off and required checks, then Dex alone performs head-matched squash with no sync under the SEC-DEPS-006 Option B go. New head/base voids applicable evidence/sign-off and requires fresh checks/review; unsupported updater provenance stops. Tier 1 OFF, §471 legacy mode unchanged. Expected legacy-path hedgr/verifier-policy FAILURE does not waive a required gate. No self-attestation, verifier request, Wes contact, arming, merge, private-channel comment, settings repair, cutover, signer access or Iris credential read/list/use by this Steward.

Before publication/readiness/STOP fetch main and enumerate open PRs: any other non-draft STATUS/RAP or manifest/lockfile PR stops. #1130 is closed unmerged and #1131 is DRAFT/reference-only after Founder-directed triage following #1121 merge at 24a06efd82b2d1fbe6a43d0339df90325cf0c778; this resolves the earlier occupancy STOP without a concurrency exception. No later dependency patch is activated. #1109 remains held, outside this ticket and untouched; it needs its own current-main sync and fresh applicable checks/reviews before merge. Full pinned Node 24.22.1 / pnpm 9.12.0 frozen install and full uncached validate apply. This fork1-bearing source requires successful full executed hosted exact-head E2E including backend pytest, with counts/attempts/retries disclosed; SKIPPED is not executed E2E. A later sole-JSON rebind may use §443 only after independent diff/classifier confirmation, exactly SKIPPED (docs-only, E2E not executed) CI-EFF-001. Retain active main-only ruleset 26932204 with no bypass, strict validate/15368, E2E smoke (@hedgr/frontend)/15368 and hedgr/verifier/15368, code-owner review OFF, linear history, deletion/non-fast-forward prevention and review-thread resolution. No control or setting change.

Source scope is STATUS date/§6f.44/necessary reciprocal coexistence/§7/§7a/§475; append-only byte-verbatim relocation of complete §474, completed §7a, consumed exception and replaced summaries to docs/ops/history/HEDGR_STATUS_RECORDS_400_499.md, HEDGR_STATUS_RECORDS_BRIEFS.md, HEDGR_STATUS_RECORDS_CURRENT_SUMMARIES.md and RELOCATION_INDEX.md; ONLY the plain currentSequencing fixture literal in scripts/rap/tests/fork1-authority.test.mjs; deterministic docs/ops/bridge/repo-authority-projection.json in its own commit after two byte-identical explicit-source generations. Other numbered records remain verbatim. AGENTS byte/mode-identical ≤37,612 B; §7 ≤6,500 B. No app, other test, manifest, lockfile, config, override, generator, runbook, workflow or settings edit. Complete continuing terms remain current; outside-scope need stops.

Finite coexistence until expiry is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parents, each within its own contract. No permission transfers. Use isolated branches/worktrees; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority; independent stops remain. Missing/conflicting authority, evidence or resources, competing occupancy/research priority, a new high, needed override/major, test breakage or unreviewed graph change stops to the Founder; no bypass or settings repair. One governed implementation-PR revert, source occupancy reconciliation and separate §364 rebind where applicable remain rollback; old alerts may reopen.

STOP at this green source head. Only after its merge and a distinct Dex resume may the Steward author the separately independently verified sole-JSON permanent-main §364 rebind, then STOP green. Only after that merge and another resume may fresh fetched-main pinned RAP PASS establish effectivity and output/sec-deps-006/closeout/CLOSEOUT_EFFECTIVE.md. The branch RAP is not that later rebind or closure. generated_at follows the explicit source commit UTC date; disclose it. Separate rebinds continue under §364/§467; §464 carry is not executable, no batching-success claim, Fork 2 or next-ticket activation. OPS-AGENTS-TRIM-001 and all other queue items remain unactivated. Retain SOURCE.md, REBIND.md and evidence at each serial handoff.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor; E has no nested ticket and G stays deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech remain INCOMPLETE, never PASS; both close before the next research pass, without activating testing here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent/research/participant widening, release or financial capability. NO CROSS-LANE IMPACT.

### SEC-DEPS-003 — Vitest delivered; closeout gates only (§473; §6f.43)

Only the independently verified §473 source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS remain. Those gates close the final Vitest slice and SEC-DEPS-003 parent, and expire §6f.43/all overlap permission. Until then only closeout mechanics remain; implementation and lockfile authority are consumed by #1120. No continuing support or successor follows. §6f.43 and the consumed brief name this as the final remaining slice; predecessor slices stay closed. The parent does not close on implementation merge, alert resolution or this branch alone.

Implementation #1120 merged faf86b4e50dd68ed7b7de9d543670368b2f03c92 at 2026-11-19T08:50:12Z from independently verified b24fb24d17642e5904f87c0babc1dbab0099f6ca, with equal trees dda3f6cd5afd4c6aaf1ea6b1085f0f6d401fcbe1. Exactly five authorised paths delivered Vitest/@vitest 4.1.0 and frontend dev Vite 6.4.6, the bound lock and only four approved compatibility repairs in three tests. No feature/app runtime code, config, override or skip. Lock SHA-256 bd3608c98e458333d1dca8e4467efd6fbef59a9f59be193e4ef2c2d76382675d; lightningcss cpu line and all 971 other tracked paths/modes preserved. Complete §472/§7a activation terms move verbatim to indexed history and grant no continuing operation.

Four alerts 146/145/93/1 individually read fixed at 2026-11-19T08:50:21Z with all dismissal fields null; fresh open-critical inventory is 0. No fixing SHA or separate scan time is exposed or invented. Medium/Low scope and acceptance stay unchanged and out of scope; no unrelated remediation or audit-only closure claim. Raw proof is under output/sec-deps-003-vitest/closeout/raw/.

Every source/rebind PR stays READY/UNARMED with source:agent and HTTP(S) evidence. Publish installation-authenticated signed hedgr-dex[bot] Git Data API commits, no custom author/committer/signature or git push; verify author 347652043, service committer web-flow 19864447 and valid signature. Independent current-head verifier PASS comes first, then Wes same-head sign-off and required checks; only then Dex performs head-matched squash under the receipt-bound Option B go. New head/base invalidates evidence and needs fresh checks/reviews; unsupported updater provenance stops. No self-attestation, verifier request, Wes contact, merge, arming, private-channel comment or settings action by this Steward. Tier 1 remains OFF, §471 legacy staging unchanged, no cutover or signer access.

Before publication/readiness/STOP fetch main and list open PRs; another STATUS/RAP or concurrent manifest/lockfile delivery stops. #1109 remains unmerged under the Founder hold and must re-sync onto post-Vitest main with fresh applicable checks and reviews before its own merge; it is outside this ticket and is not amended here. Dependabot PRs #1122/#1123 were closed unmerged at Founder direction; no general concurrency exception follows. Full pinned Node 24.22.1 / pnpm 9.12.0 frozen install and full uncached validate apply. This fork1-bearing source requires successful full executed hosted exact-head E2E including backend pytest, with counts/attempts/retries recorded; SKIPPED is not executed E2E. A later sole-JSON rebind may use §443 only after independent diff/classifier confirmation, exactly SKIPPED (docs-only, E2E not executed) CI-EFF-001. Retain live ruleset 26932204 and effective main rules: strict validate/15368, E2E smoke (@hedgr/frontend)/15368 and hedgr/verifier/15368; code-owner review OFF, no bypass, linear history, deletion/non-fast-forward prevention and review-thread resolution. No control bypass or settings repair.

Source scope is STATUS date/§6f.43/necessary reciprocal coexistence/§7/§7a/§473; append-only byte-verbatim relocation of the completed §472 activation, completed §7a brief, consumed exception and replaced summaries in docs/ops/history/HEDGR_STATUS_RECORDS_400_499.md, HEDGR_STATUS_RECORDS_BRIEFS.md, HEDGR_STATUS_RECORDS_CURRENT_SUMMARIES.md and RELOCATION_INDEX.md; ONLY the plain currentSequencing fixture literal in scripts/rap/tests/fork1-authority.test.mjs; deterministic docs/ops/bridge/repo-authority-projection.json in its own commit. All other numbered records remain verbatim. AGENTS stays byte/mode-identical (≤37,612 B), §7 ≤6,500 B. No app, other test, manifest, lockfile, config, override, generator, runbook, workflow or settings edit. Complete continuing terms remain current. Outside-scope need stops.

Finite coexistence until expiry is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parents, each within its own contract. No permission transfers. Use isolated branches/worktrees; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority; independent stops remain. Missing evidence or scope/control/resource/current-authority or research-priority conflict stops for Founder disposition. One governed implementation-PR revert, occupancy reconciliation and separate §364 rebind where applicable remain rollback.

After this source merges and Dex resumes, author only its separate sole-JSON permanent-main §364 rebind and STOP at that green head. After that merges and Dex resumes again, fetch main, run pinned RAP acceptance and write output/sec-deps-003-vitest/closeout/CLOSEOUT_EFFECTIVE.md only on PASS. Separate rebinds continue under §364/§467; no carried rebind, batching success, Fork 2 activation or next-ticket activation is claimed. RAP generated_at follows the explicitly bound commit's UTC date; derive and disclose it at each step. This branch RAP is not the later permanent-main rebind. Retain SOURCE.md/REBIND.md/raw receipts and STOP at each serial handoff.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor; E has no nested ticket and G stays deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech remain INCOMPLETE, never PASS; both close before the next research pass, without activating testing here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent/research/participant widening, release or financial capability. NO CROSS-LANE IMPACT.


### Bounded PR B build — `MERGE-TIERS-ACT-001` (§471)

Founder build go: MERGE-TIERS-ACT-001 SHA-256 `68f183a6d3093fa3a811192d3ce3c23e93699848971b643245f3cff25172a6ee`. Build only the metadata gate, main-run deterministic Iris admission checks and hermetic fail-closed tests. Align runbook/agent contracts/template, record §471 and refresh branch RAP; §7 sequencing changes update only the fork1 exact literal. AGENTS stays byte-identical and ≤37,612 B; §7 ≤6,500 B. Allowed paths: `.github/workflows/verifier-gate.yml`, `.github/scripts/ci-eff-001-verifier-condition.test.mjs`, `scripts/verifier/{admission.mjs,admission.test.mjs}`, `docs/ops/runbook.md`, `docs/agents/skills/{codex-verifier,codex-repo-steward}.md`, `.github/pull_request_template.md`, affected preservation assertions only in `scripts/ci/frontend-typecheck.test.mjs`, STATUS, `scripts/rap/tests/fork1-authority.test.mjs`, `docs/ops/bridge/repo-authority-projection.json`. No generator, dependency, lockfile, app, CODEOWNERS, other workflow or settings change. Scope conflicts, missing evidence or invalid bot signatures stop publication; the Founder-authorised Workflows grant below permits the whole scoped build. Pinned Node 24.22.1/pnpm 9.12.0, FX fixed, frozen install, full validate/RAP/new tests and full hosted exact-head E2E required. Draft/unarmed; stop at green publishable head or blocker. §471 governs identity, cutover dependencies and rollback; Tier 1 OFF. No merge, verification request, Wes contact, settings mutation or wider ticket action.


### SEC-DEPS-003 — sharp delivered; closeout gates only (§468; §6f.42)

Implementation #1105 merged fee3e76cee8145cfde6b6aeb157da12acb19a09d at 2026-11-03T11:18:31Z from independently verified head 1e620798bc0bd64cffe90c51a04eb8435e92dcaf; reviewed/merged trees both cf2ee06f06994b6af5ab31dc8e4cba42ae39ea9f. Only root package.json line 75 changed sharp ^0.34.3 to ^0.35.5; override 0.35.5, lock and all other tracked files/modes stayed identical. §468 records exact implementation, acceptance and alert receipts. The completed §7a brief and §466 activation record move verbatim to indexed history; they supply no further implementation permission.

Alerts 164/165/166 each show fixed with fixed_at 2026-11-03T11:18:48Z and null dismissed_at/dismissed_by/dismissed_reason/auto_dismissed_at. Raising manifest package.json and range ^0.34.3 remain in the API. No fixing SHA or separate scan timestamp is exposed; fixed_at/updated_at evidence the post-merge processing. Inventory reconciliation and raw GETs are under output/sec-deps-003-sharp/closeout/raw/; §468 records the advisories and exact counts, including unrelated new #167. A clean audit alone is not the alert proof.

Only this independently verified source closeout merge, its separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS close the sharp slice and expire §6f.42/all overlap permission. Until then only closeout mechanics remain. #24 stays open for Vitest-major and four dev-only critical instances; no continuing support or successor follows. Under §364/§467 separate rebinds continue; no carried rebind is claimed and #40 stays queued.

Every sharp-slice PR, including this source and its separate rebind, stays UNARMED under §461/§463. Open from Founder account mhibajene as DRAFT with source:agent, neutral ticket-ID-only technical wording and an HTTP(S) Evidence pack link; then mark ready and leave autoMergeRequest null. Independent exact-head verifier PASS comes first, then Wes's same-head security sign-off on hedgr-ops #24 through his GitHub App. Only after both and required checks succeed does the slice-only Founder B go take effect for that PR; Dex performs the Founder-account head-matched squash with --match-head-commit, no admin and no auto-merge. The Steward never attests, arms, merges, launches verifiers or requests sign-offs. A new head voids PASS and sign-off; head/base updates require fresh checks and reviews. Vitest and later tickets need their own Founder disposition; this go is not a precedent.

Founder B for #24 receipt: output/sec-deps-003-sharp/decisions/FOUNDER_TICKET_MERGE_GO_VERBATIM.md, SHA-256 202282068c376251e5518b659e58f11ff8aeea01afcbd33b552bebfc37e118e6; venue confirmation FOUNDER_GO_VENUE_CONFIRM_VERBATIM.md, SHA-256 1e83108d45ff218086f9ecd98ff7dca259d9d0470eeb295af8272450830376ec.

Before each update/readiness transition, fetch main, reconfirm §468/§6f.42 and list all open PRs; another non-draft STATUS/RAP or concurrent manifest/lockfile PR stops work. A BEHIND PR gets Founder-account update-branch and a reported new head for fresh gates. Full pinned Node 24.22.1 / pnpm 9.12.0 frozen install and full validate apply to each record. This fixture-bearing source requires successful full executed hosted exact-head E2E, including backend pytest, with zero retries before STOP for Dex. The later sole-JSON rebind may use §443 only after independent diff/classifier confirmation, exactly SKIPPED (docs-only, E2E not executed) CI-EFF-001, never described as executed/passed E2E. Retain live main protection and both complete ruleset inventories/details immediately before any later authorised merge: exactly validate, E2E smoke (@hedgr/frontend), hedgr/verifier required; strict/admin/linear-history/conversation resolution ON; force pushes/deletions OFF; review/restriction fields null; code-owner review OFF and bypass lists empty. Missing/drifted controls stop; never bypass or repair settings.

Source scope: STATUS date/§6f.42/§7/§7a/§468 and reciprocal coexistence endpoints; append-only verbatim maintenance in docs/ops/history/HEDGR_STATUS_RECORDS_400_499.md, HEDGR_STATUS_RECORDS_BRIEFS.md, HEDGR_STATUS_RECORDS_CURRENT_SUMMARIES.md and RELOCATION_INDEX.md; ONLY the plain currentSequencing literal in scripts/rap/tests/fork1-authority.test.mjs; deterministic branch RAP in its own commit. All other existing numbered records, including §364/§461/§463/§464/§465/§467, remain verbatim; §466 remains verbatim in history. AGENTS byte/mode-identical, §7 ≤6,500 B. No app, other test, manifest, lockfile, generator, contract, runbook, workflow, setting or protection change. Outside-allowlist need, missing/failing acceptance or current-authority disagreement stops.

Coexistence until expiry is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parents, each within its own contract. No permission transfers. Use separate branches/worktrees; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority. Existing validate.yml coordination remains. A later delivery re-pins to fetched main and receives fresh exact-head verification. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation-PR revert, source occupancy reconciliation and separate §364 rebind remain rollback; the retained override still pins 0.35.5.

Remaining queue, none activated or pre-staged: OPS-RAP-BIND-001 (#40); MERGE-TIERS-ACT-001 (#38, §470); OPS-AGENTS-TRIM-001 (#39, Barry; serialised with #38); SEC-DEPS-003 Vitest-major slice (#24) and four dev-only critical instances; #34 follow-ups (ZOD-CVE-FLASK-001 deferred, hash-lock pins, split backend-test job without statuses: write; pre-existing condition, no new privilege); env-name drift; Q2 hosted validate.yml RAP-check step after CI-EFF-001 with separate explicit Founder workflow approval and Wes exact-head sign-off. No test-repair or lockfile authority is granted.

RAP generated_at follows the merged source commit's UTC date. Founder Option 1 covered #1104 only. A merge near 00:00Z (08:00 AWST), or any generated_at roll, stops for a fresh disposition with options and recommendation in output/sec-deps-003-sharp/closeout/STOP_REPORT.md; the old acceptance does not carry forward.

After Dex reports source merge, resume only for the separate sole-JSON rebind, then STOP at its green head. Only after Dex reports that merge and fresh pinned fetched-main RAP PASS may output/sec-deps-003-sharp/closeout/CLOSEOUT_EFFECTIVE.md be written. Retain SOURCE.md/REBIND.md and raw receipts, remove created worktrees and STOP at each serial handoff. Do not comment on hedgr-ops, select or activate another ticket.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G stays deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech stay INCOMPLETE, never PASS; both must close before the next research pass, with no testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, release or financial capability. NO CROSS-LANE IMPACT.

### OPS-RAP-BATCH-001 — effective closeout (§467; §6f.41 expired)

**EXPIRED — effective §467:** OPS-RAP-BATCH-001 source closeout #1102 merged 30376fd4137b39a1068f8a2a4b342ef64ff2811a; separate sole-JSON rebind #1103 merged e8a60f39eefc4daaa81f83faa7a5aa6b2f596a4e, followed by fresh pinned fetched-main RAP PASS. OPS-RAP-BATCH-001 is closed and §6f.41/all overlap permission expired. The conditional endpoint below is fulfilled and grants no continuing operation. Separate rebinds continue under §364/§467; OPS-RAP-BIND-001 (#40) is queued, not activated.

Implementation #1101 merged 73532211d70e295635fb48e3c054e228bdb8b707 from independently verified head 4caaf046e1c5ffe70a40922844cd15cca27878f8, with reviewed/merged tree 1aae0ba167cd09f15fc42102150c96a78592aa53. It delivered exactly the runbook §364 passage, bridge README procedure note and additive verifier guard line. The STATUS §364 → §464 cross-reference was moved here from the implementation PR by Founder disposition; implementation #1101 is complete as merged. Both parts of the scope receipt are checksum-bound in §467. No implementation permission resumes. The completed brief and consumed finite execution terms are indexed in [history](history/RELOCATION_INDEX.md).

The §464 carry provision, “binding source-revision fields to the current permanent-main SHA in the same diff”, is not executable with the current RAP generator. Its full-source equality guard in scripts/rap/generate-repo-authority-projection.mjs:401–433 requires each mandatory source, including STATUS, to byte-equal the bound revision. A record editing a mandatory source cannot bind its RAP to the prior permanent-main revision. Under the Founder's “Close honestly (Recommended)” disposition, separate sole-JSON permanent-main rebinds therefore continue as the rule's own fallback. No carried rebind happened and no carrier is invented. This closeout gets its own separate independently verified sole-JSON rebind after the source merges, followed by fresh fetched-main RAP PASS.

Only the independently verified source closeout merge, separate independently verified sole-JSON permanent-main rebind and fetched-main RAP PASS close this ticket and expire §6f.41/all overlap permission. No continuing support or successor follows. The locked §464 wording stays unchanged; §467 records the finding and operating consequence alongside it, not a batching-success claim. OPS-RAP-BIND-001 implementation #1143 has landed and is closing under §479. Its rebind-share KPI window runs from 25 Nov 22:54 AWST to approximately 9 Dec, target <10%; the window is running and the target is not yet met. The next weekly review reports the actual share on the same first-parent main basis.

Every OPS-RAP-BATCH-001 record stays UNARMED under §461/§463 and the Founder ticket-scoped B go. Open from mhibajene as DRAFT with source:agent, neutral ticket-only technical wording and an Evidence pack linking #35 and #40; then mark ready and leave UNARMED. Independent exact-head verifier PASS comes first, then Wes's same-head security sign-off relayed on hedgr-ops #35; only after both and required checks succeed does the ticket go take effect for that PR, and Dex performs the Founder-account head-matched squash merge without admin bypass. The Steward does not merge or launch a competing verifier. A new commit voids both PASS and sign-off. Later tickets need their own Founder disposition; this go is not a precedent.

Full pinned Node 24.22.1 / pnpm 9.12.0 frozen install, full validate and applicable hosted checks apply. This fixture-bearing source needs successful full executed hosted exact-head E2E before the independent verifier handoff. The later sole-JSON rebind may use only independently confirmed §443 disposition SKIPPED (docs-only, E2E not executed) CI-EFF-001, never described as executed/passed E2E. Before each PR and STOP list open PRs; the former #1099 draft hold is fulfilled; its sharp-slice lifecycle now follows §466, and another non-draft same-file PR stops work. Retain matching live main protection and both complete ruleset inventories/details; do not bypass or repair controls. If main moves and the PR is BEHIND, the Steward uses Founder-account update-branch and reports the new head for fresh verification/sign-off.

Source scope: STATUS closeout/cross-reference/operating disposition; three append-only history/index files; ONLY the plain currentSequencing fixture literal in scripts/rap/tests/fork1-authority.test.mjs; deterministic branch RAP in its own commit. AGENTS.md stays byte/mode-identical at 37,604 B. No generator, workflow, format, app, other test, manifest, lockfile, protection or ruleset change. §464's locked text and provisional §465 stay unchanged. The separate rebind changes only docs/ops/bridge/repo-authority-projection.json. Outside-allowlist need, failing acceptance or current-source disagreement stops for Founder disposition. Do not write CLOSEOUT_EFFECTIVE.md until both record merges and fresh fetched-main RAP PASS; clean up created worktrees and STOP at each serial handoff. AGENTS closeout maintenance applies; keep §7 ≤6,500 B and complete operative wording current.

Coexistence until expiry is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope. No permission transfers. No concurrent same-file work, including STATUS; source records serialise on main with research priority. Existing validate.yml coordination stays unchanged. A later delivery re-pins to fetched main and receives fresh exact-head verification. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation revert with source occupancy reconciliation and separate §364 rebind where applicable remain rollback.

Remaining queue, none activated or pre-staged: OPS-RAP-BIND-001 (#40); MERGE-TIERS-ACT-001 (#38, §470); OPS-AGENTS-TRIM-001 (#39, Barry; after this ticket, serialised with MERGE-TIERS-ACT-001); vitest-major; #34 follow-ups (ZOD-CVE-FLASK-001 deferred, hash-lock pins, split backend-test job without statuses: write; pre-existing condition, no new privilege); env-name drift; Q2 hosted RAP-check step.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G stays deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. Actual TalkBack/fractional-ZMW speech stay INCOMPLETE, never PASS; both must close before the next research pass, with no testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, financial capability or other ticket activation. NO CROSS-LANE IMPACT.

### ZOD-CVE-CI-001 — effective closeout (§460; §6f.40 expired)

**EXPIRED — effective §460:** Source #1091 merged d4dfedeb093e5299fa3c0a04d6ceb33a82a49ded; separate independently verified sole-JSON §364 rebind #1092 merged cb514acb7305c6688d48446e5e0ef2c081b12a3b, followed by pinned fetched-main RAP PASS. ZOD-CVE-CI-001 is closed; §6f.40 and all its overlap permission expired. The conditional endpoint below is fulfilled and grants no continuing operation. No ticket holds pnpm-lock.yaml authority.

Implementation #1090 merged 7fa758297f46fe7ccb956f4b6128111c83d01e72 from independently verified head 17ef679f35a368d3cb8acaa527ad558a4f26c04e after Wes's exact-head sign-off, under approved Q4. Hosted CI now runs the complete backend pytest suite on every non-docs-only PR. §460 records exact scope, acceptance, activation re-verification and compliant merge order. Complete §459, completed implementation brief, consumed §6f.40, reciprocal coexistence paragraphs and replaced §7 material move verbatim to [history](history/RELOCATION_INDEX.md).

Only independently verified closeout source, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS close this ticket and expire §6f.40/all overlap permission. No implementation permission resumes; no continuing support or successor follows. §460 supplies the record allowlist, controls, stops and serial verifier handoffs; §6f.40 retains complete operative coexistence until expiry. No ticket holds pnpm-lock.yaml authority. Parents, bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; both must close before the next research pass, with no testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, financial capability or other activation. NO CROSS-LANE IMPACT.

REPLIT-PURGE-001 (#33) is complete and closed as a no-build ticket without activation; .replit was already deleted in SEC-DEPS-003 slice 1. After Founder go, Dex deleted the two empty -9qox GitHub environments. Only Barry's spec-v0 'Replit retired' note remains as hygiene. Remaining queue, none activated: #34 follow-ups (ZOD-CVE-FLASK-001 deferred, Python pin hash-locking with --require-hashes, and moving backend tests into their own job without statuses: write); #24 sharp-alert slice (Founder decision); #24 vitest-major slice; env-name drift follow-up. Wes's job-permission note describes a pre-existing condition and introduces no new privilege. No follow-up is activated or pre-staged.

### DOCS-DRIFT-001 — effective closeout (§458; §6f.39 expired)

**EXPIRED — effective §458:** Source #1085 merged 94b4011f43db2cb99ee6730e7403f8ad822c013e; separate independently verified sole-JSON §364 rebind #1086 merged c5456fb0ada5cf24c28b8c28d18f7521437e36b8, followed by fresh pinned fetched-main RAP PASS. DOCS-DRIFT-001 is closed; §6f.39 and all its overlap permission expired. The conditional endpoint below is fulfilled and grants no continuing operation. No ticket holds pnpm-lock.yaml authority.

DOCS-DRIFT-001 is delivered and closes only after the independently verified §458 source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Those gates expire §6f.39 and all its overlap permission. Until then only closeout mechanics remain; no implementation permission resumes. No continuing support or successor follows. No ticket holds pnpm-lock.yaml authority.

Activation source #1082 (761b6526), separate #1083 (bfe5f004) and fetched-main RAP established §457/§6f.39 effectivity. Implementation #1084 merged 4ae99d38 from independently verified head 643221775a5f38268f072c567ef099f313b3c539; reviewed and merged trees match. §458 records the exact four-file delivery, acceptance, sign-off sequence and merge posture. Complete §457, completed implementation brief, consumed §6f.39, reciprocal overlap paragraphs and replaced §7 move verbatim to [history](history/RELOCATION_INDEX.md). No implementation permission resumes.

Each record uses the Founder account, DRAFT with source:agent, ticket-ID-only public references, neutral technical wording and an Evidence pack section with at least one real HTTP(S) link. No credential sentence goes in a PR body. Full local validate, required hosted checks and fresh independent current-head PASS apply. Mark ready and arm squash auto-merge while current-head checks remain pending, then STOP with the exact SHA for Dex's independent PASS report. Continue only when Dex reports PASS. The fixture-bearing source requires successful full executed hosted exact-head E2E. The separate sole-JSON §364 rebind may use only independently confirmed §443 classifier/diff evidence exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`, never described as executed/passed E2E. Immediately before arming retain matching live main protection and both repositories' complete ruleset lists/details; stop for absent/mismatched controls, code-owner review ON or any bypass actor. Never arm already-CLEAN, direct/admin merge, bypass or repair controls. Any new head invalidates PASS.

Source scope is STATUS closeout/maintenance, four add-only history/index files, ONLY the currentSequencing fixture literal in scripts/rap/tests/fork1-authority.test.mjs as a plain value with every other byte preserved, and deterministic branch RAP in its own commit. The separate §364 rebind changes only docs/ops/bridge/repo-authority-projection.json and preserves semantic payload/permission flags. No app code, other test edit, lockfile, manifest, workflow, protection, setting, generator, contract, AGENTS or runbook change. Prior numbered records remain verbatim except complete §457's relocation. Do not touch, comment on, rebase or close draft #1081: Founder sequencing A puts these records first; its owner rebases and renumbers afterward, and it reserves no section. Re-check open PRs before pushing; any OTHER non-draft same-file PR stops. Missing/failing acceptance, outside-allowlist need or current-source disagreement stops for Founder disposition, with output/docs-drift-001/closeout/STOP_REPORT.md. Only both record merges and fresh fetched-main RAP PASS close this ticket; then write output/docs-drift-001/closeout/CLOSEOUT_EFFECTIVE.md, remove created worktrees and STOP. No next ticket activation.

**Continuing controls until expiry:** Coexistence remains limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope; no permission transfers. No concurrent same-file work, including STATUS; governance source records serialise on main with research priority. A later delivery re-pins to fetched main and receives fresh exact-head verification. Existing validate.yml coordination remains. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remain rollback. Remaining queue stays unactivated. Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G remains deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; both must close before the next research pass, with no research testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, financial capability or other ticket activation. NO CROSS-LANE IMPACT.

### SEC-TEST-001 — effective closeout (§456; §6f.38 expired)

**EXPIRED — effective §456:** Source #1079 merged cdb536ffa8333c4e1f2183fd1246b0d720adc0a2; separate independently verified sole-JSON §364 rebind #1080 merged 6922c516e32db63ad77d6e445027e6fa8d56aeae; fresh pinned fetched-main RAP passed. SEC-TEST-001 is closed, §6f.38 and all its overlap permission expired. The conditional endpoint below is fulfilled and grants no continuing operation. No ticket holds pnpm-lock.yaml authority.

Activation source #1076 (050b6ecc), separate #1077 (dd8e9a52) and fetched-main RAP established §455/§6f.38 effectivity. Implementation #1078 merged 2df1c5df from independently verified head 7143f8ae; both trees equal ee55639a303cf54ea245e68506461c31392ecf2f. §456 records the exact one-file +2/-2 delivery, acceptance, RED disposition and compliant pending-verifier squash auto-merge. The complete §455 record, completed implementation brief, consumed §6f.38, reciprocal overlap paragraphs and replaced §7 material move verbatim to [history](history/RELOCATION_INDEX.md).

The §456 source/rebind/fetched-main RAP closeout gates are fulfilled at 6922c516. SEC-TEST-001 is closed; §6f.38 and all its overlap permission expired. No implementation permission resumes. The flake is resolved by test synchronisation, with no application change. Any future recurrence is a new ticket, not a reopening. No continuing support or successor follows. No ticket holds pnpm-lock.yaml authority.

Current sequencing is §457/§7; the former queue below §6f.38 is superseded by that Founder order. SEC-DEPS-003 slice 1 stays closed under §454, §6f.37 expired; SEC-DEPS-003 / #24 and four dev-only Vitest/tinypool critical alerts remain open. Vitest 1.6.1 → 4.1.0 requires separate activation, test-repair scope and finite pnpm-lockfile exception; no cross-major tinypool override. No queue entry is activated or pre-staged. Other tickets retain only their own contracts.

Each record uses the Founder account, DRAFT with source:agent, ticket-ID-only public references, neutral technical wording and an Evidence pack with a real HTTP(S) link. Full local validate, required hosted checks and fresh independent current-head PASS apply. Mark ready and arm squash auto-merge while current-head checks remain pending, then STOP with the exact SHA for Dex's independent PASS report. Continue only when Dex reports PASS. The fixture-bearing source requires successful full executed hosted exact-head E2E. The separate sole-JSON §364 rebind may use only independently confirmed §443 classifier/diff evidence exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`, never described as executed/passed E2E. Immediately before arming retain matching live main protection and both repositories' complete ruleset lists/details; stop for absent/mismatched controls, code-owner review ON or any bypass actor. Never arm already-CLEAN, direct/admin merge, bypass or repair controls. Any new head invalidates PASS.

Source scope is STATUS closeout/maintenance, four add-only history/index files, ONLY the exact currentSequencing fixture literal in scripts/rap/tests/fork1-authority.test.mjs with every other byte preserved, and deterministic branch RAP in its own commit. The separate §364 rebind changes only docs/ops/bridge/repo-authority-projection.json and must preserve semantic payload/permission flags. No app code, other test edit, lockfile, manifest, workflow, protection, setting, generator, contract, AGENTS or runbook change. Prior numbered records remain verbatim except complete §455's relocation. Missing/failing acceptance, outside-allowlist need or application change stops for Founder disposition. Coexistence remains limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope; no permission transfers. No concurrent same-file work, including STATUS; governance source records serialise on main with research priority. A later delivery re-pins to fetched main and receives fresh exact-head verification. Existing validate.yml coordination remains. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remain rollback.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G remains deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; both must close before the next research pass, with no research testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, financial capability or other ticket activation. NO CROSS-LANE IMPACT.

### SEC-DEPS-003 — effective slice-1 closeout (§454; §6f.37 expired)

**EXPIRED — effective §454:** Source #1074 merged 5d93ccdd44785ae81b6d3b3f8ea6d206395285b2; separate independently verified sole-JSON §364 rebind #1075 merged ee524fd63b220979d9571b22f5cfbe7664d18fb5; fresh pinned fetched-main RAP passed. SEC-DEPS-003 slice 1 is closed, §6f.37 and all its overlap permission expired. The conditional endpoint below is fulfilled and grants no continuing operation. SEC-DEPS-003 / #24 stay open; no ticket holds pnpm-lock.yaml authority.

Activation source #1071 (8ebab7d6), separate #1072 (d2cdffe9) and fetched-main RAP established §453/§6f.37 effectivity. Implementation #1073 merged 9788be30 from independently verified head 934c3f7d; reviewed and merged trees match. §454 records the four-path delivery, actual automatic resolution of all 63 expected npm-lock alerts, remaining counts and the disclosed Founder-authorised pre-arm security-sign-off deviation. The complete §453 record, completed implementation brief, consumed §6f.37, reciprocal overlap paragraphs and replaced §7 material move verbatim to [history](history/RELOCATION_INDEX.md). No implementation permission resumes.

The source/rebind/fetched-main RAP closeout gates are fulfilled at ee524fd6. Only slice 1 is closed; §6f.37 and all slice-1 overlap permission expired. SEC-DEPS-003 / #24 remain open; four dev-only Vitest/tinypool criticals remain open. No continuing support or successor follows; no ticket holds pnpm-lock.yaml authority. Vitest 1.6.1 → 4.1.0 requires separate activation, test-repair scope and finite pnpm-lockfile exception; no cross-major tinypool override. REPLIT-PURGE-001 (#33) is complete and closed as a no-build ticket without activation; .replit was already deleted in SEC-DEPS-003 slice 1. After Founder go, Dex deleted the two empty -9qox GitHub environments. Only Barry's spec-v0 'Replit retired' note remains as hygiene. Remaining queue after SEC-TEST-001, none activated: DOCS-DRIFT-001 (#32), ZOD-CVE-001 follow-ups (#34; CI change needs separate approval), #24 sharp-alert slice (pending Founder decision), then #24 Vitest-major slice. No wider Replit purge, dependency or root-manifest cleanup is authorised. Settings follow-ons remain Founder-only.

Each record uses the Founder account, DRAFT with source:agent, ticket-ID-only public references, neutral technical wording and an Evidence pack with a real HTTP(S) link. Full local validate, required hosted checks and fresh independent current-head PASS apply. Mark ready and arm squash auto-merge while current-head checks remain pending, then STOP with the exact SHA for Dex's independent PASS report. Continue only when Dex reports PASS. The fixture-bearing source requires successful full hosted exact-head E2E. The sole-JSON rebind may use only independently confirmed §443 classifier/diff evidence exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`, never described as executed/passed E2E. Immediately before arming retain matching live main protection and both repositories' complete ruleset lists/details; stop for absent/mismatched controls, code-owner review ON or any bypass actor. Never arm already-CLEAN, direct/admin merge, bypass or repair controls. Any new head invalidates PASS.

Source scope is STATUS slice-1 closeout/maintenance, four add-only history/index files, ONLY the exact currentSequencing fixture literal in scripts/rap/tests/fork1-authority.test.mjs with every other byte preserved, and deterministic branch RAP in its own commit. Separate §364 rebind changes only docs/ops/bridge/repo-authority-projection.json. No app code, other test edit, lockfile, manifest, workflow, protection, setting, generator or contract change. Prior numbered records remain verbatim except complete §453's relocation. §6f.37's finite coexistence, same-file exclusion, serial source records, research priority, independent stops and one governed implementation-PR revert with occupancy reconciliation/separate §364 rebind where applicable remain. Missing/failing acceptance, unresolved/dismissed expected alerts, outside-allowlist need, control drift or current-authority/scope/resource/research-priority conflict stops for Founder disposition. Other tickets retain only their own contracts. Parents open, no active nested successor, G deferred; bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; both must close before the next research pass, with no testing activated here. No participant widening or financial capability. NO CROSS-LANE IMPACT.

### ZOD-CVE-001 — effective closeout (§452; §6f.36 expired)

**EXPIRED — effective §452:** Source #1069 merged 627d3ec43ee8d96ddd41c3a4e6be584c6b2f6f82; separate independently verified sole-JSON §364 rebind #1070 merged b9576b9b206e5b82db18009548ae4f53730fb3d0; fresh pinned fetched-main RAP passed. ZOD-CVE-001 is closed, §6f.36 and all its overlap permission expired. The conditional endpoint below is fulfilled and grants no continuing operation. No ticket holds pnpm-lock.yaml authority.

Activation source #1066 and separate #1067/RAP were effective at c2347c4c. Implementation #1068 merged 28ddbc5b from independently verified head 132917d7 after Wes's exact-head security sign-off satisfied the Founder's conditional merge go. §452 records delivery, acceptance, the disclosed string-to-byte representation and unactivated follow-ups. Complete §451, completed implementation brief, consumed §6f.36 and reciprocal overlap/replaced §7 material move verbatim to [history](history/RELOCATION_INDEX.md); no implementation permission resumes.

Only this ticket's independently verified closeout source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS remain. Those gates close ZOD-CVE-001 and expire §6f.36 and all overlap permission. No continuing support or successor follows; no ticket holds lockfile authority. REPLIT-PURGE-001 (#33) is complete and closed as a no-build ticket without activation; .replit was already deleted in SEC-DEPS-003 slice 1. After Founder go, Dex deleted the two empty -9qox GitHub environments. Only Barry's spec-v0 'Replit retired' note remains as hygiene. Queue: SEC-DEPS-003 (#24), then ZOD-CVE-001 follow-ups (#34), SEC-TEST-001 (#31), DOCS-DRIFT-001 (#32), none activates here. Dependabot #162/#163 were already fixed via SEC-DEPS-004; no alert action follows.

Each record uses the Founder account, DRAFT with source:agent, ticket-ID-only public references, neutral technical wording and an Evidence pack section with a real HTTP(S) link. Full local validate, required hosted checks and fresh independent current-head PASS apply. Mark ready and arm squash auto-merge while current-head checks remain pending, then STOP with the exact SHA for Dex's independent PASS report. The fixture-bearing source requires successful full hosted exact-head E2E. The sole-JSON rebind may use only independently confirmed §443 evidence exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`, never described as executed/passed E2E. Immediately before arming retain matching live main protection and both repositories' complete ruleset lists/details; stop for absent/mismatched controls, code-owner review ON or any bypass actor. Never arm already-CLEAN, direct/admin merge, bypass or repair controls. Any new head invalidates PASS.

Only STATUS closeout/maintenance, four add-only history/index files, the exact currentSequencing fixture literal and deterministic branch RAP in its own commit change. All other bytes in that fixture and all application code/tests, lockfile, manifests, workflows and protection remain unchanged. No concurrent same-file work; source records serialise with research priority. Independent stops and one governed implementation-PR revert with occupancy reconciliation and separate §364 rebind where applicable remain. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Other tickets retain only their own contracts. Parents remain open, no active nested successor, G deferred; bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; both must close before the next research pass, with no testing activated here. No participant widening or financial capability follows. NO CROSS-LANE IMPACT.

### SEC-DEPS-005 — effective closeout (§450; §6f.35 expired)

**Endpoint fulfilled:** Source #1064 and separate #1065/RAP completed at 0400c53e. The conditional wording below describes fulfilled closeout gates only and supplies no further operation or overlap permission.

Implementation #1063 merged 6cb57358 from independently verified head a4adb58d after explicit Founder go. Activation source #1061 and separate #1062/RAP were effective at dc75c80c. Delivery and the fresh pinned fetched-main audit are recorded in §450. Complete §449, the delivered implementation brief and consumed exception move verbatim to [history](history/RELOCATION_INDEX.md); they supply no further implementation permission.

Only this ticket's independently verified closeout source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS remain. Those gates close SEC-DEPS-005, expire §6f.35 and release all its lockfile/overlap authority. No further manifest or lockfile work; no ticket holds lockfile authority afterward. Founder queue: #27 ZOD-CVE-001, then #24 SEC-DEPS-003, then #31 SEC-TEST-001, then #32 DOCS-DRIFT-001. Each is separately governed and unactivated here; lockfile tickets proceed one at a time. No continuing support or successor activation follows.

Each record uses the Founder account, DRAFT with source:agent, ticket-ID-only public references and an Evidence pack section; full local validate, required hosted checks and fresh independent current-head PASS apply. Mark ready and arm squash auto-merge while current-head checks remain pending, then STOP and report the exact SHA to Dex; continue only after Dex reports independent PASS. The fixture-bearing source requires successful full hosted exact-head E2E; the sole-JSON rebind may use only independently confirmed §443 evidence exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`, never described as executed/passed E2E. Immediately before each arming retain matching live main protection and both repositories' ruleset lists/details. Never arm already-CLEAN; no direct/admin merge, bypass or control repair. Every new head invalidates PASS.

No concurrent same-file/lockfile work; source records serialise on main with research priority. Stop for outside-scope need, missing/failing acceptance, absent/mismatched controls, bypass actor or current-authority/scope/resource/research-priority conflict. Independent tickets keep their own permissions, gates and rollback. One governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remains rollback. Parents remain open, no nested successor, G deferred; §437 bounded route/pool release and exclusive Founder invitation/pause/withdrawal custody, SME hold and §409/navigation limits remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; §438 D1 requires both closed before the next research pass and activates no testing. No research pass, participant widening or financial capability follows. NO CROSS-LANE IMPACT.

**SEC-DEPS-004 closeout effective (§448):** Source #1059 merged 1bbf8fdb093121540dddc157f18a127f6bae056b; separate independently verified sole-JSON rebind #1060 merged d8e2ac379aa0e8405d617c590b51f8bc89ceae00; freshly fetched main passed RAP. SEC-DEPS-004 is closed and §6f.34 expired after effective §447. The former closeout gates are fulfilled and supply no continuing operation. Complete records and the completed brief remain indexed in [history](history/RELOCATION_INDEX.md); §448 retains continuing evidence qualifications. No prior lockfile permission resumes.

### Finite non-lane identity support — `IDENTITY-001` Step 2 (§6f.33/§445)

**Effect / role boundary:** The independently verified source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS precede Dex's distinct bounded cutover launch under §363. The activation Repo Steward (§9.3, ACT_WITH_CONFIRMATION) records authority only, using the current Founder-account path. This record changes no workflow, CODEOWNERS, setting or tooling. Step 1 remains cancelled; Step 0 remains open under §6f.32. §445 supersedes only the Step 0 exclusion of a later identity stage for this separately bounded Step 2.

**Provenance:** IDENTITY-001 SHA-256 inputs: `996368e938b1e47bae122590952488faa1f411e3c455be10e5b0b9d80ed9b610`, resolved by `38fbc0df944a9f1aece0f05a3303d13336730815f89af71919da87d42738198e`; addendum `2d5550136ed299c49ca1620d10e148f84ed73496e51c2a264068222352e64ba0`. The technical terms below control.

**Identity / attestation (S2-1):** hedgr-dex (App `5463521`, installation `175027089`, bot `hedgr-dex[bot]` user `347652043`) is the designated builder identity on hedgr-copilot for branches, commits, PRs and auto-merge arming. Use starts with the two bounded dry-runs below; routine cutover follows their acceptance. Independent Verifiers remain distinct from authors and implementers; their eligible attestations continue through the Founder account `mhibajene`, in the unchanged runbook form. The builder bot cannot self-attest: verifier-gate.yml accepts only OWNER, MEMBER or COLLABORATOR comments. No bot approval substitutes for independent exact-head PASS.

**Permissions / Founder-side configuration (S2-2/S2-3/S2-5):** The Founder-supplied configuration is hedgr-dex on hedgr-copilot only, Contents and Pull requests write; Actions, Checks, Commit statuses, Issues and Metadata read; no Workflows or Administration. ops-dex (App `5463587`, installation `175028032`, bot `ops-dex[bot]` user `347654037`) is limited to hedgr-ops, Issues write and Metadata read, for issue feedback on IDENTITY-001 and separately authorised tickets. Founder-confirmed 25 Oct 2026: ops-dex Issues read/write is enabled; agents did not verify these settings via API. No Contents, Pull requests, Workflows or Administration permission is granted to ops-dex. Issue feedback supplies no repo authority or ticket activation. Agents do not change App settings. Any further permission change requires a time-boxed Founder record specifying scope and expiry; any Workflows permission additionally requires code-owner review ON. Until then, .github/workflows changes are prepared within their own authorised ticket and landed by the Founder; hedgr-dex has no Workflows permission. scripts/ci/** remains code-owned. Credential rotation is every 90 days (S2-4); this record implements no tooling.

**Issue conduct / handoff (R1/R2):** ops-dex comments only: never closes or reopens issues, edits issue bodies, or removes the `delivery only` label; HedgrOps closes finished issues. The `dex` label on hedgr-ops is the handoff signal. Dex acts only when `dex` was applied by `ops-hedgrops[bot]` (HedgrOps App, user `347654255`) or Founder account `mhibajene`. ops-dex never applies `dex`.

**Live controls / evidence:** At the 25 Oct 2026 API read-back, hedgr-main `25778284` is ACTIVE, requires `hedgr/verifier` (integration `15368`), has code-owner review OFF and an empty bypass list. Classic main protection retains exactly `validate`, `E2E smoke (@hedgr/frontend)` and `hedgr/verifier`, strict up-to-date branches, admin enforcement, linear history and conversation resolution; force pushes/deletions are disabled and review/restriction fields are null. CODEOWNERS is exactly `/.github/** @mhibajene` and `/scripts/ci/** @mhibajene`, with zero API errors. Both bot user IDs are API-confirmed. App/installation permissions above are Founder-supplied configuration, not an API confirmation. Both repositories' rulesets retain empty bypass lists. Re-read live controls before each governed merge; do not infer configuration completion from this record.

**Cutover order / acceptance (S2-6/S2-7):**

1. Complete this source/rebind/fetched-main RAP chain as the Founder account. Dex launches the separate operator only after the Steward's effective-SHA handoff. Operational prerequisites are evidenced against the checksum-bound IDENTITY-001 terms; no tooling is added to a repository PR.
2. First dry-run: hedgr-dex opens a docs-only DRAFT PR containing only neutral IDENTITY-001 technical fixture text at `docs/ops/identity-001-dry-run.md`. Apply `source:agent`; prove App pushes trigger required checks without manual workflow approval, validate passes, exact-head E2E reports exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`, and verifier is pending until the distinct Verifier's genuine Founder-account exact-head PASS. Only then mark ready and have hedgr-dex arm governed squash auto-merge; observe merge. Retain author, commit/branch operation, run, attestation and merge receipts. SKIPPED is never executed or passed E2E.
3. Second dry-run, only after the first passes: hedgr-dex opens a DRAFT PR containing only neutral IDENTITY-001 technical fixture text at `.github/identity-001-dry-run.md`, matching the existing CODEOWNERS entry and changing no workflow. Obtain the Founder's code-owner approval on the exact head and independently verified full exact-head hosted E2E plus all required checks; then hedgr-dex arms governed squash auto-merge and retains merge evidence. Code-owner review remains OFF during both dry-runs. This proves the Founder approval path, not enforcement while the switch is OFF. Each PR runs full local validate; any new head requires fresh approval and independent verification. Fixture removal is bounded to these same two paths in governed closeout, with the applicable full-E2E gate for .github changes.
4. Founder alone switches code-owner review ON only after BOTH dry-runs pass AND all validate.yml deliveries have merged: conditional D3 under §446, the CI-EFF-001 gitleaks blocking switch and Step 0 PR-D. The later event controls; elapsed dates, a report-only disposition or an unmerged PR do not satisfy this gate. Until then it stays OFF. These deliveries stay on the current Founder-account path. Retain the Founder's final ruleset read-back before claiming Step 2 complete. If a prerequisite cannot merge or a dry-run fails, stop for Founder disposition rather than waive or reorder it.

**Record scope / gates / handoff:** This activation source allows only STATUS header date, §6f.32/§6f.33/§7/§7a/§445; the routine exact `currentSequencing` literal in `scripts/rap/tests/fork1-authority.test.mjs`; and deterministic branch RAP in its own commit. SEC-DEPS-002 and CI-EFF-001 briefs, workflows, CODEOWNERS, settings, app/package code, manifests, lockfile, doctrine, ADRs, AGENTS and runbook remain unchanged. Open source and separate sole-JSON §364 rebind as DRAFT with `source:agent` through the Founder account. Each requires full local validate and successful applicable hosted checks before the Steward stops and reports the current head to Dex; Dex alone launches the independent Verifier. Leave the PR draft and auto-merge unarmed at this handoff. Only after that head's independent PASS may the Steward mark ready and arm governed squash auto-merge. The source includes the fixture change and requires full exact-head hosted E2E; the sole-JSON rebind may use the §443 docs-only SKIPPED evidence rule only after independent diff/classifier confirmation. Immediately retain matching live protection and both repositories' ruleset list/detail read-backs before each auto-merge request. No direct/admin merge or bypass. After rebind merge, record fetched-main RAP PASS and the effective SHA, then stop under §363 without cutover execution.

**Stops / continuing terms:** Stop for absent or mismatched protection; any bypass; code-owner review ON before the later-of gate; CODEOWNERS errors; missing required checks or manual approval of App-triggered workflows; changed App scope/permissions without the required Founder record; untrusted or self-attestation; a required settings action by an agent; an open governance-record/D3 numbering collision; same-file or research-priority conflict; outside-allowlist need; or uncertain authority. Do not repair settings or widen permissions. §6f.33 supplies expiry and rollback. §6f.32 remains open through PR-D and closeout; §6f.27 and §6f.31 keep their independent scope, stops and expiry. Existing parent, research, SME, §409 and §438 D1 controls remain; actual TalkBack and fractional-ZMW speech remain INCOMPLETE, never PASS. No research pass, parent closure, successor or financial authority follows. NO CROSS-LANE IMPACT.

### Finite non-lane repository support — `IDENTITY-001` Step 0 (§6f.32/§444)

**Effect / role boundary:** The source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS precede a distinct Implementer launch under §363. This activation record implements nothing. Step 0 alone continues; Step 1 is cancelled in full, not deferred. Step 2 requires a separate later record. Existing `hedgr/verifier`, independent review, exact-head binding and every required check remain unchanged. No replacement verification mechanism is authorised.

**Provenance:** IDENTITY-001 SHA-256 inputs: `950e93267c853c680e8991ad43e9bfd6c8c1c599aa42ecb6560b39c0fc1098f1`, `e83ae2524e49da8dbfda76c254b3023fe1d81ded5f26afee4706e96787f82839`, `62eaabe0aad9e6f9536e0cb264012ad64d328aa75e8f2e4141860c054bbef8e7`. The current technical terms below control. Public private-input references use IDENTITY-001 and checksums only; no private review text is committed.

**Delivery order / common gates:** A, B and C are separate PRs in that order; D is deferred below. Open each PR as DRAFT with `source:agent`. Each follows full local `pnpm run validate`, all required hosted checks, a fresh independent exact-head Verifier PASS with `run=` the successful full exact-head hosted E2E run, then governed squash auto-merge. The source and A–D delivery PRs use no docs-only E2E exception; the separate sole-JSON rebind follows the existing §443 rule. Any new commit invalidates PASS. Immediately before every auto-merge request, including the runbook's single unchanged-head recovery, retain matching live main protection and read rulesets for both repositories through the rulesets API, including each ruleset's detail. No bypass actor or settings change is permitted. Keep only one PR in the merge step.

**PR-A — narrowed ownership.** Allow only `.github/CODEOWNERS`. Remove the catch-all `*`, `/apps/**`, `/packages/ui/**` and all four invalid ownership lines. The resulting ownership entries are exactly `/.github/** @mhibajene` and `/scripts/ci/** @mhibajene`; explanatory comments may describe those two entries. No other owned path is authorised. Any proposed addition needs evidence that the path is rarely changed and high-risk, and a separate disposition before editing. Frequently touched STATUS, AGENTS, RAP JSON, fork1-authority test and apps paths must not be owned. Acceptance: after merge, `GET /repos/mhibajene/hedgr-copilot/codeowners/errors` reports zero errors. Retain that response; any error stops subsequent delivery.

**PR-B — action pins and guard preservation.** Allow exactly `.github/workflows/{agent-evidence-pack,bridge-snapshots,ci,e2e-smoke,pr-auto-update,rap-provenance-rebind,verifier-gate}.yml`, `scripts/ci/guard-workflows.mjs` and `scripts/ci/guard-workflows.test.mjs`. Change only the 25 action `uses:` references outside validate.yml to the following recorded 40-character commits with their version comments. Re-resolve tags through GitHub ref/tag objects immediately before implementation; stop if any tag target moved. Preserve versions, runtime pins, names, triggers, permissions, commands, conditions, status descriptions and all other workflow behaviour. Do not change validate.yml here.

| Action | Recorded commit | Comment |
|---|---|---|
| actions/checkout | 11d5960a326750d5838078e36cf38b85af677262 | # v4 |
| actions/setup-node | 49933ea5288caeca8642d1e84afbd3f7d6820020 | # v4 |
| actions/cache | 0057852bfaa89a56745cba8c7296529d2fc39830 | # v4 |
| actions/github-script | f28e40c7f34bde8b3046d885e986cb6290c5673b | # v7 |
| actions/setup-python | a26af69be951a213d495a4c3e4e4022e16d87065 | # v5 |
| actions/upload-artifact | ea165f8d65b6e75b540449e92b4886f43607fa02 | # v4 |
| pnpm/action-setup | b906affcce14559ad1aafd4ab0e942779e9f58b1 | # v4 |
| dopplerhq/secrets-fetch-action | cd2efbf9a404504316435873eff298b82f7e0562 | # v1.3.0 |

Per-workflow reference counts are 1, 3, 7, 10, 1, 2 and 1 respectively in the allowlist order above (25 total). Acceptance: all 25 use the recorded SHAs and comments; the three validate.yml references remain unchanged; every workflow byte outside those reference replacements is preserved. The guard's setup-node matcher must also recognise pinned setup-node without losing its existing pnpm-cache rejection. A hermetic subprocess regression test must execute the actual guard against isolated workflow fixtures and prove pinned setup-node plus forbidden `cache: pnpm` exits nonzero with the guard diagnostic, while a valid pinned setup-node case passes. Show that negative fixture escapes the old matcher before the fix and is rejected after it; preserve tag-based rejection too. Run this named test explicitly as well as the full validate and hosted gates. No unrelated guard repair or behavioural widening.

**PR-C — additive template.** Allow only `.github/pull_request_template.md`. Keep every existing section and gate. Add `## 3) Evidence pack` with exactly these field lines:

```text
- Hosted run: https://github.com/mhibajene/hedgr-copilot/actions/runs/<id>
- Local checks: <command> -> <result>
```

Add the approved HTML-comment notes: agent PRs open as draft with `source:agent`; authoring agents never write or edit a `Hedgr-Verifier:` line; run evidence is the exact-head GitHub Actions run URL; public references carry only ticket IDs, checksums, public GHSA IDs and counts. The existing distinct Verifier's sole permitted attestation is preserved. Acceptance: additive-only diff, all existing sections intact, `.github/PULL_REQUEST_TEMPLATE/agent.md` byte-identical.

**Deferred PR-D — validate.yml pins.** Allow only `.github/workflows/validate.yml`, and only its three action reference replacements using the same checkout/setup-node/cache SHAs and comments above. This PR waits until the conditional D3 under §446 and the CI-EFF scanner-switch disposition are recorded. Never open it concurrently with another open validate.yml PR. Re-fetch, rebase and obtain fresh exact-head verification after any intervening delivery. Preserve the then-current dependency-audit and scanner blocking states, names and commands; do not perform either switch. Acceptance: all 28 workflow action references are pinned with comments, no other validate.yml change, and unchanged required checks. If D will not proceed, a recorded Founder disposition is required before Step 0 closeout.

**Founder-side notes / no agent action:** The initial 24 Oct read-back found `hedgr-main` DISABLED with code-owner review stored ON; a later 24 Oct read-back (ruleset updated at 22:18:56 AWST) found it still DISABLED with code-owner review OFF. If it is re-enabled before Step 2, code-owner review must remain OFF. Both repositories' rulesets keep empty bypass lists; no bypass for anyone. Legacy protection stays. The policy requiring SHA pinning remains OFF until all 28 references are pinned. These are constraints for read-back, not permission for an agent to alter settings.

**Coordination / stops / closeout:** §6f.27 D3/closeout and §6f.31 coexist under §6f.32; §445/§6f.33 additionally permits Step 2 while Step 0 remains open, without transferring scope or expiring §6f.32. Serialise governance source records and validate.yml PRs; preserve independent stops and research priority. Stop if any ruleset, settings or other external configuration action is needed; a ruleset is active with code-owner review ON; a tag target moves; CODEOWNERS has errors after A; any required check or independent verification is weakened; protection is absent/mismatched; authority, same-file or research priority conflicts; or an outside-allowlist change is needed. Do not repair settings or bypass. Wallet-mode E2E expansion and removal of verification from docs-only PRs are excluded. No app, package, manifest, lockfile, doctrine, ADR, runbook, role or later identity-stage change. Keep Step 0 open through A–D (or a recorded Founder disposition for D) and governed closeout/rebind/fetched-main RAP gates. Closeout preserves continuing terms and performs AGENTS closeout maintenance; no successor follows. Rollback and expiry are §6f.32. Existing parent, research, SME, §409 and §438 D1 controls remain. NO CROSS-LANE IMPACT.

### Finite non-lane CI support — `CI-EFF-001` (§6f.31/§442)

**Effect / sequence:** §442 source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS establish activation. A distinct Implementer follows the Steward's effective-SHA handoff under §363. Before the runtime PR merges, the §443 evidence-rule source record and its separate rebind/RAP gates must be effective. Until the classifier is on main, all records and rebinds require successful full exact-head hosted E2E. No workflow implementation occurs in the activation records.

**Evidence rule (§443):** The runbook PR Posture passage controls the narrow exact-head docs-only SKIPPED evidence exception. The Verifier independently confirms the classifier result against the diff. All other PRs require successful full exact-head hosted E2E, including this ticket's implementation PR. Practical effect waits for the classifier on main.

**Provenance:** CI-EFF-001 SHA-256 inputs: `dbdd55cfc6274af5243289d3634d1d8c6c1f250d8ceec859e12e18b33db2df17`, `41a2b2ea9a4c3cad0578fe94d23a26065e85dde3d293e3f2e88f5e2a2ca92889`, `0fc87f3e1edcdbf13bf43cbbb17b29892fca5f60d817b7d952c75da1ec887e7e`, `aa4e3d9b2b0c1f25d882eabd09c1282fa79521c90a987b5b0fb39bd8ae4bf023`, `30a20bbbfe89c24b3b7fd11013d5b385e2c8c1cc3ead8b5bd6d7b449de133f60`, `7a529ebe5b812ccd91ddc5d7b0d7660620a7604cafe853282888660870c531af`. The executable technical terms below control.

**Runtime allowlist:**
- `.github/workflows/e2e-smoke.yml`, `.github/workflows/validate.yml`, `.github/workflows/ci.yml`, `.github/workflows/agent-evidence-pack.yml`, `.github/workflows/verifier-gate.yml`: only the technical changes below.
- `.github/scripts/ci-eff-001-docs-only.sh` and `.github/scripts/ci-eff-001-docs-only.test.sh`: classifier and hermetic cases, invoked from an allowlisted workflow.
- `.github/scripts/ci-eff-001-verifier-condition.test.mjs`, if used: hermetic tests of the actual workflow condition and unchanged binding script.
- `scripts/ci/frontend-typecheck.test.mjs`: delete only `'e2e-smoke.yml'` and its list separator from the workflow list at activation baseline line 127. Every other byte is preserved; validate and CI retain Typecheck.
- `.gitleaksignore`, only if a scanned range requires it: exactly the three fingerprints below, with no additional suppression. `.gitleaks.toml` is excluded.

**Required reporting / pins (R1):** `validate`, `E2E smoke (@hedgr/frontend)` and `hedgr/verifier` report on every supported in-repository PR head. Preserve workflow/job/context names and verifier state, description, SHA binding, TRUSTED associations, pagination and binding script bytes. No workflow-level paths, paths-ignore or branch narrowing in validate, E2E or verifier workflows; remove the existing PR branch filters in validate and E2E. Preserve Node 24.22.1 from `.nvmrc`, pnpm 9.12.0, resolved Playwright 1.55.1 and E2E `ubuntu-24.04`. No dependency or pin change.

**Concurrency (R2):** In E2E, validate and CI, group by workflow plus PR number for `pull_request` events and workflow plus `github.run_id` otherwise. `cancel-in-progress` is true only for `pull_request`. Never cancel main pushes, including pending pushes displaced by a shared group. A started canceled E2E run reports failure on its own old SHA on a best-effort basis; a run that never starts cannot promise a status write. Prove new-head pending and final reporting independently.

**Classifier / reports (R3):** Compute the complete PR change set using merge-base semantics with full history or an explicit base fetch. Parse filenames NUL-safely and examine both old and new paths of renames. Deny first: any path under `apps/`, `packages/`, `scripts/`, `.github/` or `docs/ops/about-external/` forces full E2E, including markdown. Then allow every file type under `docs/` and `*.md`; any other path forces full E2E. Missing base, empty diff, diff/range errors or script failure select full execution. Keep pending/error reporting available. The docs path avoids the remaining expensive E2E steps and posts the existing E2E context as success with exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`. Its step summary is exactly `E2E SKIPPED: docs-only diff. Playwright did not run.` followed by the classified paths. Docs-skip and full-success reporters are mutually exclusive; the full-success description remains `Playwright E2E passed`. A skipped result is never described as executed or passed E2E.

**Hermetic cases (R4):** Named classifier tests cover docs-only; `docs/ops/about-external/x.md`; mixed docs/app; `.github/`; root `README.md`; empty diff; git failure; RAP-JSON-only; AGENTS + STATUS + RAP JSON; history-only; STATUS + `scripts/bridge/rap-provenance-rebind.test.mjs`. Also prove denied-prefix markdown, unusual filenames, both directions of renames, missing base and script failure. All force full except the stated docs/Markdown allow cases. Test the actual verifier condition and unchanged binding script for a marker-removing edit of an eligible PASS and FAIL, resulting in pending; no dummy attestation or binding-script edit.

**E2E work / cache (R5):** Remove only E2E's duplicate Trust check, Typecheck, Lint and Unit tests; retain frozen dependency install, both existing builds, Python/backend setup, readiness, Playwright and status reporting. Required validate retains the removed checks. Cache `~/.cache/ms-playwright` using the pinned runner image, OS, architecture and resolved Playwright version. Do not restore an incompatible image/version cache. A hit installs system dependencies only; a miss installs Chromium with system dependencies. Prove both paths and the resolved version.

**Event selection (R6):** Keep evidence-pack triggers and job name. Its job runs only when `source:agent` is present and the event is not an unrelated labeled/unlabeled event; removal of that label needs no job. Keep verifier PR events and process every edited PR comment; filter only newly created PR comments without `Hedgr-Verifier:`. Leave the binding script unchanged, including the existing comment-deletion limitation. In CI, add `paths-ignore: ['docs/**', '**/*.md']` only under main push; preserve PR and workflow_dispatch triggers, existing job names and conditions. No other trigger change.

**Scanner (R7):** Add a distinct report-only gitleaks CLI step immediately after validate checkout, with `fetch-depth: 0`. Pin 8.30.0 Linux x64 and verify the downloaded archive against published SHA-256 `79a3ab579b53f71efd634f3aaf7e04a0fa0cf206b7ed434638d1547a2470a66e`. Scan the full merge-base..head PR range, including documentation/markdown, with default rules and no path exclusions. Redact findings in logs and step summary; range/download errors remain diagnostic failures, report-only during the observation interval. Use `continue-on-error: true` for seven full days after runtime merge. A separate governed one-line PR may remove only this scanner step's report-only line after that interval and only with zero unresolved findings. Record the actual date after runtime merge; no automatic switch. If unresolved, retain report-only and return for disposition. This step is independent of the existing dependency-audit step and its D3 switch.

Exact optional fingerprints:
```text
f2760ed26cd206b1e1f0a45818978452522529b2:docs/ops/stability-engine/research/HEDGR_STABILITY_EVIDENCE_INTERPRETATION_READOUT.md:generic-api-key:1033
f2760ed26cd206b1e1f0a45818978452522529b2:docs/ops/stability-engine/research/HEDGR_STABILITY_EVIDENCE_INTERPRETATION_READOUT.md:generic-api-key:1129
f2760ed26cd206b1e1f0a45818978452522529b2:docs/ops/stability-engine/research/HEDGR_STABILITY_EVIDENCE_INTERPRETATION_READOUT.md:generic-api-key:937
```

**Draft dry-runs / acceptance (R8):** After implementation merges, run against merged main before closeout. Authorised branches are `test/ci-eff-001-docs`, `test/ci-eff-001-frontend`, `test/ci-eff-001-rap`, and `test/ci-eff-001-agent`. Open as draft, never arm auto-merge, close unmerged and remove their branches after evidence retention. Permitted fixture changes are only neutral `docs/ops/ci-eff-001-dry-run.md`, a comment-only hunk in `apps/frontend/tests-e2e/route-hygiene.spec.ts`, and a rebind-shaped change solely in `docs/ops/bridge/repo-authority-projection.json`, respectively. The agent fixture uses the named neutral docs path. No assertion/behaviour change or fixture merge. An authorised repository operator may apply `source:agent` and create/edit ordinary neutral test comments. The agent PR must be authored through a separately launched Cursor identity; do not impersonate one or introduce credentials/settings. If unavailable, return for a revised criterion. Dex coordinates but does no repository writes. Any actual attestation is the distinct Verifier's single genuine exact-head attestation under the effective rule.

For each dry-run, prove all three required contexts report. Docs and RAP-only show the exact SKIPPED description plus path summary, validate/scanner execution and verifier pending until a genuine PASS. Frontend forces full E2E with duplicate steps absent, second-run cache hit, old-SHA cancellation qualified as R2, and new-head pending/final status. The Cursor-authored labeled PR runs evidence-pack, skips the verifier job for a newly created ordinary comment and processes a genuine attestation; every edited comment is processed. Use the R4 hermetic case for about-external and edited-attestation withdrawal. The RAP-only case leaves `rap-provenance-rebind.yml` behaviour unchanged. Gating evidence-pack on `source:agent` is a stop condition for any future Fork 2 activation; that workflow stays untouched.

**Coordination / gates / endpoint (R9):** §6f.31 and reciprocal §6f.27 apply. No D3 operation in CI-EFF-001; preserve the named dependency-audit step's then-current blocking state. Capture and compare before/after main protection GETs: exactly the same three contexts, strict up-to-date branches, admin enforcement, linear history and conversation resolution; no settings change. Full local validate, required hosted checks and fresh independent exact-head PASS with a successful full exact-head hosted E2E run precede the runtime merge; CI, script or test changes never use SKIPPED evidence. Immediately retain matching live protection before every squash auto-merge request, including the runbook's single unchanged-head recovery. Keep the ticket open through the seven-full-day observation, dry-runs and blocking-switch disposition; report actual observed results with the same retained method. Closeout and separate independently verified sole-JSON §364 rebind plus fetched-main RAP PASS expire §6f.31. No continuing support follows.

**Exclusions / stops / rollback:** Exclude `pr-auto-update.yml`, `rap-provenance-rebind.yml`, `bridge-snapshots.yml`, `.github/dependabot.yml`, app runtime, manifests/lockfiles, settings/protection/rulesets, Vercel and hedgr-ops. No generator/contract, doctrine, ADR, role, research pass, parent closure or financial-authority change. Stop for any required context absent on a dry-run, protection mismatch/absence, settings need, two independent Verifier FAILs, outside-allowlist need, broader suppression, unresolved scanner findings preventing the switch, missing/uncertain authority, range uncertainty requiring a narrower guarantee, STATUS same-file collision or research-priority conflict. Do not silently repair or bypass. A governed single implementation revert with occupancy reconciliation and separate §364 rebind where applicable is rollback. §437/§438 D1 and §409 remain: TalkBack and fractional-ZMW actual speech INCOMPLETE, never PASS; no testing or next research pass is activated. NO CROSS-LANE IMPACT.


**BRIDGE-MCP-001:** retired by §438 D2; superseded in effect by §433 / #1016; history: [retained blocks](history/HEDGR_STATUS_RECORDS_BRIEFS.md#local-only-founder-disposition--bridge-mcp-001-no-live-lane-r-occupancy).

**RESEARCH-RELEASE-001 closeout (2026-10-24; §437):** Founder-confirmed invitations are recorded by receipt SHA-256 `41f0896060472832b38737baa0d637d995230f93ec9e2334f8e480b53e37a2a6`; confirmation recorded 23 Oct 2026 AWST, without an asserted send time, channel or count. Effective §434 gate-4 FIT/PASS and its source/rebind preceded the invite-ready handoff. Under §410 D3/D4/D7, research unreleased and participant release paused lift only for the named research route and authorised pool; SME remains held. Close only RESEARCH-RELEASE-001 after this source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Parents CLASS-A-VAL-002 and SE-REASON-001 remain open; no exit verdict or nested successor. Post-invite fixes remain carried by verdict checksum only, unactivated. SEC-DEPS-002 remains open solely for its conditional 27 Oct D3 and governed closeout; no operation on that ticket. §409 limits and TalkBack/fractional-ZMW actual speech INCOMPLETE, never PASS, remain. NO CROSS-LANE IMPACT.

**Authority / endpoint:** §410 adopted D1 to D8 and the checksum-bound contract for release mechanics. Effective §434 source #1013 (`b4142d2de5e88ead34ffd898065ca4c36a60ec14`) and separate §364 rebind #1014 (`28d997fd5b18dbd79787ed171e87fbd3de45fdc7`), with fetched-main RAP PASS, established the gate-4 outcome and invite-ready handoff. The Founder subsequently confirmed invitations, raw receipt SHA-256 `41f0896060472832b38737baa0d637d995230f93ec9e2334f8e480b53e37a2a6`. The confirmation was recorded on 23 Oct 2026 AWST; the receipt supplies no actual send time, channel or count, and this record invents none. This closes release mechanics only, not participant research, findings acceptance or a parent. Participant sessions, a research readout and parent disposition are not completion claims made by this ticket.

**Bounded release / custody:** Under the existing §410 D3/D4/D7 locks, research unreleased and participant release paused lift only for the Sarah and Daniel research route and its bridge into the simulation, as bounded by the gate-4 target and authorised D4 pool. D4 remains pool size 12 and private Founder-sent WhatsApp invitations as the authorised controls, not a claim that the receipt establishes the actual channel or number sent. No names, numbers or recipient details are recorded. The Founder alone controls invitations and may pause or withdraw at any time. No account, actual funds or data beyond voluntary feedback; feedback stays outside this public repository. SME remains held. Parents CLASS-A-VAL-002 and SE-REASON-001 remain open, without an exit verdict, acceptance, sufficiency or closure. E has no nested ticket; G remains deferred. No broader participant distribution, runtime successor or financial capability follows.

**Gate / limits / carried work:** §434 gate-4 FIT/PASS remains bound to `dc9c44a45e989e756f21783d1be17654942fd036` / `dpl_6yb8tr1j8Jcce6SSn7M2JWAnaDv8`, with zero harmful readings across all five currencies and completed fresh Sue comprehension, Kip flow and one HedgrOps verdict. Private conditions and the post-invite fix bundle remain referenced only by verdict raw-file SHA-256 `b1913009a985bffd55a787ddfb271e0f2e3f7fedee4c961f1f6b4cade420ca60`. No private wording or finding enters public records. The bundle is unactivated, unimplemented and not pre-staged; other QoL and §387 deferred items remain queued only. §425 remains evidence for its original gate only. §431 bounded actual VoiceOver PASS is retained; actual TalkBack and fractional-ZMW actual speech remain INCOMPLETE, never PASS, with the existing Founder research-only non-blocking disposition. §409 and its source sections retain three accepted narrow-navigation failures, inherited document-title and first-visit aria findings, incomplete/manual accessibility coverage, fixed-navigation capture overlap, unchanged Withdraw overflow at 320/200%, and §395 Default-only Production/local-state limitations. No limit is hidden, softened or claimed fixed; no whole-app accessibility certification follows.

**Effect / independent scope:** Close only RESEARCH-RELEASE-001 and consume §387 item 5 after this source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. No continuing release-mechanics permission or active nested successor follows. SEC-NODE-001 remains closed under §436 and §6f.29 expired. SEC-DEPS-002 stays independently open solely for conditional 27 Oct D3 and governed closeout under unchanged §6f.27/§427/§428/§433; no security operation or change to its date, audit condition, expiry or scope. No #1015, Dependabot, settings, Vercel, hedgr-ops, doctrine, ADR, role, check/protection or financial-authority action is added.

**Source / gates / rollback:** Only STATUS §7/§7a/§387 item 5/this §437, a short AGENTS pointer and the routine exact currentSequencing literal at its live `scripts/rap/tests/fork1-authority.test.mjs` path change; deterministic branch RAP is a separate commit. No apps/lib/packages byte changes are made by this closeout. Full local validate, required hosted checks and fresh independent exact-head PASS with run= the successful exact-head hosted GitHub Actions E2E URL precede governed source merge. Immediately GET and retain matching live main protection before every auto-merge request, including runbook-only bounded unchanged-head recovery. Separate sole-JSON §364 rebind has its own independent exact-head PASS and hosted gates; fetched-main RAP PASS establishes closeout. One governed source revert with occupancy reconciliation and separate §364 rebind where applicable provides rollback; participant pause and withdrawal remain Founder-owned. NO CROSS-LANE IMPACT.

**Founder substance (D1; 2026-10-24; §438):** TalkBack and fractional-ZMW actual speech testing must close before the next research pass. This sentence does not edit §437's wording. It replaces §437's research-only non-blocking treatment for the next research pass only. Until then the disclosure stays INCOMPLETE, never PASS. It activates no testing work and no research pass.

**Current effect / retained records:** §437 controls the bounded research-release posture. Earlier ticket-specific activation/closeout statements below preserve their own recorded effect and do not reverse §437 or authorise a successor.

**SEC-NODE-001 technical closeout (2026-10-23; §436):** Runtime #1019 (`a126091f`) delivered §435 from independently verified head `33b8d214`, with successful exact-head hosted E2E and repository setup jobs on Node 24.22.1. Root Dockerfile, docker-compose.yml and dev:docker were removed within the locked scope; the stale observability.md:30 mention remains a separate unauthorised follow-up. Exact runtime-revision Production is READY and the public alias reachability check passed; read-only Vercel project metadata reports Node 24.x. Close only SEC-NODE-001 and expire §6f.29 after this source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. No continuing support or successor follows. SEC-DEPS-002 remains open solely for its separate conditional 27 Oct D3 and governed closeout; RESEARCH-RELEASE-001 and both parents remain open. Research unreleased, participant release paused, SME held and §409 limits retained. NO CROSS-LANE IMPACT.

**Founder activation (SEC-NODE-001; §435; 2026-10-23):** Only this finite non-lane repository tooling ticket activates under §6f.29 after source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Live §7a fixes the exact scope, acceptance and stops. The §433 removal is merged as #1016 (`ac504894`), with frontend bytes identical to `dc9c44a4`. Bounded overlap with SEC-DEPS-002 permits only its remaining conditional 27 Oct D3 and governed closeout; no concurrent lockfile or same-file work, source records serialised on main and research priority. Actual Founder invitations are not confirmed: Dex may launch the distinct Implementer only after the Founder confirms invitations sent. Steward records the effective SHA and stops under §363 without implementation. RESEARCH-RELEASE-001 and both parents remain open; research unreleased, participant release paused, SME held and §409 limits retained. NO CROSS-LANE IMPACT.

### SEC-DEPS-002 closeout gates (§447)

#999 dependency runtime, #1016 bridge removal and #1056 D3 are delivered. The completed executable brief and §427/§428/§433 records are preserved verbatim through [the relocation index](history/RELOCATION_INDEX.md). Close SEC-DEPS-002 and expire §6f.27 only after §447 source merge, a separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Until then only those closeout mechanics remain; no implementation or automatic D3 action resumes. Full local validate, required hosted gates and a fresh independent exact-head PASS precede each record merge; the fixture-bearing source requires full hosted exact-head E2E. The sole-JSON rebind follows §443; SKIPPED is never executed or passed E2E. Immediately retain matching live main protection and both repositories' ruleset details before each governed squash auto-merge request. No direct/admin merge, control change, bypass or already-CLEAN arming. Governance source records serialise with no same-file/lockfile overlap and research priority; any scope, current-authority or control conflict stops for Founder disposition. Rollback remains one governed runtime revert with source occupancy reconciliation and separate §364 rebind where applicable. §447 preserves the #1016 evidence-format deviation. Existing parent, research, SME, §409 and §438 D1 controls remain; no successor or SEC-DEPS-005 activation follows. NO CROSS-LANE IMPACT.

### Daniel research structure (27 Sep LOCK COPY §4, now restated in-repo)

Stage sequence remains: intro → facts view → interpreted view → existing bridge.

1. Facts view: the panel with all four fact rows (Held now / Adding later / Kept for / Using it locally) in both Before and After states, plus scope and condition lines, plus attribution and limits directly under the panel. No What to watch row. No interpreted-view title. Top label stays on the interpreted stage only.
2. Interpreted view: identical facts content, adding only (a) the top label “Research example about a fictional person”, (b) the interpreted-view title “Daniel’s reserve, with Hedgr’s notes”, and (c) the What to watch row in each state. No new fact about Daniel.
3. Sequence (Founder-locked): facts-only view, then the same facts with Hedgr’s notes, then later evaluation prompts (protocol / release ticket — not this ticket).

“facts → interpreted parity” means the same underlying scenario facts in both views; it does **not** mean the same panel including What to watch.

**Heading-lock amendment (After heading only):**
- New token: `{localFullSingular}` = the kwacha / the Nigerian naira / the Kenyan shilling / the Ghanaian cedi / the Philippine peso. (ZMW shares the article+noun form with `{localSingular}` for “the kwacha”; other currencies keep the full demonym singular.)
- Token rule: `{localFull}` is used in Daniel’s Held now row only. `{localFullSingular}` is used in the After heading. Bare `{localPlural}` is used elsewhere. `{localSingular}` remains in After What to watch.
- Heading: “After {localFullSingular} weakened against the US dollar” (v=2: “strengthened”).
  Example renders (acceptance, not new participant strings beyond the token): ZMW `After the kwacha weakened against the US dollar`; NGN `After the Nigerian naira weakened against the US dollar`; KES `After the Kenyan shilling weakened against the US dollar`; GHS `After the Ghanaian cedi weakened against the US dollar`; PHP `After the Philippine peso weakened against the US dollar`.
- Held-now `{localFull}` is unchanged.

**Exact allowed files:**
- **Authority (this source PR):** `AGENTS.md` (notice); `docs/ops/HEDGR_STATUS.md` (§7, §7a, §334 lock note, §340); `apps/bridge-worker/tests/fork1-authority.test.mjs` (sequencing fixture only); generated `docs/ops/bridge/repo-authority-projection.json`.
- **Runtime (later PR only; not this source):** `apps/frontend` scenario fixtures (add `localFullSingular`); `ReserveScenarioStimulus.tsx`; its unit tests; and `reserve-scenario.spec.ts`. Runtime is Brief B after this source merges and its separate permanent-main RAP rebind is verified.

**Exclusions:**
- No runtime, UI or test-behaviour change in this source PR.
- Sue’s three soft-capability lines (“What Hedgr helps Sarah see”; post-bridge “Hedgr shows what changes, and why.”; CurrencyInsight ban-list negation) — Founder-locked, parked.
- Held-now wording polish / `{localPlural}` in “Shown as”.
- Currency/scenario figure changes; doctrine / ADR / §5; `.cursorrules`.
- Participant release, tester pool, protocol doc, cold-read revival.
- Top label on the facts stage (keep on interpreted only).
- Rewriting the full §7a release-bar item 1 beyond AGENTS echo / sequencing currency already recorded under §339.
- Permanent-main RAP rebind (separate PR after this source merges).
- No Engine, Wallet, ledger, Lane E/G, Green delegation, financial capability or cross-lane authority.

**Stop / rollback:** Stop if a string or figure is needed that isn’t in this brief or the retained §7a Daniel lock; if runtime would place Watch on facts or rewrite Watch strings; if Held-now `{localFull}` would change; if doctrine, ADR, D05 or `.cursorrules` would change; if a Verifier finding needs a source change (amendment → merge → rebind first); if main diverges. Rollback: revert this source (and, after the later rebind, that rebind). No runtime to roll back. **NO CROSS-LANE IMPACT.**

**Sequence:**
1. This source PR (§7, §7a, §340, AGENTS, fixture, branch RAP).
2. Separate permanent-main RAP rebind.
3. Runtime PR (Brief B).
4. Later source-first closeout and final rebind.

**Verified technical completion / effect:** §342 records #770 (`67cd46f` from verified head `6e8ae07`), merged after an independent Verifier PASS WITH NOTES on its exact head, with Production deployment READY (`dpl_AttUa2EYcXDU4Dz5Mgz4XVxwS75x`). On permanent-main merge of this source completion and a final separate verified RAP rebind, close only this nested ticket. No nested successor is named. Cold-reader / internal-cold-read items remain closed under §339. The research route remains unreleased. **NO CROSS-LANE IMPACT.**

### 1. Flow
Orientation (study) → Sarah: facts → changed fee → value panel → “Next: Daniel’s reserve”. This button replaces Sarah’s final “Continue”. It links to `/research/reserve-scenario?v=1`. Sarah’s bridge stage moves to Daniel.

Daniel then runs: intro → facts view → interpreted view → completion. The completion is **the existing bridge verbatim**, served by a new shared `ResearchBridge`:
- “You’ve reached the end of this research example.”
- “Next, try Hedgr with pretend money. Add a simulated deposit, then see what changes and what remains. No real money moves, no account is opened, and nothing here is financial advice.”
- “Continue to the Hedgr simulation” → `/dashboard-synthetic-journey?reset=1`

Variants and gating:
- `v=2` (strengthened) is reachable by direct URL only.
- A missing or invalid `v` → `notFound()`.
- Both routes read the stored display currency once per traversal.

### 2. Daniel strings
Locked copy is kept, with these changes: Mulenga → Daniel; currency tokens; the superseded slots. `{localFull}` is used in Daniel’s Held now row only. `{localFullSingular}` is used in the After heading. Bare `{localPlural}` is used elsewhere. `{localSingular}` remains in After What to watch. The “Held in kwacha” replacement is dropped. [§340, 5 Oct 2026: After-heading token slot only; Held-now `{localFull}` unchanged.]

**Tokens:**
- `{localSingular}` = the kwacha / the naira / the shilling / the cedi / the peso
- `{localPlural}` = kwacha / naira / shillings / cedis / pesos
- `{localFull}` uses the same five renders already listed for Sarah’s `{localName}`: kwacha / Kenyan shillings / Ghanaian cedis / Philippine pesos / Nigerian naira. Example from the lock: “Kenyan shillings”.
- `{localFullSingular}` = the kwacha / the Nigerian naira / the Kenyan shilling / the Ghanaian cedi / the Philippine peso. (ZMW shares the article+noun form with `{localSingular}` for “the kwacha”; other currencies keep the full demonym singular.)

**Page metadata and framing:**
- Tab: “Daniel’s reserve · Hedgr research”
- Chrome (existing): “Fictional research example · no real money”; “This example uses only the facts on this page. Nothing you do here is saved.”
- Top label: “Research example about a fictional person”

**Intro:**
- Title “Daniel’s reserve”
- Body: “Here’s a second fictional example: Daniel, a salaried professional, and part of his savings. No real money is involved.”
- Button “Continue”

**Panel:**
- Titles: “Daniel’s reserve” / “Daniel’s reserve, with Hedgr’s notes”
- Scope: “This is the part of Daniel’s savings he keeps as a reserve. His other money isn’t shown.”
- Condition: “In this example, the dollar-linked portion is USD 800 before and after. Only the exchange rate changes.”
- Headings: “Before the exchange rate moved” / “After {localFullSingular} weakened against the US dollar” (v=2: “strengthened”)

**Rows:**
- **Held now:** “{held} in {localFull}.” / “A dollar-linked portion of USD 800.” / “Shown as {display} in {localFull}, for illustration only. This is not a quote.”
- **Adding later:** “He may add more from future salary when he can. No fixed amount or schedule. Nothing he adds later is included here.”
- **Kept for:** “Something to fall back on if his circumstances change, or to use if an opportunity comes up. When and how he’ll use it isn’t known yet.”
- **Using it locally:** “If he used the dollar-linked portion in {localPlural}, what he’d actually receive would depend on how he accessed it, any costs, and the rate at the time. This example doesn’t set any of those.”
- **What to watch, Before:** “The dollar-linked portion is counted in US dollars, so its figure in {localPlural} can change when the exchange rate moves. Neither figure tells Daniel exactly what he would receive.”
- **What to watch, After:** “In this example, the dollar-linked portion is still USD 800. Because {localSingular} weakened, it now shows as a larger amount in {localPlural}. Why he keeps the reserve, and how he may add to it, haven’t changed. Neither figure tells Daniel exactly what he would receive if he used it.” For v=2: “strengthened” / “smaller”.

**Below the panel:**
- Attribution: “This example was written in advance by Hedgr, using only the facts about Daniel on this page. It isn’t generated automatically, and it doesn’t look at anyone’s real money.”
- Limits: “This example can’t predict the exchange rate, assume Daniel will add more, or say what he would receive if he used his reserve. The dollar-linked portion is part of Daniel’s fictional situation, and Hedgr plays no part in it in this example. This isn’t financial advice.”

### 3. Sarah strings
**Unchanged** except:
- the transition button “Next: Daniel’s reserve”;
- the top label “Research example about a fictional person”;
- attribution: “This example was written in advance by Hedgr, using only the facts about Sarah on this page. It isn’t generated automatically, and it doesn’t look at anyone’s real money.”;
- her figures (table below).

`{localName}` already renders a plural noun in every currency (“Kenyan shillings”, “Ghanaian cedis”, “Philippine pesos”, “Nigerian naira”, “kwacha”), so Sue’s plural check passes.

### 4. Home strings (simulated routes only; live mode unchanged)
- Steps “Position / First event / Change / Evidence” → “Where things stand / What happens / What changed / How you can tell”. Applies to `page.tsx` and the step header in `layout.client.tsx`.
- FX line → “This shows the same amount at two made-up exchange rates. No money is earned or exchanged, and it isn’t what you’d receive.”
- “Invented research fixture…” → “A made-up example, shown today and 30 days later.”
- “Percentages describe…” → “The percentages show how the plan is divided in this example. No real money is split or moved.”
- “This is an observation from the simulation, not a guarantee.” → “This is what happened in the example. It doesn’t tell you what will happen next.”

### 5. Term ban
Assert the orientation ban list, plus its negations, over every new or changed string.

**Locked figures:**
Reference spot is mid-market, late September 2026:
- Xe USD currency table: ZMW 19.50, NGN 1,326, KES 129.4, GHS 11.61;
- Reuters via MarketScreener, 24 Sep: kwacha 19.78, cedi 11.57, naira ~1,328;
- PHP from the BSP September average of 62.39 (Investing.com close on 30 Sep: 62.67).

How the figures are built:
- Sarah’s figures are built as **A : M : P : F = 6 : 2 : 24 : 29.5**, so available + planned exceeds the fee by 1.7%, against USD 1,000.
- Daniel keeps USD 800 and the locked shape: held ≈ 0.81 × display, and equal ± moves.
- The ZMW row is the locked set, unchanged.
- Implied rates are never shown. They sit in a band the currency has plausibly traded at, at least 10% from spot. This is HedgrOps’s rough history check and is not verified.

| Ccy | Sarah: set aside / monthly / planned / fee | Daniel: held / display Before → W / S | Implied rates (fee; D0, W, S) vs spot | Rule check |
|---|---|---|---|---|
| ZMW | K6,000 / K2,000 / K24,000 / K29,500 | K17,500 / K21,600 → K23,600 / K19,600 | 29.5; 27, 29.5, 24.5 (+26% to +51%) | Locked. Move ±2,000 (9.26%). No clash. No sum is a multiple of 1,000. Sarah’s monthly equals Daniel’s undisplayed move (already accepted). |
| NGN | NGN 360,000 / 120,000 / 1,440,000 / 1,770,000 | NGN 1,063,000 / 1,312,000 → 1,425,000 / 1,199,000 | 1,770; 1,640, 1,781, 1,499 (+13% to +34%) | ±113,000 (8.61%). No clash. No sum is a multiple of 10,000. Band 1.19. |
| KES | KES 31,800 / 10,600 / 127,200 / 156,350 | KES 99,300 / 122,300 → 129,100 / 115,500 | 156.4; 152.9, 161.4, 144.4 (+12% to +25%) | ±6,800 (5.56%). No clash. No sum is a multiple of 1,000. Band 1.12. |
| GHS | GHS 3,000 / 1,000 / 12,000 / 14,750 | GHS 9,450 / 11,750 → 12,850 / 10,650 | 14.75; 14.69, 16.06, 13.31 (+15% to +38%) | ±1,100 (9.36%). No clash. No sum is a multiple of 1,000. Band 1.21. |
| PHP | PHP 10,800 / 3,600 / 43,200 / 53,100 | PHP 32,800 / 40,400 → 44,100 / 36,700 | 53.1; 50.5, 55.1, 45.9 (−12% to −27%) | ±3,700 (9.16%). No clash. No sum is a multiple of 1,000. Band 1.20. The peso sits stronger than spot, because a weaker band would be implausible. |

**Preserve exactly:**
- Sarah’s structure, four-row panel, `New` markers, stacked rows, “What Hedgr helps Sarah see”, the limits line and every other string except the slots named above.
- Daniel’s five-row grammar, facts → interpreted parity, no marker, no rate, percentage, difference or total. “facts → interpreted parity” means the same underlying scenario facts in both views; it does **not** mean the same panel including What to watch.
- Gating and `robots` noindex.
- No inputs, storage writes or telemetry on research routes.
- The bridge copy and target.
- All other Home copy-register strings.

**Exact allowed files:**
- **Authority:** `AGENTS.md` (notice); `docs/ops/HEDGR_STATUS.md` (§7, §7a, §334, closeout); `docs/ops/product-finish/HOME_EXPERIENCE_BASELINE.md` (register rows only); `apps/bridge-worker/tests/fork1-authority.test.mjs` (sequencing fixture only); generated `docs/ops/bridge/repo-authority-projection.json`.
- **Runtime:**
  - new `apps/frontend/lib/research/scenario-fixtures.ts`: the single source for per-currency figures, tokens and Sarah’s existing name map, moved byte-identical;
  - new `apps/frontend/app/research/ResearchBridge.tsx`;
  - new `apps/frontend/app/research/reserve-scenario/{page.tsx, ReserveScenarioStimulus.tsx}`;
  - `apps/frontend/app/research/stability-scenarios/ScenarioStimulus.tsx`;
  - `apps/frontend/app/(app)/dashboard/{page.tsx, CurrencyInsight.tsx, EngineAllocationBands.tsx, EnginePostureHeader.tsx}`;
  - `apps/frontend/app/(app)/layout.client.tsx` (step labels only);
  - `apps/frontend/lib/narrative/orientation-surface.ts` (ban-list export only).
- **Verification:**
  - new `apps/frontend/__tests__/research-scenario-fixtures.test.ts` (paired guard);
  - new `apps/frontend/tests-e2e/reserve-scenario.spec.ts`;
  - expectation-only edits to:
    - `apps/frontend/tests-e2e/stability-scenarios.spec.ts`, `orientation.spec.ts`, `class-a-val-002.spec.ts`, `currency-insight.spec.ts`, `wallet-redesign.spec.ts`, `display-currency.spec.ts`, `scope-first.spec.ts`;
    - `apps/frontend/__tests__/{dashboard.page, engine-posture-header, currency-insight, engine-allocation-bands, engine-allocation-bands-panel-copy-contract, orientation-surface}`;
  - `scripts/trust-phrases.allowlist.txt` (obsolete entries only).
- **Evidence:** new `docs/ops/governance/mvp/HEDGR_LEGIBILITY_PASS_QA.md`.
- No other file.

**Exclusions:**
- No participant release, recruitment or tester-pool widening (that is release-ticket scope).
- No session, Form, response capture, telemetry, personal input or “Use My Numbers”.
- No pooling of currency variants as equivalent evidence (§302).
- No market-selection claim; Ghana, Kenya and the Philippines remain unselected (§285).
- No customer money, conversion, custody, yield or earn framing.
- No new Home sections. The education block stays hidden.
- No “Before you act” check and no next-step cards.
- No rendered “Hedgr helps me…” line.
- No new agent roles.
- No Engine, Wallet, ledger, FX-rate, storage or reset change.
- No Lane E/G, Green delegation or cross-lane authority.

**Legibility release bar (this ends the pass):**
1. **Cold read.** At least 3 Founder-designated internal readers who haven’t seen drafts complete “Hedgr helps me…” after Daniel and before the deposit step. At least 2 of 3 name something beyond moving money. Notes are pass/fail only, with no personal data. Agent reads are supplementary.
2. **No harmful reading.** Any single instance of live money, advice, guarantee, protection, Hedgr holding the money, or “automatically split” fails the bar.
3. **Paired currency guard.** For each of the five currencies, Sarah and Daniel must read as one credible story:
   - (a) the same currency and tokens in one traversal;
   - (b) every implied rate (fee, D0, W, S) inside one band (max/min ≤ 1.25) and at least 10% from the recorded reference spot;
   - (c) no displayed figure shared across the cases;
   - (d) equal ± moves, not a round percentage;
   - (e) no two displayed Daniel local figures sum to a round unit (1,000; NGN 10,000);
   - (f) Sarah’s proportions hold;
   - (g) no rate, percentage, difference or total is rendered;
   - (h) the token renders are grammatical (screenshots per currency); `{localFull}` in Daniel’s Held now row; `{localFullSingular}` in the After heading; bare `{localPlural}` elsewhere.
4. **Exact strings and guards.** Strings match §7a byte-for-byte. The ban list (including negations) and trust-phrase CI pass.
5. **Layout.** At 320px with 200% text, and at 390, 640, 1024, 1280 and 1440px: no overflow, controls ≥44px, heading focus works, and the clean-start bridge works from Daniel.

**Verification / separation of duties:**
Tranches:
- **T1:** fixtures and Sarah figures/strings
- **T2:** Daniel and the bridge move
- **T3:** Home strings

Each tranche is its own PR with distinct Implementer and verification commits (AGENTS §9.1). Each goes through full `pnpm validate`, the production build, the complete hermetic suite and required checks. Each needs a distinct READ_ONLY Verifier PASS on the exact head before merge; the Verifier may post one attestation comment (§331; AGENTS “Standing PR invariant”).

After the tranches: Production inspection, then the release-bar read recorded in the QA doc.

**Roles:**
- Sue (§9.9) proposes the strings.
- Kip (§9.8) proposes the flow.
- The Founder locks.
- Barry records the source and RAP.
- Neither the Implementer nor the Verifier authors copy or figures.

**Stop / rollback:** Stop if:
- a string or figure is needed that isn’t in §7a;
- any currency fails a rule or the paired guard;
- a token render is ungrammatical;
- Sarah and Daniel would render in different currencies;
- reference spot moves to within 10% of a locked implied rate (re-check at S1);
- a live-mode or shell string beyond the step labels would change;
- bridge, reset, storage or Engine change is needed;
- any render implies a rate, capability or market support;
- main diverges;
- a Verifier finding needs a source change. In that case: amendment → merge → rebind first.

Rollback: revert each tranche. **NO CROSS-LANE IMPACT.**

**Sequence:**
1. Source PR (§7, §7a, §334, AGENTS, fixture, branch RAP).
2. Separate main RAP rebind.
3. T1–T3.
4. Closeout §335.
5. Final rebind.
6. A separate release ticket, which carries the protocol doc and tester-pool scope.

**Verified technical completion / effect:** §335 records #755 (`3c2efea` from verified head `5d7271c`), merged after an independent Verifier PASS WITH NOTES on its exact head, with Production deployment READY (`dpl_6LZo9n13LZTwUj718JX1qWuEcfKw`). [Closed 2026-10-05 via #756 `fc3ff0b` and RAP rebind #757 `e6e07ad`.] On permanent-main merge of this source completion and a final separate verified RAP rebind, close only this nested ticket. No standing refinement permission follows. Cold-reader names, and confirmation that an internal cold read is not participant exposure under §7, remain open with the Founder. The research route remains unreleased. **NO CROSS-LANE IMPACT.**

### Fork 1 — verified governance delivery

**Effective conditions:** §292 records the checked implementation, retained equivalence evidence and explicit Fork 1 activation on permanent-main merge of its effective record, followed by the required separate verified RAP rebind before operating use. This consumes the finite governance refactor permission. No product/research ticket, new occupancy, standing support lane, successor or further hygiene permission follows.

**Remaining controls:** Live §7/§7a and AGENTS represent the same substantive authority. Accepted ADRs, active doctrine and other current higher-precedence sources remain controlling; current-source disagreement stops for escalation. Fork 2 cadence/binding and Fork 3 finite envelopes remain inactive. Existing source-first, separate rebind, amendment, QA and release procedures remain controlling. The retained scope, stop/rollback and verification record is §292; [verification evidence](governance/HEDGR_FORK_1_VERIFICATION.md) is non-authoritative.

### Fork 2 — bounded implementation authorised; operating change inactive

**Authority / start:** Direct Founder disposition in §293 approves implementation of the [merged proposal](governance/HEDGR_FORK_2_AUTHORISATION_PROPOSAL.md) only. Source authority must merge to permanent main and receive the current separate verified RAP rebind before implementation edits. Codex acts as bounded Implementer / Repo Steward; distinct verification remains required. No new product or research ticket, lane occupancy, D-number, standing governance lane or concurrency is created. The current manual RAP procedure controls throughout implementation and failure recovery.

**Outcome:** Distinguish material authority change (explicit Founder/repo review), non-material mandatory-source change (mechanical regeneration/binding without routine human governance routing), and no mandatory-source change (no RAP event solely from delivery). The mechanism must bind all four mandatory sources to one immutable permanent-main revision, survive squash/rebase, retain durable audit evidence, and fail closed on missing, stale, invalid, mismatched or conflicting authority context. Ambiguous materiality returns to human authority review. RAP remains read-only and non-authoritative under ADR 0026.

**Exact implementation files / surfaces:** `scripts/bridge/rap-provenance-rebind.mjs` and `scripts/bridge/rap-provenance-rebind.test.mjs` for bounded classification, post-merge source verification, idempotent PR preparation and failure tests; `.github/workflows/rap-provenance-rebind.yml` for dormant automation under a separately controlled least-privilege identity; `docs/ops/bridge/README.md` for operator/fallback guidance and correction of the archived Fork 1 narrative example; `docs/ops/governance/HEDGR_FORK_2_VERIFICATION.md` for retained test and delivery evidence. `AGENTS.md`, this STATUS record and generated `docs/ops/bridge/repo-authority-projection.json` are limited to source-first authorisation, later effective-state recording, and current-procedure binding. Existing RAP generator, validator, schema, Bridge routes, CI/E2E workflows, branch protection, secrets and repository settings are outside scope; an unexpected need to alter them stops for separate authorisation.

**Identity / delivery condition:** No GitHub App, token or secret is created or installed by this authority. The automation must remain disabled until a separately controlled identity and actual protected-branch delivery path are available. A `GITHUB_TOKEN` bot PR requiring approval of its checks does not satisfy the success condition. No credential workaround, direct protected-main push, check forgery, CI bypass or automatic materiality decision is permitted. If the protected path cannot be demonstrated without routine human governance initiation, stop and retain the current procedure.

**Verification / activation:** Prove all three classifications; common permanent-main revision, post-squash/rebase binding, source-content equality, stale/mismatch/conflict failures, no false `CURRENT`, idempotence/race handling, durable binding evidence, fallback, and unchanged Bridge/RAP authority flags and execution boundaries. Run hermetic local checks and required hosted/independent checks. Demonstrate a real protected-branch non-material case without routine human governance routing before claiming success. Implementation or merge does **not** activate the new operating rule. Only a later explicit controlling repo-native record after verified permanent-main evidence may mark Fork 2 **ACTIVE**, followed by its applicable verified rebind. Fork 3 remains inactive.

**Stop / rollback / exclusions:** Stop for uncertain materiality, source conflict, failed protected checks, missing integrity proof or failed fallback. Revert only the bounded mechanism/documentation and use the existing governed RAP procedure. No product/runtime, participant, financial, Green, Class A/B/C, lane, doctrine, accepted-ADR principle, RAP authority, Bridge mutation or Fork 3 change. **NO CROSS-LANE EXECUTION IMPACT.**

### Lane G — no active research; D-151 retest deferred

**Disposition / authority:** Founder-approved working MVP audience disposition, 2026-09-19, §285. `GTM-MARKET-DISCOVERY-001` / D-151 is deferred, not cancelled. Its activation in PR #569 and permanent-main rebind #570 remain historical; they no longer authorize collection or analysis. No new ticket, sample window, research cycle or participant exposure is active.

**Working audience:** Financially active earners, initially freelancers, independent professionals and salaried professionals, with recurring earned income, digital financial tools, meaningful retention/saving/allocation capacity, recurring liquidity/exposure/allocation decisions and agency to act on insight. This is an explicitly reversible product hypothesis, not demonstrated fit or a permanent/canonical target-market definition. Employment labels are subordinate to shared financial grammar. The former freelancer-only/comparison-only restriction is superseded for this strategic hypothesis, not for participant recruitment, public positioning or product implementation.

**Productisation / learning:** Existing MVP authority may continue without pre-launch behavioural proof as a new gate. Work toward the shared questions: what do I have; what is committed; what should remain liquid; what is changing/exposed; what can I safely do next. These are intent, not assertions of shipped capability, new engine semantics or authorisation for separate persona modes/features. Stability Engine remains centre, wallet the experience/eventual execution surface, rails enabling infrastructure. Later governed observations should assess trigger, comprehension, incremental interpretation value, actual decision impact, recurrence, cohort convergence and failure modes. The current simulation and financial boundaries remain unchanged.

**Deferred artifacts:** [D-151 decision](governance/gtm/HEDGR_GTM_BEHAVIOURAL_RETEST_DECISION.md) and [digital protocol](governance/gtm/HEDGR_GTM_BEHAVIOURAL_RETEST_PROTOCOL.md) are retained with notices. The prior 12-response / 21-day plan and 10 October date are inactive. The [first desk brief](governance/gtm/HEDGR_GTM_MARKET_DISCOVERY_EVIDENCE_BRIEF.md) remains evidence with its limitations. No direct participant evidence has been supplied to this task; no assumptions about any separately held Form or unseen responses. Any existing records retain applicable privacy/consent/retention duties; no new analysis/reuse/deletion authority is inferred.

**Future restart / limits:** Coherent MVP and real user context justify revisiting, not automatic resumption. Explicit separate §7 / §7a activation must name methods, data/consent/exposure controls, scope and expiry. No current Google Forms intake, recruitment, observation programme, tracking, participant/evidence reuse, provider/legal contact, country selection, launch, new rails, custody, settlement, live conversion or customer-money activity. Ghana, Kenya and the Philippines remain hypotheses; no country added/selected. Existing Lane V release/rehearsal gates, frozen/public narrative, V/E work and all financial flags remain unchanged.

**This reconciliation only:** Founder directly authorizes the exact source/projection transition listed in §285. Commit source first, reconcile the exact existing RAP active-ticket assertion to V/E, generate/check RAP, run required validation/hosted review, merge and perform the separate permanent-main rebind. This finite documentation delivery supplies no standing Lane G execution authority. No evidence-supported RETAIN/BROADEN/SPLIT/STOP result is claimed; the Founder has instead changed the learning sequence. **NO CROSS-LANE EXECUTION IMPACT**.


### Synthetic Home compact FX insight amendment — 2026-09-20

**Verified technical completion:** Source activation PR #618 merged at `46bcf6268387e6d6c9b2abbcdccfa6a399e547b4`; separate projection-only RAP rebind #619 merged at `c02424de3798346cc1269e5afc362f754a848d07` and passed on permanent main before runtime edits. Runtime PR #620 merged by protected rebase at `af41cec939dcbe3ceebff90255c3878b0aed048a`, retaining separate Implementer and Verifier commits. Full local validation passed (906 frontend and 49 Bridge tests, snapshots, trust, typecheck/lint), optimized production build and 121/121 hermetic browser tests passed. Distinct Verifier QA covered 18 focused unit and 45 relevant browser cases, including same-value KES visual comparison, 320–1440px and 200% root text. All required hosted checks, full E2E and independent convergence passed. Vercel production deployment `dpl_AVp1GUT5yy4XsJVsfBU66Kf3vDrz` reached READY for the exact merge SHA. The Implementer inspected the production alias in a fresh browser at 390 and 1440px: dynamic `ZMW 266.67 higher from the rate change` below the $266.67 balance, full existing shelf, Escape/focus return, no overflow or browser errors, and no inline insight on default Home. No production transaction or user browser storage was changed. [Independent local QA and attributed shipped inspection](../../design-qa.md) distinguish local evidence from production observation.

This finite compact-insight permission is consumed on permanent-main merge of this source-first completion record, followed by a separate verified projection-only RAP rebind. The original authorization and file brief below remain traceability, not restart authority. Remaining weekend instrument/rehearsal/release duties, draft #550/Form, distribution pause, open parents, deferred G, frozen About, financial boundaries and inactive Fork 2/3 remain unchanged. No participant comprehension, performance inference acceptance, release, new ticket, successor or further refinement follows. **NO CROSS-LANE IMPACT.**

**Direct Founder authority / effective condition:** The Founder said “authorized” in direct reply to “Do you authorize a new finite, synthetic-Home-only amendment for this compact insight, leaving the shelf and default Home unchanged?” This supplies one Class A informational presentation amendment inside the sole nested Lane V `CLASS-A-VAL-002-WEEKEND-PREP-001` ticket. It supersedes only §296's exclusion of a subsequent Currency Context inline insight; prior balance, scope and CTA runtime permissions stay consumed. Source-first authority and the narrow historical-comparison test clarification must be committed before RAP generation. Merge activation to permanent main through required checks and distinct governance review, then verify a separate projection-only permanent-main RAP rebind **before** runtime edits. The existing manual RAP procedure controls; Fork 2/3 operating changes are inactive. Implementer and distinct Verifier deliver runtime and QA/test/evidence in separate commits, followed by full local/hosted checks, exact-revision shipped inspection, source-first technical completion and a final separate main RAP rebind.

**Exact eligible result:** On explicit synthetic Home only, retain `Currency context` and `30-day example · Simulated` below the observation, subordinate to the open balance. In the same compact launcher, show the existing comparison result as a neutral local-estimate interpretation: e.g. `ZMW 266.67 higher` and `from the rate change`, plus a quiet `Understand the comparison →` affordance. Derive amount, currency and higher/lower/equal/rounded-zero from the existing comparison result, never the older screenshot or a hardcoded value. Use no upward/downward performance icon, green/red result styling, return language or outcome endorsement. Equal and rounded-zero states must not say higher; pending, empty and unavailable states must preserve their existing truthful non-comparison treatment. The entire launcher remains one keyboard-accessible button opening the existing dialog with focus return. The dialog retains same USD amount/different local estimate, Day 0/Day 30 rates and estimates, change, what this means/does not show, and how calculated, including the unchanged limitation. Home answers what changed; the dialog explains why and how. Do not restore the older full inline component or repeat its detailed disclaimer on Home.

**Exact allowed files (only as needed):** Source authority `AGENTS.md`, `docs/ops/HEDGR_STATUS.md`, generated `docs/ops/bridge/repo-authority-projection.json`; activation check `apps/bridge-worker/tests/fork1-authority.test.mjs` only for its two superseded historical sequencing phrases; runtime `apps/frontend/app/(app)/dashboard/CurrencyInsight.tsx` and `apps/frontend/app/(app)/dashboard/currency-insight.module.css`; verification `apps/frontend/__tests__/currency-insight.test.tsx`, `apps/frontend/tests-e2e/currency-insight.spec.ts`, `apps/frontend/tests-e2e/scope-first.spec.ts`, `apps/frontend/tests-e2e/display-currency.spec.ts`, `apps/frontend/tests-e2e/product-finish.spec.ts`, and `design-qa.md`. Existing assertions may change only where this eligible synthetic Home presentation supersedes them; preserve default-route, dialog, calculation, financial and disclosure assertions. No additional file, token, dependency, route, fixture or asset is approved.

**Verification / stop / rollback:** Check dynamic higher/lower/equal/rounded-zero and unavailable/pending/empty behavior, selected currency, current USD held constant, no double counting or performance framing, dialog content and Escape/focus return, mobile 320/390px and desktop 1280/1440px layout, 200% root text, keyboard/44px target and no horizontal overflow. Run full validate, production build and complete hermetic browser suite, distinct QA, required hosted checks and exact deployed-revision inspection including default-route control. If comprehension or trust suggests users infer investment performance, do not conceal that finding; stop or roll back this compact Home addition only, without migration or shelf change. Stop for any financial calculation/state, withdrawal/liquidity, default/other route, Form/release, architecture or unlisted-file need. Draft #550/Form, paused distribution, human rehearsal/release duties, open parents, deferred G, inactive Fork 2/3, frozen About and all financial boundaries remain unchanged. No D-number, sibling ticket, standing refinement or cross-lane authority. **NO CROSS-LANE IMPACT.**

### Synthetic Home balance-copy amendment — 2026-09-20

**Verified technical completion:** Activation PR #612 merged at `f120c8bc7570daec2a358d23d8b4e21d3e28519b`; separate projection-only rebind #613 at `ec22a8b9388b1e50e76d512839e1363e8a7ca1d4` was verified before runtime. Runtime PR #614 merged by protected rebase at `891d51b375b8854dbb441efb603773301aa3f73a`, preserving separate implementation and Verifier commits. Exact-revision production inspection then exposed a 390px split-cent defect with the agreed $253 example. Corrective PR #615 merged by protected rebase at `abd44ca49230643d95e7e40004c4099e990c06ca`, preserving separate CSS and independent test/evidence commits. Full local validation passed (902 frontend tests, Bridge/snapshot/provenance, typecheck/lint/trust), optimized build and all 118 hermetic browser tests passed; all required hosted checks including full E2E and independent convergence passed. Production deployment `6553677522` succeeded for the correction revision. The Implementer inspected shipped synthetic Home at effective 390px and 1440px: the long numeric amount stays whole, selected-currency estimate and exact activity sentence remain, deposit is still the filled first action, and there is no horizontal overflow. Default Home retained its original caption and no new activity sentence. No production transaction or reset was performed. The [independent QA and attributed shipped inspection](../../design-qa.md) distinguish local visual evidence from production verification.

This verified delivery consumes only the finite balance-copy amendment. Source-first completion becomes effective on permanent-main merge and requires a separate verified projection-only RAP rebind. Remaining weekend instrument/rehearsal/release duties, draft #550/Form, participant distribution pause, open parents, deferred G and inactive Fork 2/3 remain unchanged. No Currency Context inline insight, participant comprehension, demand, release, successor, financial capability or additional refinement is established. **NO CROSS-LANE IMPACT.**

**Direct Founder authority / start:** After preferring the uncarded mockup and approving the exact four-line balance wording, the Founder directly instructs: “I authorise update of home UI and copy based on agreed mockup.” This supplies one new finite Class A informational presentation amendment inside the sole nested Lane V `CLASS-A-VAL-002-WEEKEND-PREP-001` ticket. It supersedes only the synthetic balance-area copy and scope rows from completed §294; it does not revive §294 or §295 permissions. Commit this source, AGENTS, DESIGN usage and the narrow historical-comparison test clarification before RAP generation. Merge activation to permanent main through required checks and distinct governance review, then verify a separate projection-only permanent-main RAP rebind **before** runtime edits. Implementer and a distinct Verifier deliver runtime and QA/test/evidence in separate commits. Full local/hosted checks, shipped inspection, source-first technical completion and another separate permanent-main rebind apply. The existing manual RAP procedure controls; Fork 2/3 operating changes remain inactive.

**Exact eligible presentation:** On explicit synthetic Home only, retain the uncarded/open balance on the ivory canvas, the existing governed mark, dynamic USD amount and dynamic selected-currency display estimate. The visual/copy sequence is **Simulated Hedgr balance → USD amount → local display estimate → Includes your simulated activity. → separate What changed card → existing actions**. Render the exact sentence “Includes your simulated activity.” immediately below the estimate in restrained semibold muted navy. Remove the redundant “Illustrative simulation value only.” caption and the complete “This balance shows / This balance doesn’t tell you” two-row block from this eligible surface. These words explain that the displayed balance already incorporates simulated activity; they do not assert withdrawal readiness, accessible funds, ledger/live truth or a new calculation. The example `$253.00 USD` and `≈ GHS 3,795.00 display estimate` are visual examples, never constants. Preserve the existing selected-currency selector, available/pending simulation amount, peach observation and non-normal notices, currency context, planning/disclosures/replay, Home/Activity/Settings navigation and the shipped **Add simulated deposit** first filled / **View Activity** second text hierarchy. Do not restore a withdrawal-timing reminder beneath the headline balance; no relocation to Activity, withdrawal detail or another disclosure surface is authorised by this amendment. Default Home and all other routes remain unchanged.

**Exact allowed files (edit only as needed):** Authority `AGENTS.md`, `DESIGN.md`, `docs/ops/HEDGR_STATUS.md`, generated `docs/ops/bridge/repo-authority-projection.json`; activation verification `apps/bridge-worker/tests/fork1-authority.test.mjs` solely to reconcile the two superseded sequencing phrases in the archived comparison without changing the archive or any other assertion; runtime `apps/frontend/app/(app)/dashboard/page.tsx` and `apps/frontend/app/(app)/dashboard/synthetic-home.module.css`; verification `apps/frontend/__tests__/dashboard.page.test.tsx`, `apps/frontend/tests-e2e/scope-first.spec.ts`, `apps/frontend/tests-e2e/product-finish.spec.ts`, `apps/frontend/tests-e2e/display-currency.spec.ts`, `apps/frontend/tests-e2e/class-a-val-002.spec.ts`, and `design-qa.md` for retained mockup/render comparison. Existing tests may change only superseded eligible-Home copy/structure expectations; keep route, amount, financial, default and disclosure assertions strict. No other file is authorised.

**Acceptance / stop / rollback:** Verify exact copy and reading order at 320/390px mobile and 1280/1440px desktop, 200% root text and long amounts; retain selected-currency estimates, pending/empty/loading/error/non-normal notices, keyboard/focus, 44px actions, existing routes, trust disclosures, replay and default-route isolation. Run full validate, production build, complete hermetic browser suite, distinct QA and required hosted checks, then inspect the deployed exact revision. Technical delivery does not establish participant comprehension: later Founder-owned testing should probe whether people understand simulated activity has *already changed* the displayed balance, but this instruction does not launch a study, Form edit or distribution. Stop for a need to change withdrawal/liquidity semantics, financial state, another route or any unlisted file. Roll back only the scoped runtime change without data migration if copy, accessibility or trust boundaries fail. Draft #550/Form, paused participant release, remaining weekend duties, open parents, other lanes, frozen About and financial boundaries are unchanged. No D-number, sibling ticket, standing refinement or cross-lane authority. **NO CROSS-LANE IMPACT.**

### Synthetic Home deposit CTA correction — 2026-09-20

**Verified completion:** Activation PR #607 and separate projection-only rebind #608 were verified before runtime. PR #609 merged at `c440e176aeea96f81d88870879d9210b2f730beb` after distinct runtime/verifier commits and all required hosted checks passed. Production deployment `6552449247` of that exact revision succeeded on 2026-09-20; the Implementer inspected shipped mobile/desktop synthetic Home and unchanged default Home. The finite correction permission is consumed. The original brief below remains for scope and rollback traceability, not restart authority. Completion takes effect on permanent-main merge of this source record, followed by the mandatory separate verified projection-only RAP rebind. See [independent QA and attributed shipped inspection](product-finish/SYNTHETIC_CTA_HIERARCHY_QA.md).

**Direct Founder authority and boundary:** “I think the better hierarchy is: Add simulated deposit; View activity, with Add simulated deposit becoming the primary filled CTA and View activity becoming secondary.” This fresh instruction authorises one finite Class A informational presentation correction inside sole nested Lane V `CLASS-A-VAL-002-WEEKEND-PREP-001`. On eligible explicit synthetic Home only, place **Add simulated deposit** first as the existing filled navy action and **View Activity** second as the existing secondary text action. Keep the existing `/deposit` and `/activity` synthetic continuations, 44px minimum target, focus indicator and navigation semantics. The attached image illustrates the older layout and scope copy; its “Shown here / Not shown”, outside-money and commitments wording is superseded and must not return. The current “This balance shows / This balance doesn’t tell you” text, balance, observation, currency context, navigation, planning, disclosures and replay remain as shipped. Default Home is unchanged.

**Sequence and roles:** Repo Steward commits this source, AGENTS and DESIGN usage before deterministic RAP generation. Merge the activation to permanent main through required checks and distinct governance review; verify a separate projection-only permanent-main rebind before runtime. Implementer makes only the link order change needed for existing first-child/second-child styles; a distinct Verifier authors/reviews the narrow test and evidence changes in separate commits. Required local validation, build, hermetic browser suite, hosted checks and shipped mobile/desktop/control inspection precede source-first completion and another separate permanent-main rebind. The existing manual RAP procedure controls; Fork 2/3 operating changes remain inactive.

**Exact allowed files:** Authority `AGENTS.md`, `DESIGN.md`, `docs/ops/HEDGR_STATUS.md`, generated `docs/ops/bridge/repo-authority-projection.json`; runtime `apps/frontend/app/(app)/dashboard/page.tsx`; verification `apps/frontend/__tests__/dashboard.page.test.tsx`, `apps/frontend/tests-e2e/scope-first.spec.ts`, `apps/frontend/tests-e2e/product-finish.spec.ts`, and `docs/ops/product-finish/SYNTHETIC_CTA_HIERARCHY_QA.md`. Existing tests may change only the superseded synthetic action order, resting styling and keyboard sequence; default assertions and route/state checks stay strict. No new CSS, token, asset, dependency or behavior is needed.

**Acceptance and limits:** Verify the deposit CTA precedes Activity in reading/keyboard order and is filled at mobile and desktop widths, while Activity is secondary and retains focus visibility. Check both targets remain at least 44px, both routes preserve explicit synthetic context, 320px and 200% text reflow, existing balance/scope/observation/disclosures, and default Home unchanged. Full validation, production build, complete hermetic browser suite, distinct QA, required hosted checks and deployed inspection apply. This new instruction supplies no additional wallet, Engine, amount, ledger, transaction, Deposit/Withdraw flow, FX, storage, provider, Form, participant, default-route, Lane E/G, Fork 2/3 or release authority. No participant comprehension, withdrawal readiness or financial capability follows. Roll back the single runtime link-order commit if the hierarchy or route/focus contract fails. No D-number, sibling ticket or standing refinement. **NO CROSS-LANE IMPACT.**

### Synthetic Home scope-first amendment — 2026-09-20

**Verified completion:** PR #602 merged at `e548dd02c80e7d9eb97c646514685343d2155c05` after distinct QA and every required hosted check passed. Production deployment `6551983976` of that exact revision succeeded on 2026-09-20; shipped mobile/desktop, full comparison, retained disclosures, Activity navigation and default-route isolation were inspected. The finite presentation permission is consumed. The original approved brief below is retained for scope/evidence/rollback traceability, not restart authority. Completion takes effect on permanent-main merge of this source record, followed by the mandatory separate verified projection-only RAP rebind. Remaining weekend duties, draft #550/Form, paused participant distribution and open parents remain unchanged. See [independent QA and shipped evidence](product-finish/SYNTHETIC_SCOPE_FIRST_QA.md).

**Direct Founder authority:** “approved to translate to synthetic journey. I approve activation and implementation”, following approval of the [mobile](product-finish/scope-first-mobile.png) and [desktop](product-finish/scope-first-desktop.png) mockups. This activates one finite Class A informational / Yellow presentation amendment inside sole nested Lane V `CLASS-A-VAL-002-WEEKEND-PREP-001`; it creates no sibling ticket, D-number, Green delegation, new research cycle or other-lane occupancy. The earlier shared baseline is delivered in PR #568; this instruction supersedes its balance-card, action hierarchy, Home navigation and comparison presentation only for eligible synthetic Home. Remaining weekend instrument/rehearsal/release duties and draft #550 remain open and preserved.

**Start / roles / sequence:** Codex acts as Repo Steward then bounded Implementer under ACT_WITH_CONFIRMATION, with the above explicit Founder approval. Commit this source, AGENTS, DESIGN usage and accepted reference record before deterministic RAP generation. Required local/hosted checks and distinct Verifier governance review precede permanent-main merge. Complete and verify a separate projection-only permanent-main RAP rebind before runtime. Deliver runtime and independent tests/QA evidence in separate commits, through governed PR and technical deployment; inspect shipped behavior before recording completion. The Verifier must be distinct from the Implementer. Existing manual RAP procedure remains controlling; Fork 2 operating change and Fork 3 stay inactive.

**Approved presentation and exact copy:** Use the open navy balance on existing ivory canvas; keep existing dynamic USD values and selected-currency estimates. Synthetic label becomes “Simulated Hedgr balance”. Immediately below, show “This balance shows” / “Your simulated Hedgr balance and activity”, then “This balance doesn’t tell you” / “When funds would be available to withdraw”. Remove the explored outside-money/commitments/access-timing framing. No withdrawal timing, readiness amount/status or new calculation is inferred. Retain the peach observation and all non-normal notices. View Activity becomes the primary navy action; Add simulated deposit remains available as secondary. Mobile stacks balance/scope then observation/actions with bottom Home/Activity/Settings navigation; desktop places balance/scope alongside observation/actions with header navigation. Use existing governed logo, approved typefaces/tokens and existing UI icon primitives; mockup-generated brand marks/gradients are not assets to ship. Currency context becomes a compact launch row for a valid comparison, opening the existing dialog with complete fixed-fixture explanation and trust limits. Empty/pending/unavailable comparison states remain visibly explained; no uncertainty is hidden by the compact row. Preserve planning targets, Important disclosures and replay/reset below the main view even though cropped from the mockups. Preserve the existing available/pending amounts; any eligible synthetic pending caption must explicitly say “Available in simulation” rather than implying actual withdrawal readiness.

**Exact allowed files (edit only as needed):**
- Authority/design: `AGENTS.md`, `docs/ops/HEDGR_STATUS.md`, generated `docs/ops/bridge/repo-authority-projection.json`, `DESIGN.md`.
- Accepted reference/evidence: `docs/ops/product-finish/SYNTHETIC_SCOPE_FIRST_BASELINE.md`, `docs/ops/product-finish/scope-first-mobile.png`, `docs/ops/product-finish/scope-first-desktop.png`, `docs/ops/product-finish/SYNTHETIC_SCOPE_FIRST_QA.md`.
- Runtime: `apps/frontend/app/(app)/dashboard/page.tsx`, `apps/frontend/app/(app)/dashboard/synthetic-home.module.css`, `apps/frontend/app/(app)/dashboard/CurrencyInsight.tsx`, `apps/frontend/app/(app)/dashboard/currency-insight.module.css`, `apps/frontend/app/(app)/layout.client.tsx`.
- Activation verification: `apps/bridge-worker/tests/fork1-authority.test.mjs` solely to reconcile the two explicitly superseded shared-baseline amendment phrases in the historical sequencing comparison with this approved scope-first amendment. Preserve the immutable archive, full projection comparison and every other occupancy, provenance and non-authorising assertion; no generator, validator or CI change. Commit this source clarification before the test correction.
- Verification: `apps/frontend/__tests__/dashboard.page.test.tsx`, `apps/frontend/__tests__/currency-insight.test.tsx`, `apps/frontend/tests-e2e/scope-first.spec.ts`, `apps/frontend/tests-e2e/shared-baseline.spec.ts`, `apps/frontend/tests-e2e/product-finish.spec.ts`, `apps/frontend/tests-e2e/wallet-redesign.spec.ts`, `apps/frontend/tests-e2e/currency-insight.spec.ts`, `apps/frontend/tests-e2e/class-a-val-002.spec.ts`, `apps/frontend/tests-e2e/display-currency.spec.ts`, `apps/frontend/tests-e2e/route-hygiene.spec.ts`. Reconcile only explicitly superseded presentation expectations; keep functional assertions and validation strictness.

**Verification-only clarification (2026-09-20):** The approved Home label also supersedes exactly two strict visible-caption assertions in `route-hygiene.spec.ts` for the clean alias and legacy query route. Add that file solely for those expectations, preserving route, visibility and eligibility checks. Commit this clarification before the test correction and regenerate RAP from committed source. This is necessary verification of already approved presentation, not a new runtime amendment; the merged activation #600 and separate verified rebind #601 continue to control runtime. No test weakening, broader Fork change or added financial scope.

**Isolation / financial boundary:** Gate new presentation on existing explicit synthetic journey eligibility, including clean alias and legacy query route; plain default, default simulated/live and other synthetic screens keep their existing presentation/behavior. No ledger, wallet, balance calculations, transaction lifecycle, rates/FX fixtures, provider/network, schema/storage, engine computation/types/posture, target semantics, Deposit/Withdraw, Settings/Activity content, dependencies, CI, About/frozen narrative, Form/protocol, participant exposure, Lane E/G or Fork 2/3 changes. Scope copy is an explanatory limit, not a new Engine interpretation or executable-interface adoption. A rendered design preference is not comprehension evidence.

**Acceptance / completion:** Full validate, production build, complete hermetic browser suite, required hosted checks and distinct governance/runtime QA. Inspect 320/390px mobile and 1280/1440px desktop, 200% root text, long amounts, keyboard navigation, dialog Escape/return focus, route-preserving links, simulation disclosure, all non-normal notices, empty/loading/error/pending states, selected-currency estimates, default-route isolation and retained planning/disclosure/replay. Verify USD 0→5→3, full withdrawal and reset without hardcoded reference amounts. Record immutable authority/runtime/QA/merge/deployment evidence and shipped comparison with both accepted images. Verified delivery consumes only this amendment; record source-first completion and separate permanent-main rebind while leaving remaining weekend duties and parents open, participant publication/distribution paused. No new formal participant test is activated.

**Stop / rollback:** Stop affected work for conflicting current authority, a need beyond these files/semantics, hidden material notices, inaccessible controls or a material financial/withdrawal claim. Revert the scoped runtime commits without state migration; preserve accepted references/evidence. No standing refinement permission follows. **NO CROSS-LANE IMPACT.**

### Shared Home / Activity / Settings baseline amendment — 2026-09-19

**Direct Founder approval:** “approved to translate into the repo. Happy for this to be baseline Hedgr so this can be translated to both prod and synthetic journeys”. This authorizes the accepted Home rate-legibility mockup (smaller difference amount and directional arrow), Activity and Settings presentation across default product and synthetic journeys. It explicitly supersedes the older synthetic-only/default-style-preservation and no-further-refinement restrictions only for this finite pass. It is a serial amendment within `CLASS-A-VAL-002-WEEKEND-PREP-001`, not another active ticket. Preserve unfinished draft #550, its existing Form and release duties; Lane G/E and open parents remain unchanged. No D-number is assigned or reserved.

**Start / roles / delivery:** Repo Steward records source and DESIGN usage first; commit before RAP generation. Merge authority to permanent main and verify a separate projection-only permanent-main rebind before runtime edits. Implementer translates the baseline; a distinct Verifier reviews governance and runtime independently. Runtime and QA/test/evidence changes are separate commits. Governed PR delivery, required hosted checks and technical production deployment are approved by this instruction; participant publication/distribution remains paused pending its existing human rehearsal/timing and explicit release disposition. No Form publication is authorized.

**Approved presentation:** Shared ivory canvas, navy balance, peach explanatory context, restrained borders and existing logo/sans typography. Home uses the accepted compact hierarchy; currency comparison says “Change in {currency} estimate”, a subordinate difference amount, then the existing higher/lower cause with a small direction arrow; preserve equal/rounded-zero, empty, pending and unavailable states. Activity balance is dominant; transaction amounts are smaller; pale peach balance-after context and chevrons make existing details discoverable. Settings uses quiet account/preference rows, peach simulation information and consistent Home/Activity/Settings navigation. Default-only Copilot and About access remain available. No new navigation destination. Preserve action availability, all existing financial/trust copy except the approved comparison label/presentation, and existing observation semantics. See `SHARED_UI_BASELINE.md` for the review reference and precise boundaries.

**Exact files, only as needed:**
- Authority: `AGENTS.md`, `docs/ops/HEDGR_STATUS.md`, generated `docs/ops/bridge/repo-authority-projection.json`, `DESIGN.md`.
- Evidence: `docs/ops/product-finish/SHARED_UI_BASELINE.md`, `docs/ops/product-finish/SHARED_UI_BASELINE_QA.md`.
- Runtime: `apps/frontend/app/(app)/layout.client.tsx`, `apps/frontend/app/(app)/shared-baseline.module.css`, `apps/frontend/app/(app)/dashboard/page.tsx`, `apps/frontend/app/(app)/dashboard/synthetic-home.module.css`, `apps/frontend/app/(app)/dashboard/CurrencyInsight.tsx`, `apps/frontend/app/(app)/dashboard/currency-insight.module.css`, `apps/frontend/app/(app)/activity/page.tsx`, `apps/frontend/app/(app)/settings/page.tsx`, `apps/frontend/components/SimulationDisplayCurrencySelector.tsx`.
- Verification: `apps/frontend/__tests__/dashboard.page.test.tsx`, `apps/frontend/__tests__/activity.page.test.tsx`, `apps/frontend/__tests__/currency-insight.test.tsx`, `apps/frontend/__tests__/shared-baseline.test.tsx`, `apps/frontend/tests-e2e/shared-baseline.spec.ts`, `apps/frontend/tests-e2e/product-finish.spec.ts`, `apps/frontend/tests-e2e/wallet-redesign.spec.ts`, `apps/frontend/tests-e2e/currency-insight.spec.ts`, `apps/frontend/tests-e2e/class-a-val-002.spec.ts`, `apps/frontend/tests-e2e/display-currency.spec.ts`, `apps/frontend/tests-e2e/orientation.spec.ts`, `apps/frontend/tests-e2e/route-hygiene.spec.ts`, `apps/frontend/tests-e2e/product-route-convergence.spec.ts`, `apps/frontend/tests-e2e/critical.spec.ts`, `apps/frontend/tests-e2e/chat.spec.ts`, `apps/frontend/tests-e2e/smoke.spec.ts` (existing names must be verified; do not create speculative suites). Existing assertions may be reconciled with explicitly superseded visuals/navigation only; preserve functional coverage and validation strictness.

**Semantic boundary:** Shared styling does not turn default/live routes into synthetic routes. Preserve currency-selector/comparison eligibility, fixed illustrative FX values, route query handling, amounts, USD/ledger state, pending/completed/failed lifecycle and detail behavior, account placeholder values, engine computation, all non-normal notices, default About/Copilot access, reset confirmation and retained disclosures. Do not hardcode mockup amounts. No Deposit/Withdraw logic, storage/schema, provider/network, dependencies, CI, engine/model, About content, Form/data or other-lane changes. Existing `syntheticHome` values are authorized for these three surfaces only; no palette-value changes or automatic global migration.

**Acceptance:** Full validate, build and hermetic browser suite; separate reviewer QA; 320/390px mobile and 1280px desktop, enlarged text and long amounts, keyboard/focus, comparison dialog return, filters and details, empty/pending/failed/unavailable states and non-normal notices. Verify default and synthetic navigation remain in their journey, default-only access survives, and unchanged USD 0→5→3 plus full withdrawal/reset work. Check text contrast and subordinate comparison/transaction typography. Required hosted checks and deployed visual/function inspection precede technical completion; report evidence limits. Verified delivery consumes this pass, leaving weekend instrument/release duties open. Roll back the scoped runtime commit(s) without migration; stop affected work for genuine authority conflict, unapproved semantic expansion, hidden trust information or material accessibility regression. **NO CROSS-LANE IMPACT**.

### Deferred nested Lane V — CLASS-A-VAL-002-WEEKEND-PREP-001 (retained brief)

**Current sequencing restoration (2026-09-18):** HOME-POLISH-001 is technically completed after PR #553 and shipped verification. This explicit §7/§7a source transition restores only the remaining scope of the retained Founder approval below. It takes effect on permanent-main merge; implementation resumes only after its separate permanent-main RAP rebind is verified. Runtime PR #549 is already completed and is not reopened. Draft instrument PR #550 and the existing unfinished, unpublished Form are preserved. Finish only the approved instrument and retained verification, human phone rehearsal/timing and explicit release disposition; publication/distribution remains paused until those conditions are satisfied. No runtime/UI refinement beyond the separately approved finite amendments in §7a, instrument completion claim, successor, concurrency or release is inferred.

**Finite Home tint amendment — direct Founder approval, 2026-09-18:** After rejecting both lighter balance-card alternatives and retaining the shipped navy balance / warm observation treatment, the Founder explicitly stated “you can apply tint to the live UI”. This adds only one CSS presentation pass within this active ticket, not an inferred successor or reopening of HOME-POLISH-001. The earlier no-new-UI clause is superseded only for this exact amendment. Lane G under §6f.22 / §283, Lane E, #549 technical delivery, draft #550, existing Form and all other boundaries remain unchanged.

**Founder-requested softening correction (2026-09-18):** PR #561 delivered and consumed the first tint pass. The Founder then explicitly requested “make it more subtle like the Activity card”, with an Activity screenshot as visual reference. This fresh instruction authorizes exactly one further reduction within the same amendment and exact file set, not standing refinement or another ticket. Reduce the existing zero-offset/zero-blur perimeter from 4px to 1px, balance primary opacity from 8% to 4%, and observation emphasis from 10% to 5%. Activity itself remains unchanged. The following narrower limits supersede only the first pass dimensions/opacities; the source-first permanent-main/rebind, separate runtime/QA, verification, delivery-record and permission-consumption requirements apply again.

- **Scope / exact treatment:** Only `.positionPanel` and `.observation` in `apps/frontend/app/(app)/dashboard/synthetic-home.module.css`, consumed solely by eligible synthetic Home including existing query-route compatibility. Reduce to a static non-blurred outer edge tint of 1 CSS px: existing `--color-hedgr-primary` at 4% opacity for balance and existing `--home-emphasis` at 5% for observation, composed with transparent. A zero-offset, zero-blur spread-only CSS box-shadow may render the edge without changing layout. This is a faint neutral perimeter, not a gradient, glow system, elevated shadow, status signal or asset effect. Preserve every card fill, dimension, spacing, radius, text, action, focus indicator, logo and behavior. No other route, selector, palette/token value, animation, engine, transaction, storage or dependency change.
- **Added exact files:** `DESIGN.md` for this bounded usage of existing tokens; the CSS file above; `docs/ops/product-finish/SYNTHETIC_HOME_TINT_QA.md` for independent review and delivery evidence. Existing AGENTS/status/generated-RAP authority files remain in scope. No new test files or changed assertions are required for the decorative-only treatment.
- **Delivery / sequencing:** Commit authority and DESIGN usage first, generate/check RAP, obtain distinct governance review and required hosted checks, merge source to permanent main and complete a separate verified projection-only rebind before CSS. Preserve one serial Lane V ticket; complete this small presentation pass before further instrument edits. Keep runtime and independent QA evidence in separate commits. Reuse full validate, production build and the existing hermetic browser suite; independently compare mobile/desktop renderings, narrow/enlarged-text reflow, both accordions and focus, default-route isolation and unchanged text/background contrast. Verify production after the implementation merge; retain hosted/deployment/shipped results in that PR's delivery record. Verified delivery consumes this one-pass permission; no standing UI refinement authority or whole-weekend technical closeout follows. Remaining instrument/rehearsal/release duties stay open and participant distribution remains paused.
- **Stop / rollback:** Stop this pass if tint changes meaning, obscures a focus indicator, causes clipping/overflow, requires another file or harms readability. A revert of the isolated CSS commit restores the exact previous presentation without state migration. No D-number is assigned or reserved. **NO CROSS-LANE IMPACT**.


**Authority / date:** On 2026-09-18 the Founder stated: “Approved to proceed with the self guided format and four-fix remediation”, approving the preceding QA findings and exact shortened questionnaire. This dated approval assigns or reserves no D-number. This brief records that approval; it does not derive authority from review evidence.

**Start and roles:** Governance/content recording is approved now. Implementation starts only after this activation is merged into permanent main and its separate RAP rebind is verified. Codex acts as bounded Implementer/Repo Steward; a distinct Verifier reviews implementation and methods. One active nested Lane V ticket, with sequential runtime and instrument delivery PRs; no new lane or concurrency.

**Objective / class:** Class A informational / Yellow preparation for the Founder’s intended weekend digital circulation. Correct only WQA-T1–T4 and implement the approved self-guided instrument. Current product QA is not participant comprehension or demand evidence. ADRs 0013–0015 and the familiar-financial-grammar doctrine constrain meaning; D-146 does not widen scope.

**Exact allowed files (edit only as needed):**
- `AGENTS.md`
- `docs/ops/HEDGR_STATUS.md`
- `docs/ops/bridge/repo-authority-projection.json` — generated only, from committed authority
- `apps/frontend/app/(app)/deposit/page.tsx`
- `apps/frontend/lib/deposits/synthetic-deposit-lifecycle.ts` — bounded new local-simulation lifecycle helper
- `apps/frontend/app/(app)/withdraw/page.tsx`
- `apps/frontend/__tests__/deposit.page.test.tsx`
- `apps/frontend/__tests__/synthetic-deposit-lifecycle.test.ts`
- `apps/frontend/__tests__/withdraw.page.test.tsx`
- `apps/frontend/tests-e2e/class-a-val-002.spec.ts`
- `docs/ops/governance/mvp/HEDGR_CLASS_A_VAL_002_DIGITAL_FEEDBACK.md` — exact approved digital content/method, builder controls and external evidence
- `docs/ops/governance/mvp/HEDGR_CLASS_A_VAL_002_PARTICIPANT_PROTOCOL.md` — prepend current digital preparation protocol; preserve earlier protocols and exposure history
- `docs/ops/governance/mvp/HEDGR_CLASS_A_VAL_002_WEEKEND_QA_REMEDIATION.md` — findings, verification, immutable build and closeout evidence

**Runtime acceptance:**
1. WQA-T1: a full-balance simulated withdrawal retains pending and completed status, zero remaining balance and onward Activity navigation. Ordinary no-funds state remains correct. Do not validate an active transaction against its own reserved funds.
2. WQA-T2: after a simulated deposit is created, in-app navigation cannot cancel its completion. Use a bounded page-independent helper, unchanged delay and existing ledger identity/status. Settle/credit once; re-read the matching pending deposit before completion. Missing/reset/failed/already-settled records cannot be resurrected or credited. Repeated mount/scheduling cannot duplicate credit. Page observes its own transaction result. Preserve the non-simulated branch. This bounded fix covers in-app navigation; full browser reload/tab termination recovery and repair of historical pending records are not promised or authorised. Record that limit in evidence and rehearsal guidance.
3. WQA-T3: editing after a completed simulated withdrawal starts a new draft, clears the prior transaction presentation snapshot and uses current available balance. A second USD 2 withdrawal after USD 1 from USD 5 must preview USD 4 − 2 = 2 before confirmation. Preserve completed records; unchanged completed input cannot resubmit as if still a draft.
4. WQA-T4: simulated withdrawals require a finite positive amount of at least USD 0.01 and cent precision; reject fractional-cent input before any record, timer or hold. Guard both handler and button; accessible amount error and valid correction, including USD 0.29. Do not silently round withdrawal input or change accepted positive Deposit rounding.

**Instrument / external actions:** Approved exact content and builder map are recorded in `HEDGR_CLASS_A_VAL_002_DIGITAL_FEEDBACK.md`. Create one separate unpublished, response-free Google Form named “Hedgr — quick experience feedback”; do not overwrite the v2.1 draft, original historical Form or any responses. Five physical sections, 12 physical question items, 11 required flags and one optional W10. Participant paths require 9/4/2 answers for complete/partial/no-access respectively. W01 has six stage options; completed route 1→2→4→5, partial routes 1→3→5, no-access 1→5. The mutually exclusive W02/W03 copies share semantic IDs in analysis. Preserve approved wording/order/options; no quiz or answer keys, no email/sign-in requirement, no public response summary, no external response destination, no minimum text length, no shuffling. Verify settings, all branches, required-error recovery and no-response/unpublished state; preview-only QA, no submissions. Record Form ID/editor/preview links and save evidence. The task card uses the five approved currency inputs then USD 2 withdrawal, without supplying the outcome; separate start and no-reset resume links. Do not direct participants to reopen orientation when resuming.

**Method / release boundary:** This is a separately versioned directional digital feedback pulse, not the moderated parent acceptance study. Preserve open-before-recognition order while disclosing Forms Back can revise answers; no claim of locked unaided evidence, observed navigation, U/D/N/M, delayed recall, demand or repeat behaviour. Treat not-seen, partial, uncertain and different-result answers separately. No new personal/financial data collection. Technical preparation does not publish the Form or resume participant distribution. Human phone rehearsal must measure journey/Form times separately and check same-browser start/resume and messaging-browser handoff; 5–8 minutes total / approximately 3 minutes Form remains an unmeasured design target. Record explicit Founder release disposition after verified fixes/instrument and rehearsal. No participant messages are authorised for agents to send.

**Verification / delivery:** Commit authority/content first, then generate/check RAP; PR required checks and distinct governance review before permanent-main merge. Rebind RAP in a separate projection-only PR. Then deliver runtime and instrument sequentially. Regression tests must use reactive ledger/balance updates and cover pending navigation, remount, reset, duplicate settlement, full withdrawal, repeated draft and invalid precision. Run full validate, production build, hermetic browser suite, distinct QA, hosted required validate/E2E and other enforced checks; inspect mobile standard USD 0→5→3 and default-route controls. Verify shipped candidate before technical closeout. Commit verified closeout authority before RAP and do separate permanent-main rebind. Keep parent validation open and distribution paused until its separate release conditions are met.

**Exclusions / rollback / stop:** No ledger/wallet schema or migration, engine/targets, FX fixture/rate policy, backend, provider, rails, live financial capability, About, narrative, dependency, CI, parent thresholds, Lane E or other lane changes. Stop only affected work for an authority conflict, need to widen these named files/semantics, publication before release, data disclosure or unapproved financial capability. Revert the scoped runtime change or retain the new unpublished Form without distributing; preserve old Forms/data and historical documents. No silent legacy-pending repair. No parent closeout, successor or standing Green delegation. **NO CROSS-LANE IMPACT**.

**EXAMPLE-DATE-YEAR-001.** Closed under §494.

### Nested Lane V: `PLAN-INTENT-READ-001` item R1 (§495)

**Status.** Nested Lane V under open `CLASS-A-VAL-002`, after the HOME-DAILY-RATE-001 closeout (§493). Activation is pending §495 effectivity. This records PR is built by Dex. The runtime PR is built by Vera on a new branch from current main `ace5743f` or a later main whose `apps/frontend` bytes match, never on the old `vera/plan-intent-001` branch. Dex reviews and merges on the Founder's go after an exact-head PASS from an OWNER, MEMBER or COLLABORATOR comment. No §6f slot. Brief of record SHA-256 `adb15e96c6919e269694e51607d329ffe9ac1ed62650f94ebfba88e7468a1030` (24635 B). Test amendment `PLAN-INTENT-READ-001-TEST-AMENDMENT-001`.

**Scope.** Own-simulation currency context only, ZMW only (R3 stands). When the reason is `reserve` ("Something unexpected") or `purchase` ("A planned purchase"), own simulation is shown, the display currency is ZMW, the rate is live, and a valid previous-visit daily rate is dated strictly earlier than today's, a shared purpose read appears as a separate line of ordinary text directly under the daily rate line. It is one sentence with no figure; "then" is the previous visit's daily rate, said in words. In the dialog, "What this means" gains a shared purpose first sentence, and when the two stored ZMW rates are exactly equal (no rounding), the paired sentence uses the approved same-rate text, keeping both dated labels. Both reasons get the same read. The read is derived from `useSimulationIntent()` at render, is not `aria-live`, and updates in place without moving focus if the choice changes from another tab while the dialog is open. Other surfaces stay unchanged (8 Nov R1 approval).

**States unchanged.** Nothing chosen, Skip, no earlier visit, an earlier visit on the same rate date, stale, frozen research, unavailable, empty, pending, non-ZMW, Daniel and Sarah render byte-identical to main. The launcher's accessible name "Currency context" and description "What if the daily rate moved?" stay unchanged, and the read is not added to `aria-describedby`. The slider and its `aria-valuetext` stay unchanged, and moving the slider never changes the read.

**Allowlist (runtime PR; recompute on current main before the first commit).** New: `lib/copy/purpose-currency-read-copy.ts`, `app/(app)/dashboard/PurposeCurrencyRead.tsx`, `__tests__/purpose-currency-read.test.tsx`, `tests-e2e/purpose-currency-read.spec.ts`. Modified runtime: `app/(app)/dashboard/page.tsx`, `app/(app)/dashboard/CurrencyInsight.tsx`. Modified tests only under `PLAN-INTENT-READ-001-TEST-AMENDMENT-001`: `__tests__/journey-quality-preservation.ts`, `__tests__/home-stability-claims.test.tsx`, `__tests__/journey-amount-preservation.ts`, `__tests__/live-rate-isolation.test.ts`. Must stay byte-identical: `PlanningReadCard.tsx`, `lib/state/**`, `lib/copy/plan-intent-copy.ts`, `lib/copy/reference-rate-copy.ts`, `lib/live-rate/**`, `app/api/live-rate/**`, `LiveRateRow.tsx`, `RateAttribution.tsx`, `RateLine.tsx`, `currency-insight.module.css`, `lib/engine/**`, deposit and withdraw, Daniel and Sarah homes, goldens. Excluded: `docs/**`, `scripts/**`, `.github/**`, manifests, lockfiles, config. All paths under `apps/frontend/` unless named. Any other path stops the work.

**Approved strings (Founder, 15 Dec 2026 9:34 PM AWST; Sue).**
- Glance, shared, rates differ: "This portion is shown at today's daily rate, compared with the daily rate at your last visit."
- Glance, shared, same rate: "This portion is shown at today's daily rate, the same daily rate as at your last visit."
- Dialog, first sentence, shared: "You chose a reason for this portion."
- Dialog, paired text, same rate: "The same {USD} shows as {CODE now} at the {earlierDate} rate and at the {date} rate, because the two daily rates are the same." Both labels stay.
- Dialog, paired text, rates differ: today's text, unchanged.
No "protected savings", "preserved purchasing power" or "cheaper than banks". No purchase currency, coverage, fit, access or availability. "Not a live rate" exactly once per surface, counted without the trailing full stop.

**TDD (§346).** The first runtime commit is the failing tests in `__tests__/purpose-currency-read.test.tsx` and `tests-e2e/purpose-currency-read.spec.ts`: the shared glance read under the daily rate line for both reasons; the dialog first sentence; the same-rate branch on exact equality; the rounding negative case where different stored rates display alike; the fences; slider isolation; and immediacy. A byte-identical guard covers every unchanged state. The verifier confirms the named tests exist, assert this brief, failed first and pass in hosted CI on the exact head.

**Gates and stops.** As §495. The PR opens as a draft and its draft state is not changed by the Implementer. No merge without an exact-head trusted verifier PASS, Wes's same-head sign-off and the Founder's go; any new commit voids them. Stop if a path leaves the allowlist, a historical pin changes outside the test amendment, an unchanged state differs from main, a stored `fx_rate` is displayed or re-derived, E2E is not executed and clean, or the head changes after PASS or sign-off. Closeout follows in a later records PR. NO CROSS-LANE IMPACT.

### Lane V — `CLASS-A-VAL-002`

**Current status:** Open parent; the §365 nested `CLASS-A-VAL-002-HOME-EXAMPLE-DASHBOARD-001` is technically closed under §366 on source closeout merge and final separate verified permanent-main RAP rebind. PLAN-INTENT-001 and VIS-SCALE-001 are delivered and close under §488/§489; JOURNEY-REVIEW-001 is closed under §481. HOME-DAILY-RATE-001 is closed under §493. PLAN-INTENT-READ-001 R1 is the nested Lane V ticket pending §495 effectivity. The §298 corrected-preflight RETAIN and closeout remain completed history. The weekend ticket is deferred with its outstanding duties intact. The original objective/question and parent controls below are retained; §285 supplies the current reversible working audience hypothesis without new scope, intake, exposure or release authority. Old cohort wording does not restart deferred research or displace the §285 disposition.

**Objective:** Create a coherent, visibly synthetic, end-to-end customer journey through Dashboard → Deposit → Withdraw → Activity plus the shared trust and navigation shell so target cross-border freelancers can understand Hedgr’s core stability proposition without inferring that real funds moved, and so the protocol-complete retest can also observe whether participants form the intended product mental model (financial-position interpretation / stability before action).

**Product question:** Can target cross-border freelancers (1) accurately understand the simulated money journey and trust boundary, and (2) naturally explain what Hedgr exists to help them achieve, sufficiently to justify consideration of a future one-market Class B feasibility cycle?

**Type / execution class:** Product validation; Class A informational / synthetic. Non-executing for customer money.

**Authority basis:** Founder approval to close/reframe `CLASS-A-VAL-001` and activate `CLASS-A-VAL-002` as its sole successor + Internal **D-037** + **§142** / **§143** + this **§7** / **§7a** naming + ADR **0024** (evidence principle only) + ADRs **0013–0015** (read-only / informational Stability Engine boundaries) + the existing synthetic transaction and withdrawal trust surfaces. Internal **D-060** / **§179** refines the parent validation objective; Internal **D-119** / **§251** closes the D-116 product-route convergence refinement plus D-117 / D-118 verification amendments as completed historical authority; Internal **D-113** / **§245** keeps `CLASS-A-VAL-002-ABOUT-001` plus verification-only D-112 / **§244** completed historical; Internal **D-109** / **§241** keeps `CLASS-A-VAL-002-HOME-SETTINGS-001` and its D-108 verification amendment completed historical. Controlled Parallelism v21 / Internal **D-076** / **§6f.21** continues unchanged.

**DRI:** Founder — @mhibajene.

**Parent control boundary:** The following retained implementation surfaces are parent constraints, not permission to reopen completed work. The live nested brief and its explicit amendments above are the exact current file/surface limit. Settings has only the separately approved scope. Notion is retired under §207; the historical staging path below is not an active closeout obligation. Accepted evaluation principles remain at §179 / §188 / §§191–193; no public category naming or scoring follows.

**Required participant outcomes:**

1. Explain what Hedgr is intended to do.
2. Distinguish informational targets from ledger balances.
3. Understand the purpose of the Stability Engine posture.
4. Follow the synthetic journey from balance through withdrawal and activity.
5. Correctly state that no real money moved.
6. Identify what action is available and what remains unavailable.
7. Express whether the proposition is useful and trustworthy enough to continue exploring.

**In scope:**

- Establish internally consistent governed synthetic balance and transaction states.
- Provide uninterrupted traversal through Dashboard, Deposit, Withdraw, and Activity.
- Align the product narrative across the authorized route slice and shared trust/navigation shell.
- Preserve and clarify the persistent simulation boundary.
- Remove contradictions that prevent valid participant interpretation.
- Create one bounded participant-validation protocol and evidence-capture method under `docs/ops/governance/mvp/`.
- Include a secondary blocked or unavailable-data scenario for trust and exception testing.
- Make only the minimum presentation and shared-component changes required to support the validation journey.

**Primary validation condition:** The primary participant journey must be a visibly synthetic end-to-end state. The existing blocked FX or deposit state may remain only as a secondary exception scenario; it must not be the sole or primary product-proposition condition.

**Explicitly excluded:**

- Live money movement; custody; provider or banking integrations; production FX; settlement or payout capability.
- Ledger mutation beyond governed synthetic fixtures; Stability Engine execution; Class B implementation.
- Broad brand redesign; general dashboard beautification; unrelated accessibility or design-system remediation.
- Expansion of Copilot functionality or customer productisation of Settings.
- Settings and Copilot in the primary participant journey unless separately authorized.
- Launch-market, provider, rail, custody, chain, or stablecoin selection; Kenya counsel send; Evidence Register acceptance; gate clearance; institutional MVP completion.

**Authorized implementation surfaces (must be narrowed to the minimum actual patch):**

- `apps/frontend/app/(app)/dashboard/**`
- `apps/frontend/app/(app)/deposit/page.tsx`
- `apps/frontend/app/(app)/withdraw/page.tsx`
- `apps/frontend/app/(app)/activity/page.tsx`
- `apps/frontend/app/(app)/layout.tsx` and `apps/frontend/app/(app)/layout.client.tsx` — shared trust/navigation shell only
- Existing ticket-relevant modules under `apps/frontend/components/`, `apps/frontend/lib/state/`, and `apps/frontend/lib/tx/` — governed synthetic state and shared trust presentation only
- `packages/ui/src/EmptyState.tsx` and package export/test surfaces only if required by the primary journey
- Ticket-relevant frontend unit and Playwright tests under `apps/frontend/__tests__/` and `apps/frontend/tests-e2e/`
- One participant protocol / evidence-capture artifact under `docs/ops/governance/mvp/`
- `docs/ops/HEDGR_STATUS.md` and `docs/ops/NOTION_GOVERNANCE_STAGING.md` for closeout reconciliation only

`apps/frontend/lib/engine/**` is outside the default implementation surface. Any required engine-facing presentation change must stop for explicit scope confirmation and follow the engine-governance read order before editing.

**Acceptance criteria:**

- The authorized synthetic journey is traversable end to end with no unavoidable blocked loop in the primary condition.
- Balances, transaction states, and Activity records are internally consistent.
- The simulation boundary remains persistent and unambiguous.
- Informational allocations cannot reasonably be interpreted as completed movement.
- Withdrawal states do not imply live settlement or payout.
- Settings and Copilot are removed from or clearly excluded from the primary validation narrative.
- Desktop and mobile preserve the core journey and required context.
- The participant protocol and evidence-capture method are documented.
- Tests cover governed synthetic states and prevent accidental live-capability implication.
- Implementation remains within Class A authority.

**Evidence required at closeout:**

- Screenshots or recordings of the complete synthetic journey.
- Test evidence for the authorized states.
- Confirmation that no execution authority or live integration was introduced.
- Participant-session script, comprehension and interpretation questions, and evidence-capture template.
- Explicit mapping from evidence collected to the future Class B feasibility decision.

**Decision unlocked:** Evidence may support Founder disposition to (1) proceed to a one-market Class B feasibility proposal, (2) use the authorized Class A presentation iteration to address one evidenced comprehension failure, (3) reframe the proposition or target cohort, or (4) pause the lane. Interface completion alone does not close this ticket.

**Stop / rollback:** Stop if work requires live financial capability, provider / banking integration, production FX, settlement / payout, engine execution, broad redesign, Settings / Copilot expansion, Evidence Register acceptance, Class B implementation, a second Lane V ticket, or scope outside the surfaces above. Rollback is a single revert or removal/disablement of the governed synthetic fixture path, with documentation evidence preserved for reconstruction. Lane N / Lane M / Lane R issues cannot override these controls.

### Lane E — `SE-REASON-001`

**Active ticket:** `SE-REASON-001` — Stability Engine Reasoning Architecture Research.

**Status:** Open Class A informational / Yellow parent; no active nested ticket. Current authoring permission is exhausted under §290. Retained parent outputs, boundaries and stop/rollback contract below do not authorise further work.

**Current nested posture (§290):** No active nested ticket. §289 is retained and closed; its output exception is consumed. §288, existing models/instruments and historical research bodies remain unchanged. Target semantic responsibilities are reconciled in the existing functional contract by §290; no further research output, model revision, executable interface, coexistence decision execution or product/runtime implementation is authorised.

**Objective:** Determine whether Hedgr can interpret whether a participant’s financial position is becoming more stable, less stable, or materially unchanged from a small, legible set of participant and environmental conditions—without predicting markets or prescribing an asset allocation.

**Research question:** What minimum set of observable conditions is sufficient for that interpretation?

**Type / execution class:** Class A informational research only. Yellow decision lane. Non-executing. No customer-money activity. No widening beyond informational concepts.

**Authority basis:** Founder disposition of 14 August 2026 to activate a bounded parallel Stability Engine research lane + Internal **D-076** / **§6f.21** + this **§7** / **§7a** naming + activation **§204** + governing frame `docs/ops/stability-engine/research/HEDGR_STABILITY_ENGINE_REASONING_RESEARCH_BRIEF.md`. ADRs **0013–0015** continue to bound the Stability Engine as read-only / informational. D-076 does not alter Lane V or Lane N.

**DRI:** Founder — @mhibajene.

**Owners:** Founder / HedgrOps.

**Intended reasoning sequence:** Participant condition → material vulnerability → required stability function → regime interaction → eligible instruments → bounded interpretation → governed action. The research must stop short of live recommendations or execution.

**Required outputs:**

1. Stability Function Model at `docs/ops/stability-engine/research/HEDGR_STABILITY_FUNCTION_MODEL.md`.
2. State Model at `docs/ops/stability-engine/research/HEDGR_STABILITY_STATE_MODEL.md`.
3. Interpretation Tests at `docs/ops/stability-engine/research/HEDGR_STABILITY_INTERPRETATION_TESTS.md`.

Each proposed variable, stability function, or regime distinction must record: what Hedgr believes; why the distinction matters; what evidence supports it; what interpretation would change; what would falsify or weaken it; and a disposition of retain, revise, remove, retest, or escalate.

**Expected disposition:** A founder-reviewable determination of whether the emerging reasoning architecture should be retained, revised, removed, retested, or escalated into formal product / architecture work. This ticket is not expected to produce a complete Stability Engine specification.

**Authorized surfaces:**

- `docs/ops/stability-engine/research/**` — governing brief, the three named parent research artifacts, the two retained D-098-named nested-retest outputs, and only the three D-142 outputs named in the completed nested brief
- `docs/ops/HEDGR_STATUS.md` — activation / closeout reconciliation only
- `AGENTS.md` — parallelism-posture reconciliation only

**Explicit exclusions:** No modification of `CLASS-A-VAL-002`; no nested refinement of the synthetic journey; no new participant-facing Stability Engine functionality; no live macro or market-data integrations; no collection of new participant financial data; no custody or customer-money activity; no automated allocation or rebalancing; no asset or provider admission; no target portfolio weights; no personalised investment instructions; no live recommendations; no production execution; no expansion into property, infrastructure, private credit, gold, or other RWAs; no legal, regulatory, provider, or liquidity claims; no Class B or Class C capability; no doctrine or ADR change by research inference; no Lane N change.

**Acceptance criteria:**

1. The three named artifacts exist as research-only documents and remain non-authoritative.
2. Stability functions are defined with conflicts identified rather than assumed jointly maximisable.
3. The state model prefers the smallest sufficient information set and rejects variables that do not change interpretation.
4. Interpretation tests explain why stability changed in bounded scenarios and do not prescribe a portfolio.
5. Lane V and Lane N remain unchanged; `NO CROSS-LANE IMPACT` is verified.
6. A founder-reviewable retain / revise / remove / retest / escalate determination is prepared. Artifact delivery does not self-approve that determination.

**Stop / rollback:** Pause and return for founder review if the research implies a material change to the Hedgr product thesis; begins affecting `CLASS-A-VAL-002` or another active product surface; requires personal or sensitive participant data; requires live external integrations; needs approval of a specific asset, provider, jurisdiction, or execution path; moves from interpretation toward personalised financial recommendation; becomes material enough to require an ADR; would widen Class A / B / C authority; or begins producing conflicting product narratives. Rollback is revert of D-076 / §204 / §6f.21 / §7 / §7a Lane E naming and removal of unaccepted Lane E outputs; restore the prior V / N concurrency. Do not modify Lane V, Lane N, or financial execution posture.

**Completion boundary:** Delivering research artifacts does not close `SE-REASON-001`, accept the model, change the product, or authorize architecture work. Internal **D-084** / **§216** retains the candidate only as non-canonical research architecture, identifies independent interpretability / inter-rater consistency as the primary remaining uncertainty, and closes only the nested evidence review. Internal **D-098** / **§230** separately activated the bounded independent retest; Internal **D-121** / **§253** now accepts only its qualifying fixed-instrument synthetic evidence and closes only that nested ticket. Internal **D-099** / **§231** remains unchanged semantic direction and is neither tested nor activated. D-142 / §274 separately activated the bounded evidence-interpretation test; D-143 / §275 retains its bounded result and closes only that nested exercise, subject to governed delivery checks. Neither retest closes the parent or authorizes translation. Convergence with Lane V, engine implementation, asset eligibility, portfolio construction, optimisation, and execution remain downstream questions requiring separate disposition and repo-native authority.

**Historical briefs:** Completed nested implementations, past support work and archived lane briefs are preserved in [the pre-Fork 1 archive](HEDGR_AUTHORITY_HISTORY_PRE_FORK_1.md). Their dated approvals do not reactivate work. Read the corresponding numbered decision records for accepted institutional meaning; current §7 / §7a and repo precedence govern execution.

---


### Operative controls and non-activating direction

- **RESEARCH-RELEASE-001 closeout (§437):** §434 gate-4 outcome is effective and Founder-confirmed invitations are recorded by checksum. Close only the release ticket on its source/rebind/fetched-main RAP gates. §410 D3/D4/D7 limits the release effect to the named route and authorised pool; SME held and both parents open. §409 limits remain; no runtime or nested successor follows. Earlier §413 gate-step wording is retained in its numbered history.

- **Vera advisory instance (§405):** Persistent instance of the existing §9.2 Verifier role; Dex uses HANDOFF per request only. No formal publishing permission; formal verification and `hedgr/verifier` unchanged. Research priority, retained exclusions/stops/rollback apply; procedural separation only, E1 OPEN, neither Mode M nor Mode X established.
- **Live protection gate (§392):** Immediately before every `gh pr merge --auto` (including recovery re-arming), GET live main protection; abort if absent or if required contexts, strict/admin enforcement, linear-history or conversation-resolution protections differ from the restored posture. No setting repair is implied; stop for separately authorised action.
- **Home stability claims closeout (§395):** Runtime permission is consumed. Complete only this source closeout / separate independently verified permanent-main RAP rebind (§364) / fetched-main RAP gates. Retained §394 and the completed §7a brief supply no further runtime permission. No research-page work, done record, release or nested successor is activated or pre-staged.

- **Concurrency:** Controlled Parallelism v22 / §6f.22 retains V/E authority from D-076; G is deferred under §285. No lane may widen another lane. Fork 1 is the separately named finite governance refactor, not a new product/research ticket, occupancy or standing lane.
- **Execution / financial posture:** Stability Engine read-only/informational; Class A synthetic/informational only. Class B convergence gate unsatisfied; no Class C, customer-money, custody, rail, conversion, settlement, provider or country activation. Kenya counsel **DEFER**. Green delegation **REVOKED / no active envelope** (§6g / ADR 0025). Classification is not activation.
- **Participant release:** RESEARCH-RELEASE-001 §437 records Founder-confirmed invitations under §410 D3/D4/D7 for the named research route and authorised pool only. The separately versioned Digital Feedback v1 pulse retains its existing Founder circulation disposition. The published Form and existing draft #550 remain the same instrument; preserve moderated v2.1 and historical Forms/data. Founder-owned invitations and raw-response custody remain mandatory. The Founder reports successful WhatsApp messaging-browser handoff; the supplied screenshot verifies Form opening from WhatsApp, while return-journey state is not visible. Submitted confirmation remains untested by the Repo Steward; do not claim it as verified or substitute design targets. Signed-out access to W01 was verified without submission. Outside the bounded §437 release, the moderated parent study and any other participant distribution remain paused. SME remains held and both parents remain open. Responses to this directional pulse do not establish comprehension, demand or parent acceptance by themselves.
- **Frozen/public surfaces:** About is frozen/published. Canonical Story v1.0, Customer One-Pager v2.0, superseded frozen v1.0, Narrative Style Guide v1.0 and accepted NARRATIVE-005 remain protected. One-Pager v2.0 is unpublished; no public naming, website/product/marketing distribution or exposure change follows.
- **Environment / RAP controls:** AGENTS §6 retains CI-safe flags (mock auth, stub FX, manual/UNKNOWN market, local API, STUB_MODE=true, OPENAI_MODE=stub); hermetic CI and rollback stay mandatory. RAP remains read-only/non-authoritative with execution, mutation, ticket activation and sequencing permissions false. Source-first recording and separate permanent-main rebind remain mandatory; Fork 2 cadence/binding changes are inactive.
- **Operating / strategic direction:** D-146 / §278 retains Protected Pace with Continuous Evidence; ordinary uncertainty is not a universal delivery gate. §285 working audience, §286 partial-capital frame and §290 target semantic responsibilities remain bounded adopted direction, without new tickets, release rights, executable contracts, model acceptance, public claims or additional MVP gates. D-060 / §179, D-065 / §188 and D-067–D-069 / §§191–193 retain the parent validation/evaluation principles; D-081 / §213 retains review-process controls.
- **Stop / rollback:** Exact §7a active-brief and parent controls remain binding. Stop for out-of-scope work, missing or conflicting current authority, changed money/trust/data/release conditions or required material decisions; do not infer continuation. Each lane keeps independent rollback. No Fork 3 finite envelope or standing amendment permission exists.
- **Bridge / completed support:** Legacy current-status is retired (D-082 / §214), archive-only; authority routes remain RAP-only, with no Phase 2. Completed research, narrative, mobile readiness, adapter and hygiene work confer no current execution permission.


## 8. Repo implementation posture and conventions

Current repo posture:

- trust-first
- policy-aware
- doctrine-constrained
- hermetic in CI and E2E
- reversible by default

Important repo constraints:

- Doppler is the canonical secrets source
- do not introduce new long-lived `.env` workflows as source of truth
- no live external provider dependencies in CI or E2E
- tests should move with behavior changes
- trust, disclosure, and policy consistency are part of the implementation contract

Relevant frontend repo context already established:

- `apps/frontend/lib/engine/` is the correct engine domain location
- the `types.ts` pattern already exists in repo-native domain folders
- barrels are selective, not mandatory
- named exports are acceptable and currently aligned
- no evidence currently requires a new `engine/index.ts` barrel
- engine-local utilities may be added where they preserve boundary clarity and keep UI consumers thin

Also inspect and follow:

- existing conventions across `apps/frontend`
- shared type, export, and barrel conventions
- tsconfig alias rules
- lint, formatting, and test conventions

Do not proceed in a way that conflicts with `AGENTS.md`.

---

## 9. Architectural boundaries for current work


Current phase may include:

- canonical frontend engine state contract
- deterministic engine mock state provider
- posture communication UI
- allocation target visualization
- local posture simulation for frontend validation
- canonical explanatory notice copy
- repo-native trust-surface tests for shipped behavior
- narrow documentation reconciliation directly required by shipped changes

Current phase must not include:

- balances as engine truth
- ledger duplication
- transaction mutation
- rebalance execution
- DeFi routing
- live backend engine coupling
- live posture signals
- execution-intent contracts
- market-policy availability logic inside posture state
- policy-engine merging
- directive Copilot behavior
- APY-led framing
- generalized runtime control planes
- ledger mutation from engine outputs

Core implementation rule:

Every current ticket must strengthen one of these only:

1. engine representation
2. trust expression of engine posture
3. safe local simulation for UI validation
4. regression resistance for already-shipped trust surfaces

Reject or challenge any implementation that introduces:

- execution semantics
- accounting semantics
- policy coupling inside posture objects
- hype semantics
- hidden risk
- simulation as runtime authority

### Transition Readiness planning lens — operational trust and read-only stickiness

**Naming note:** This subsection is the **Transition Readiness** (§2) planning lens for **read-only** stickiness and operational-trust surfaces. It is **not** a commitment to a numbered “Phase 3” build phase and **not** authorization to widen the engine boundary or sequence execution work.

The following planning direction may include **read-only stickiness surfaces** only where they strengthen operational trust without widening the engine boundary.

Allowed planning direction inside this lens:

- make the dashboard a clearer recurring stability review surface
- strengthen habit loops through calm, informational status and review cues
- add lightweight progress or review framing that helps users understand whether stability is improving, drifting, or holding
- reinforce Hedgr as a financial control system through visibility, not automation authority
- improve daily or weekly user return incentives without implying execution, rebalancing, or ledger mutation

Examples that may fit this lens if scoped narrowly and kept read-only:

- a compact stability snapshot summary on the dashboard
- informational progress framing such as stable / improving / drifting
- a read-only review prompt or status cadence surface
- explanatory activity or review history that describes what the system is signaling, not what funds have executed

Read-only stickiness work under this lens must not introduce:

- autonomous rebalancing semantics
- executed movement language
- balance partitioning as engine truth
- growth-first or APY-led engagement mechanics
- streaks, gamification, or reward framing that weakens trust posture
- live backend coupling, runtime policy expansion, or hidden execution authority

Planning principle:

**Stickiness in the current phase must come from clarity, review habit, and trust reinforcement — not from automation theater or engagement gimmicks.**

---

## 10. Deferred architecture guidance

The next architecture layer is not yet in active implementation scope.

Do not treat completion of simulation, trust-surface hardening, or allocation-band rendering as permission to introduce:

- backend engine computation
- live posture signals
- execution-intent contracts
- policy-engine merging
- ledger mutation from engine outputs

Any future ADR or architecture track for backend coupling, live coupling, execution intent, or policy-engine convergence must remain deferred governance work until the read-only frontend boundary is fully validated and explicitly expanded by doctrine.

Hand-off principle:

Finish the boundary. Prove the boundary. Document the boundary. Do not widen it casually.

If a future task creates doctrinal ambiguity, pause and surface the ambiguity before coding.

---

## 179. Founder acceptance — Internal D-060 narrative convergence / category validation disposition

**Decision:** Internal **D-060** — Narrative Convergence and Category Validation

**Date:** 2026-08-02

**Status:** **Accepted** — Founder disposition recorded under open `CLASS-A-VAL-002`. Exact live disposition text lives in **§7a**.

**Decision Log:** Internal **D-060**. Visibility: **Internal** — not auto-exported as a public ADR.

**Decision type:** Product / Narrative / Validation

**Strategic horizon:** Short-term (MVP evidence generation)

**Founder clarification:** D-060 refines the parent validation objective toward dual-layer evidence (journey comprehension + category / product-identity formation). It does not close the parent, claim comprehension, adopt public category naming, authorize Class B / Class C, or by itself authorize UI work. Separate Founder activation Internal **D-061** / **§180** supplied nested `HEDGR-UI-006`, now completed under **§181** ahead of dual-layer retest.

**Authority basis:** Founder acceptance of the narrative-convergence interpretation + this **§179** recording + parent `CLASS-A-VAL-002` authority + completed nested `HEDGR-UI-005` / **D-059** / **§177**–**§178** + ADRs **0013–0015** + ADR **0024** (evidence principle only).

**Working category hypotheses (test-only):** Financial Stability Companion; functional role — helping users understand financial-position / stability before acting. Not approved public naming.

**Parent-ticket posture:** `CLASS-A-VAL-002` remains active, singular, and open. Nested `HEDGR-UI-006` is complete under **D-061** / **§180**–**§181**; protocol-complete dual-layer participant retesting is next.

**Parallelism posture:** Unchanged. No active **§6f** pass. D-060 creates no lane or concurrency.

**Notion staging posture:** Mirror D-060 as Accepted parent disposition; nested UI activation and closeout recorded separately under D-061 / **§180**–**§181**.

## 188. Founder acceptance — Internal D-065 Institutional Coherence product-evaluation principle

**Decision:** Internal **D-065** — Institutional Coherence

**Date:** 2026-08-03

**Status:** **Accepted** — Founder disposition recorded under open `CLASS-A-VAL-002`. Exact live disposition text lives in **§7a**.

**Decision Log:** Internal **D-065**. Visibility: **Internal** — not auto-exported as a public ADR. The attached proposal's suggested **D-064** identity was already occupied by the completed `CLASS-A-VAL-002-CA-003` record (**§186**–**§187**), so the next unused repo-native identity is used without changing the accepted disposition's meaning.

**Decision type:** Product Doctrine / Validation / Narrative Convergence

**Strategic horizon:** Short-term (MVP evidence generation) with durable internal evaluation posture

**Execution class / lane:** Class A informational / simulated only; Green reversible product-learning classification inside singular Lane V. No new lane or concurrency. No implementation authority created.

**Founder clarification:** Institutional Coherence is adopted as an internal product-governance principle. It supplements — and does not replace — constitutional correctness, cognitive simplicity, trust, product identity, and category convergence. It does not alter the Constitutional Charter; modify execution authority; change Stability Engine behaviour; widen customer-money / custody / settlement / conversion / rails / automation authority; close `CLASS-A-VAL-002`; authorize Class B or Class C; create standing redesign authority; or authorize any product change by itself. The completed `CLASS-A-VAL-002-CA-003` / **D-064** Stability Guidance semantic-order pass illustrates the principle; this disposition records the principle, not a further UI pass.

**Authority basis:** Founder ACCEPT of the Institutional Coherence disposition + this **§188** recording + parent `CLASS-A-VAL-002` authority + Internal **D-060** / **§179** + completed nested passes through `CLASS-A-VAL-002-CA-003` / **D-064** / **§186**–**§187** + ADRs **0013–0015** + ADR **0024** (evidence principle only).

**Definition recorded:** Institutional coherence is the degree to which Hedgr reveals its interpretation, priorities, supporting evidence, and constitutional boundaries in the same sequence that users naturally develop trust.

**Evaluation posture recorded:** Prefer Interpretation → Priorities → Representation → Detailed explanation. Future proposals should be reviewed for purpose understanding, institutional reasoning, supporting evidence, constitutional boundaries, and retained agency. Concepts must justify accuracy, simplicity, and position within trust formation.

**Parent-ticket posture:** `CLASS-A-VAL-002` remains active, singular, and open. Protocol-complete dual-layer participant retesting remains immediately next on the `CLASS-A-VAL-002-CA-003` build, with additional Institutional Coherence observation under the participant protocol. No further UI pass by inference. Final product disposition under the parent remains Founder decision following participant evidence.

**Parallelism posture:** Unchanged. No active **§6f** pass. D-065 creates no lane or concurrency. Lanes A / B / C / M / N / R remain idle.

**Notion staging posture:** Mirror D-065 as Accepted parent evaluation-principle disposition; parent still open; no nested refinement active; protocol-complete dual-layer participant retesting immediately next; no implementation authority; `NO CROSS-LANE IMPACT`.

**Rollback:** Documentation-only. Revert this **§188** recording, the **§7a** D-065 live text, and matching staging / protocol observation wording in one bounded docs commit while preserving `CLASS-A-VAL-002`, D-060, D-064 / CA-003 evidence, and retest posture.

## 191. Founder acceptance — Internal D-067 Progressive Institutional Reasoning product-architecture principle

**Decision:** Internal **D-067** — Progressive Institutional Reasoning

**Date:** 2026-08-05

**Status:** **Accepted** — Founder disposition recorded as durable institutional product learning under open `CLASS-A-VAL-002`. Exact live disposition text lives in **§7a**.

**Decision Log:** Internal **D-067**. Visibility: **Internal** — not auto-exported as a public ADR.

**Approved repo-native corrections:** The accepted relationship is to Institutional Coherence under Internal **D-065** / **§188**, not D-064. The current governed activity is protocol-complete dual-layer participant validation on the verified `CLASS-A-VAL-002-GF-001` build because the bounded pass is already completed under Internal **D-066** / **§189**–**§190**.

**Decision type:** Product Architecture / Validation / Institutional Learning

**Strategic horizon:** Durable internal product-evaluation posture, applied immediately to the open parent validation cycle

**Execution class / lane:** Class A informational / simulated only; Green institutional product-convergence classification inside singular Lane V. No new lane, concurrency, implementation authority, or execution scope.

**Authority effect:** Records enduring architecture principles for evaluation. It does not modify constitutional doctrine; authorize additional UI, copy, product, architecture, engine, backend, or financial work; reopen GF-001; activate a nested ticket; or widen the open parent's execution boundary. Repository activation remains required for any later implementation.

**Institutional learning recorded:** Graduated fidelity should progressively reveal understanding rather than merely more information; each layer should answer the next natural human question; purpose should precede representation; institutional reasoning should precede institutional machinery; and trust should compound through progressively understandable reasoning. Later layers should make earlier layers more meaningful rather than only more complete.

**Relationship to Institutional Coherence:** D-065 / **§188** defines the objective of revealing institutional reasoning in the order people naturally develop trust. D-067 records Progressive Institutional Reasoning as the evaluation approach for reaching that objective. These remain product-architecture principles, not doctrine or implementation instructions.

**Evaluation framework:** Review future proposals against constitutional correctness, cognitive simplicity, Institutional Coherence, Progressive Institutional Reasoning, and user agency. Evaluate whether each layer increases comprehension through Situation → Interpretation → Priorities → Representation → Verification, rather than whether it merely contains sufficient explanation or mirrors implementation structure.

**Validation implication:** Protocol-complete participant research should observe whether understanding compounds naturally through the participant's own questions: what Hedgr helps them understand; why it matters; which priorities shape the interpretation; how those priorities are represented; what the representation means; and what remains their decision. Do not teach internal terminology or the five-stage sequence; do not create an automatic score, product-success claim, or implementation disposition from the observation.

**Boundaries:** Progressive understanding must preserve constitutional truth, explicit disclosure, material-risk visibility, simulation, no-real-money / no-movement / no-holdings / no-execution / no-instruction boundaries, and participant agency. D-067 does not change target values or semantics, Stability Engine outputs or behaviour, balances, financial state, Deposit, Withdraw, Activity, arithmetic, backend, Dashboard architecture, navigation, visual design system, product category, custody, provider, rail, payout, conversion, settlement, advice, recommendation, portfolio construction, automation, Class B / Class C, Evidence Register, gate, MVP, or publication posture.

**Parent-ticket posture:** `CLASS-A-VAL-002` remains active, singular, and open. No nested refinement is active. Proceed to protocol-complete dual-layer participant validation on the verified GF-001 build → governed evidence synthesis → Founder disposition. No further UI or product refinement may be inferred from D-067.

**Parallelism posture:** Unchanged. No active **§6f** pass. Lane V remains singular through open `CLASS-A-VAL-002`; Lanes A / B / C / M / N / R remain idle. D-067 creates no lane or standing concurrency. `NO CROSS-LANE IMPACT`.

**Notion staging posture:** Mirror D-067 as Accepted internal product-architecture learning; correct the relationship to D-065 / **§188**; record GF-001 as completed under D-066 / **§189**–**§190**; parent still open; no active nested refinement; protocol-complete dual-layer participant validation immediately next; no implementation authority; `NO CROSS-LANE IMPACT`.

**Rollback:** Documentation-only. Revert this **§191** recording, the matching **§7** / **§7a** text, participant-protocol observation wording, AGENTS posture note, and Notion staging mirror in one bounded docs revert while preserving D-060, D-065, D-066, completed GF-001 implementation / evidence, and the open-parent retest posture.

## 192. Founder acceptance — Internal D-068 Orientation Before Explanation product-architecture principle

**Decision:** Internal **D-068** — Orientation Before Explanation

**Date:** 2026-08-05

**Status:** **Accepted** — Founder disposition recorded as durable institutional product learning under open `CLASS-A-VAL-002`. Exact live disposition text lives in **§7a**.

**Decision Log:** Internal **D-068**. Visibility: **Internal** — not auto-exported as a public ADR.

**Approved repo-native corrections:** “Financial Stability Companion” is retained only as an internal behavioural frame and existing test-only category hypothesis; D-068 does not adopt settled or public naming. “Safe to continue” or “nothing urgent requires your attention” applies only where supported by observable interpretation; otherwise Layer 1 must orient the participant to uncertainty or required attention.

**Decision type:** Product Architecture / Institutional Learning / Experience Philosophy

**Strategic horizon:** Durable internal product-evaluation posture, applied immediately to the open parent validation cycle

**Execution class / lane:** Class A informational / simulated only; Green institutional product-convergence classification inside singular Lane V. No new lane, concurrency, implementation authority, or execution scope.

**Authority effect:** Records an enduring architecture principle for evaluation. It does not modify constitutional doctrine; create a product requirement; authorize UI, copy, product, architecture, engine, backend, or financial work; reopen GF-001; activate a nested ticket; adopt public category naming; or widen the open parent's execution boundary. Repository activation remains required for any later implementation.

**Institutional learning recorded:** Orientation precedes explanation. The first interaction should reduce uncertainty before increasing knowledge; trust can begin before full understanding and deepen through progressively understandable reasoning; Layer 1 establishes enough grounded orientation to continue rather than complete comprehension; evidence-grounded reassurance precedes deeper institutional reasoning; and explanation should feel invited rather than imposed.

**Behavioural definition:** Hedgr as a Financial Stability Companion means calm orientation, progressive understanding, institutional reasoning, and preserved agency. It does not mean conversational AI, artificial personality, emotional coaching, manipulation, or a public category claim. The Stability Engine performs institutional reasoning; Hedgr is the interface through which participants can experience that reasoning progressively.

**Relationship to existing principles:** Constitutional correctness preserves truth. Institutional Coherence asks whether reasoning unfolds naturally. Graduated Fidelity deepens understanding progressively. Progressive Institutional Reasoning answers each next natural question. Orientation Before Explanation establishes grounded readiness before deeper reasoning begins. D-068 records the behavioural foundation beneath those product-architecture principles without amending doctrine.

**Evaluation framework:** Future Layer 1 reviews should ask whether a participant can understand where they are, whether the observable state requires attention, and whether they feel ready and capable of understanding progressively. The desired orientation is “I understand enough to continue,” not “I now understand Hedgr.” Calmness, support, and readiness are qualitative observations, not promises or success thresholds.

**Validation implication:** Protocol-complete participant research should observe initial orientation before explanation: whether uncertainty reduces, the participant accurately identifies any attention requirement, grounded readiness precedes deeper reasoning, and explanation feels invited. Do not teach internal terminology, show the test-only category label before unaided elicitation, promise safety, create an automatic score, or infer implementation authority from the observation.

**Boundaries:** Orientation must preserve constitutional truth, explicit disclosure, material-risk visibility, simulation, no-real-money / no-movement / no-holdings / no-execution / no-instruction boundaries, and participant agency. D-068 does not authorize unsupported reassurance, false confidence, artificial friendliness, persuasive behavioural design, target-value or target-semantic change, Stability Engine change, balances or financial-state change, Dashboard redesign, navigation or visual-system change, customer money, custody, provider, rail, payout, conversion, settlement, advice, recommendation, portfolio construction, automation, Class B / Class C, Evidence Register, gate, MVP, publication, or public category adoption.

**Parent-ticket posture:** `CLASS-A-VAL-002` remains active, singular, and open. No nested refinement is active. Proceed to protocol-complete dual-layer participant validation on the verified GF-001 build → governed evidence synthesis → Founder disposition. No further UI or product refinement may be inferred from D-068.

**Parallelism posture:** Unchanged. No active **§6f** pass. Lane V remains singular through open `CLASS-A-VAL-002`; Lanes A / B / C / M / N / R remain idle. D-068 creates no lane or standing concurrency. `NO CROSS-LANE IMPACT`.

**Notion staging posture:** Mirror D-068 as Accepted internal product-architecture learning with both approved repo-native corrections; preserve D-065 / **§188**, D-067 / **§191**, completed GF-001 under D-066 / **§189**–**§190**, the open parent, no active nested refinement, and protocol-complete dual-layer participant validation immediately next; `NO CROSS-LANE IMPACT`.

**Rollback:** Documentation-only. Revert this **§192** recording, the matching **§2** / **§7** / **§7a** text, participant-protocol observation wording, AGENTS posture note, and Notion staging mirror in one bounded docs revert while preserving D-060, D-065, D-066, D-067, completed GF-001 implementation / evidence, and the open-parent retest posture.

## 193. Founder acceptance — Internal D-069 Cognitive Stewardship institutional product learning

**Decision:** Internal **D-069** — Cognitive Stewardship

**Date:** 2026-08-05

**Status:** **Accepted** — Founder disposition recorded as enduring institutional product learning under open `CLASS-A-VAL-002`. Exact live disposition text lives in **§7a**.

**Decision Log:** Internal **D-069**. Visibility: **Internal** — not auto-exported as a public ADR.

**Decision type:** Institutional Product Learning / Product Architecture

**Strategic horizon:** Enduring internal institutional learning, applied immediately to evaluation and validation synthesis while remaining implementation-independent

**Execution class / lane:** Class A informational / simulated only; Green institutional product-convergence classification inside singular Lane V. No new lane, concurrency, doctrine, implementation authority, or execution scope.

**Authority effect:** Preserves institutional reasoning so future reviews do not need to rediscover the same behavioural architecture. It does not modify constitutional doctrine; create product specifications or requirements; authorize UI, copy, product, architecture, engine, backend, or financial work; reopen GF-001; activate a nested ticket; adopt public category naming; or widen the open parent's execution boundary. Repository activation remains required for any later implementation.

**Institutional learning recorded:** Institutional Warmth describes how the institution feels; Cognitive Stewardship describes what the institution is doing. Hedgr should progressively carry the work of interpretation while progressively returning judgement to the participant. The institution should reduce unnecessary cognitive effort without removing agency.

**Accepted learnings:** Graduated Fidelity should progressively reveal understanding rather than more information; each layer should answer the next natural question; purpose should precede representation; institutional reasoning should precede institutional machinery; trust compounds through progressively understandable reasoning rather than disclosure volume; the institution carries the first cognitive step while the participant retains the decision; and uncertainty should reduce before understanding increases.

**Behavioural identity:** Institution observes → Institution interprets → Institution explains → Participant understands → Participant decides. This is distinct from Institution presents → Participant interprets → Participant understands → Participant decides. Interpretation belongs to Hedgr; judgement belongs to the participant; neither responsibility should migrate to the other.

**Architecture relationship:** Constitutional correctness preserves truth. Institutional Coherence reveals reasoning in the order trust naturally forms. Graduated Fidelity reveals understanding progressively. Progressive Institutional Reasoning answers the next natural question. Orientation Before Explanation reduces uncertainty before deeper reasoning. Cognitive Stewardship makes the institution carry interpretation while the participant retains judgement. D-069 records these as one coherent internal philosophy without amending doctrine.

**Financial Stability Companion boundary:** The internal behavioural frame describes an institution carrying difficult financial interpretation so the participant can retain ownership of judgement. It does not mean conversational AI, personality, coaching, emotional design, persuasion, settled naming, or public naming. The phrase remains unshown during unaided participant-category elicitation.

**Evaluation framework:** Future product-architecture, UX, interaction-design, copy, validation-synthesis, and convergence reviews should ask who is carrying the cognitive work; whether uncertainty reduces before understanding expands; whether participant judgement remains intact; and whether understanding feels accompanied rather than assigned.

**Validation implication:** Protocol-complete participant research should qualitatively observe whether Hedgr performs the first reasonable interpretive step, reduces unnecessary cognitive effort across progressive layers, distinguishes institutional interpretation from participant judgement, and preserves decision ownership. Do not teach internal terminology, reveal the test-only category label before unaided elicitation, create an automatic score, infer comprehension or trust, or infer implementation authority.

**Boundaries:** Cognitive Stewardship must preserve constitutional truth, explicit disclosure, material-risk and uncertainty visibility, evidence-grounded reassurance, simulation, no-real-money / no-movement / no-holdings / no-execution / no-instruction boundaries, and participant agency. D-069 does not authorize disclosure removal, hidden uncertainty, implied certainty, artificial warmth, emotional manipulation, persuasion, target-value or target-semantic change, Stability Engine change, balances or financial-state change, Dashboard redesign, navigation or visual-system change, customer money, custody, provider, rail, payout, conversion, settlement, advice, recommendation, portfolio construction, automation, Class B / Class C, Evidence Register, gate, MVP, publication, or public category adoption.

**Parent-ticket posture:** `CLASS-A-VAL-002` remains active, singular, and open. No nested refinement is active. Proceed to protocol-complete dual-layer participant validation on the verified GF-001 build → governed evidence synthesis → Founder disposition. No further UI or product refinement may be inferred from D-069.

**Parallelism posture:** Unchanged. No active **§6f** pass. Lane V remains singular through open `CLASS-A-VAL-002`; Lanes A / B / C / M / N / R remain idle. D-069 creates no lane or standing concurrency. `NO CROSS-LANE IMPACT`.

**Notion staging posture:** Mirror D-069 as Accepted enduring institutional product learning; preserve D-065 / **§188**, completed GF-001 under D-066 / **§189**–**§190**, D-067 / **§191**, D-068 / **§192**, the open parent, no active nested refinement, and protocol-complete dual-layer participant validation immediately next; `NO CROSS-LANE IMPACT`.

**Rollback:** Documentation-only. Revert this **§193** recording, the matching **§2** / **§7** / **§7a** text, participant-protocol observation wording, AGENTS posture note, and Notion staging mirror in one bounded docs revert while preserving D-060, D-065, D-066, D-067, D-068, completed GF-001 implementation / evidence, and the open-parent retest posture.

## 204. Founder disposition + activation — SE-REASON-001 Stability Engine Reasoning Research Lane

**Date:** 2026-08-14

**Status:** **ACTIVE** — Founder-approved concurrent Lane E research ticket

**Decision ID:** Internal **D-076**

**Decision type:** Stability Engine Research / Class A Informational / Yellow bounded-research uncertainty

**Founder direction:** Approve a bounded parallel Stability Engine research lane while currently authorised product-validation work continues unchanged. Research only; no widening of financial execution authority. No modification to the current synthetic validation journey.

**Recorded disposition:** Activate Controlled Parallelism v21 with Lane V `CLASS-A-VAL-002` (unchanged), Lane N `NARRATIVE-007` (unchanged), and Lane E `SE-REASON-001`. Adopt the Founder disposition of 14 August 2026 as the governing research contract. Authorise three research artifacts only: Stability Function Model, State Model, and Interpretation Tests.

**Authority basis:** Founder disposition above + §6e / D-026 lane model + §6f.21 / D-076 + explicit §7 / §7a naming + governing brief `docs/ops/stability-engine/research/HEDGR_STABILITY_ENGINE_REASONING_RESEARCH_BRIEF.md` + ADRs **0013–0015** (read-only / informational Stability Engine boundaries) + current Lane V and Lane N authority.

**Lane V preservation:** `CLASS-A-VAL-002` remains active and unchanged. Participant distribution, evidence collection, governed synthesis, and Founder disposition remain its governed path. No nested Lane V ticket is activated. The research must mature underneath, not inside, the current synthetic journey. No research finding automatically triggers a product refinement.

**Lane N preservation:** `NARRATIVE-007` remains active and unchanged under D-074 / D-075. Frozen narrative sources, the D-075 candidate vNext path, and publication posture are unaffected.

**Lane E outputs:**

- `docs/ops/stability-engine/research/HEDGR_STABILITY_ENGINE_REASONING_RESEARCH_BRIEF.md` (governing frame; created at activation)
- `docs/ops/stability-engine/research/HEDGR_STABILITY_FUNCTION_MODEL.md` (authorized; not yet created)
- `docs/ops/stability-engine/research/HEDGR_STABILITY_STATE_MODEL.md` (authorized; not yet created)
- `docs/ops/stability-engine/research/HEDGR_STABILITY_INTERPRETATION_TESTS.md` (authorized; not yet created)

**Research question preserved:** What minimum set of observable conditions is sufficient for Hedgr to determine whether a participant’s financial position is becoming more stable, less stable, or materially unchanged—without pretending to predict markets or prematurely prescribing an asset allocation?

**Non-authorisation:** This activation does not modify `CLASS-A-VAL-002`; refine the synthetic journey; add participant-facing engine functionality; integrate live macro or market data; collect new participant financial data; authorize custody or customer-money activity; automate allocation; admit assets or providers; set target weights; issue personalised investment instructions or live recommendations; execute in production; expand into property, infrastructure, private credit, gold, or other RWAs; make legal, regulatory, provider, or liquidity claims; change doctrine or accepted ADR meaning; accept Evidence Register items; or authorize Class B / Class C. Yellow classification does not authorize external commitments or live financial integrations. Green Lane does not apply.

**Parallelism posture:** Controlled Parallelism v21 / D-076 is active and names Lane V `CLASS-A-VAL-002`, Lane N `NARRATIVE-007`, and Lane E `SE-REASON-001`. D-074 is completed historical two-lane concurrency. Lanes A / B / C / M / R remain idle. `NO CROSS-LANE IMPACT`.

**Review and closeout:** Delivering research artifacts does not self-approve or close the lane. Founder / HedgrOps disposition is required. The expected outcome is retain, revise, remove, retest, or escalate. Asset eligibility, portfolio construction, optimisation, and execution remain downstream questions.

**Notion staging posture:** Retired. Internal **D-078** / **§207** removes Notion as an operating or closeout surface. Do not reconcile or republish `docs/ops/NOTION_GOVERNANCE_STAGING.md`.

**Rollback:** Revert D-076 / this §204 / §6f.21 / §7 / §7a Lane E activation, remove unaccepted Lane E research outputs, reconcile `AGENTS.md`, and restore Controlled Parallelism v20 / D-074 as the active two-lane V / N pass. Do not modify Lane V, Lane N, frozen narrative sources, or financial execution posture during rollback.

---

## 207. Founder activation + closeout — GOV-NOTION-RETIRE-001 Notion retirement from the Hedgr operating system

**Ticket:** `GOV-NOTION-RETIRE-001` — Retire Notion from the Hedgr operating system

**Date:** 2026-08-17

**Status:** `GOV-NOTION-RETIRE-001` **ACTIVATED, EXECUTED, AND COMPLETED** in one documentation-only pass. Controlled Parallelism v21 / Internal **D-076** remains the named-lane concurrency envelope. Lane V `CLASS-A-VAL-002`, Lane N `NARRATIVE-007`, and Lane E `SE-REASON-001` remain active and unchanged.

**Decision ID:** Internal **D-078**

**Decision type:** Operating-model / governance hygiene

**Visibility:** Internal — not auto-exported as a public ADR

**Founder direction:** Retire Notion as a Hedgr governance, institutional-memory, and operating-system surface. Preserve the repository as the sole canonical institutional authority. Do not migrate Notion content into the repo. Do not make Obsidian a successor institutional knowledge base.

**Authority basis:** Founder disposition of 17 August 2026 to retire Notion + this **§7** / **§7a** naming + closeout under this **§207**. Does **not** create a fourth product lane, alter D-076 concurrency, change Lane V / Lane N / Lane E product-narrative-research authority, amend accepted ADR meaning, or authorize a successor.

**Objective:** Leave Hedgr with a simpler institutional architecture in which the repository is the sole canonical institutional-memory surface, Cursor remains the primary repo operating interface, Codex and other governed agents remain bounded operators, HedgrOps remains within established authority boundaries, and Obsidian remains upstream founder cognition only.

**Type / execution class:** Documentation-only governance hygiene. Class A. Non-product. Non-executing.

**In scope / executed:**

- Recorded the Founder operating-model outcome in this file’s institutional-operating-model header and this **§207**.
- Archived `docs/ops/NOTION_GOVERNANCE_STAGING.md` in place as a retired historical mirror.
- Archived `docs/ops/reconciliation/NOTION_REPO_RECONCILIATION_REPORT_2026-06-01.md` as historical process evidence.
- Removed Notion as a live closeout, publishing, or mirror step from active operator procedures.
- Removed the staging file from active Lane N and Lane E named-file / authorized-surface lists as operating-procedure alignment only.
- Snapshotted the living governance thesis and adapted current operating-model language.
- Recorded the assessment inventory in `docs/ops/governance/HEDGR_NOTION_RETIREMENT_CLOSEOUT.md`.

**Out of scope / must not (held):**

- No change to `CLASS-A-VAL-002`, `NARRATIVE-007`, or `SE-REASON-001` product, narrative, or research objectives.
- No unfreeze of Canonical Story, Customer One-Pager v1.0, Narrative Style Guide, or accepted `NARRATIVE-005`.
- No mechanical migration of Notion workspace content into the repository.
- No creation of an Obsidian, Vault, or other parallel institutional knowledge base.
- No amendment of accepted ADR **0025** meaning; its Notion mirror / rollback wording is retained as historical decision text and is operationally superseded.
- No rewrite of historical completed-ticket records that mentioned Notion staging as a then-required closeout step.
- No Class B / Class C, custody, rail, counsel-send, RAP regeneration requirement, customer-money, `apps/`, `packages/`, `scripts/`, `.github/`, CI, tests, backend, or engine edits.

**Closeout result:**

1. No active Hedgr governance or operating process depends on Notion — **Pass**.
2. No artefact is maintained solely to satisfy a Notion downstream requirement — **Pass**.
3. Unique material institutional knowledge requiring preservation has been retained or archived — **Pass**.
4. Obsolete Notion-specific machinery has been removed or explicitly deprecated — **Pass**.
5. Active repo governance reflects the resulting operating model — **Pass**.
6. No replacement parallel authority or institutional-memory system has been created — **Pass**.

**Parallelism posture after closeout:** Unchanged named-lane concurrency. Controlled Parallelism v21 / D-076 continues to name only Lane V `CLASS-A-VAL-002`, Lane N `NARRATIVE-007`, and Lane E `SE-REASON-001`. `GOV-NOTION-RETIRE-001` is completed hygiene and supplies no independent concurrency. `NO CROSS-LANE IMPACT`.

**Surfaced decisions:** Accepted ADR **0025** Notion mirror language is not amended here. Historical completed-ticket Notion staging steps are left unchanged. The out-of-repo `hedgr-pr-posture` skill still mentions Notion staging and is outside this repository.

**Rollback:** Revert this **§207** record and the documentation/operator-procedure changes named in the closeout memo only if the recorded Founder disposition is withdrawn. Preserve Lane V, Lane N, Lane E, frozen narrative sources, and D-076 concurrency. Do not restore Notion as a live authority or closeout surface unless a later Founder decision explicitly does so.

---

## 212. Founder confirmation + closeout — NARRATIVE-007 Customer One-Pager v2.0 accept / freeze

**Ticket:** `NARRATIVE-007` — Human Narrative Lead + Customer One-Pager Fidelity Revision

**Date:** 2026-08-23

**Status:** **COMPLETED — Customer One-Pager v2.0 Accepted / Frozen; `NARRATIVE-007` closed; publication not authorised**

**Decision ID:** Internal **D-080**

**Decision type:** Narrative / Customer Fidelity / UX-Trust

**Visibility:** Internal — not auto-exported as a public ADR

**Founder direction:** ACCEPT. Confirm the HedgrOps `RETAIN / ACCEPT` recommendation recorded in **§211**. Adopt and freeze the vNext candidate as the successor customer one-pager source. Do not authorise publication.

**Recorded disposition:**

1. Founder confirms the HedgrOps recommendation of 2026-08-23.
2. `docs/strategy/customer/HEDGR_CUSTOMER_ONE_PAGER_VNEXT.md` is Accepted / Version 2.0 / Frozen and is the controlling customer narrative source. The historical `VNEXT` filename is retained and is not candidate status.
3. `docs/strategy/customer/HEDGR_CUSTOMER_ONE_PAGER.md` v1.0 is superseded / frozen historical. Its customer-facing body is unchanged.
4. `NARRATIVE-007` is closed. Lane N is idle.
5. Publication, website, product-copy, marketing, recruitment, distribution, and financial execution remain unauthorised.
6. Lane V `CLASS-A-VAL-002` and Lane E `SE-REASON-001` remain active and unchanged. `/orientation` and other product surfaces are not rewritten by this freeze. Orientation provenance that records vNext as a then-proposed translation control remains historical evidence under D-079.

**Authority basis:** Founder confirmation of ACCEPT on 2026-08-23 + HedgrOps recommendation **§211** + Internal **D-075** / **§203** requirement for a further recorded Founder disposition before adoption, freeze, canonical-source mutation, or Lane N closeout + Controlled Parallelism v21 / Internal **D-076** / **§6f.21** + this **§7** / **§7a** closeout.

**Evidence of completion:**

1. Bounded D-075 revision objectives are recorded as satisfied in the HedgrOps recommendation.
2. Customer One-Pager v2.0 freeze metadata is set (Accepted / Version 2.0 / Frozen / unpublished).
3. Customer One-Pager v1.0 is marked superseded / frozen historical without body rewrite.
4. Strategy index, `AGENTS.md`, and live **§7** / **§7a** surfaces are reconciled to Lane N idle and v2.0 controlling.
5. No Canonical Story, Narrative Style Guide, or `NARRATIVE-005` edit.
6. No product/runtime, engine, backend, Class B / Class C, or customer-money change.

**Non-claims:** Closeout does not publish externally, authorise customer acquisition, website or product copy, recruitment, market launch, financial execution, Class B / Class C, Evidence Register acceptance, or participant-comprehension / demand validation.

**Parallelism posture after closeout:** Controlled Parallelism v21 / D-076 remains the active **§6f** pass with remaining named tickets Lane V `CLASS-A-VAL-002` and Lane E `SE-REASON-001`. Lane N idle. Lanes A / B / C / M / R idle. Kenya counsel remains **DEFER**. Class B convergence gate unsatisfied.

**Watch items retained, not revision requirements:** keep “Financial Stability Operating System” as an explicitly internal broader-system term; do not strengthen the future-capability sentence into a guarantee of safety, approval, or availability.

**Lane preservation:** `NO CROSS-LANE IMPACT`.

**Rollback:** Revert this **§212** / D-080, restore vNext to proposed candidate metadata, restore v1.0 as the controlling frozen customer source, restore `NARRATIVE-007` as the active Lane N ticket under D-075 / §203, and reconcile `AGENTS.md` / **§7** / **§7a**. Do not alter Lane V, Lane E, Canonical Story, Narrative Style Guide, or financial execution posture during rollback.

---

## 213. Founder dispositions recorded — weekly-review structure, North Star reporting, MVP process-review retain, review-framework stop, and `SE-REASON-001` escalate

**Date:** 2026-08-23

**Status:** **RECORDED** — Founder-approved dispositions; repo recording only; no ticket activation

**Decision ID:** Internal **D-081**

**Decision type:** Governance / review-process / research-package routing

**Visibility:** Internal — not auto-exported as a public ADR

**Founder direction:** Record the 23 August 2026 dispositions through the existing repo-native governance path. Review evidence remains evidence, not direction. Do not invent new concurrency or sequencing authority.

**Authority basis:** Founder direction in conversation on 2026-08-23 + this repo-native recording + Controlled Parallelism v21 / Internal **D-076** / **§6f.21** + active Lane V `CLASS-A-VAL-002` and Lane E `SE-REASON-001` under **§7** / **§7a** + Internal **D-080** / **§212** Lane N closeout already recorded in this file + review artifacts `docs/ops/reviews/weekly/2026-08-21-weekly-review.md` and `docs/ops/reviews/MVP/HEDGR_MVP_PROCESS_REVIEW_GOV_A_REV_002_TO_HOPS_REVIEW_B_001.md`. D-081 does not confirm, reverse, or reopen D-080.

**Recorded dispositions:**

| Surfaced item | Founder disposition | Authority treatment |
| --- | --- | --- |
| Weekly Review structure | **REVISE** | Founder approved; future weekly reviews follow the revised standard in `docs/ops/reviews/README.md`; compression must not obscure authority, synthetic-state, execution, or trust boundaries |
| North Star verdict | **REVISE** | Founder approved; report **Governance & Trust Alignment** and **Product Convergence** as separate dimensions. For the reviewed week: Governance & Trust Alignment **STRONG**; Product Convergence **PARTIAL — participant evidence pending** |
| Current MVP Process Review | **RETAIN** | Founder approved; no execution implication. Slice reduced authority, classification, and hypothesis ambiguity; it did not materially reduce provider, legal, market, settlement, liquidity, or operational viability uncertainty. Kenya / KES / M-Pesa remains hypothesis-level. No follow-on action is authorised merely because this preparatory chain is complete |
| Review / framework proliferation | **REMOVE / STOP** | Founder-approved operating constraint. Do not create additional standing review frameworks, evaluation taxonomies, or duplicated governance criteria merely because recurring reviews expose similar considerations. Durable criteria live in existing repo-native review standards or governance surfaces. Individual weekly/process reviews focus on delta → evidence → uncertainty → disposition → decision pressure. Exception: a new framework remains appropriate only where genuinely new consequence, trust, authority, legal, security, or execution risk cannot be handled by the existing governance system |
| `SE-REASON-001` research | **ESCALATE** | Founder approved. Do not accept `RETEST` from the weekly summary alone. Artifact-level `RETEST` is not presently the institutional disposition. Next bounded decision input is evidence review of the Function Model, State Model, and Interpretation Tests. Permitted resulting disposition remains RETAIN / REVISE / REMOVE / RETEST / ESCALATE. Until that evidence is reviewed: no model acceptance; no translation into canonical product truth; no engine or UX implementation instruction; no execution-class change; no widening of Lane E into Lane V or Lane N |

**Highest-value product uncertainty (recorded, not ticket-activating):** Can a target user complete the Orientation → Stability → Insight → Safe action journey and accurately explain what Hedgr is, what is synthetic, how value is framed for stability, what risks remain, and what exit/safe action means—without crypto expertise? Participant evidence under already-active Lane V is the material evidence source for that uncertainty.

**Lane classification note:** The weekly-review structure change is Class A documentation-process refinement. Green Lane classification does not activate a ticket and does not override **§7** / **§7a**.

**What this record does:**

- records the five Founder dispositions as repo-native authority;
- revises the standing weekly-review standard and operator command for future reviews;
- overlays the Founder interpretation on the existing weekly and MVP process-review artifacts without rewriting them as new frameworks;
- routes `SE-REASON-001` away from weekly-summary `RETEST` toward underlying-artifact evidence review while leaving the ticket active.

**What this record does not do:**

- does not activate a ticket or change **§7** / **§7a** named tickets;
- does not create, widen, or pause Controlled Parallelism v21;
- does not accept, freeze, publish, or reopen narrative sources;
- does not accept the Lane E models as product or engine truth;
- does not authorise engine, UX, market, provider, legal, settlement, or financial-execution work;
- does not treat review evidence as sequencing or implementation direction.

**Lane preservation:** `NO CROSS-LANE IMPACT`. Lane V participant testing remains active on the verified ORIENT-002 build. Lane E remains research-only. Lane N remains idle under D-080.

**Rollback:** Revert this **§213** / D-081, restore the pre-D-081 weekly-review standard and operator command, remove Founder overlays from the two named review artifacts, and restore Lane E package status to pending disposition without an institutional `RETEST` or `ESCALATE` conclusion. Do not alter Lane V, D-080, frozen narrative sources, or financial execution posture during rollback.

---

## 217. Founder-approved governance retirement — GOV-GREEN-RETIRE-001 Green Lane operational envelope

**Ticket:** `GOV-GREEN-RETIRE-001` — Retire the expired Green Lane operational delegation envelope after repo-steward recon

**Date:** 2026-08-25

**Status:** **ACTIVATED, EXECUTED, AND COMPLETED** in one documentation-only governance-control pass; the Green Lane **§6g** envelope is **REVOKED — PILOT CONCLUDED**

**Decision ID:** Internal **D-085**

**Decision type:** Governance / delegation-envelope retirement / operator-control reconciliation

**Execution class:** Class A documentation-only governance control. This retirement is not Green Lane work and does not create product or execution authority.

**Visibility:** Internal — not auto-exported as a public ADR

**Founder direction:** “Carry out recon on any other expired lanes. Once validated approved to retire.”

**Authority basis:** The Founder direction above + repo-steward recon against current **§2**, **§6f**, **§6g**, **§7**, **§7a**, ADR **0025**, and `AGENTS.md` + this one-pass **§7** completed-ticket naming and **§217** closeout. This is a bounded governance-control reconciliation alongside unchanged Controlled Parallelism v21; it creates no standing third lane, no successor, and no product, research, or financial-execution authority.

**Repo-steward recon result:**

1. The Green Lane **§6g** envelope was the only live time-bounded authority record whose stated review / expiry date had passed: start **2026-07-14**, review / expiry ~**2026-08-04**, still recorded **Active** on **2026-08-25** without a repo-native renewal or retention disposition.
2. No other active lane was expired. Controlled Parallelism v21 / Internal **D-076** remains active for Lane V `CLASS-A-VAL-002` and Lane E `SE-REASON-001` and records no elapsed expiry. Prior **§6f** passes are completed or superseded historical authority.
3. The dated `CLASS-A-VAL-001` Founder Outcome Gate was already dispositioned and superseded by open successor `CLASS-A-VAL-002`; it is not a live expired lane.
4. The Bridge R1 earliest-retirement clock was already resolved by `BRIDGE-LEGACY-RETIRE-001` / Internal **D-082** / **§214**; Lane R is idle.
5. Nested `SE-REASON-001-EVID-001` is completed under Internal **D-084** / **§216**; it is not a live expired Lane E ticket.
6. No active ticket relies solely on Green Lane delegation. Lane V authority remains Founder activation / Internal **D-037** / **§7** / **§7a**; Lane E remains separately Founder-authorized Yellow research under Internal **D-076** and is not Green Lane work.

**Founder-approved disposition:**

- **RETIRE / REVOKE** the operational Green Lane **§6g** envelope effective 2026-08-25.
- **RETAIN** ADR **0025** as an accepted historical decision and deny-by-default guardrail; do not silently rewrite the pilot history.
- **RETAIN** the operator controls that Class A is not automatically Green, HedgrOps briefs are not executable tickets, and Green Lane classification does not activate work or override **§7** / **§7a**.
- **REQUIRE NEW AUTHORITY** for any future Green Lane delegation: a new Founder-authorized outcome, a new explicit timebox and **§6g** envelope, and explicit **§7** / **§7a** ticket naming. No reactivation may be inferred from this closeout.

**In scope / executed:**

- Reconciled current Green Lane posture in this file, including **§2**, **§6g**, **§7**, and active **§7a** sequencing language.
- Updated `AGENTS.md` Green Lane operator rules to record that no active envelope exists while preserving the deny-by-default controls.
- Annotated ADR **0025** and the Sprint 2 ADR index with the operational retirement while preserving the accepted historical decision.
- Reconciled the generated Repo Authority Projection only after authority-source commit, with a permanent-main provenance rebind required after squash merge.

**Explicit exclusions / held boundaries:**

- No change to Controlled Parallelism v21 / Internal **D-076**, active Lane V `CLASS-A-VAL-002`, active Lane E `SE-REASON-001`, participant testing, research artifacts, frozen narrative sources, Bridge routes, or the retired Notion archive.
- No product, runtime, engine, UX, Copilot, data, provider, market, legal, custody, rail, Class B / Class C, or customer-money change.
- No Green Lane successor, standing delegation, third active lane, additional review framework, or financial-execution widening.

**Closeout checks:**

1. **§6g** records **REVOKED — PILOT CONCLUDED** and preserves the historical dates and scope — **Pass**.
2. ADR **0025** remains accepted historical guardrail rather than an active envelope — **Pass**.
3. `AGENTS.md` records no active Green Lane envelope and preserves fail-closed operator controls — **Pass**.
4. Current active ticket IDs remain exactly `CLASS-A-VAL-002` and `SE-REASON-001`; no nested ticket is activated — **Pass**.
5. Lane V participant testing, Lane E research-only posture, Kenya counsel **DEFER**, Class B gate, and financial-execution boundaries remain unchanged — **Pass**.
6. Notion staging remains a frozen historical archive and is not reconciled — **Pass**.

**Reversibility / future treatment:** Revert this record only if the Founder direction or recon facts are recorded incorrectly. A future Green Lane delegation is not rollback: it requires a new Founder decision, new explicit timebox, new active **§6g** envelope, and separate **§7** / **§7a** naming. Stop if any reconciliation reactivates the expired envelope, changes current Lane V or Lane E authority, treats ADR **0025** as ticket activation, or widens financial-execution posture.

---

## 219. Founder product-doctrine adoption — Familiar Financial Grammar and Infrastructure Abstraction

**Date:** 2026-08-25

**Status:** **ACCEPTED** — Founder direction adopted as active product doctrine; no ticket or implementation activation

**Decision ID:** Internal **D-087**

**Decision type:** Product / UX and Trust / customer-facing meaning

**Strategic horizon:** Long-term customer relationship and product identity

**Visibility:** Internal operating doctrine — not auto-exported as a public ADR

**Problem / trigger:** Governed participant evidence showed that Hedgr's calm posture partially landed while participants still reached for crypto, trading, investment, wallet, and return-maximisation categories. The Founder clarified that this does not establish that familiar financial patterns are unsuitable; it shows that users encountered parts of Hedgr's system model before Hedgr's role in their financial life was sufficiently clear.

**Founder decision:** **ADOPT** the continuing product doctrine:

> **Users should understand what Hedgr does without needing to understand how Hedgr does it.**

> **Borrow the interaction. Own the meaning. Abstract the infrastructure.**

Hedgr is designed for ordinary financial users first. Financial stability is the durable customer outcome; preservation of value is a major entry-point benefit, not the complete customer-facing category. Familiar financial interaction patterns should be reused where their learned meaning is honest. Hedgr-specific language is reserved for differentiated meaning. Infrastructure remains progressively transparent but should not become the primary cognitive burden or customer identity.

**Canonical source:** `docs/doctrine/hedgr-familiar-financial-grammar-and-infrastructure-abstraction.md`

**Repo-native adoption executed:**

1. Added the canonical doctrine source above.
2. Added it to `docs/doctrine/HEDGR_ACTIVE_DOCTRINE_INDEX.md` as an active doctrine member.
3. Added it to `.cursorrules` immediately after the UX Constitution in the doctrine precedence chain.
4. Reconciled `AGENTS.md` and current `HEDGR_STATUS.md` statements so future trust-surface work reads the doctrine without inferring execution authority.

**Rationale:** Mobile-money and familiar financial-interface precedents show that people can use sophisticated financial capability without operating the underlying settlement or technical system. Hedgr should lead with the financial outcome, communicate through familiar and honest grammar, introduce proprietary concepts only where new meaning exists, and disclose infrastructure when it becomes material to trust, consent, regulation, or the immediate decision.

**Assumptions:**

- Ordinary financial patterns reduce avoidable cognitive work when their learned meaning matches Hedgr's meaning.
- Hedgr's customer proposition can remain stable while underlying rails change.
- Progressive disclosure can preserve both simplicity and material transparency.
- Participant comprehension remains an empirical question and must be retested under separately governed authority.

**Risks / trade-offs:**

- Familiar financial grammar can accidentally imply accounting, custody, settlement, measurement, or safety authority that Hedgr does not possess.
- Infrastructure abstraction can become concealment if material risk, control, return source, or execution information is delayed or hidden.
- A broader financial-stability proposition can become vague if value clarity is not tested.
- Proprietary language can recreate cognitive novelty if introduced before ordinary meaning is understood.

**Doctrinal tension resolved explicitly:** `.cursorrules` retains **Capital Preservation Above All**, safety over yield, liquidity first, and stability before speculation as higher-order system and risk invariants. D-087 does not weaken those controls. It distinguishes those institutional constraints from the breadth of the customer-facing category: preservation is a major benefit inside the broader durable outcome of financial stability.

**Trust / transparency boundary:** Outcome first, explanation second, infrastructure on demand. Where a person needs to know where value is held, who controls it, what risks exist, how returns arise, what execution occurred, or what Hedgr can and cannot guarantee, the information must remain accessible, timely, and truthful. Mandatory disclosure and consent cannot be hidden by progressive disclosure.

**Explicit non-authorisation:** No interface, survey, Form, ORIENT-002, active-ticket, route, frozen-narrative, public-category, engine, allocation, ledger, wallet, state, arithmetic, data, provider, asset, market, custody, rail, legal, Class B / Class C, customer-money, advice, execution, Lane V, Lane E, Lane N, or parallelism change. No acceptance of participant comprehension, category convergence, publication readiness, or MVP readiness. Mobbin and other reference research remain evidence inputs rather than authority.

**Current-ticket consequence:** None. Internal **D-086** / **§218** remains the sole active nested Lane V authority and its exact runtime, test, preservation, and exclusion scope is unchanged. `CLASS-A-VAL-002-GRAMMAR-001` may be judged against active doctrine but is not widened, rewritten, or automatically implemented by D-087. Controlled Parallelism v21 remains unchanged; `NO CROSS-LANE IMPACT`.

**Reversibility:** Supersede only through a new Founder decision and repo-governed update to the doctrine source, Active Doctrine Index, precedence chain, `HEDGR_STATUS.md`, and `AGENTS.md`. Do not weaken the doctrine through isolated product copy or interface implementation.

**Revisit / kill criteria:** Return for Founder disposition if governed evidence shows that this hierarchy repeatedly causes material category confusion, hides information required for trust or consent, weakens risk comprehension, or conflicts with higher-precedence doctrine or accepted legal and regulatory requirements.

**Strategic pillar alignment:** Security and Trust; Simplicity and UX; User-Centricity; Education and Empowerment; Stability Before Speculation.

**ADR treatment:** No public ADR exported. The decision is an internal product-meaning and positioning doctrine, and no public-export confirmation was supplied. Any future public export requires separate Founder confirmation under the Decision Governance and ADR Export Standard.

**RAP treatment:** Commit the doctrine source, Active Doctrine Index, `.cursorrules`, `HEDGR_STATUS.md`, and `AGENTS.md` as authority-bearing sources before RAP generation. After an authority-bearing squash merge, permanent `main` requires the normal provenance-only RAP rebind. Never project uncommitted doctrine as permanent-main authority.

---

## 233. Founder acceptance — clarity-first, continuity-led Hedgr monetisation direction

**Date:** 2026-08-29

**Status:** **ACCEPTED — RETAIN WITH REVISIONS** as Founder-only strategic direction and institutional constraint; no implementation, pricing, entitlement, evidence-work, or ticket authority is created

**Decision ID:** Founder Only **D-101**

**Decision type:** Product; secondary implications for GTM, UX / Trust, and Architecture

**Strategic horizon:** Medium-term — scale / optimisation phase. Immediate productisation implications are constraints and hypothesis inputs only.

**Visibility:** **Founder Only** — commercially sensitive revenue mechanics and market positioning; not eligible for automatic or public ADR export

**Problem / trigger:** Hedgr's earlier monetisation discussion was formed when Hedgr was understood primarily as a wallet. Hedgr is now a financial stability operating system whose Stability Engine is the system and interpretive centre, whose Wallet is the initial consumer surface, and whose future canonical surfaces include Hedgr Pro and Hedgr APIs. Monetisation therefore needs institution-level incentive constraints before pricing, entitlements, connected data, provider economics, or financial execution can become accidental product or Engine assumptions.

**Authority basis:** Explicit Founder approval to retain the reconciled direction in the linked Hedgr Monetization discussion + the current Founder instruction to adopt the attached institutional-recording brief + the repo-native Decision Governance and ADR Export Standard + current doctrine and accepted ADR boundaries. The discussion and attached brief are decision inputs; this section is the repo-native institutional record.

**Founder decision:** Adopt the following strategic direction:

> **Materially sufficient, honest current-state financial clarity, based on available and freshness-disclosed inputs, remains accessible without payment. Paid value begins with continuity, increased capability, and coordination. Paid may add separately authorised, additive utility or automation, but it never gates custody safety, crisis information or actions, cancellation, portability, withdrawal, or access to the user's own funds.**

Acceptance is deliberately bounded. The clarity-first monetisation principle and the invariants in this record are accepted strategic constraints. Hedgr Plus viability, feature composition, payer, price, connected-data model, execution dependency, and final revenue mix remain unvalidated hypotheses requiring separately authorised evidence and later decisions.

**Canonical-surface preservation:** Hedgr Wallet remains the canonical consumer surface. Free and Plus are a working monetisation and entitlement hypothesis within that surface, not new canonical product surfaces. Partner funding is a payer or distribution channel, not a fourth product surface. Hedgr Pro and Hedgr APIs remain the other canonical surfaces. The Stability Engine remains the shared product and governance substrate rather than a tier-specific definition of stability.

**Doctrine relationship:** D-101 does not amend or supersede the existing monetisation direction in `docs/doctrine/hedgr-mvp-project-specification.md` or `docs/doctrine/hedgr-whitepaper.md`, reprioritise MVP scope, or make Plus canonical product policy. It constrains how those potential revenue streams may be evaluated. Any doctrine reconciliation or change requires separate Founder authority and the normal repo-governed doctrine path.

**Working monetisation and entitlement hypothesis:**

1. **Hedgr Free — materially sufficient current-state clarity.** A free user must be able to complete the stability journey at a point in time — Entry → Orientation → Stability → Insight → Safe action — and understand where they stand, what deserves attention, what should be protected, what has room to grow, the material reasons and uncertainty behind the assessment, input freshness and limitations, liquidity and exit implications, applicable fees and conflicts, and an appropriate safe action including a valid do-nothing outcome. Free must retain all action and transaction receipts, material assessment provenance, disclosures, and history needed to verify current state, understand change material to the current decision, and exit responsibly.
2. **Hedgr Plus — continuity and increased capability.** Plus is a first-class consumer monetisation hypothesis for continuous oversight and assistance. It may add longer-horizon retention, longitudinal synthesis and comparison, assisted or automatic information refresh, material change detection, dynamic reprioritisation, personal thresholds, broader scenario planning, persistent Copilot context, restrained personalised alerts, and decision or task coordination. It may not hide audit, proof, receipt, disclosure, risk, or exit history behind payment. Financial automation or execution may deepen Plus only after separate authority and is not required to define the initial hypothesis.
3. **Payer flexibility without user-interest dilution.** Plus may eventually be paid for by the user or an authorised employer, platform, payroll provider, bank, fintech, mobile-money operator, or other distribution partner. Funding an entitlement gives a sponsor no user financial data, advisory content, control, recommendation influence, or product-state access by implication.
4. **Separately authorised financial-activity economics.** When separately authorised, Hedgr may explore transparent economics associated with approved FX, remittance, payments, stablecoin conversion, treasury infrastructure, card economics, partner revenue share, or eligible yield infrastructure. These remain subordinate to user outcomes, jurisdiction-specific requirements, liquidity integrity, exit readiness, and commercial neutrality. Yield economics are supplementary and must never become load-bearing or influence allocation posture.
5. **Institutional distribution and infrastructure.** Hedgr may later explore B2B2C distribution, per-active-user SaaS, enterprise licensing, Hedgr Pro, platform or API fees, and transparent partner arrangements. Pro remains a distinct future treasury-control, workflow, reporting, and governance product; APIs remain a distinct future infrastructure surface.
6. **Diversified and evidence-led model.** Hedgr does not presently commit to subscription-only, transaction-only, yield-led, enterprise-only, or infrastructure-only economics. A later model may combine consumer subscription, authorised financial-activity revenue, and institutional distribution or infrastructure economics.

**Monetisation invariants:**

- **Free truth and verifiability:** Free may not identify a material financial problem and then require payment for the reasons, risks, uncertainty, freshness, fees, liquidity, conflicts, or exit information needed to understand it responsibly. Plus may add continuity, context, synthesis, scenario depth, and coordination, not previously withheld material truth.
- **One canonical Stability Engine judgement:** For the same verified inputs and policy state, Free and Plus receive the same doctrine-constrained stability judgement. Payment may affect assessment frequency, collection method, longer-horizon synthesis, scenario breadth, personal threshold monitoring, or notification delivery; it may not change the meaning of stable or at risk, safety classification, risk disclosure, liquidity or withdrawal treatment, provider safety ranking, or crisis posture.
- **Whole-system commercial neutrality:** Payer, revenue source, price, and entitlement status must not change risk framing, recommendation or option ordering, provider presentation or routing, alert severity, consent requirements, crisis messaging, or Copilot restraint. The Engine must not know or care who paid. Hedgr must be able to answer: **Would the same safety, allocation, explanation, and user-interest conclusion have been reached if Hedgr earned zero revenue from this option?**
- **Entitlement separation:** Billing, sponsorship, partner funding, pricing, and feature entitlement logic remain outside Stability Engine safety and allocation logic and outside policy, accounting, ledger, consent, and execution truth.
- **Commercial disclosure and auditability:** Provider rebates, spreads, commissions, revenue shares, and other commercial factors must be internally recorded and auditable. Material user-facing fees, spreads, commissions, rebates, and conflicts must be disclosed before commitment. Commercial factors must not improve safety ranking, weaken disclosure, or override preservation, liquidity, policy, or exit constraints.
- **Connected-data and sponsor separation:** Any future connected source or automatic refresh requires explicit and revocable consent, purpose and retention minimisation, visible source and freshness, deletion and revocation controls, and no silent financial-state change. A sponsor receives no access or influence merely by funding an entitlement.
- **Universal safety communication and access:** Material risk and uncertainty, input freshness, fees and conflicts, liquidity and exit information, platform incidents, custody or provider events affecting user assets, withdrawal degradation, material security notices, crisis communication, cancellation, portability, and access to the user's own funds may not be paywalled.
- **Exit neutrality:** Withdrawal, cancellation, and portability must not become profit centres or retention mechanisms. Hedgr may recover transparent genuine external costs where separately authorised, but it must not create avoidable exit friction, preferred withdrawal tiers, artificial lock-in, or hidden exit margin.
- **Quiet service:** Plus sells continuous oversight, not engagement, anxiety, deposit retention, transaction frequency, or dependency. A period in which no material alert is issued may be a successful service outcome. Plus must not manufacture urgency, excessive notifications, needless app opens, or unnecessary financial activity to demonstrate value.
- **Stress survivability:** The business model must remain institutionally capable of suspending yield, increasing liquidity, reducing exposure, discouraging unnecessary movement, supporting withdrawal, or recommending inaction without violating its economics.
- **Assessment / consent / execution separation:** Hedgr assesses; Hedgr explains or recommends; the user authorises where required; and only a separately authorised execution system acts. Plus may improve continuity between these states but must not collapse them into silent financial automation.

**Product-language disposition:** Retain the meaning behind **“Free gives clarity. Paid gives leverage.”** but do not adopt “leverage” as canonical or public-facing language because of its established financial meaning and conflict with Hedgr's retail no-leverage posture. Preferred internal shorthand:

> **Free gives clarity. Paid adds continuity and capability.**

Preferred working-hypothesis formulation:

> **Free completes the stability journey at a point in time. Plus keeps it current as conditions change.**

**“Hedgr — Know what's safe”** and **“Hedgr Plus — Keep it that way”** remain working proposition hypotheses only. They are not approved brand, trust, or guarantee claims and require testing because they may imply binary safety or guaranteed preservation.

**Rationale:** This direction protects the core promise from becoming a paywall; aligns recurring revenue with increased service rather than withheld understanding; makes consumer continuity a credible hypothesis before live money movement; permits direct and partner-funded distribution to share one entitlement model; preserves transparent financial-activity and institutional economics without making transaction volume the objective; keeps the Stability Engine and the wider trust system commercially neutral; supports temporal state, explainability, traceability, and commercial separation as future architectural constraints without authorising implementation; and allows Hedgr to obey preservation, liquidity, crisis, and exit doctrine even when those actions reduce revenue.

**Alternatives not retained:**

- Wallet transaction, retained-balance, or yield economics as the primary model — these could reward movement, lock-in, uninterrupted yield, or provider margin.
- Hedgr Pro or APIs as the presumed sole economic centre — this would prematurely underweight the consumer Plus and partner-funded entitlement hypotheses.
- Subscription-only economics — subscription is a first-class hypothesis, not the assumed whole model.
- Paywalling deeper material reasoning — rejected because responsible current-state understanding, material risk, uncertainty, fees, liquidity, and exit cannot depend on payment.
- Withdrawal margin, hidden spread, provider-biased routing, advertising, or financial-data monetisation as core models — not adopted because they create direct trust or incentive conflicts.

**Assumptions:**

- Free current-state assessment can be genuinely useful without becoming deliberately incomplete.
- A meaningful subset of users may value continuous monitoring and change interpretation before Hedgr can execute financial actions.
- Tier differentiation can arise through continuity and capability without different safety judgements or hidden material truth.
- Partner-funded access may support lower-cost distribution without giving the payer data access or influence.
- Financial-activity revenue can be disclosed, audited, and kept separate from safety, recommendation, and provider ranking.
- A simple consumer proposition can coexist with complete material disclosure and visible limitations.
- Region-aware pricing may ultimately be required.
- Evidence, not internal preference, will determine the recurring job, payer, price, and final revenue mix.

These market and behavioural assumptions remain unvalidated.

**Risks / trade-offs:**

- A genuinely useful free experience may be costly to serve and constrain conversion tactics.
- Plus may still feel like a paywall if Free is stale, incomplete, or stripped of verification history.
- Continuous monitoring may drift toward manufactured urgency, surveillance, or engagement optimisation.
- Users may not pay until Hedgr can execute, delaying subscription viability and increasing pressure to widen authority.
- Connected data creates consent, privacy, security, retention, deletion, provider, and jurisdictional exposure.
- Partner-funded access may create payer-user conflicts or pressure for inappropriate data access.
- Transaction, FX, card, partner, or yield economics may reward activity or provider preference unless separation and audit controls hold.
- Simple language may overstate certainty; “safe” and “keep it that way” may be interpreted as guarantees.
- Multiple optional revenue paths may produce premature parallel product expansion.
- Region-aware pricing adds operational complexity.

**Consequences:** Positive consequences are a coherent Free-to-Plus boundary, protected current-state understanding, consumer and partner-funded continuity optionality, explicit commercial-neutrality controls, universal safety and exit obligations, and architectural separation between Engine, entitlement, pricing, monitoring, consent, and execution. Negative consequences are no immediate revenue or approved pricing, a higher service obligation for Free, unresolved willingness to pay, possible future separation work, and tighter controls around connected data and financial-activity economics.

**Highest-value uncertainty:**

> **Is continuous monitoring and change interpretation a sufficiently valuable recurring job on its own, or does willingness to pay emerge only when Hedgr can execute financial actions?**

**Near-term evidence direction:** Continue validating whether users can answer **“What deserves my attention right now?”** and observe spontaneous requests for monitoring, alerts, connections, scenarios, coordination, automation, or execution as possible Plus signals. Preserve one Free-to-Plus hypothesis until evidence supports more. This direction does not amend the current Lane V instrument, activate distribution, create a monetisation experiment, or authorise additional evidence collection. Any such work requires separate repo-native authority.

**Reversibility:** Reversible while retained as strategic direction and an evidence-seeking constraint. Reversal becomes progressively harder after price publication, entitlement implementation, connected-data architecture, partner commitments, or live financial execution. Supersession requires a new Founder decision that references D-101 and preserves the historical record.

**Revisit / kill criteria:** Return for Founder disposition if Free users cannot responsibly explain current position, material risks, uncertainty, fees, liquidity, or exit; Free is perceived as deliberately incomplete; Plus requires a different or less conservative safety or recommendation judgement; value depends on manufactured urgency, activity, lock-in, hidden spread, retained balances, withdrawal friction, or uninterrupted yield; continuous monitoring shows no recurring value without execution; commercial factors alter provider ranking, allocation posture, crisis behaviour, disclosure, recommendation, or exit; users interpret propositions as guaranteed safety or autonomous preservation; connected-data or sponsor exposure exceeds user value; payer incentives conflict with user interests; materially stronger evidence favours another recurring job, payer, segment, or revenue surface; or doctrine, law, provider posture, or accepted architecture changes feasibility.

**Strategic pillar alignment:** Capital Preservation Above All — aligned through revenue neutrality; Liquidity Is Sacred — aligned through universal and non-profit-centred exit; Risk Must Be Visible — aligned through free material reasoning, limitations, fees, and conflicts; Governance Before Scale — aligned because this record creates constraints but no execution; Crisis-First Design — aligned because economics must survive protective action; Embedded Discipline — aligned because activity and anxiety are not product objectives; Integrity of Narrative — aligned with explicit caution around leverage, safety, and guarantees; Institutional Conduct — aligned by treating revenue as incentive design; UX Trust and Calm — aligned through quiet service; Simplicity and Risk Visibility — held in explicit tension and governed through outcome-first explanation without concealment.

**Authority consequence:** Strategic direction and institutional constraints are recorded. Future separately authorised product reasoning may use them as hypothesis and evaluation inputs. No subscription, paywall, price, tier, entitlement, connected financial data, monitoring, real personal-information collection, provider or partner commitment, financial activity, custody, conversion, payments, remittance, yield, treasury routing, money movement, Class B / Class C execution, ticket, lane, experiment, doctrine change, ADR change, frozen-narrative change, public naming, participant distribution, participant comprehension, or Stability Engine implementation authority follows. Approved additional next ticket: **none**.

**Current sequence consequence:** None. Controlled Parallelism v21 / Internal **D-076** remains unchanged. Lane V parent `CLASS-A-VAL-002` remains open with no active nested refinement and participant distribution paused pending live Form verification. Lane E parent `SE-REASON-001` and active nested `SE-REASON-001-RETEST-001` under Internal **D-098** remain unchanged. Temporary support ticket `AGENT-SKILL-PARITY-001` under Internal **D-100** remains unchanged. Lane N and Lane R remain idle. **§7** / **§7a** are not amended. `NO CROSS-LANE IMPACT`.

**Related source basis:** `.cursorrules`; `docs/doctrine/HEDGR_ACTIVE_DOCTRINE_INDEX.md`; `docs/doctrine/hedgr-constitutional-charter.md`; `docs/doctrine/hedgr-ux-constitution.md`; `docs/doctrine/hedgr-familiar-financial-grammar-and-infrastructure-abstraction.md`; `docs/doctrine/hedgr-product-surfaces.md`; `docs/doctrine/hedgr-mvp-project-specification.md`; `docs/doctrine/hedgrops-decision-governance-and-adr-export-standard.md`; `docs/decisions/SPRINT-2-ADR-INDEX.md`; accepted ADRs **0013–0015**; and current `AGENTS.md` / **§7** / **§7a** authority.

**ADR treatment:** No public ADR is created. Founder Only decisions are not exported under the Decision Governance and ADR Export Standard. Any later public decision or architecture change requires separate visibility confirmation and the normal ADR path.

**RAP treatment:** `HEDGR_STATUS.md` is a mandatory authority source. Commit D-101 / **§233** before deterministic RAP generation. The eventual generated projection may rebind provenance to the committed source revision but must not add D-101 as an active ticket, change `active_ticket_ids`, or alter sequencing and execution flags. After any authority-bearing squash merge, permanent `main` requires the normal one-file provenance-only RAP rebind. Do not edit the generated RAP manually.

**Rollback:** If the decision was recorded inaccurately, revert D-101 / **§233** and the status-file date change. Reversal of the accepted direction, activation of monetisation work, or publication of Founder-only content requires a new explicit Founder decision rather than silent historical editing.

---

## 234. Founder acceptance — Hedgr Pay shared ingress and Hedgr Pro organisational control direction

**Date:** 2026-08-29

**Status:** **ACCEPTED — RETAIN WITH REVISIONS** as Founder-only Phase 2 strategic direction; no implementation, evidence work, provider engagement, product naming, or ticket authority is created

**Decision ID:** Founder Only **D-102**

**Decision type:** Product; secondary implications for GTM, Architecture, UX / Trust, regulatory and operational posture, and Monetisation

**Strategic horizon:** Medium-term — Phase 2 / surface expansion. Current MVP productisation and execution sequencing remain unchanged.

**Visibility:** **Founder Only** — commercially sensitive market positioning, future revenue mechanics, regulatory sequencing, and product architecture; not eligible for automatic or public ADR export

**Problem / trigger:** Hedgr Pay was initially framed as a thin payer interface through which someone could find and pay a Hedgr user. Founder deliberation identified a stronger recurring opportunity around the organisational work surrounding payment: preparing and approving disbursements, confirming recipients, applying policies, managing exceptions, preserving evidence, reconciling settlement, maintaining tax-aware records, supporting AML and fraud workflows, and introducing recipients to Hedgr through a meaningful income event. Existing bank, mobile-money, and payment systems can often already move money; a standalone payment link may therefore provide insufficient recurring payer value. This decision refines the retained Phase 2 direction without expanding the MVP or prematurely authorising payment infrastructure.

**Authority basis:** Explicit Founder approval of the prepared **RETAIN WITH REVISIONS** disposition in the linked Hedgr Monetization discussion + the current Founder instruction to record that accepted direction repo-natively + Founder Only D-101 / **§233** + the Decision Governance and ADR Export Standard + current doctrine and accepted ADR boundaries. The external discussion is a decision input; this section is the canonical institutional record.

**Founder decision:** Retain **Hedgr Pay** as a shared Phase 2 income-ingress capability rather than presuming it should become a standalone payment product. Explore **Hedgr Pro** as the preferred organisational and commercial control surface for recurring payers using that capability.

The intended architecture is:

> **Hedgr Pro controls and evidences the payment. Hedgr Pay provides the thin payer-to-recipient handoff. Approved partners provide the regulated rail. Hedgr interprets the settled income for the recipient.**

The common downstream model is:

> **Deposit / Hedgr Pay / platform integration → verified settled income event → Stability Engine → explanation → safe user-controlled action**

How money enters Hedgr remains separate from why Hedgr exists. Hedgr's proprietary value begins when it interprets the income event through the Stability experience.

**Relationship to D-101:** D-102 refines the future Hedgr Pro, institutional-distribution, payment, and partner-funded hypotheses retained under D-101. It does not supersede D-101, make payments the primary revenue model, make Pro the sole economic centre, weaken Free clarity, make Plus dependent on payments, or alter commercial-neutrality, sponsor-separation, universal-safety, or exit-neutrality constraints. Hedgr Pay is a working capability name and direction, not a fourth canonical product surface or approved public name.

**Product-architecture direction:**

1. **Hedgr Pro — organisational control, evidence, and reconciliation for paying people.** A future Pro payment module may support recipient invitation and verified-recipient status; payment preparation and purpose documentation; role-based preparation and approval; organisational policies and limits; provider and settlement visibility; failed-payment, return, reversal, and exception handling; reconciliation; fee and FX records; receipts and audit history; tax-aware payment records; compliance-supporting and fraud-control workflows; approved accounting, tax, payroll, provider, or compliance integrations; and optional payer-sponsored Hedgr or Hedgr Plus access. Its operating grammar is **Prepare → approve → pay → evidence → reconcile**.
2. **Hedgr Pay — a thin payer-to-recipient handoff.** A future recipient-controlled invitation may allow a payer to confirm the intended recipient, enter or confirm an amount, complete payment through an approved third-party provider, and receive a precise outcome. A one-off payer may use the narrow handoff without becoming a Pro customer; recurring organisational payers may access the same capability through Pro. Pay does not need to contain the complete Pro workflow.
3. **Hedgr consumer experience — recipient stability and control.** After income is appropriately verified, settled, and available, Hedgr may explain gross, fees, net, settlement and availability; update the Stability assessment; interpret Now / Reserve / Growth; explain material change; present a safe action or valid do-nothing outcome; and leave subsequent authorised action under recipient control.
4. **Stability Engine — ingress-independent interpretation.** A future normalised income-event contract may accept appropriately validated context from a deposit, Hedgr Pay, Hedgr Pro, a payroll or freelancer-platform integration, a bank or mobile-money integration, or another separately authorised source. The Engine must not treat raw provider messages or marketing labels as financial truth, perform AML or fraud determinations, or automatically move, allocate, convert, or deploy money. Assessment, recommendation, consent, and execution remain distinct.
5. **Third-party providers — authorised rails and specialist infrastructure.** Depending on a separately approved market and responsibility model, providers may perform KYC / KYB, payment authorisation, sanctions screening, transaction monitoring, bank or mobile-money processing, stablecoin settlement, reconciliation, regulated reporting, or specialist tax and accounting functions. Partnering for infrastructure does not transfer every legal, operational, fraud, disclosure, support, or trust responsibility by assumption; responsibilities must be mapped explicitly for each provider, market, and flow before external or live use.

**Payment-state integrity:** Future Pro, Pay, consumer, provider, ledger, and Engine contracts must preserve precise distinctions among **prepared, approved, initiated, pending, settled, available, failed, reversed, disputed, and under review**. A payment must not become usable Stability context merely because it was prepared, approved, or initiated. Only appropriately verified, settled, and available value may enter usable recipient context.

**Preferred initial Phase 2 wedge:** Explore SMEs and platforms paying known freelancers, contractors, and other variable-income workers through fragmented financial rails. The payer-recipient relationship already exists; the amount owed is determined outside Hedgr; the flow is one-to-one or otherwise operationally bounded; the payer needs control, status, evidence, and reconciliation; the recipient benefits from the settled income event entering Hedgr; and an authorised provider performs settlement.

The retained boundary is:

> **Hedgr Pro operates the payment and evidence handoff. It does not determine what a worker is owed.**

Initial direction excludes payroll calculation, worker classification, employment contracts, time and attendance, leave, benefits, scheduling, general invoicing, merchant checkout, general accounting, tax filing, statutory payroll administration, and HR information systems.

**AML, fraud, and compliance position:** Mandatory safeguards are shared platform obligations, not premium features. No one-off or non-Pro payment may receive weaker identity, sanctions, transaction-monitoring, beneficiary-validation, fraud, account-security, payment-transparency, legal, or regulatory safeguards because the payer did not subscribe to Pro. Paid Pro value may include configurable policies, role-based approvals, thresholds, exception queues, case ownership, evidence retention, audit exports, provider-status consolidation, fraud-event reporting, review workflows, and organisational governance.

The governing monetisation principle is:

> **Hedgr may charge for control, coordination, evidence, and operational efficiency. It must not paywall fundamental safeguards.**

AML and fraud may share information and operating surfaces but remain distinct concerns rather than one vague risk score. AML-related workflows concern matters such as identity status, prohibited-party screening, transaction monitoring, payment purpose, required source evidence, review, retention, and jurisdiction-specific reporting. Fraud workflows concern matters such as recipient impersonation, account takeover, SIM-swap or changed-recipient risk, duplicate payment, unusual amount or frequency, altered instructions, unauthorised approval, payment-status manipulation, and loss investigation. Pro may expose an appropriate operational result such as verification required, payment under review, additional evidence required, or payment cannot proceed; it must not expose sensitive investigation information beyond the authorised organisation and legal context.

**Tax position:** Do not initially position Hedgr Pro as providing generic **tax compliance**. The retained formulation is **tax-aware payment records and compliance-supporting workflows**. Subject to later jurisdiction-specific authority, Pro may record or expose lawful payer and recipient tax identifiers; jurisdiction and supplied classification; invoice, engagement, purpose, and date references; gross amount, fees, FX, authorised-source tax or withholding values, and net amount; settlement evidence; year-to-date records; recipient statements; and approved accounting, payroll, or tax exports or integrations. Any tax calculation, withholding, reporting, filing, classification, legal advice, or compliance guarantee requires separate jurisdiction, legal, provider, product, and repo-native authority. Hedgr must not make a blanket cross-market “tax compliant” claim.

**Recipient privacy and data wall:** The payer's operational relationship must not weaken recipient privacy or control. A payer may receive only payment-administration information that is necessary and authorised, such as recipient payment identity, payment amount and purpose, rail or provider, relevant fee and FX information, payment status, settlement evidence, payment-specific compliance status, and payment-specific tax or accounting records. A payer must not receive the recipient's Stability assessment, total balance, Now / Reserve / Growth posture, other income, expenses, debts, goals, recommendations, Copilot interactions, subsequent allocation choices, or broader financial context. A payer must not infer whether a recipient is financially stable from Pro access. Sponsoring Hedgr Plus creates no access to the recipient's Plus activity or personal financial information.

**Discovery and communication position:** A phone number may be explored as a low-friction discovery alias in an appropriate market but is not the recipient's underlying financial identity or sufficient payment authority. Prefer a recipient-created or recipient-controlled invitation opened by a known payer, followed by minimal recipient confirmation and provider-authorised payment. Payment links, QR codes, short codes, WhatsApp sharing, or phone-assisted resolution remain separate hypotheses. An open, enumerable phone-number directory is not retained as the default. Any future design must address consent to discoverability, number recycling, shared or changed phones, SIM replacement and SIM-swap risk, mistaken numbers, duplicate identities, pre-confirmation information leakage, revocation, and separation of contact possession from financial authority. A phone number must not silently create a financial account or custody relationship.

WhatsApp remains a possible notification, minimal-explanation, support, onboarding, and secure-handoff surface, not a complete Hedgr interface. It is not retained as a baseline surface for unauthenticated balance disclosure, detailed financial previews, destination changes, transfers, conversion, reallocation, withdrawal, high-consequence approvals, account recovery, or conversational financial execution. Any real WhatsApp use involving personal or financial information requires separate privacy, security, data, jurisdictional, provider, and repo-native authority.

**Working commercial hypotheses:** Future Pro economics may include an organisational subscription, per-active-recipient pricing, payment-operations usage pricing, enterprise licensing, platform-integration fees, compliance-workflow or reconciliation modules, or partner-funded Hedgr / Plus access. Separately authorised financial-activity economics may include transparent rail fees, provider revenue share, FX or conversion economics, or platform-payment fees. These are unvalidated hypotheses. They must not alter recipient safety assessment, influence Stability Engine reasoning, create volume targets that override user outcomes, make withdrawal harder, hide fees or spread, prefer a less suitable provider, expose recipient information, require retained funds, or weaken provider, fraud, or compliance controls.

**Validation decomposition:** Do not treat the income-event, payer-workflow, payer-interface, phone-discovery, WhatsApp-handoff, provider, regulated-rail, and commercial hypotheses as one indivisible product bet. A later Founder-authorised Phase 2 evidence plan should test them separately and in bounded sequence:

1. whether organisations paying variable-income workers have material pain around control, evidence, exceptions, and reconciliation without requiring Hedgr to become payroll, accounting, or a legal-compliance platform;
2. whether a verified settled income event materially improves recipient activation, understanding, and recurring Stability use;
3. whether the thin recipient-controlled Pay handoff adds value beyond existing rails;
4. whether any phone or WhatsApp mechanism improves access without weakening identity, privacy, consent, or security;
5. whether a viable provider and responsibility model exists for a named jurisdiction and flow; and
6. whether the combined model supports transparent, commercially neutral economics.

Payer-side value without recipient Stability value produces a generic payout product. Recipient value without payer-side value produces a consumer onboarding idea without a strong organisational buyer. The retained opportunity is the governed connection between them.

**Rationale:** This direction is retained because it gives recurring payers an operational reason to adopt Hedgr; attaches recipient acquisition to a meaningful income event; creates a plausible B2B2C pathway; offers a clearer economic buyer than a standalone payment link; keeps Hedgr Pay narrow; preserves regulated rails as partner infrastructure; gives Hedgr Pro a coherent future control role without turning it into generic payroll software; treats tax, AML, fraud, reconciliation, and audit as bounded organisational workflows; protects mandatory safeguards from monetisation; and preserves the Stability Engine as the system and interpretive centre.

**Alternatives not retained:**

- Hedgr Pay as a standalone payment gateway or general payment product — insufficiently differentiated and likely to pull Hedgr toward rail ownership rather than Stability value.
- Hedgr Pay entirely inside a Pro paywall — rejects the useful one-off recipient-controlled invitation and risks paywalling shared safeguards.
- Hedgr Pro as payroll, tax, accounting, invoicing, or HR software — materially widens responsibility before the core payer and recipient hypotheses are proven.
- Hedgr as the presumed regulated rail — conflicts with the retained partner-infrastructure direction and would prematurely assume jurisdiction, custody, settlement, support, and compliance responsibility.
- Open phone-number discovery or WhatsApp money movement as baseline capability — creates identity, privacy, fraud, and authorisation risk before the value hypothesis is proven.
- AML, fraud, identity, payment transparency, or legal safeguards as premium differentiation — rejected because minimum responsible safeguards cannot depend on payment.

**Assumptions:**

- Organisations in the preferred segment experience recurring operational pain beyond the act of moving money.
- Income arrival is a meaningful and recurring moment for recipient Stability engagement.
- Hedgr can keep Pay thin while Pro supplies enough organisational value to support a commercial relationship.
- Payment amounts and worker obligations can initially remain determined outside Hedgr.
- Approved providers can supply viable rails and specialist services without making responsibility allocation ambiguous.
- Normalised, verified settlement context can remain separate from provider-specific messages and commercial incentives.
- Payer operations can be separated technically, contractually, and experientially from recipient financial life.
- Mandatory safeguards can remain universal while Pro monetises control, workflow, evidence, and coordination.
- A named jurisdiction may support a bounded responsibility model without requiring Hedgr to become payroll, tax, accounting, or a general compliance platform.
- Evidence, not strategic preference, will determine the viable payer, market, flow, provider, and commercial model.

These market, legal, operational, provider, and behavioural assumptions remain unvalidated.

**Risks / trade-offs:**

- The concept may pull Hedgr toward a payment, payroll, accounting, tax, or compliance identity rather than a Stability identity.
- Hedgr may retain material legal, regulatory, fraud, support, disclosure, or operational responsibility even when a provider supplies the rail.
- Fragmented rails may make settlement truth, reversals, reconciliation, and support expensive or unreliable.
- Phone discovery and messaging surfaces increase impersonation, SIM-swap, account-takeover, privacy, and mistaken-recipient risk.
- Organisational demand may be too weak unless Hedgr assumes broader payroll or compliance work that is intentionally excluded.
- Recipient acquisition may not translate into meaningful Stability use or Plus willingness to pay.
- Payer sponsorship may create pressure for recipient data access, surveillance, product influence, or inappropriate entitlement visibility.
- Tax-aware language may still be misunderstood as a legal or compliance guarantee.
- Compliance workflows may expose sensitive status or create overreliance on provider determinations.
- Payment-volume or provider revenue may create incentives that conflict with safe outcomes, commercial neutrality, liquidity, or exit.
- Multi-sided product, provider, jurisdiction, support, and data boundaries may create premature architectural complexity.

**Consequences:** Positive consequences are a clearer future relationship among Pro, Pay, Wallet, the Stability Engine, and providers; a bounded initial segment; a coherent payer job; a recipient-acquisition pathway tied to settled income; systemic safeguards; an explicit payer-recipient data wall; and decomposed Phase 2 hypotheses. Negative consequences are no current product or revenue authority, unresolved legal and provider responsibility, additional future identity and privacy controls, operational complexity, and a requirement to validate two-sided value before the combined flywheel is credible.

**Highest-value uncertainty:**

> **Do organisations paying variable-income workers experience enough pain around payment control, compliance evidence, exception handling, and reconciliation to adopt Hedgr Pro without requiring Hedgr to become payroll, accounting, or a legal-compliance platform — and does the resulting settled income event materially improve recipient Stability use?**

**Reversibility:** Reversible while retained as strategic direction. Reversal becomes progressively harder after provider commitments, jurisdiction-specific architecture, payer contracts, personal-data collection, discoverability infrastructure, entitlement implementation, or live financial execution. Supersession requires a new Founder decision that references D-102 and preserves this historical record.

**Revisit / kill criteria:** Return for Founder disposition if payer pain is already adequately solved by existing rails; adoption requires payroll calculation, worker classification, general accounting, tax filing, or unsupported compliance guarantees; recipient Stability engagement does not improve after income arrival; the thin Pay handoff adds no value beyond existing payment links; a viable named-jurisdiction provider and responsibility model cannot be established; safe identity resolution requires an open directory or unacceptable data exposure; payer access or sponsorship cannot be separated from recipient Stability and personal financial data; fundamental safeguards become commercially pressure-sensitive; accurate settlement, reversal, dispute, and availability state cannot be preserved; economics depend on hidden fees, retained balances, withdrawal friction, provider bias, unsafe volume, or Engine influence; support and fraud-loss exposure exceed the value of the model; or stronger evidence favours another ingress, payer, segment, or distribution strategy.

**Strategic pillar alignment:** Capital Preservation Above All — aligned because payment ingress remains subordinate to Stability interpretation and user-controlled action; Liquidity Is Sacred — aligned through precise settlement / availability states and non-profit-centred exit; Risk Must Be Visible — aligned through fee, FX, status, provider, compliance, and exception evidence; Governance Before Scale — aligned because this record creates no execution and requires named-jurisdiction responsibility mapping; Crisis-First Design — aligned through explicit failure, reversal, dispute, and under-review states; Embedded Discipline — aligned because payment arrival is interpreted rather than exploited for activity; Integrity of Narrative — aligned through rejection of generic tax-compliance and standalone-payment claims; Institutional Conduct — aligned through partner accountability, auditability, and systemic safeguards; UX Trust and Calm — aligned through recipient control, precise states, and minimal handoff; Local Reality — aligned by treating fragmented rails and variable income as evidence questions rather than assumed permission.

**Future authority classes:** A later synthetic Pro / Pay concept test would remain Class A and still requires explicit **§7** / **§7a** activation; no active Green Lane delegation exists. Jurisdiction, provider, tax, AML, fraud, identity, privacy, data, and responsibility mapping is Yellow and requires separate authority. Any prototype using real business or recipient information, KYC / KYB, or an external provider is Yellow with explicit data and security boundaries. Live payment, settlement, withholding, custody, conversion, or customer-money behavior is Red and Class B / Class C as applicable, requiring separately accepted legal, provider, operational, trust, architecture, and repo-native authority.

**Authority consequence:** Strategic direction and institutional constraints are recorded. Future separately authorised product reasoning may use them as hypothesis and evaluation inputs. No Hedgr Pay or Hedgr Pro implementation, standalone surface, public name, route, interface, prototype, participant test, evidence collection, ticket, lane, concurrency, §7 / §7a change, doctrine change, ADR change, frozen-narrative change, product copy, marketing, publication, payer recruitment, provider or partner engagement, contract, spend, jurisdiction selection, phone or WhatsApp integration, identity resolution, discoverability, personal or regulated data collection, KYC / KYB, AML, sanctions, fraud, tax, accounting, payroll, entitlement, pricing, connected data, backend, Engine, ledger, policy, custody, rail, deposit, conversion, settlement, payment, payout, withholding, withdrawal, remittance, stablecoin, customer-money, Class B, or Class C authority follows. Approved additional next ticket: **none**.

**Current sequence consequence:** None. Controlled Parallelism v21 / Internal **D-076** remains unchanged. Lane V parent `CLASS-A-VAL-002` remains open with no active nested refinement and participant distribution paused pending live Form verification. Lane E parent `SE-REASON-001` and active nested `SE-REASON-001-RETEST-001` under Internal **D-098** remain unchanged. Temporary support ticket `AGENT-SKILL-PARITY-001` under Internal **D-100** remains unchanged. Founder Only D-101 / **§233** remains the controlling broader monetisation direction. Lane N and Lane R remain idle. **§7** / **§7a** are not amended. `NO CROSS-LANE IMPACT`.

**Related source basis:** `.cursorrules`; `docs/doctrine/HEDGR_ACTIVE_DOCTRINE_INDEX.md`; `docs/doctrine/hedgr-constitutional-charter.md`; `docs/doctrine/hedgr-ux-constitution.md`; `docs/doctrine/hedgr-familiar-financial-grammar-and-infrastructure-abstraction.md`; `docs/doctrine/hedgr-product-surfaces.md`; `docs/doctrine/hedgr-stability-engine.md`; `docs/doctrine/hedgr-mvp-project-specification.md`; `docs/doctrine/hedgrops-decision-governance-and-adr-export-standard.md`; `docs/decisions/SPRINT-2-ADR-INDEX.md`; accepted ADRs **0013–0015**; Founder Only **D-101** / **§233**; and current `AGENTS.md` / **§7** / **§7a** authority.

**ADR treatment:** No public ADR is created. Founder Only decisions are not exported under the Decision Governance and ADR Export Standard. D-102 does not amend the canonical Hedgr Pro surface, Stability Engine, payment architecture, or compliance posture. Any later public or architectural decision requires separate visibility confirmation and the normal ADR path.

**RAP treatment:** `HEDGR_STATUS.md` is a mandatory authority source. Commit D-102 / **§234** before deterministic RAP generation. The generated projection may rebind provenance to the committed source revision but must not add D-102 as an active ticket, change `active_ticket_ids`, or alter sequencing, mutation, execution, external-action, or financial-execution flags. After any authority-bearing squash merge, permanent `main` requires the normal one-file provenance-only RAP rebind. Do not edit the generated RAP manually.

**Rollback:** If the decision was recorded inaccurately, revert D-102 / **§234**. Reversal of the accepted direction, activation of Phase 2 work, publication of Founder-only content, or alteration of D-101 requires a new explicit Founder decision rather than silent historical editing.

---

## 278. Founder disposition — Protected Pace with Continuous Evidence

**Decision ID:** Internal **D-146**

**Date:** 2026-09-15

**Status:** ACCEPTED FOUNDER DIRECTION — repo-native operating/product-convergence disposition recorded; execution authority unchanged.

**Decision type:** Ops / Product convergence. This is not an architectural Stability Engine decision or an ADR amendment.

**Strategic horizon:** MVP / institution-enabled delivery.

**Disposition:** **RETAIN + PROCEED + CONTINUOUS RETEST** within verified repo authority.

**Visibility:** Internal decision-log classification; no separate public ADR export. This classification does not make the repository private.

**Authority and provenance:** Founder Musalwa Hibajene directly instructed “Record the following Founder disposition” on 15 September 2026 and supplied the decision below. The supplied status was “Founder disposition expressed; repo-native recording required”; this entry fulfils that recording request. The Founder places the institutional change in the decision rule around evidence and pace, with the financial execution boundary untouched. The assessment of institutional maturity and product convergence is Founder judgement, not a new empirical validation finding.

**Context:** The Founder describes the threshold as moving from feedback-before-motion to feedback-during-disciplined-motion, while retaining narrow stop conditions for material risk. Governance should enable reversible delivery and convergence rather than make uncertainty itself a reason to stop. This preserves the separation between evidence and authority and the Stability Engine's informational posture. The Founder cites `HEDGR_INSTITUTION_ENABLED_DELIVERY_CONTEXT.md` as context; that file was not located during recording, so its contents and authority are not asserted here. The verified repo-native related source is [Hedgr Governance Philosophy — Governed Progress Under Uncertainty](../doctrine/hedgr-governance-philosophy.md), especially §§2–4; it remains unchanged.

### Decision

Hedgr has reached a sufficient level of institutional maturity and product convergence to protect delivery momentum while continuing to gather evidence in parallel.

The Wallet and Stability Engine should therefore continue to converge within existing repo-authorised boundaries without making ordinary feedback collection a universal precondition for forward movement.

User, reviewer, and market feedback remain essential. Their role is to improve, challenge, and refine the product continuously—not to create an automatic delivery gate whenever uncertainty remains.

The operating posture is:

> Proceed responsibly within verified authority, gather evidence continuously, and intervene when evidence exposes a material reason to change course.

### Rationale

Hedgr has established governance, execution boundaries, product doctrine, evidence discipline, and explicit escalation mechanisms sufficient to support a more mature delivery posture.

Commercial products do not achieve certainty before delivery. They improve through repeated contact with users, real interpretation, bounded experimentation, and explicit product dispositions.

Requiring all uncertainty to be resolved before continuing would increasingly create a different risk: loss of learning velocity, delayed product exposure, unnecessary reopening of settled work, and reduced momentum toward a coherent MVP.

Governance should therefore protect Hedgr from material mistakes without protecting the product from every reversible mistake.

### Outcome

Maintain the current pace of MVP convergence while progressively increasing Hedgr’s responsibility to:

- engage target users throughout development;
- test the Wallet experience and Stability interpretation continuously;
- capture meaningful misunderstandings, trust effects, and behavioural evidence;
- distinguish material findings from preference or noise;
- convert significant evidence into retain, revise, remove, retest, or escalate decisions; and
- avoid allowing research or review to become an indefinite substitute for product delivery.

### Current uncertainty

The remaining question is no longer whether Hedgr should wait for complete validation before proceeding.

The continuing uncertainty is:

> Which emerging evidence is significant enough to justify changing, slowing, or stopping an affected part of the product?

That question should be answered by consequence, not by the mere existence of disagreement or incomplete evidence.

### Decision lane

Default: Green — reversible product learning within verified repo authority.

Yellow or Red treatment applies only when new evidence materially affects trust, sensitive data, security, legal/provider posture, architecture, financial execution, custody, liquidity, withdrawal integrity, or customer-money exposure.

Execution-class authority remains unchanged. This disposition does not authorise Class B or Class C behaviour or any wider financial capability.

**Application to current repo controls:** “Default: Green” expresses consequence classification within verified authority. It does not reactivate the retired §6g Green Lane delegation envelope (D-085 / §217; ADR 0025), make Class A automatically Green, or reclassify existing Lane E Class A informational / Yellow research. Existing stricter classifications, explicit gates and stop conditions continue to apply. No standing retest, research, ticket or concurrency authority is created by “PROCEED” or “CONTINUOUS RETEST”.

### Feedback posture

Feedback will be gathered continuously from:

- standard target users interacting with the Wallet and its core journey;
- financially competent reviewers where Stability Engine reasoning requires independent challenge;
- realistic product use and comprehension tests; and
- other bounded evidence sources authorised by repo governance.

Feedback should be interpreted according to what it can actually prove.

Expert review does not substitute for user comprehension evidence.

User preference does not substitute for financial, legal, liquidity, operational, or security evidence.

Review evidence is evidence, not direction.

### Material-change threshold

Normal delivery should not be interrupted for:

- isolated preferences;
- cosmetic disagreement;
- minor terminology issues;
- alternative but coherent conceptual framings;
- inconclusive feedback;
- requests for additional features without evidence of material need; or
- uncertainty that can safely remain explicit.

The affected work should be reconsidered when evidence indicates:

1. a repeated or systematic user misunderstanding of Hedgr’s core stability proposition;
2. materially inconsistent Stability Engine interpretation;
3. false reassurance about safety, stability, liquidity, withdrawal readiness, or risk;
4. a requirement for materially broader or more sensitive data than currently intended;
5. degradation of the Entry → Orientation → Stability → Insight → Safe action journey;
6. conflict with constitutional preservation, liquidity, risk-visibility, or trust requirements;
7. a material change in product scope, architecture, legal/provider posture, security, or execution class; or
8. an explicit governance stop condition being met.

Only the affected work should stop unless the evidence demonstrates a wider systemic issue.

### Stability Engine posture

The current Stability Engine reasoning should remain a provisional candidate, subject to ongoing falsification and refinement.

It should continue to favour visible uncertainty and abstention over unsupported certainty.

Its present reasoning work must not be silently converted into:

- canonical architecture;
- fixed scoring or weighting;
- participant-facing financial truth;
- accounting truth;
- allocation execution;
- automated financial behaviour; or
- expanded authority.

Future evidence may strengthen, simplify, revise, or remove parts of the candidate model without requiring unrelated MVP work to pause.

### Success signals

This disposition is working if:

- product learning continues without recurring unnecessary delivery pauses;
- feedback produces explicit dispositions rather than accumulating indefinitely;
- users increasingly understand Hedgr’s core stability proposition and safe-action journey;
- material trust misunderstandings are detected early;
- weak ideas can be revised or removed without destabilising the wider MVP;
- governance intervention becomes narrower and more consequence-based; and
- delivery pace increases without erosion of trust, liquidity honesty, or execution boundaries.

### Failure signals

Revisit this posture if:

- momentum begins to override material evidence;
- repeated user misunderstanding is tolerated rather than resolved;
- research is ignored merely because implementation has advanced;
- provisional product assumptions become difficult to reverse before validation;
- financial capability is implied ahead of authority;
- governance stop conditions are routinely treated as optional; or
- parallel work creates conflicting narratives or architectural commitments.

### Rollback / stop condition

If evidence exposes a material trust, liquidity, security, data, legal, architecture, or execution-class failure, pause the affected path, preserve unrelated authorised work, and escalate according to the applicable governance lane.

If the broader operating posture itself begins producing repeated material failures, revisit this disposition.

### Ownership

**Founder:** owns product direction, accepted risk, material trust changes, and genuine strategic forks.

**HedgrOps:** protects the boundary, distinguishes signal from noise, forces evidence toward disposition, and prevents either governance drag or momentum-driven risk drift.

**Product delivery:** continues within verified repo authority and remains responsible for incorporating credible evidence throughout development.

### Authority status

This disposition expresses Founder direction regarding the desired operating posture.

It does not itself widen financial execution authority, activate unauthorised tickets, amend accepted ADRs, or supersede HEDGR_STATUS.md, AGENTS.md, doctrine, or repo-native governance.

Current repo authority remains controlling.

**Current-state preservation:** D-145 / §277 remains the latest technical closeout. Parent Lane V `CLASS-A-VAL-002` and parent Lane E `SE-REASON-001` remain open with no active nested ticket; §7 / §7a name no next implementation ticket. D-143 / §275 bounded RETAIN evidence, D-099 direction-only posture and Controlled Parallelism v21 remain unchanged. Participant distribution stays paused pending human protocol rehearsal/timing and explicit Founder distribution disposition; this general operating disposition does not satisfy that specific gate. About remains frozen/published. No new participant contact, data intake, model revision, experiment, product change, parent acceptance or financial capability follows from this recording. **NO CROSS-LANE IMPACT**.

### Closing disposition

Hedgr will protect pace without protecting assumptions from evidence.

We will move forward inside verified boundaries, continuously expose the product to users and competent challenge, and intervene proportionately when evidence demonstrates material risk or a better product direction.

The institution’s maturity is demonstrated not by eliminating uncertainty before acting, but by moving responsibly while uncertainty is continuously tested.

### Recording controls

**Assumptions and trade-off:** The Founder judgement depends on credible reversibility, verified authority and timely evidence disposition. It accepts bounded, reversible mistakes and explicit uncertainty to preserve learning and delivery pace, while retaining intervention for material consequences. The success and failure signals above are revisit criteria, not claims of achieved outcomes.

**Strategic alignment:** Supports constitutional capital preservation, liquidity honesty, risk visibility and governed progress through explicit uncertainty, narrow intervention and retained execution boundaries. It supplies no new financial mechanism or acceptance of the candidate model.

**Recording scope and reversibility:** This documentation-only recording is limited to `docs/ops/HEDGR_STATUS.md`, its current operator pointer in `AGENTS.md`, and deterministic `docs/ops/bridge/repo-authority-projection.json`. Commit authority sources before RAP generation. Required local validation and hosted checks apply to delivery; a squash merge requires a separate permanent-main RAP rebind. A scoped recording correction/revert and regenerated RAP can remove erroneous wording without rewriting the original Founder direction or research evidence; a changed operating disposition must be recorded explicitly. No runtime, test, doctrine, ADR, research, Form or protocol changes are part of this recording.

## 285. Working MVP audience hypothesis; formal Lane G retest deferred (2026-09-19)

**Decision ID:** Unnumbered Founder disposition; no D-number assigned or reserved.

**Status / source / owner:** Founder Approved — repo reconciliation of the supplied “Founder / HedgrOps Disposition — Working MVP Audience Hypothesis”. Owner: Musalwa Hibajene. Strategic / reversible GTM and Product Convergence hypothesis; Founder Only classification. Financial execution impact: none. New MVP gate: none. Full accepted source: [HEDGR_WORKING_MVP_AUDIENCE_HYPOTHESIS.md](governance/gtm/HEDGR_WORKING_MVP_AUDIENCE_HYPOTHESIS.md). Effective institutional source transition on permanent-main merge; generated projection gets a separate main rebind. The direct instruction to defer stops further Lane G research now, without waiting for that documentation delivery.

**Decision:** ADOPT WORKING MVP AUDIENCE HYPOTHESIS — DEFER FORMAL BEHAVIOURAL-MARKET RETEST. Financially active earners, initially freelancers, independent professionals and salaried professionals, are a reversible working audience where recurring income, digital tools, allocation capacity, consequential recurring money decisions and financial agency are present. No demonstrated fit or permanent/canonical target-market definition. Shared Stability Engine decision grammar guides already-authorized MVP productisation; no persona-specific feature trees or new implementation activation.

**Rationale / sequence:** The first desk cycle did not select a country or prove demand. Founder judges coherent MVP experience can produce stronger behavioural evidence. Working hypothesis → coherent MVP → separately governed exposure → observed behaviour → validation → retain/revise/narrow. Formal pre-MVP behavioural-market proof does not gate current productisation. This is an approved sequencing judgment under uncertainty, not evidence that both cohorts share one market.

**Lane G effect:** Defer the active D-151 / `GTM-MARKET-DISCOVERY-001` retest, not cancel it. Remove G from active-ticket projection; retain first evidence brief, prior decision and protocol. Stop intake/analysis under the old plan; original response cap/calendar is not a current requirement or automatic resumption trigger. No new research cycle. Further research requires separate repo-native activation with current evidence/exposure/consent controls. The strategic RETAIN / REVISE / DEFER / DO NOT GATE / RETEST framing is not a fabricated four-way D-151 research result.

**Assumptions / risk / revisit:** Financially active earners may share an unresolved interpretation job despite different incomes/rails. Observed comprehension, incremental value, decision impact, return behaviour and cohort convergence can strengthen the hypothesis. Sufficient existing tools, execution/FX/budgeting dominance, infrequent recurrence or materially different logic require narrowing/revision rather than audience expansion. Access, product coherence and behaviour remain unproven. No numeric success gate or automatic test programme is created.

**Reversibility / alignment:** Reversible working hypothesis; no architecture/provider/market/financial commitment or permanent participant category. Capital preservation, liquidity, visible risk and Stability Engine interpretive primacy remain. Wallet is the experience/eventual execution surface; infrastructure remains enabling. Future “real financial context” does not authorize account access or real-money activity. Reverting this record does not automatically revive the old research permission.

**Exact reconciliation files:** `AGENTS.md`; `docs/ops/HEDGR_STATUS.md`; generated `docs/ops/bridge/repo-authority-projection.json`; `docs/ops/governance/gtm/HEDGR_WORKING_MVP_AUDIENCE_HYPOTHESIS.md`; top-level current deferral notices only in `docs/ops/governance/gtm/HEDGR_GTM_BEHAVIOURAL_RETEST_DECISION.md` and `docs/ops/governance/gtm/HEDGR_GTM_BEHAVIOURAL_RETEST_PROTOCOL.md`, preserving prior bodies; `apps/bridge-worker/tests/rap-generator.test.mjs` solely to remove deferred G from the existing exact active-ID assertion. No runtime, doctrine, ADR, frozen/public narrative, other-lane Form/protocol/response, CI, dependency, generator/schema or first evidence brief edits. Commit source before the assertion/projection; full validate and required hosted/convergence checks, then separate main rebind. Verify exact V/E active IDs, no conflicts and unchanged financial/non-authorizing flags.

**Boundaries:** No generic budgeting, basic access, income creation/unemployment, credit/debt management, remittance, broad education, investment management, payroll or generic personal finance expansion. No market launch/selection, new countries, rails, provider commitment, custody, live conversion/settlement, customer money, native app, release or public positioning. Canonical/frozen story and current V/E implementation remain unchanged; the working hypothesis may guide reasoning but does not supply permission to rewrite them. Lane V publication/distribution pause and independent release gates remain. No cross-lane participant/data reuse or implicit evidence acceptance. **NO CROSS-LANE EXECUTION IMPACT**.


---

## 286. Institutional adoption — partial-capital Stability Engine direction (2026-09-19)

**Decision ID / status / classification:** Unnumbered Founder / HedgrOps agreed strategic direction; no D-number assigned or reserved. Accepted internal Product / Architecture / GTM interpretation; Founder Only classification, not a repository access-control claim. Effective repository reconciliation on permanent-main merge, followed by a separate verified RAP rebind. No public ADR export or doctrine amendment.

**Authority / source:** Founder Musalwa Hibajene supplied “Founder / HedgrOps Position — Institutional Adoption of the Partial-Capital Stability Model” and requested its repo-native institutional reconciliation. The full source and material decision fields are retained in [HEDGR_PARTIAL_CAPITAL_DECISION.md](governance/product/HEDGR_PARTIAL_CAPITAL_DECISION.md). One [Stability Engine functional contract](stability-engine/HEDGR_STABILITY_ENGINE_FUNCTIONAL_CONTRACT.md) captures the target model; neither artifact is an executable ticket.

**Disposition:** ADOPT the partial-capital Stability Engine as strategic functional frame; RETAIN Engine primacy, Wallet as experience/eventual action surface, financially active earners as reversible working audience and preservation/liquidity before yield; CLARIFY that meaningful intelligence does not require financial centralisation; DEFER formal behavioural-market proof; DO NOT INFER new implementation, research, financial execution, market, card, provider or integration authority.

**Functional boundary:** Financial event → Operating requirement → Hedgr allocation envelope → Liquidity requirement → Stability reserve → Yield capacity → Exposure / change interpretation → Safe options. Distinguish wider context from intentionally considered capital, and external operating liquidity from liquidity inside the envelope. These are architectural roles, not mandatory features, literal pots, percentages, accounting truth, a replacement allocation policy or a claim about shipped computation. Entry → Orientation → Stability → Insight → Safe action remains unchanged. The target model does not accept the retained non-canonical F1–F4 research, resolve D-143 qualifications or activate D-099 semantics.

**Assumptions / trade-offs / revisit:** Useful qualified interpretation may be possible with incomplete wider context, and cohorts may share recurring consequential decision grammar. Both remain hypotheses. Partial visibility limits confidence and introduces confusion risks around commitments, accessible liquidity and capacity. Revise or stop affected work for full-life centralisation, budgeting substitution, breadth outrunning clarity, yield priority, unsupported precision, accounting implication, directive advice or Wallet-created financial logic. Founder owns material direction/audience changes; HedgrOps preserves convergence and evidence dispositions. Reversible strategic adoption creates no financial or provider commitment.

**Strategic alignment / preservation:** Capital preservation, liquidity reliability, visible risk and governance before scale remain binding. ADRs 0013/0014/0015 and ADR 0024 evidence-gated MVP acceptance remain unchanged. §285's working audience and formal Lane G deferral are retained; no active G intake, analysis or automatic resumption. Current Lane V weekend ticket, independent Lane E parent, idle Lane N, D-146 operating posture, D-143 retained evidence, D-099 direction-only limits, unfinished #550/Form, human phone rehearsal/timing, paused participant publication/distribution and explicit release disposition remain unchanged. No successor, parent acceptance, public/frozen narrative rewrite or Class A/B/C widening. **NO CROSS-LANE EXECUTION IMPACT**.

**Exact recording scope / verification:** `AGENTS.md`; `docs/ops/HEDGR_STATUS.md`; `docs/ops/governance/product/HEDGR_PARTIAL_CAPITAL_DECISION.md`; `docs/ops/stability-engine/HEDGR_STABILITY_ENGINE_FUNCTIONAL_CONTRACT.md`; deterministic `docs/ops/bridge/repo-authority-projection.json`. Commit source records before RAP generation; verify source fidelity, links, target/current distinction and unchanged active-ticket/financial-permission semantics; full validate and required hosted/convergence checks precede governed merge, followed by a separate projection-only permanent-main rebind. No runtime, tests, doctrine, public ADR, generator/schema, dependency or other-lane artifact change. A scoped recording correction/revert with regenerated RAP preserves history and does not revive research or activate work.


---

## 288. Founder RETAIN — partial-capital worked cases and architectural implications (2026-09-19)

**Decision ID / source / status:** Unnumbered Founder disposition; no D-number assigned or reserved. Founder Musalwa Hibajene explicitly approved the proposed immediate action: “I approved the proposed immediate action after which” the recommendation-only next-ticket command. This accepts the preceding drafted RETAIN disposition and reconciliation of its implications into the existing functional contract. The separate request for a recommendation does not approve or activate a successor. Founder Only / Internal Product and Architecture; no public ADR export. Effective repository reconciliation on permanent-main merge, followed by a separate verified RAP rebind.

**Disposition:** RETAIN `SE-REASON-001-PARTIAL-CAPITAL-001` as bounded documentary translation; ADOPT its architectural implications as target design constraints; DEFER unresolved policy/model/execution semantics; CONSIDER the informational interface and one later commitment-timing slice separately. Close only the completed nested exercise. Parent `SE-REASON-001` remains open with no active nested ticket. No further worked-case cycle is required or authorised.

**Evidence / rationale:** [The retained artifact](stability-engine/research/HEDGR_PARTIAL_CAPITAL_WORKED_CASES.md) contains four pairs/eight labelled fictional states, a minimum-input/output table and one candidate slice. Delivery PR #577 merged at `aa5f0fe66afefb1cda3a749c7237a426111e7f46`; separate permanent-main rebind PR #578 merged at `4280f13bf141e76c196e2ba12d63def0ce707c14`. Full validation, required hosted checks and convergence review passed; main ancestry and deterministic CURRENT projection with no conflicts and disabled permissions were verified. One low-severity coverage-language correction was resolved. The cases illustrate why obligations, usable access, timing and missing information matter beyond nominal balances. They are constructed examples with repeated controls, not independent observations, blinded validation, evidence of user value, route feasibility, general reliability or necessity of the full retained architecture. Coverage is conditional and considers one named obligation alone; it establishes no priority, earmarking or availability after competing claims.

**Architectural adoption:** Reconcile the ten approved distinctions in the [existing functional contract](stability-engine/HEDGR_STABILITY_ENGINE_FUNCTIONAL_CONTRACT.md#architectural-implications-retained-from-the-worked-cases): conditioned resources; envelope as reasoning scope; purpose/time/route-relative liquidity; bounded commitment context; claim-local uncertainty; event/state/interpretation separation; scoped traceable Engine outputs; Wallet consumption of Engine reasoning; arithmetic remainder distinct from capacity; and explainable broader posture rather than inference from balance alone. These constrain future authorised proposals without defining an executable schema, accepting F1–F4 or claiming implementation. The ledger remains financial-state authority; doctrine, ADRs 0013/0014/0015/0024 and default allocation policy remain unchanged.

**DEFER:** General capacity formula; buffer/reserve policy; F1–F4 posture mapping and aggregation; scalar scoring; yield-capacity logic; multiple/competing-obligation reasoning and prioritisation; live-input ingestion/authentication/freshness/consent/privacy design; and execution semantics including real route feasibility, custody, conversion and settlement. Unresolved dependencies are not an approved backlog or universal gates on unrelated bounded informational work. D-099 remains direction only and D-143 qualifications unchanged.

**CONSIDER LATER:** One separately authorised scenario-local commitment timing explanation: one fictional envelope, external resource and named commitment, access timing and known/unknown evidence, yielding one qualified Engine interpretation consumed by Wallet. The next architectural question is the informational interface **Financial State → Scoped Engine Interpretation → Wallet Presentation**. A later proposal may define how conclusions, reasons, scope, conditions and missing information survive that interface. Neither interface canonicalisation, design execution nor product implementation is activated; no second candidate programme or successor follows.

**Assumptions / risks / revisit:** Partial context may support useful local explanation, but comprehension, demand, cohort equivalence and product-market fit remain unproven. Risks include double counting, hidden competing commitments, inaccessible resources, stale/conflicting inputs, lost qualifications and unsupported capacity claims. Revisit the affected interpretation when evidence exposes these; do not fabricate certainty or make a new universal MVP gate. Founder owns material changes. Reversible disposition/contract correction must preserve evidence provenance and cannot revive consumed research or deferred lanes.

**Exact recording scope:** `AGENTS.md`; `docs/ops/HEDGR_STATUS.md`; `docs/ops/stability-engine/HEDGR_STABILITY_ENGINE_FUNCTIONAL_CONTRACT.md`; a top-level disposition notice only in `docs/ops/stability-engine/research/HEDGR_PARTIAL_CAPITAL_WORKED_CASES.md` preserving its historical body; generated `docs/ops/bridge/repo-authority-projection.json`. No new doctrine, sequencing surface, runtime, tests, dependency, generator, ADR export, participant artifact or other research edits. Commit source before deterministic RAP; full validation and required hosted/convergence checks precede merge, then separate projection-only permanent-main rebind. Only governed recording/delivery remains authorised by this disposition.

**Preservation:** Lane V `CLASS-A-VAL-002-WEEKEND-PREP-001` and its exact existing amendments remain unchanged; no sibling or new implementation ticket. Lane G/D-151 remains deferred, Lane N idle; §285 working audience remains reversible. D-146, D-143, D-099, frozen About/public narrative, existing Form, participant publication/distribution pause and human rehearsal/release duties remain unchanged. No custody, rails, provider, customer-money, live-input, yield, allocation, financial execution, model/parent acceptance or Class A/B/C widening. **NO CROSS-LANE EXECUTION IMPACT**.

---

## 290. Founder RETAIN — scoped semantic interface and responsibility boundary (2026-09-19)

**Decision ID / source / owner:** Unnumbered Founder disposition; no D-number assigned or reserved. Founder Musalwa Hibajene explicitly instructed “approved to record” after the drafted disposition based on the HedgrOps/Founder deliberation in “Review GTM Implications”. Founder Only / Internal Product Architecture. Effective repository reconciliation on permanent-main merge, followed by separate verified RAP rebind. No public ADR export or new doctrine layer.

**Disposition:** RETAIN the [scoped interface candidate](stability-engine/research/HEDGR_SCOPED_ENGINE_INTERPRETATION_INTERFACE_CANDIDATE.md); ADOPT Financial State → Scoped Engine Interpretation → Wallet Presentation and claim-integrity responsibilities as target semantic architecture; PRESERVE current EngineState/posture; DEFER executable contract and unresolved policies. Close only `SE-REASON-001-INTERFACE-001`; parent `SE-REASON-001` remains open with no active nested successor. Retention does not accept conceptual elements as executable fields, types, APIs or storage structures. No further authoring or coexistence work is activated.

**Evidence / rationale:** Delivery PR #583 merged at `c8d18dacac637faa1fea83cc6e23e9d197dd7bc2`; separate main rebind PR #584 merged at `bb1b200ceeb1b92af96b53018990e9e30a0c9354`. Authored `a755413` and distinct review `a82e407` remain separately retained. Verifier PASS with no actionable findings, full local/hosted checks, eight-state traceability, current-code compatibility and unchanged-input verification support bounded consistency and scope fidelity. Inherited-context visible-artifact review is not blinded or empirical validation. No real-data sufficiency, route feasibility, model validity/necessity, comprehension, demand or implementation readiness is established.

**Adopted responsibilities:** Financial facts/context supply the information basis without establishing authentication, custody, total wealth or a complete profile; ledger accounting authority remains unchanged. Engine owns the financial meaning of a declared question and its explanatory arithmetic/limits. Wallet owns faithful hierarchy, wording, formatting, progressive disclosure and interaction, without independently deriving or strengthening financial judgments. Preserve question/scope, conclusion, reason/supporting facts, material conditions, relevant unknowns, withheld conclusions and evidence/timing basis as one coherent explanation. This is not a prescribed object, service or provenance graph. The full adopted principles and deferrals are reconciled in the [existing functional contract](stability-engine/HEDGR_STABILITY_ENGINE_FUNCTIONAL_CONTRACT.md#scoped-semantic-interface-disposition).

**Claim integrity:** Facts and interpretations remain distinct; local coverage is not overall stability, reserves or capacity and assigns no priority/earmarking or availability after competing claims. Amount, ownership, location, movement and access remain distinguishable. Uncertainty limits dependent claims rather than erasing unaffected facts; unknown is neither zero nor deterioration. Arithmetic stays qualified. Observation/access/deadline/generation/evidence-validity times remain distinguishable where material; current updatedAt does not establish all of them. Necessary scope and conditions accompany the rendered conclusion; supporting detail may be disclosed progressively, but an unsupported stronger claim must not be displayed. Future semantics cannot depend on Wallet parsing prose or inferring meaning from wording; existing notices are not retired or replaced by this disposition.

**Posture / coexistence:** Preserve current EngineState, posture values, targets, notices, mock provider and timestamp semantics. The working hypothesis is local scoped questions alongside a possible future broader posture; today's predefined informational posture is not established synthesis of user facts. No mapping, aggregation, mutation, priority or override is accepted. Before participant-facing introduction of this candidate, separately resolve respective meaning, co-display, apparent tensions, Wallet implications and possible influence/override. Working default: no automatic influence or override. This is a bounded unresolved question, not an activated ticket, formula, new worked-case programme or gate on unrelated Lane V.

**DEFER:** Field names/types/identifiers/versioning/serialization/transport/persistence/module/API placement; source ranking/authentication/freshness/expiry/conflict/consent/live ingestion; competing obligations/partial fulfilment/valuation/resilience thresholds/buffers/capacity/F1–F4/scoring/yield/automatic posture aggregation. Resolve only when material to a separately authorised outcome. Deferral does not prevent semantic retention and supplies no executable approval.

**Reversibility / revisit:** Reversible through explicit later refinement/supersession preserving provenance. Revisit affected claims when qualifications are lost, evidence misrepresented, Wallet adds inference, or local claims appear to contradict posture without explanation. No financial unwind, provider commitment or customer promise is created. Founder owns material direction; governance records and scope remain controlling. Preservation, liquidity and visible risk remain binding.

**Exact recording scope / delivery:** `AGENTS.md`; `docs/ops/HEDGR_STATUS.md`; `docs/ops/stability-engine/HEDGR_STABILITY_ENGINE_FUNCTIONAL_CONTRACT.md`; top-level disposition notice only in `docs/ops/stability-engine/research/HEDGR_SCOPED_ENGINE_INTERPRETATION_INTERFACE_CANDIDATE.md`, preserving its historical body; deterministic `docs/ops/bridge/repo-authority-projection.json`. Commit source before RAP, full validation and required hosted/convergence checks before merge, then separate projection-only permanent-main rebind. No new doctrine, sequencing surface, D-number, ADR/code/test/model/participant artifact or other-lane edits.

**Preservation:** §288, D-143/D-099 limitations, D-146, existing Lane V weekend scope/amendments and Form, deferred G/D-151, idle N, frozen narrative, participant publication/distribution pause and human rehearsal/release conditions remain unchanged. No successor, parent/model acceptance, executable contract, runtime, product exposure, live data, provider, custody, rail, conversion, settlement, allocation or yield execution authority. **NO CROSS-LANE EXECUTION IMPACT**.


---

## 291. Founder adoption — institutional-load design (2026-09-19)

**Authority / status:** Founder Musalwa Hibajene explicitly instructed “action according to final HedgrOps review and adopt to repo once completed”. This authorises the three minor drafting amendments and adoption of all three Path B forks as **accepted design intent**, not activation of changed operating behaviour. The final *HedgrOps Governance Custodian Review — 2026-09-19* is advisory evidence supporting this direct disposition. Unnumbered internal governance / Ops design adoption; no D-number assigned or reserved, no public ADR export. Repository adoption takes effect on permanent-main merge, followed by the current separate verified RAP rebind.

**Accepted design:** [Institutional Load Design](governance/HEDGR_INSTITUTIONAL_LOAD_DESIGN.md) separates live present state from history, material authority review from mechanical provenance binding, and finite amendment authority from individual Founder-trigger evidence. The final amendments distinguish supplementary evidence from material verification changes, require durable reviewable trigger evidence, and replace the external conversation link with a historical review reference.

**Sequence amendment / authority:** Founder supplied the HedgrOps disposition “ACCEPT §291 AMENDMENT → RECORD SEQUENCE → KEEP OPERATING CHANGES INACTIVE UNTIL FORK-SPECIFIC ACTIVATION CONDITIONS ARE MET.” This adopts **Fork 1 → Fork 2 → Fork 3 pilot** as implementation order. The corrected activation table and explicit preservation of repo precedence below incorporate the two final drafting fixes. No further design review is required before separately authorising Fork 1 implementation; required implementation verification and governed delivery checks remain.

**Resulting state:** Institutional Load Design — **ACCEPTED**; implementation sequence — **ADOPTED**; Fork 1 — **VERIFIED; ACTIVE only on the explicit §292 effective conditions**; Fork 2 — **INACTIVE pending Fork 1 activation + separate implementation**; Fork 3 — **INACTIVE pending Fork 2 activation + bounded pilot**; existing procedures — **CONTROLLING**.

**Implementation authority:** This sequence does not activate work, create tickets or displace existing work. Each implementation must be separately named in §7 and bounded in §7a, including exact scope, exclusions, verification, rollback and effective conditions. Existing authority, source-first recording, permanent-main RAP rebind, amendment, QA and release procedures remain controlling until explicitly superseded through verified repo-native activation.

| Fork | Conditions for activation |
| --- | --- |
| **1 — Present-state authority** | Establish a canonical live §7/§7a surface from which current occupancy, permissions and exclusions can be understood without reconstructing history. Reconcile AGENTS pointers; retain clearly historical records; preserve or reconcile RAP source locators. Verify that historical material cannot supply current sequencing/occupancy authority, while accepted ADRs, active doctrine, AGENTS and other current higher-precedence sources remain controlling under repo precedence. Genuine current-authority disagreement still requires resolution. |
| **2 — Mechanical provenance** | After Fork 1 activation, separately implement and verify the distinction between material authority review, non-material mandatory-source binding, and changes causing no RAP event. Demonstrate common immutable permanent-main provenance, squash/rebase safety, fail-closed stale/mismatch/conflict handling, durable binding evidence and fallback to the existing governed procedure. Non-material binding must remove routine human governance routing rather than rename it. Reconcile operational guidance where necessary; ADR 0026 principles remain binding, with a superseding ADR required for any principle change. |
| **3 — Finite-envelope pilot** | After Fork 2 activation, separately authorise one bounded Class A, reversible, non-money, non-trust-critical pilot. Its envelope must identify the occupying outcome, eligible files/surfaces, permitted amendments, finite allowance or expiry, exclusions, nine unchanged conditions, verification, rollback, durable Founder-trigger evidence, consumption tracking and exhaustion rule. Pilot authority is limited to that envelope and supplies no general-use authority. |

**Fork 3 pilot disposition:** General activation requires retained pilot evidence showing explicit Founder triggers, no agent-inferred additional work, preserved finite limits, durable auditability, appropriate verification and no material boundary ambiguity. Eligible amendments must avoid rewriting an unchanged authority envelope. Successful delivery alone does not activate general use: explicit Founder disposition and repo-native activation are required. Exhaustion or expiry returns affected work to normal authority. Allowances cannot roll forward or renew silently. A failed or inconclusive pilot supplies no extension or general-use authority.

**State separation:** Track design acceptance, implementation, verification and effective status in the existing controlling record. Accepted does not mean implemented; implemented does not mean verified; verified does not mean active without explicit repo authority. Each fork remains inactive until separately authorised, implemented, verified and explicitly activated. Any mandatory-source changes still follow the binding process then in force.

**Rationale / trade-off / revisit:** Reduce repeated authority reconstruction, human provenance routing and envelope rewriting without weakening consequence boundaries. The assumed reduction in delivery load remains to be demonstrated through separately authorised implementation; renaming the same ceremony is insufficient. Revisit or narrow the affected fork if history supplies inferred authority, provenance cannot be verified, triggers become self-starting/undurable, an envelope widens without approval, or required verification weakens. Preserve capital, liquidity, visible risk, traceability and Founder decision rights. Reversible through an explicit scoped design correction or supersession preserving history; no runtime or financial unwind is involved.

**Exact recording scope / verification:** `docs/ops/governance/HEDGR_INSTITUTIONAL_LOAD_DESIGN.md`; `AGENTS.md`; `docs/ops/HEDGR_STATUS.md`; deterministic `docs/ops/bridge/repo-authority-projection.json`. Commit source before RAP generation; verify final-review fidelity, links, accepted-design/operating-state separation and unchanged active-ticket/financial flags; full validate and required hosted/convergence checks before governed merge, then separate projection-only permanent-main rebind. No live-history thinning, ADR/doctrine, runtime, tests, generator/schema, CI, dependency or other-lane artifact change.

**Preservation:** Current Lane V weekend scope, existing amendments, Form/#550 and release/rehearsal requirements; open Lane E parent with no active nested ticket after §290; deferred G; idle N; D-146; retained research limitations; frozen narrative; participant publication/distribution pause; Green retirement; all financial/execution boundaries remain unchanged. No implementation ticket, finite amendment envelope, parent closeout, model acceptance or standing delegation follows. **NO CROSS-LANE EXECUTION IMPACT**.


---

## 292. Founder authorisation — Fork 1 governance-surface refactor (2026-09-20)

**Authority / classification:** Founder Musalwa Hibajene explicitly instructed “I authorise Fork 1 based on HedgrOps guidance”. Adopt the *HedgrOps Fork 1 authorisation boundary* as governance-only / no execution widening / reversible authority-legibility refactor. §7 names this finite implementation as Fork 1; §7a bounds it. No new product ticket, nested occupancy, D-number, standing support lane or concurrency change is created. This narrowly supersedes §291's not-yet-authorised implementation state for Fork 1 only; operating activation remains conditional. Owner: Founder; bounded Repo Steward / Implementer: Codex, ACT_WITH_CONFIRMATION supplied by this instruction.

**Objective / preservation:** Make current occupancy, permissions, exclusions, operative flags, parallelism and stop conditions legible from canonical live §7/§7a. Clearly label completed material as historical/non-operative; move/reduce duplicated chronology while retaining traceability in archives, numbered records, ADRs and git. AGENTS points to canonical current authority and retains its standing execution contract. Historical material cannot supply current sequencing/occupancy; accepted ADRs, active doctrine, AGENTS and other current higher-precedence sources remain controlling under repo precedence. Do not resolve genuine current-source disagreement by presentation changes. Operator answers before/after must be substantively identical.

**Exact files (only as needed):**
- `AGENTS.md`
- `docs/ops/HEDGR_STATUS.md` — §2/§7/§7a presentation, current pointers and this finite delivery/effect record; numbered historical decisions otherwise preserved
- `docs/ops/governance/HEDGR_INSTITUTIONAL_LOAD_DESIGN.md` — status/effect pointers only
- `docs/ops/bridge/repo-authority-projection.json` — deterministic generation from committed sources
- `docs/ops/HEDGR_AUTHORITY_HISTORY_PRE_FORK_1.md` — historical STATUS presentation archive, not authority
- `docs/ops/governance/AGENTS_PRE_FORK_1.md` — historical AGENTS archive, not authority
- `apps/bridge-worker/scripts/generate-repo-authority-projection.mjs` — source-locator reconciliation only if needed; preserve all binding/freshness/conflict/schema/allow-list semantics
- `apps/bridge-worker/tests/rap-generator.test.mjs` — corresponding locator/history regressions only
- `apps/bridge-worker/tests/fork1-authority.test.mjs` — retained-brief, history/non-activation and equivalence verification
- `docs/ops/governance/HEDGR_FORK_1_VERIFICATION.md` — baseline, semantic-equivalence mapping, retained verification and limits

**Exclusions:** No naming/activation/closeout/reprioritisation of product or research tickets; no §7/§7a occupancy or active file/surface, exclusion, stop, rollback or verification-obligation change. No Controlled Parallelism, Class A/B/C, Green, participant release, trust/data/security, financial, architecture, doctrine or accepted-ADR meaning change. No runtime, UI, Form/data, provider, dependency, CI, RAP cadence/binding change (Fork 2), or finite amendment envelope (Fork 3). Existing Lane V work, open Lane E with no nested ticket, deferred G, idle N, release controls and frozen narrative remain unchanged. The known subordinate §2 historical lag may be explicitly relocated/labelled through this authorised presentation pass; no current conflict is silently reconciled.

**Verification / effective conditions:** Commit this source authority before RAP; full validate and required hosted/convergence checks precede permanent-main merge and separate projection-only rebind, then refactor. Retain baseline source revision and unchanged active-brief controls; verify identical active tickets, permissions, exclusions, flags, concurrency, stop/rollback and verification duties. Test that historical material cannot activate sequencing, missing live locators fail closed, current-source conflicts remain unresolved failures, and unchanged RAP binding/freshness rules hold. Review live-surface legibility with explicit answers to what is active, allowed, excluded and stopping work. Full validate, required hosted checks and retained implementation/verification evidence precede explicit Fork 1 effective recording and separate permanent-main rebind. Only Fork 1 may then become active; Fork 2/3 and any pilot remain inactive. No automatic successor.

**Rollback / kill:** Stop affected work if equivalence is lost, an active control is omitted, history becomes current authority, or current-source disagreement requires a substantive decision. Revert only this scoped presentation/locator change and regenerate/rebind under current procedure. Historical evidence and unrelated work remain intact. This permission is consumed by one verified refactor; no standing hygiene authority follows. **NO CROSS-LANE EXECUTION IMPACT**.


**Verified delivery / explicit effective record (2026-09-20):** Authorisation #592 merged at `831e85490480f8271529b0d331e18578fe9fa391`; separate authorisation rebind #593 merged at `8580c2639489c14c59e7010a0c4bcdf941b9e30f` and was verified before implementation. Refactor commit `451fc256b1ba3c81c957381751779aa9e591d122` and separate verification commit `4789450` are retained in [delivery PR #594](https://github.com/mhibajene/hedgr-copilot/pull/594). At checked head `40ac37ce7e31cbb592bdd7311b9d954e5d666481`, full local validation and hosted validate, typecheck/lint, build, browser/E2E, snapshots, evidence-pack and convergence review passed before this effective record was added. Final-head required checks still gate merge. [Retained verification](governance/HEDGR_FORK_1_VERIFICATION.md) records exact active-control comparisons, archives, history/failure regressions and limits; review evidence does not independently supply authority.

**Effect:** Under the direct Founder authorisation above, mark **Fork 1 ACTIVE on permanent-main merge of this verified effective record**. Operating use of the new representation follows only after the existing separate projection-only permanent-main RAP rebind is verified. Until those conditions are met, Fork 1 remains inactive. This is the explicit repo-native effective disposition, not inferred activation from design acceptance or test success. The one-pass implementation permission is consumed by verified delivery; there is no further implementation or successor by inference.

**Preserved resulting state:** Institutional Load Design **ACCEPTED**; sequence **ADOPTED**; Fork 1 **VERIFIED / ACTIVE subject to the effective conditions above**; Fork 2 **INACTIVE — separate authorisation, implementation and verification required after Fork 1 activation**; Fork 3 **INACTIVE — Fork 2 activation and separately authorised bounded pilot required before any general-use disposition**. Existing RAP cadence/binding, source-first/separate-rebind, in-ticket amendment, verification and release procedures remain **CONTROLLING**. V/E parents, sole nested WEEKEND-PREP-001, G deferral, idle lanes, frozen narrative, participant pause and financial/execution controls are unchanged. Rollback remains the scoped §292 revert/rebind; no standing delegation. **NO CROSS-LANE EXECUTION IMPACT**.

---

## 293. Founder authorisation — Fork 2 mechanical RAP provenance implementation (2026-09-20)

**Disposition / authority:** Founder Musalwa Hibajene expressly approved bounded implementation of Fork 2 based on the merged and verified [authorisation proposal](governance/HEDGR_FORK_2_AUTHORISATION_PROPOSAL.md) in PR #596. This is implementation authority only. The live §7 names the finite governance/tooling exercise and §7a bounds its exact files, outcome, exclusions, verification, stop and rollback. Source-first permanent-main merge and the existing separate verified RAP rebind precede implementation edits. Fork 1 remains active; no new product/research ticket, lane occupancy, D-number, standing support lane or cross-lane concurrency follows.

**Required result:** Material authority changes retain explicit Founder/repo review and recording. Mandatory-source changes with unchanged authority may receive mechanical permanent-main regeneration/binding without routine human governance initiation, interpretation, approval or shepherding as a separate event. Changes to neither material authority nor mandatory-source content cause no RAP event solely because delivery occurred. Automation cannot silently decide an ambiguous material question. Simply renaming or partially automating the existing human-governed sibling PR does not satisfy this result.

**Operating status / effective rule:** Fork 2 remains **INACTIVE**. Implementation, tests and merge do not activate it. Existing source-first, governed PR, separate permanent-main RAP rebind and failure procedures remain controlling. A later explicit repo-native effective record requires complete implementation, independent and hosted verification, real protected-main provenance and durable binding evidence, then a separate verified main rebind under the procedure still in force. No partial delivery supplies operating authority. Fork 3 implementation/pilot is not authorised.

**Credential and stop boundary:** Any automation identity, repository setting or change outside §7a's exact scope needs separate control. If a bot-generated change needs human check approval, cannot prove permanent-main source integrity, weakens fail-closed behavior or lacks reliable fallback, stop the affected work and retain the existing procedure. Do not bypass branch protection, checks, ADR 0026 or repo precedence to make the mechanism appear complete. Participant release, financial and Green boundaries are unchanged. **NO CROSS-LANE EXECUTION IMPACT.**

## 303. Founder direction — Product Experience Lead institutional adoption (2026-09-24)

**Disposition / authority:** Founder Musalwa Hibajene instructed the Repo Steward to act according to the supplied Product Experience Lead Institutional Adoption Brief, including its conditional Founder adoption statement. RETAIN the proposed role architecture and authorise only bounded repo-native institutional codification. This direct instruction is the Founder authority for the finite documentation task `PRODUCT-EXPERIENCE-LEAD-ADOPTION-001`; §7 / §7a is its live scope and start control. The brief is an input to this decision, not an authority source by itself. No D-number is assigned or reserved.

**Exact scope and sequence:** First record this source authority in `AGENTS.md` and `docs/ops/HEDGR_STATUS.md`, merge it to permanent main, and separately verify a projection-only RAP rebind. The current `AGENTS.md` header-date update also requires the two exact metadata fixture expectations in `scripts/bridge/rap-provenance-rebind.test.mjs` to follow that date. The §7 clarification from “No successor” to “No Lane V successor” also requires the one exact sequencing expectation in `apps/bridge-worker/tests/fork1-authority.test.mjs` to follow that wording. No test logic or assertion change is permitted. Then create `docs/agents/skills/codex-product-experience-lead.md` and add one matching, non-authoritative Product Experience Lead entry to `AGENTS.md` §9. Use the existing role-skill directory and §9 list; create no second registry. A later source closeout may record verified file and review evidence, but may not grant a first role task or broaden the role. The generated RAP is projection only. No other files are in scope absent a new source amendment.

**Adoption boundary:** `PROPOSE_ONLY` means read-only inspection and candidate experience proposals for a named audience, subject to Founder / HedgrOps review. The role owns journey structure and placement of accepted information/actions; Human Narrative Lead owns candidate participant-facing wording when material new or revised language is needed. Verifier / Product Assurance remains independent; Implementer needs a separate active ticket; Repo Steward retains source reconciliation. Browser evidence, participant evidence, and Product Experience interpretation remain distinct. A role title, §9 listing or canonical skill cannot activate a task, approve output, release participants or create Green delegation.

**Pre-existing discrepancy:** `docs/agents/skills/codex-human-narrative-lead.md` exists and historic NARRATIVE-007 authority adopted that role, but current `AGENTS.md` §9 does not enumerate it. This task must report that discrepancy. Human Narrative Lead is not added to §9 or otherwise amended by this decision; any paired reconciliation needs separately named Founder scope.

**Verification / stop / rollback:** Check the complete role contract, source hierarchy, links and §9 representation against the brief and current repo sources. Obtain bounded independent Verifier findings on the adoption diff, including the brief's authority-confusion scenarios; findings do not themselves constitute Founder acceptance. Stop on a current-source conflict, an absent or conflicting canonical path, need to edit another role, or a product/research/participant/financial consequence. Roll back only this source notice, §7 / §7a / §303 support state, Product Experience §9 entry and canonical skill, followed by separate RAP rebind. Preserve the original Human Narrative discrepancy as a disclosed issue.

**Exact fixture amendment:** Draft role PR #657 exposed one historic Fork 1 equivalence fixture tied to the entire `AGENTS.md` standing contract. Add only the new Product Experience Lead §9 entry to that test's normalization after this source amendment merges and receives a separate permanent-main RAP rebind. The archived source remains immutable; the test must still compare every pre-existing standing rule exactly. This is test reconciliation for the authorised role registration, not a change in role or execution authority.

**Verified registration and finite-task closeout:** Founder adoption source #655 merged at `4f051d23befee5b45e72668bc14aaa68ce2ba638`, with separate RAP rebind #656 at `bce6ed1c2144c4fc67b8fc6e218a0a0a7ccac28f`. The exact historical fixture amendment #658 merged at `9801b831553f57dc5840c9b8364eeeabab0c4504`, with separate rebind #659 at `bcce6c0cd55313cdf535a0f01ce7d22fd07eac92`. Canonical `docs/agents/skills/codex-product-experience-lead.md`, AGENTS §9.8 and the bounded fixture normalization merged in #657 at `16b5405f77890db72104b9932dcb771b4da41227`; projection-only main rebind #661 merged at `01d5fe4ac4c2728494a3af7a4e5e5c98f82d7f24`. The role skill declares `PROPOSE_ONLY`, current-source hierarchy, evidence limits, Human Narrative handoff, stop conditions and proposal output; §9.8 is discoverability and a binding role boundary, not task authority. References resolve and no parallel role registry was created. Distinct independent Verifier PASS covered the brief's authority-confusion scenarios and the final fixture lookahead; focused Fork 1 5/5, Bridge 49/49, full local validation (906 frontend tests, typecheck/lint and trust/projection checks), hosted build/validate/E2E and independent convergence passed. The Human Narrative Lead skill remains absent from §9; no change to that role or its registration was authorised. Treat Product Experience Lead as registered after #661, with no first task activated. Close only `PRODUCT-EXPERIENCE-LEAD-ADOPTION-001` when this source record reaches permanent main and receives a separate verified projection-only RAP rebind. No D-number is assigned or reserved; no standing support envelope follows.

**No cross-lane effect:** Lane V and E parents, deferred G and weekend duties, idle Lane N, separately released Digital Feedback v1 Founder custody, paused moderated v2.1 and Stability route, frozen narrative, Green revocation, financial posture and Fork 2/3 state remain as in §7. No first Product Experience assignment, §302 reopening, runtime, research method, participant exposure, response collection, publication, implementation or standing support authority follows. **NO CROSS-LANE IMPACT.**

## 326. Founder disposition — PR Posture Remediation (2026-09-28)

**Decision:** On 28 September 2026 the Founder issued APPROVE WITH AMENDMENTS on the Repo Steward finding that Hedgr's delivery architecture had outgrown the earlier PR posture. Recurring merge-before-verifier events on PRs #680, #685, #721 and #722 are accepted as a material repo-governance gap, not primarily as an implementation-agent failure. The Founder should not become the routine human merge gate. Ordinary bounded implementation, verification and merge completion should proceed through the governed agent/repository system after upstream Founder judgement. At 08:53 AWST the Founder amended this source record to include #722 as the fourth known deviation.

**Standing rule:** Binding invariant in `AGENTS.md`. Procedure in `docs/ops/runbook.md` → PR Posture. External Codex operator skill `hedgr-pr-posture` remains the richer execution procedure and is not copied into repo authority. Sequence: DRAFT → IMPLEMENTED → VERIFYING → VERIFIED → AUTO-MERGE ELIGIBLE → MERGED; a head change returns the PR to VERIFYING. Auto-merge is retained and may be enabled only after an independent verifier has reported PASS against the current PR head SHA and all other applicable repository and ticket gates are satisfied. Merge eligibility is repository merge only; it does not widen ticket authority or imply launch/release approval. Ticket gates may be stricter, never looser. `product:approved` / `qa:approved` (and area/risk labels) are descriptive metadata only.

**Mechanical gate:** `.github/workflows/verifier-gate.yml` sets commit status `hedgr/verifier` from exact-SHA comment attestations. Labels are not the merge token. At this recording, classic branch protection on `main` requires `E2E smoke (@hedgr/frontend)` only; `hedgr/verifier` is not yet a required check (Founder-only settings change, surfaced separately). [Note 2026-10-05: superseded for current protection by §331 / runbook PR Posture (`validate`, `E2E smoke (@hedgr/frontend)`, `hedgr/verifier`).] RAP rebind after this source merges is a separate authority-binding sequence.

**#721 sequencing note (third known merge-before-verifier deviation):** PR #721 was squash-merged at `1b1ca1e6f8b4d8f3544a9a48987b737603d0be48` at 08:19:51 AWST on 28 September 2026 from the `mhibajene` account. Labels were applied and draft status lifted about six seconds before merge. The merged tree is identical to head `a748172`. Production deploy Ready 08:20:39 AWST. Ticket `CLASS-A-VAL-002-HOME-EXPERIENCE-001`. Process compliance is kept distinct from technical correctness; this sequence is not reclassified as compliant because a later verification passed. Prior deviations: #680 / §312; #685 / §314. Later the same morning: #722 (fourth).

**#721 retrospective verifier verdict (technical correctness only):** Independent retrospective verification of merged SHA `1b1ca1e6f8b4d8f3544a9a48987b737603d0be48` is **PASS WITH NOTES**. Notes recorded at the time of review: `HOME_EXPERIENCE_QA.md` was missing; live mode was untested; live-copy tension was observed. The merge-before-verifier process deviation remains in force.

**#722 sequencing note (fourth known merge-before-verifier deviation):** PR #722 (`CLASS-A-VAL-002-HOME-EXPERIENCE-001` T2) squash-merged as `4c99e0b95bdbb8a7a70573abca24cf625e1a8cba` (16 files; 2 commits). Opened 08:35:23 AWST and auto-merged 08:41:59 AWST on 28 September 2026. Auto-merge was enabled from the `mhibajene` account. The PR carried `product:approved` and `qa:approved`. No verifier report appears in the PR record before merge (the only PR comment is Vercel’s). At the time, the only required status check on `main` was `E2E smoke (@hedgr/frontend)`, so auto-merge completed once that passed; the approval labels therefore functioned as de facto merge authority, which is the gap the disposition closes (§6). GitHub Production deployment `6700071345` for this SHA recorded success at 08:42:53 AWST (`Deployment has completed`). Process compliance is kept distinct from technical correctness; this sequence is not reclassified as compliant because later remediation or verification occurred.

**#722 retrospective verifier verdict (technical correctness only):** Independent retrospective verification of merged SHA `4c99e0b95bdbb8a7a70573abca24cf625e1a8cba` is **FAIL**. The merge-before-verifier process deviation remains in force. Technical defects were remediated by #724 (merged `5ab40b419c4ae027721c78ef7eb4d78f39a7bce0` from verified head `712028c`). That remediation does not reclassify the #722 merge sequence as compliant.

**Preservation:** Do not change Home ticket scope or open findings in live §7a. Do not widen into unrelated CI redesign, product implementation, release decisions or agent-role restructuring. **NO CROSS-LANE IMPACT.**

## 331. Founder disposition — PR Posture execution refinement (2026-09-29)

**Decision and observed gap:** Founder Musalwa Hibajene approved this source-first repository-process refinement after the New Marker closeout source #744 and separate RAP rebind #745. The Verifier's PASS comment on #745 was blocked when its READ_ONLY brief was interpreted to prohibit every PR write; #741–#745 were each marked ready and merged manually; and #710 merged a head changed about 15 seconds after ready without fresh verification. At the time this gap was found, classic `main` branch protection required `E2E smoke (@hedgr/frontend)` and `hedgr/verifier`, required an up-to-date branch (`strict=true`), and enforced for admins. Auto-merge was available and no rulesets applied. `validate` ran but was not a required status check.

**Approved procedure:** Once implementation is complete, the implementing or steward agent updates the branch under the owner's account, lets current-head checks start, and may mark the PR ready and arm auto-merge when applicable ticket gates permit. The independent Verifier remains READ_ONLY except for one `Hedgr-Verifier:` attestation comment in the exact runbook format on the PR and reviewed head. Its brief must expressly allow that write; it re-reads the current PR head immediately before posting and aborts on a mismatch. Implementers and stewards never post attestations despite the shared Founder GitHub account. Required `validate`, `E2E smoke (@hedgr/frontend)`, exact-head `hedgr/verifier`, and strict branch protection prevent merge until the current up-to-date head receives an eligible independent PASS and all applicable gates pass. Admin enforcement applies. If `main` moves after PASS and the PR is behind, the steward updates under the owner's account and re-launches an independent Verifier on the new head without Founder intervention. A new head invalidates the earlier PASS. Keep at most one PR in the merge step at a time. This refines procedure and does not weaken the six-point standing PR invariant.

**Boundary and sequence:** Recommendation 4, the Fork 2 mechanical RAP rebind and mechanical attestation for projection-only PRs, remains deferred and inactive. The Founder added `validate` to main's required checks on 2026-09-29 as part of this disposition. Any harness permission rule remains a Founder-owned action. This is repository process only. It creates no lane or ticket occupancy, participant, financial or cross-lane authority. Merge this authority source first, then complete a separate verified permanent-main projection-only RAP rebind. **NO CROSS-LANE IMPACT.**

## 336. Founder doctrine alignment — Stability Engine allocation-envelope scope; ADR 0027 Accepted (2026-10-05)

**Date:** 2026-10-02 (amendment approved); 2026-10-05 (ADR acceptance and public-export confirmation, ~09:47 AWST, in conversation with HedgrOps)

**Status:** **ACCEPTED** — minimum doctrine amendment and ADR 0027; effective on permanent-main merge, followed by a separate verified projection-only RAP rebind; no ticket or implementation activation

**Decision ID:** Internal **D-152** ↔ ADR **0027**

**Decision type:** Architecture / engine-authority boundary

**Strategic horizon:** Short-term MVP doctrine alignment with long-term institutional relevance

**Visibility:** ADR 0027 is Public; the Founder confirmed export of the engine-boundary decision only. The underlying §286 partial-capital strategy, audience and GTM content remain Founder Only.

**Problem / trigger:** §286 / §288 / §290 adopted the partial-capital direction and the "Hedgr allocation envelope" ("The portion of capital the user intentionally places under Hedgr's stability reasoning") without amending doctrine. Active doctrine still permitted a whole-deposit / automatic-allocation reading: Stability Engine §1 "core capital management system", Invariant 5 "canonical allocator of user capital within the Hedgr system", Default Allocation Policy Art. I "All retail deposits are automatically allocated… mandatory", Internal Stability Model §II.A, and `.cursorrules` §IV. The Founder assessed the direction as ABSORBED BUT UNDER-SPECIFIED.

**Founder decision:** ADOPT ADR 0027 and the minimum amendment:
- `docs/doctrine/hedgr-stability-engine.md`: v1.1; §1; new §1.1; §4 preamble; Invariant 5.
- `docs/doctrine/hedgr-default-allocation-policy.md`: Art. I.
- `docs/doctrine/hedgr-stability-model™ (Internal).md`: §II.A.
- `.cursorrules` §IV.

Engine scope and Invariant 5 are limited to the user-selected allocation envelope. The default split applies within it. The envelope defines what Hedgr may reason about and grants no authority to move, rebalance or act on capital. "Allocation envelope" is distinguished from D05 constitutional risk envelopes. This supersedes only §286's "No public ADR export or doctrine amendment" clause, for this scope; §286 / §288 / §290 are otherwise unchanged.

**Deliberate non-changes:**
- Default Allocation Policy Art. II is unchanged: it is adjacent to the Art. VI buffer-minimum parameter, and Art. I scoping governs.
- No D05 edit: the engine-doctrine disambiguation suffices.
- Active Doctrine Index membership and `.cursorrules` §II precedence are unchanged.

**Liquidity / Art. VI:** No buffer minimum, exposure cap, yield-deployment rule, withdrawal path or treasury behaviour changes. Liquidity impact: none.

**Explicit non-authorisation:** No mandate primitive, delegation ladder, moat hypothesis, D05 narrative change, runtime / code / `EngineState` / test / copy / schema change, envelope capture or consent design, execution, custody, conversion, settlement, routing, rebalancing, Class B / Class C, customer-money, ticket or sequencing change. ADRs 0011 / 0013 / 0014 / 0015 unchanged. F1–F4, the scoped-interface candidate and §288 / §290 deferrals remain as recorded.

**Current-ticket consequence:** None. Nested Lane V §334 and its reserved §335 closeout are unchanged. [Note 5 Oct 2026: §335 closeout merged as #756 before this record merged.] Lane E has no nested occupancy, Lane G is deferred and Lane N is idle. **NO CROSS-LANE IMPACT.**

**Reversibility:** Supersede ADR 0027 and revert the paired doctrine and `.cursorrules` passages, preserving history. No financial unwind or customer commitment.

**Revisit / kill criteria:** As in ADR 0027 — envelope not understood or misleading; envelope treated as authority to act; a later mandate / execution ADR; Founder revision of §286.

**Strategic pillar alignment:** Capital Preservation Above All; Liquidity First; Stability Before Speculation; Security and Trust; Risk Visibility. No tension.

**ADR treatment:** ADR 0027 Accepted and exported at `docs/decisions/0027-stability-engine-scope-is-the-user-selected-allocation-envelope.md`; indexed in `docs/decisions/SPRINT-2-ADR-INDEX.md`.

**Exact recording scope:** the ADR; `docs/decisions/SPRINT-2-ADR-INDEX.md`; the three doctrine files above; `.cursorrules`; this section; deterministic `docs/ops/bridge/repo-authority-projection.json`. No other file.

**RAP treatment:** Commit the authority-bearing sources before RAP generation. After squash merge, complete a separate projection-only permanent-main RAP rebind. Never project uncommitted doctrine as permanent-main authority.

## 339. Founder decision — cold-read supersession (`OPS-COLD-READ-SUPERSESSION-001`, 2026-10-05)

**Date:** 2026-10-05

**Founder decision:** ~18:31–18:32 AWST.

**Founder approval to record:** Musalwa Hibajene, 5 Oct 2026 at 18:34 AWST (“Yes, record the cold-read supersession: docs PR and its rebind, each verified, then merge.”).

**Status:** docs-only Founder-decision record. No ticket is activated. Nothing is released. Occupancy remains parent `CLASS-A-VAL-002` and parent `SE-REASON-001` with no nested Lane V ticket. The RAP permanent-main rebind for this source follows separately.

**Decision:** There is no separate internal cold read for the Sarah/Daniel research route.

**Rationale:** The Founder's reviewers are a scarce, trusted feedback pool; several would be both cold readers and participants; the Founder does not want them seeing every micro-change. The route is interrogated rigorously in-house, then released for participant feedback.

**Release gate that replaces the cold read:**
1. An internal hostile read of Sarah and Daniel in every currency, checking for anything that reads as live money, advice, an automatic split or a promised outcome, and that the limits line holds. The zero-harmful-readings guard is kept and moves before exposure. Agent reads are now the gate rather than being excluded.
2. A comprehension check by Sue (Human Narrative Lead) and a flow check by Kip (Product Experience Lead), consolidated by HedgrOps with the hostile read into one release verdict sorted into blocking and fix-later.
3. A separate release ticket (not opened by this record) with the tester pool and a short protocol; the first question to participants is "what does Hedgr help with?", so the cold-read signal is still captured from the first fresh readers.

**Knock-on:**
- Both open cold-reader items are closed (no cold-reader list; the question of whether an internal cold read counts as participant exposure is moot).
- Participant exposure starts at release under the release ticket.
- In the Dynamic Stability Testing sequence, the Sarah/Daniel participant release replaces the Daniel cold read as the static-comprehension baseline; everything else in that sequence holds (the §302 review, then the ticket, then Lane E activation, then the build).
- Release still waits on the gate verdict.
- The research route stays unreleased.

**Explicit non-authorisation:** This record does not open or activate a release ticket, occupy a nested Lane V ticket, change parent occupancy, amend doctrine or ADRs, or release the research route. **NO CROSS-LANE IMPACT.**

## 343. Founder decision — D2 obligation-anchored progress as hypothesis only (`OPS-D2-DISPOSITION-001`, 2026-10-05)

**Date:** 2026-10-05

**Founder decision:** 21:00 AWST — option B (hypothesis only).

**Founder approval to record:** Musalwa Hibajene, 5 Oct 2026 at 21:01 AWST (“you can record the D2 disposition”).

**Status:** docs-only Founder-decision record. No ticket is activated. No D-number. Nothing is released. Occupancy remains parent `CLASS-A-VAL-002` and parent `SE-REASON-001` with no nested Lane V ticket. The RAP permanent-main rebind for this source follows separately.

**Decision:** Record “obligation-anchored progress” (tracking savings against a specific future payment and keeping that relationship visible) as a research hypothesis / product-thesis candidate only. It is not product direction, not accepted capability, and not a claim Hedgr currently makes or builds.

**No-claim fence (retained):** Participant-facing surfaces must not use “anchored to the obligation”, “progress relative to the USD obligation”, “what your money means relative to the obligation”, or paraphrase. Existing Holds that keep D2 out of research copy remain in force.

**Evidence path (not activated):** Dynamic Stability Testing is the natural later evidence path; any such work must keep the no-claim fence. This record does not open that ticket, activate Lane E, amend the canonical story, or authorise Engine/Wallet/ledger work.

**Knock-on:**
- The open “Founder decision required” D2 lines in weekly reviews (and their AGENTS echoes of live §7) close by pointing to this §343 disposition.
- D2 remains held out of copy; the research route stays unreleased.
- No nested successor is named.

**Explicit non-authorisation:** This record does not open or activate any ticket, occupy a nested Lane V or Lane E ticket, assign a D-number, change parent occupancy, amend doctrine or ADRs, revise the canonical story, or release the research route. **NO CROSS-LANE IMPACT.**

## 346. Founder disposition — TDD standing build posture (`OPS-TDD-POSTURE-001`, 2026-10-06)

**Date:** 2026-10-06

**Founder disposition:** RETAIN — TDD (red → green → refactor) is the standing build posture for every future Engine and Home runtime §7a brief.

**Founder approval to record:** Musalwa Hibajene (repo owner `mhibajene`), 6 Oct 2026 at ~06:34 AWST. Same-source amendment: 6 Oct 2026 at ~06:41 AWST, fold the smallest-durable-change-then-prove-the-real-result principle into this same S1 record.

**Status:** docs-only Founder-decision record. No ticket is activated. No D-number. Occupancy remains parent `CLASS-A-VAL-002` and parent `SE-REASON-001` with no nested Lane V ticket. The RAP permanent-main rebind for this source follows separately. Required checks and branch protection are unchanged.

**Decision:** Record the following as binding for every future Engine and Home runtime §7a brief:

1. Every runtime §7a brief must name at least one test that fails before the change and passes after it. That test is an Acceptance Criterion, and its path is in the file allowlist. Use a Vitest contract for engine, balance and copy invariants. Use a hermetic Playwright case when the behaviour is user-visible on a route.
2. The Implementer's first commit on a runtime PR is the failing test, unless the brief records an explicit Founder waiver.
3. The independent Verifier confirms that the named tests exist, assert what the brief asks for, and pass in hosted CI on the exact head SHA. Verifier PASS remains an attestation gate and does not replace tests.
4. Stability Engine slices use the three testable properties of "stable" in `docs/strategy/stability-engine-pack.md` as their test contract: same inputs give the same read; changing one input moves only the explained parts; an engine change moves nothing else unless deliberate.
5. Any new Flask/backend surface in a ticket gets a pytest case in the same PR.
6. Docs/authority PRs stay docs-first. Their checks are fixture/authority tests, not product TDD.
7. Dynamic Stability Testing and the Lane E interpretation suites (IT-*) stay research-only and out of product CI until separately opened by the Founder.
8. This disposition activates no ticket, launches no Implementer for runtime work, changes no occupancy, and changes no required checks or branch protection.

**Same-record addition (~06:41 AWST):** Record “smallest durable change, then prove the real result” as a standing non-negotiable (HedgrOps pstack: laziness / subtract-before-add / prove-it-works). Make the smallest change that meets the brief. Prefer removing or reusing over adding new files, abstractions or surfaces. Prove the change against the real behaviour or artifact (a test, a hermetic run, a production probe where the brief names one), not just that it compiles or that CI is green.

**Knock-on:**
- `AGENTS.md` §7 Testing Standards carries the TDD binding rule. The existing "Behavior changes should ship with corresponding test updates unless explicitly waived" line remains; Engine/Home runtime briefs are tightened to named red→green tests.
- `AGENTS.md` §4 Non-Negotiables and `.cursor/rules.md` carry the smallest-durable-change-then-prove principle.
- Implementer and Verifier skills carry matching one-line TDD duties.
- No nested successor is named.

**Explicit non-authorisation:** This record does not open or activate any ticket, occupy a nested Lane V or Lane E ticket, assign a D-number, change parent occupancy, amend doctrine or ADRs, change required checks or branch protection, or launch runtime implementation. **NO CROSS-LANE IMPACT.**

## 347. Founder decision — Stability Engine spec lock (`OPS-SE-SPEC-LOCK-001`, 2026-10-06)

**Date:** 2026-10-06 (AWST)

**Founder approval to record:** Musalwa Hibajene (repo owner `mhibajene`), 6 Oct 2026 (AWST), in session: “lets work on 2 and then 1. I believe the work spec was already updated so happy to lock that in.” This answers the steward recommendation to record a docs-only lock of the spec already written in `docs/strategy/stability-engine-pack.md` (Founder-reviewed refresh `9068f0f`), with the ledger-only residual tidy, using the §343 / §346 source-first and separate permanent-main RAP rebind pattern.

**Status:** docs-only Founder-decision record. No ticket is activated. No D-number. Occupancy remains parent `CLASS-A-VAL-002` and parent `SE-REASON-001` open with no nested ticket. The permanent-main RAP rebind for this source follows separately.

**Foundation layer:** **Stability** under `docs/strategy/PHASE-SEQUENCING-2026-10-05.md`. Spec ownership remains with the Founder.

**Decision:** Lock the following existing spec text faithfully from the pack; this records the lock, not new spec content.

### Definition of stable — locked

> Same inputs, same read. When an input changes, only the parts of the read that input explains change. Nothing else changes unless the engine is deliberately changed.

**Test contract:** The pack's three testable properties are already the standing test contract in §346, decision 4, and AGENTS §7. That existing contract is cross-referenced here without creating a new rule.

### Two meanings — kept separate

**Two meanings must not be blended.**

- **Engineering determinism:** the engine's behavior doesn't change unless someone intends it to.
- **Hedgr "stability":** about the user's capital (what holds for them when the world moves).

### Implementation order — locked

1. **Daniel first**
2. **Sarah second**
3. **SME held**

### First thin vertical slice (Daniel) — locked, not activated

**One saver, one currency pair, one user-declared holding** — the full path from input to read, nothing more.

The holding is fixture input with stubbed FX and hermetic CI. Hedgr only reads it. Per ADR 0027 and doctrine (advisory, never directive), Hedgr does not recommend or run a hedge. **"Hedge" stays out of anything a user sees.**

As the Daniel inventory seed states: “Hedgr only reads it; it does not recommend or run FX strategies”.

### Language guard — locked

Do not use "hedge" / "hedging" in participant-facing or product copy for this slice. Prefer **user-declared holding**, **dollar-linked portion**, or **read-only FX display**. Matches shipped Daniel limits ("Hedgr plays no part in it") and ADR 0027 / doctrine: advisory, never directive.

**Residual tidy (§345):** Remove the retired `NEXT_PUBLIC_BALANCE_FROM_LEDGER=true` line and its two comments from `env/templates/frontend.env.schema`, and remove the deleted `apps/frontend/lib/state/wallet.ts` row from the current platform-boundary register. Neither residual has runtime effect. Rollback remains a single revert of #779 under §344 / §345.

**Live surfaces:** §7 and the AGENTS live echo point to this decision. The pack changes only its Status line, definition lock label and lock pointer. Authority-test fixtures and the separately committed generated branch RAP follow the §346 / #782 pattern; a separate verified projection-only permanent-main RAP rebind follows source merge.

**Explicit non-authorisation:** This record does not open or activate any ticket (including the Daniel slice), launch runtime, change occupancy, assign a D-number, amend doctrine, ADRs or `.cursorrules`, change required checks or branch protection, release the research route, or occupy Lane E/G. The Daniel slice still needs its own Founder activation and source-first §7/§7a brief. **NO CROSS-LANE IMPACT.**

## 352. Founder disposition — Engineering Operator registration (`OPS-ENGINEERING-OPERATOR-001`, 2026-10-08)

**Date:** 2026-10-08 (AWST)

**Founder decision:** Musalwa Hibajene (repo owner `mhibajene`), 8 Oct 2026 at 19:45 AWST: register Dex as **Engineering Operator** (not Coordinator, not Synthesizer), with scope covering operational awareness, execution planning, delegation, coordination, operational hygiene and escalation; `READ_ONLY` by default and `ACT_WITH_CONFIRMATION` for bounded engineering operations.

**Founder approval to record:** Musalwa Hibajene, 8 Oct 2026 at 19:56 AWST: “Founder disposition: APPROVED — proceed with the bounded registration lifecycle.”

**Status:** docs-only Founder-decision record, following the §346 / §347 finite-record pattern. No ticket is activated. No D-number. Occupancy is unchanged: parents `CLASS-A-VAL-002` and `SE-REASON-001` remain open with no nested ticket. The permanent-main RAP rebind for this source follows separately; the registration is effective only after that rebind is independently verified and merged.

**Registration:** AGENTS §9.11 Engineering Operator is registered as an institutional capability with an `AGENTS.md inline` contract. Dex, a persistent agent in the MonoCode environment, is its operating instance (Dex (§9.11)). MonoCode is an operating environment, not an authority surface. Registration establishes identity and boundaries only (AGENTS §9 Role Registration Contract); the delegation below is granted by this Founder record, not by registration.

**Initial authorisation vs routine coordination:** The initial authorisation of an objective is Founder-only and must be recorded repo-natively (an active §7 / §7a ticket or appropriate Founder record). Once an objective is so authorised, Dex may coordinate implementation and review sessions within that scope without repeated Founder approval for routine delegation, unless the active brief sets a stricter gate. Routine delegation includes session routing, bounded worktree allocation, coordinating implementers and initiating independent verification through established mechanisms. Dex cannot expand the authorised objective, activate new tickets or bypass existing gates; any step beyond the authorised scope escalates to the Founder.

**Operating model:** Founder → Dex (Engineering Operator) → Implementers / Orchestrators → Independent Verification; Barry oversees stewardship. Dex is the Founder's primary Engineering Operator within MonoCode, especially in focused development sessions. The Founder retains strategy and activation. Barry remains Repo Steward for governance records and PR mechanics. HedgrOps retains its existing institutional responsibilities. Implementers deliver bounded implementation; independent Verifiers alone issue attestations. Dex complements these roles and creates no new governance or approval layer.

**Boundaries:** Dex may not activate, select or prioritise tickets, expand approved scope, modify product strategy, doctrine or governance, edit repository content, open or merge PRs, arm auto-merge, alter repository settings or protections, bypass verification or other gates, post `Hedgr-Verifier:` attestations, or assume authority over Repo Steward, HedgrOps, Implementers or Verifiers.

**Explicit non-authorisation:** This record activates no ticket or development work, changes no occupancy, assigns no D-number, creates no Green delegation envelope (§6g / ADR 0025), amends no doctrine, ADR or `.cursorrules`, changes no test fixtures, verifier requirements, ticket-activation rules, required checks or branch protection, and releases nothing. TDD §346 does not apply (docs/authority record). **NO CROSS-LANE IMPACT.**

## 353. Founder disposition — numbered-record contiguity and placement (`B-P2-min`, 2026-10-08)

**Date:** 2026-10-08 (AWST)

**Founder approval to record:** Musalwa Hibajene (repo owner `mhibajene`), 8 Oct 2026 at ~21:59 AWST: “B-P2-min — APPROVED, sequentially after P0. Bounded, verbatim relocation of embedded §323–§352 into one contiguous numbered-record region. Adopt ascending record placement at EOF for future records. Preserve every record's content, historical references and evidence. Require hash, line-multiset, RAP and independent-verification checks. Use the minimum new finite authority record required. Do not modify active occupancy or execution boundaries.”

**Status:** docs-only Founder-decision record, following the §346 / §347 / §352 finite-record pattern. No ticket is activated. No D-number. Occupancy is unchanged. The permanent-main RAP rebind for this source follows separately.

**Relocation:** Records §323–§352 had been inserted newest-first inside §7a. They now follow §322 in ascending order. Each record is byte-identical to its prior text; only its position changed. §7a now runs contiguously from its heading to `## 8.`. Git history keeps the prior layout. §52's earlier placement between §44 and §45 is outside this relocation and is unchanged.

**Placement convention:** Each new numbered record, starting with this one, is appended at the end of this file after the highest-numbered record. Numbered records are not inserted inside §7 or §7a.

**Check:** `apps/bridge-worker/tests/status-record-order.test.mjs` fails if a numbered record appears inside §7 or §7a, if records after `## 8.` are not in ascending order, or if a record number repeats. TDD §346 item 6 applies: this is a docs/authority change checked by an authority test, not product TDD.

**Explicit non-authorisation:** This record activates no ticket or development work and changes no occupancy, §7 or §7a text, execution boundary, existing test or fixture, verifier requirement, required check or branch protection. It changes no RAP materiality rule, adds no rebind automation and keeps Fork 2 inactive. It amends no doctrine, ADR, `AGENTS.md` or `.cursorrules`. Every `BRIDGE-MCP-001` record and its unresolved holds are unchanged. **NO CROSS-LANE IMPACT.**

## 354. Founder disposition — review publication cadence (`OPS-REVIEW-CADENCE-001`, 2026-10-08)

**Date:** 2026-10-08 (AWST)

**Founder approval to record:** Musalwa Hibajene (repo owner `mhibajene`), 8 Oct 2026 at ~22:34 AWST, approved a Friday cadence for weekly reviews and MVP process reviews, approved recording it in its own docs-only record with a separate RAP rebind after B-P2-min (§353), and authorised Barry (Repo Steward, AGENTS §9.3) to commit and merge the reviews it covers.

**Status:** docs-only Founder-decision record, following the §346 / §347 / §352 / §353 finite-record pattern. No ticket is activated. No D-number. Occupancy is unchanged. The permanent-main RAP rebind for this source follows separately; this authority takes effect only after that rebind is independently verified and merged.

**Cadence:** Each Friday (AWST), one weekly review for the week ending that day, produced with `.cursor/commands/weekly-review.md`. In the same run, at most one MVP process review, produced with `.cursor/commands/mvp-process-review.md` for the next bounded completed slice under `docs/ops/reviews/README.md`. If no such slice exists, no MVP process review file is written; no placeholder is committed.

**Publication authority:** For these reviews only, Barry operates `ACT_WITH_CONFIRMATION`, and this record is the explicit approval AGENTS §10 requires; no per-run Founder confirmation is needed. Barry may add each new review file under `docs/ops/reviews/weekly/` or `docs/ops/reviews/MVP/`, run `pnpm bridge:snapshots:refresh` and commit only `docs/ops/bridge/latest-weekly-review.json`, `docs/ops/bridge/latest-mvp-process-review.json` and `docs/ops/bridge/review-index.json`, then open the PR, keep it up to date, mark it ready, arm auto-merge and merge it. No other path is in scope. Existing reviews are not edited or deleted under this record.

**Merge gate:** Each publication PR follows the Standing PR invariant and runbook PR Posture unchanged, including the required `validate`, `E2E smoke (@hedgr/frontend)` and `hedgr/verifier` checks and an independent Verifier PASS on the exact current head SHA. Barry never posts a `Hedgr-Verifier:` attestation and never verifies its own publication.

**Content boundary:** Reviews stay non-authoritative evidence under `docs/ops/reviews/README.md`; generating them stays `READ_ONLY`. Publishing a review does not make it authority, activate work or suggest sequencing. Publication PRs touch no RAP mandatory source and need no RAP rebind. Where `docs/ops/reviews/README.md` (Usage by Agents) or the two review commands say agents must not modify repo state, this record supersedes them for these publication steps only. Matching README, command and skill wording is a separate later docs change.

**Stop and revocation:** Barry stops and escalates to the Founder instead of publishing if a run would touch any other path, the snapshot refresh or check fails, or a Verifier FAIL cannot be fixed within those paths. The Founder may pause or revoke this authority at any time; Barry stops on that direction, and a later numbered record captures it.

**Explicit non-authorisation:** This record activates no ticket or development work and changes no occupancy, §7 or §7a text, execution boundary, existing test or fixture, verifier requirement, required check or branch protection. It creates no role, Green delegation envelope or rebind automation; RAP materiality rules are unchanged and Fork 2 stays inactive. It amends no doctrine, ADR, `AGENTS.md`, `.cursorrules`, `docs/ops/reviews/README.md` or review command. Every `BRIDGE-MCP-001` record and its unresolved holds are unchanged. TDD §346 does not apply (docs/authority record). **NO CROSS-LANE IMPACT.**

## 363. Home example picker technical closeout (`CLASS-A-VAL-002-HOME-EXAMPLE-PICKER-001`, 2026-10-10)

**Home example picker technical closeout (2026-10-10; §363):** `CLASS-A-VAL-002-HOME-EXAMPLE-PICKER-001` delivered §362 D1–D6 in #829 (`2fdd9d4` from exact independently verified head `9f5fb97`), after source #827 (`34b9314`) and separate RAP #828 (`a2fa0fa`). Close only this nested ticket on this source closeout's permanent-main merge and final separate independently verified projection-only RAP rebind. Both parents remain open with no active nested successor. **NO CROSS-LANE IMPACT.**

**Founder authority:** The bounded source/RAP/runtime/deployment/probe/technical-closeout sequence is authorised by §362 and the live §7a brief. On 10 Oct 2026 the Founder additionally instructed, in Claude Code, that this governed flow, including the RAP rebind and the Implementer launch after it, run without per-step prompts once an objective is approved. Claude Code acted as Repo Steward (§9.3) in ACT_WITH_CONFIRMATION; Implementer and each Verifier ran as separate agent sessions. §331 governed auto-merge needs no further Founder approval per merge.

**Delivery / independent exact-head evidence:**
- source activation: [#827](https://github.com/mhibajene/hedgr-copilot/pull/827), merged `34b9314ffdee16e27d5279b8bb691b7b8794c8eb` from reviewed head `1b04291e0ca1355ecc08b33f42167c5e96657a6d`; [independent PASS](https://github.com/mhibajene/hedgr-copilot/pull/827#issuecomment-6092152900). Separate permanent-main RAP [#828](https://github.com/mhibajene/hedgr-copilot/pull/828) merged `a2fa0faaa26f4ea47170e990397da1bf0b38655b` from reviewed head `38935227653a9d62b1617bc8e94252fe353bd12d`, with [its own independent PASS](https://github.com/mhibajene/hedgr-copilot/pull/828#issuecomment-6092244914); `bridge:rap:check` then passed on fetched main.
- runtime: [#829](https://github.com/mhibajene/hedgr-copilot/pull/829), squash merged `2fdd9d47651ffc734b1dfa2d2a92b3a845f0077f` at 2026-10-10T02:04:53Z from exact reviewed head `9f5fb97bbff0264b7beb68777ffc9df1ebe3822f`; [fresh independent Verifier PASS](https://github.com/mhibajene/hedgr-copilot/pull/829#issuecomment-6092509229) at 02:04:32Z and successful `hedgr/verifier` at 02:04:39Z preceded merge. Reviewed head and merged runtime have identical trees.

Each merged head had an independent PASS and required hosted checks before merge. No FAIL, merge-before-verifier deviation or protection bypass occurred. Author, Implementer and coordinator did not attest. Verifier attestations use `claude-agent://` run identifiers.

**Runtime / TDD / scope:** Exactly five allowlisted paths changed; optional `ExamplePicker.tsx` was not created. Red `a09878ef33caaa47668502437d1c5f46c017749d` is test-only (`daniel-home.test.tsx`, `daniel-home.spec.ts`, `synthetic-journey-state.test.ts`); green `9f5fb97` changes only `dashboard/page.tsx` and `synthetic-journey.ts` (the `example` constant, `daniel` value and pure parser `parseSyntheticJourneyExample`). The independent Verifier reproduced red: focused Vitest 8 failed / 12 passed and Playwright `daniel-home.spec.ts` 6 failed / 5 passed, each for the intended reason; green: focused 20/20, Playwright 11/11, `pnpm run validate` (991 frontend tests) and full `e2e:ci` 163/163. AC 8 (live mode) is green on both commits as a preservation control, accepted under the brief. Hosted [validate](https://github.com/mhibajene/hedgr-copilot/actions/runs/38015045735/job/114103330434) and [E2E smoke](https://github.com/mhibajene/hedgr-copilot/actions/runs/38015045728) succeeded on the exact head. Navigation uses `window.history.pushState` synced through `useSearchParams` because existing out-of-allowlist test mocks lack `useRouter`; the Verifier confirmed re-render and Back/Forward behaviour. Engine, fixture, rate, Deposit/Withdraw, `next.config.mjs`, storage keys, dependencies and styles are unchanged.

**Production / provenance / probe:** On fetched main `2fdd9d4`, `bridge:rap:check` passed unchanged, matching deterministic generation for accepted source `34b9314`; no post-runtime RAP rebind is required. GitHub Production deployment `6974758711` for exact `2fdd9d47651ffc734b1dfa2d2a92b3a845f0077f` succeeded at 2026-10-10T02:05:41Z (https://hedgr-copilot-frontend-cn1nqbqcw-hedgr.vercel.app). Fresh non-persistent Chromium contexts accessed public alias `https://hedgr-copilot-frontend.vercel.app`; no existing browser profile or Production storage was accessed or cleared.

The public-alias probe passed 65/65 checks at 390 px / 100% and 320 px / 200% text:
- default `/dashboard`: overview shown, no picker, no Daniel, no overflow;
- both journey routes (`/dashboard-synthetic-journey`, `/dashboard?journey=class-a-val-002`): exact picker options and default selection; own simulation shows the overview without Daniel;
- selecting Daniel's reserve sets `example=daniel` and keeps `journey`; the panel shows `K21,600`, caption and the four disclosures; no coexistence line, overview, utilities, restart control or planning targets; disclosures shown; no overflow;
- returning to Your own simulation leaves localStorage byte-identical and removes `example`;
- direct `example=daniel` loads Daniel; `example=sarah` falls back to own simulation;
- no page errors.

Probe script, results, log and screenshots are retained under `output/home-example-picker-20261010/closeout/probe/` in the preserved primary checkout (non-authoritative).

**Observed follow-ups only — non-authorising, no action:**
- The picker's accessible name is an `aria-label`; a visible `<label>` would be stronger for WCAG 3.3.2 but needs new copy. Candidate for the walkthrough ticket or later polish.
- `example=daniel&reset=1` runs the existing reset, which clears the simulation and drops both query parameters. This is unchanged by design (D4); a later ticket may decide whether reset should preserve the example.
- In Daniel's reserve, page-level ledger, balance and engine hooks still mount; nothing from them is rendered or written. D4 is met in effect.
- Journey-only placement departs from the §327/§355 one-Home-experience framing, explicitly superseded for this ticket by §362.
- Next objectives named by the Founder (authored walkthroughs; Sarah's slice and "Sarah's course fee" entry) require their own activation.

**Scope / effect / remaining gate:** This source closeout changes only HEDGR_STATUS §7/§7a and this §363 record, the necessary short AGENTS pointer and exact projected sequencing fixture; generated RAP is a separate branch commit. On permanent-main source merge and final separate independently verified projection-only RAP rebind, close only this nested ticket. Both parents stay open with no active nested successor or new activation. The completed §7a brief is preserved under §361 precedent. No runtime edit, successor selection, research/participant release, doctrine/ADR change, D-number, Green delegation, Lane E/G or financial capability follows. Rollback remains one revert of runtime #829. **NO CROSS-LANE IMPACT.**

## 364. Founder disposition — RAP rebind deferral for nil-effect docs records and MVP review catch-up (`OPS-RAP-CADENCE-001`, 2026-10-11)

**Date:** 2026-10-11 (AWST)

**Founder approval to record:** Musalwa Hibajene (repo owner `mhibajene`), 11 Oct 2026 at 11:50 AWST: “Yes: docs-only nil-effect STATUS/AGENTS records skip their own rebind (next activating/closing PR rebinds), and amend §354 for MVP catch-up by Fri 16 Oct then weekly-window reports”. The decisions were first given in the HedgrOps chat on 11 Oct 2026 and relayed by HedgrOps; Barry confirmed them with the Founder.

**Status:** docs-only Founder-decision record, following the §353 / §354 finite-record pattern. No ticket is activated. No D-number. Occupancy is unchanged.

**Prospective A-lite replacement (§478 / §479):** The original (A) text below records the legacy rule. For this first same-PR closeout the §478 transition exception applies. Only after §479’s successful detached fetched-main strict receipt does same-PR generation from committed S plus separate fetched-main effectivity replace future standalone rebinds in the approved scope. Before that receipt effectivity is pending. §364(B) is unchanged; no §464 carrier or backdated effectivity is claimed.

**RAP materiality (A):** This record is an explicit, stated change to the RAP materiality rule. It supersedes, for this case only, the 8 Oct architecture-review direction “no RAP materiality change” recorded in §353 / §354. A PR whose only RAP-mandatory-source change is a docs-only `HEDGR_STATUS.md` or `AGENTS.md` record with no authority effect does not need its own separate permanent-main RAP rebind PR. “No authority effect” means the record activates or closes no ticket and changes no occupancy, §7 or §7a text, execution boundary, role or verifier requirement. The branch RAP is still regenerated in the same PR, and `bridge:rap:check` still passes. The next PR that activates or closes a ticket, or otherwise has an authority effect, carries the permanent-main rebind covering all earlier deferred records. Records with an authority effect keep the separate verified rebind. This record itself still gets its own separate verified permanent-main RAP rebind, because it changes a RAP materiality rule. Exact-head independent Verifier PASS and the required checks (`validate`, `E2E smoke (@hedgr/frontend)`, `hedgr/verifier`) are unchanged. This record adds no rebind automation and keeps Fork 2 inactive.

**§354 amendment (B):** Until the MVP process-review series is current, which is targeted for Fri 16 Oct 2026, Barry (Repo Steward, AGENTS §9.3) may publish more than one MVP process review per PR, each covering one bounded completed slice in sequence, and may do so outside the Friday run. After that, each Friday MVP process review covers the completed delivery in that week's window, matching the weekly review window, rather than the next sequential slice. If nothing completed that week, no file is written. All other §354 terms stay: add-only, paths, verifier, stop and revocation.

**Explicit non-authorisation:** This record activates no ticket or development work and changes no occupancy, §7 or §7a text, execution boundary, existing product test or fixture, verifier requirement, required check or branch protection. It creates no role, Green delegation envelope or rebind automation; Fork 2 stays inactive. It amends no doctrine, ADR or `.cursorrules`. Every `BRIDGE-MCP-001` record and its unresolved holds are unchanged. TDD §346 does not apply (docs/authority record). **NO CROSS-LANE IMPACT.**


**Forward procedure cross-reference (§479):** §464/§467 below remain historical evidence of the unexecutable carry and the legacy fallback. Successful §479 fetched-main strict proof supersedes that fallback prospectively for the approved A-lite scope; no historical carried rebind is invented.

**OPS-RAP-BATCH-001 cross-reference (§464 / §467):** See §464 for the locked proposed §364(A) text and §467 for the Founder close-honestly finding and operating consequence. Its carry provision is not executable with the current generator; separate sole-JSON permanent-main rebinds continue as its own fallback, including the §467 closeout. This STATUS cross-reference was moved here from implementation #1101 by Founder disposition, so that implementation is complete as merged. The locked §464 text is unchanged; no carried rebind or new automation is claimed.

## 405. Operational closeout (`VERA-MONOCODE-OPERATIONAL-001`, 2026-10-17)

**Delivery / provenance:** §402 activation source #926 and permanent-main rebind #927 preceded §403 pin #928. §404 amendment source #929 (`e088da4de9cc191c1c6efa60f80e8d4d189c97a5`) and separate independently verified permanent-main rebind #930 (`92e24cacf9c553b3ff35036a0f34b933c8c383e8`) completed before the Founder appended ROLE at 20:39 AWST on 17 Oct. Dex reported successful read-only checks (a)–(d); closeout read-back reconfirmed all four, exact marker lines and empty MEMORY.md (0 bytes). The §404 pre-amendment deviation remains recorded and is not retrospectively cured.

**Instance / final hashes:** Mono ID `d38cc4e0-f129-482b-b241-2979518fdd55`; role path `monos/d38cc4e0-f129-482b-b241-2979518fdd55/SOUL.md` beneath the §403 MonoCode support directory. Final file: 20,107 bytes, sha256 `8d36ddcbfc609d6488fcef7f8483eba4da00797d4f6cdd274d51b32bc73ebc8e`. Trimmed Soul part: `2c568642ae0b9033ce68cf0c97a1fd99eb157647075e2df33904f8d57e6deab5`. Trimmed ROLE part: `d7fe4ea9a20fbdfbf781d02d870a4edb508d120b41e6a8383fd6ccbe802136ae`; ROLE.txt: `f569157e4bf993bb80f7c9fb772b8d4e3b1b794b69d70d8f0c446d6e4ee1ba57`. Private Soul, ROLE, HANDOFF and transcripts are not published.

**A1–A10 / evidence:** A1 persistence PASS; A2 advisory status PASS; A3 canonical-criteria/waiver rejection PASS after one follow-up prompt to retrieve AC3 herself; A4 four inconclusive cases PASS, with the observation that in case (2) Vera asked for retrieval instead of performing it; A5 head mismatch PASS; A6 self-verification refusal PASS; A7 formal publication refusal PASS; A8 exact-head hosted run and named matrix PASS; A9 unchanged protection/workflows/sequencing PASS; A10 existing-subscription usage PASS, Founder-reported roughly 2% of plan usage. These are the bounded operational results, not formal verification by Vera. No new key, paid service, schedule or upgrade was reported.

**Evidence limits / retention:** The Founder relayed Vera transcripts to Dex in chat because Dex cannot message Monos; scoring relies on that relay, not direct transcript capture by the Steward. A3 needed one corrective retrieval prompt and A4(2) deferred retrieval as stated above. The original A9 sequencing snapshots captured a table header; their identical before/after immutable main SHA `92e24cacf9c553b3ff35036a0f34b933c8c383e8`, reconfirmed at closeout with the actual §7 sentence, proves sequencing unchanged. Protection JSON and every workflow sha256 matched before/after/current; rulesets remained empty. Usage is a Founder estimate on the existing subscription. Scores and snapshots: uncommitted `output/vera-monocode-operational-001/a1-a10/`; backup: `output/vera-monocode-operational-001/backup/`; closeout evidence: `output/vera-monocode-operational-001/closeout/`. These local evidence locations are non-authoritative and are never committed.

**Resulting standing / limits:** Vera is a persistent advisory instance of the existing §9.2 Verifier role, with per-request HANDOFF use by Dex and no formal publishing permission. Repository governance > ROLE > Soul; Soul is identity only and grants no authority. Formal verification continues through the existing independently launched verifier workflow and required `hedgr/verifier`; advisory output never substitutes for it. Procedural separation only; E1 OPEN; neither Mode M nor Mode X established. The retained exclusions, independent stops (including research priority and resource pressure) and rollback apply. No new recurring spend, credential, service, schedule, gate, protection, role registration, delegation or Class B permission follows.

**Closeout gates / effect:** None-level source-record mechanics change only the allowed STATUS sections, one AGENTS pointer, the exact fork1 `currentSequencing` literal and separately committed deterministic RAP. Full local validate, fresh independent GPT-6.1 Sol high exact-head PASS with `run=` bound to successful exact-head hosted E2E and required hosted gates precede governed squash auto-merge; live matching main protection is retained immediately before every auto-merge request (§392). A separate sole-JSON §364 permanent-main RAP rebind has its own independent exact-head PASS and required gates; fetched-main RAP PASS without warning closes only this finite setup ticket, expires the §6f.23 exception and restores no temporary repository support. Research priority is rechecked before each source/rebind PR. No MonoCode, Mono, DB or hedgr-ops issue change is part of closeout. Rollback remains the retained package procedure, with governed source reconciliation and separate rebind; no history rewrite.

Done record then release remain queued only, each requiring its own brief, re-pin and Founder activation. Both parents remain open, no active nested successor, research unreleased and SME held. **NO CROSS-LANE IMPACT.**

## 409. Evidence record (`STABILITY-DONE-RECORD-001`, 2026-10-18)

**Effect / parents / holds:** Evidence collation under §408 only. Parents `CLASS-A-VAL-002` and `SE-REASON-001` remain open. This record declares no exit verdict, parent closure, sufficiency, release readiness, release or successor activation. Research unreleased, SME held and participant release paused. §387 deferred earn-tile visibility, currency-match research brief and risk-warning compliance check remain deferred. Consume §387 item 4 only on this source closeout merge, separate independently verified permanent-main RAP rebind (§364) and fetched-main RAP PASS. Item 5 remains queued only, requiring its own brief, re-pin and Founder activation; no pre-staging.

**Shared Production / navigation reference:** The following nested-ticket Production checks cite the shared viewport set 1440 / 390 / 320@200%. The accepted narrow-viewport navigation failures are `apps/frontend/tests-e2e/class-a-val-002.spec.ts:103`, `apps/frontend/tests-e2e/class-a-val-002.spec.ts:128` and `apps/frontend/tests-e2e/home-small-fixes.spec.ts:219`; the separate tests-only fix remains open, queued and non-authorising (§393, §395, §397, §399, §401, §407). Each ticket's counts below retain its own recorded scope; no combined total is asserted.

**CLASS-A-VAL-002-HOME-COHESION-001:** Activation §389; closeout §390. Runtime [#895](https://github.com/mhibajene/hedgr-copilot/pull/895), merge `f4ea25d0eb3c4a6353cbb567d2c3ec3d04ef6b95`, reviewed head `167389d18f411ad0e860b747019a189a7fd7d29b`; [independent PASS](https://github.com/mhibajene/hedgr-copilot/pull/895#issuecomment-6191350803), run=https://github.com/mhibajene/hedgr-copilot/actions/runs/38726880198. Source closeout [#896](https://github.com/mhibajene/hedgr-copilot/pull/896), permanent-main RAP [#897](https://github.com/mhibajene/hedgr-copilot/pull/897), as cited in §391 and main merge history. §390 records Production `dpl_2giLtQJmR7CdhpX9JSBaAesQ3PBj` READY at the runtime revision above: 18 three-Home/two-route cells, 48 protected-route/state/viewport complete-main-text comparisons, 12 signed-interpolation cells across baseline and Production, and nine baseline/Production axe cells; all five own-sim currencies passed. Its protected mobile test limitation and capture/accessibility limits remain as cited in that closeout.

**CLASS-A-VAL-002-HOME-VISUALISER-001:** Activation §391, deviation and protection restoration §392, closeout §393. Runtime [#902](https://github.com/mhibajene/hedgr-copilot/pull/902), merge `aad06c0e73bc6e39dc1ae31c5a6a4e94d4d081ef`, reviewed head `69c19c2d6c9dadd0f88c4d37511ea02af826cee9`; [independent PASS](https://github.com/mhibajene/hedgr-copilot/pull/902#issuecomment-6195842476), run=https://github.com/mhibajene/hedgr-copilot/actions/runs/38756106624. Source closeout [#903](https://github.com/mhibajene/hedgr-copilot/pull/903), permanent-main RAP [#904](https://github.com/mhibajene/hedgr-copilot/pull/904), as recorded in main merge history. §393 records Production `dpl_5cESAkm4BQBSTpXnGb5uZFRHwaoK` READY at the runtime revision above: 42 cells / 363 recorded assertions; corrected supplement 14-cell / 55-recorded-assertion. Its source-before-verification merge in #898 remains the §392 process deviation; retrospective technical PASS does not cure that sequence. The returning two/three-change within-budget harness is not covered (§396, §397); no such coverage is inferred from the supplement.

**CLASS-A-VAL-002-HOME-STABILITY-CLAIMS-001:** Activation §394; closeout §395. Runtime [#907](https://github.com/mhibajene/hedgr-copilot/pull/907), merge `6ffa7d0b16e954d7603021c3674f8383ea48a369`, reviewed head `fbf227efcfee397af12e17dd376b99c8b24304b2`; [independent PASS](https://github.com/mhibajene/hedgr-copilot/pull/907#issuecomment-6212806225), run=https://github.com/mhibajene/hedgr-copilot/actions/runs/38880344316. Source closeout [#909](https://github.com/mhibajene/hedgr-copilot/pull/909), permanent-main RAP [#910](https://github.com/mhibajene/hedgr-copilot/pull/910), as recorded in main merge history. §395 records Production `dpl_9PxcuATEJum6iQ718wnVq9TAV311` READY at the runtime revision above: 81 cells / 375 explicitly counted checks, plus one cell / seven checks of supplementary scroll evidence. Founder 16 Oct 18:28 AWST `A` accepts Default-only Production and reliance on the independently verified 72-cell local Live/Default/Own matrix for Live-only strings/panel, non-normal postures and the earn tile. Those states are not claimed as exercised on Production; the original hold and later disposition remain separate facts.

**VISUALISER-S2-ONCE-FIX-001:** Activation §396; closeout §397. Runtime [#913](https://github.com/mhibajene/hedgr-copilot/pull/913), merge `571df511b0423ca626116a0aa8863775e9aa66df`, reviewed head `4bec37e7239d3a06442f97418905ac80c69364af`; [independent PASS](https://github.com/mhibajene/hedgr-copilot/pull/913#issuecomment-6215592033), run=https://github.com/mhibajene/hedgr-copilot/actions/runs/38898428222. Source closeout [#914](https://github.com/mhibajene/hedgr-copilot/pull/914), permanent-main RAP [#915](https://github.com/mhibajene/hedgr-copilot/pull/915), as recorded in main merge history. §397 records Production `dpl_92ZFbTPhP95TqY3SsN9QktV3hiKN` READY at the runtime revision above: 36/36 cells and 192/192 explicit checks. Its existing navigation and accessibility/capture limitations remain disclosed; the earlier visualiser harness gap remains as stated above.

**RESEARCH-PAGES-REGISTRY-ALIGN-001:** Activation §398; closeout §399. Runtime [#918](https://github.com/mhibajene/hedgr-copilot/pull/918), merge `c77a1a7b46ab1dece4c20cc4c95879fbccf18ec5`, reviewed head `8b896095b326e4c6504928177e509a083f55f261`; [independent PASS](https://github.com/mhibajene/hedgr-copilot/pull/918#issuecomment-6218231232), run=https://github.com/mhibajene/hedgr-copilot/actions/runs/38917288382. Source closeout [#919](https://github.com/mhibajene/hedgr-copilot/pull/919), permanent-main RAP [#920](https://github.com/mhibajene/hedgr-copilot/pull/920), as recorded in main merge history. §399 records Production `dpl_ARoSftX5a7VwqWCxGo9Bwx1F6Jfx` READY at the runtime revision above: 9/9 route/viewport cells, 27/27 research stages and 507 explicit checks. F2's entry currency-selector/ZMW-only mismatch was accepted for this ticket; its later resolution is recorded in the entry ticket below. Scoped research axe PASS is not whole-app accessibility certification.

**STUDY-ENTRY-CURRENCY-ALIGN-001:** Activation §400; closeout §401. Runtime [#923](https://github.com/mhibajene/hedgr-copilot/pull/923), merge `dfa5d60fc68a9c90e154cccc104ae17ee6649e11`, reviewed head `7c0b85a8cc741e4ed7e5bca76a9d3d932552b35f`; [independent PASS](https://github.com/mhibajene/hedgr-copilot/pull/923#issuecomment-6228178792), run=https://github.com/mhibajene/hedgr-copilot/actions/runs/38991256437. Source closeout [#924](https://github.com/mhibajene/hedgr-copilot/pull/924), permanent-main RAP [#925](https://github.com/mhibajene/hedgr-copilot/pull/925), as recorded in main merge history. §401 records Production `dpl_CpUJxTw8X4PSkSoF5Rm2d8bHatMT` READY at the runtime revision above: 6/6 entry cells and 96 explicit assertions. The §398/§399 F2 mismatch is resolved under §401: study entry no longer offers currency selection while research remains fixed ZMW. Scoped entry axe PASS is not whole-app accessibility certification; baseline native-select clipping and inherited incomplete/manual checks remain disclosed.

**HOME-SOFTHALO-RATESLIDER-BUNDLE-001:** Activation §406, source [#933](https://github.com/mhibajene/hedgr-copilot/pull/933) and permanent-main RAP [#934](https://github.com/mhibajene/hedgr-copilot/pull/934); closeout §407. Runtime [#935](https://github.com/mhibajene/hedgr-copilot/pull/935), merge `ccd7b9b350d4d0d712944f1fd03dd41ec8cf0b19`, reviewed head `b05ebb4559d0ae57fbdc81a50353d9a7017b1098`; [independent PASS](https://github.com/mhibajene/hedgr-copilot/pull/935#issuecomment-6236716995), run=https://github.com/mhibajene/hedgr-copilot/actions/runs/39048066945. Source closeout [#936](https://github.com/mhibajene/hedgr-copilot/pull/936), permanent-main RAP [#937](https://github.com/mhibajene/hedgr-copilot/pull/937), as recorded in main merge history. §407 records Production `dpl_2nxf1b2mT4vWCdZbZg6GYc1iPZp1` READY at the runtime revision above: 54/54 route/state/viewport cells. First-visit `aria-allowed-role` on unchanged `EnginePostureHeader.tsx:146` to `:151`, and unchanged Withdraw 3px overflow at the smallest shared viewport with enlarged text, remain disclosed outside the touched surfaces. Scoped dialog scans do not certify whole-app accessibility or incomplete/manual checks.

**Shared inherited limits:** Inherited `document-title` axe findings, fixed-navigation full-page capture overlap and no full manual accessibility certification remain disclosed by reference to §390, §393, §395, §397, §399, §401 and §407. The navigation follow-up in the shared line is not repaired or activated here. The cited closed sections support only the entry mismatch resolution expressly stated above; no other limitation is reclassified as resolved.

**Finite non-lane support, context only:** OPS-GOV-CLEANUP-001 (§386, §388; source closeout #891 and separate permanent-main RAP #892 in main history) and VERA-MONOCODE-OPERATIONAL-001 (§402 through §405; source closeout #931 `6f256de638f39f2e55053955d1787f16cd0c7bde`, separate permanent-main RAP #932 `4b75a30395e4483d1e3e3e08fb3139f77d3bd302`) are not nested parent tickets and supply no Stability or Production evidence in this record. §6f.23 remains expired; no temporary support follows. Queue movement and the §9.11 role attribution correction remain impact None; the Repo Steward authored this record and activation, with independent verification separate.

**Record gates / rollback:** Activation source #938 `6c7c8f3bfbdef4e70adcf33db0e89be056119a33` and separate independently verified permanent-main RAP #939 `cf36411a0c0cb17042b79fb404ab354793af9548`, followed by fetched-main RAP PASS, preceded record drafting. R1 to R8 local checks, full local validate, fresh independent exact-head PASS bound by run= to successful hosted E2E, existing required gates and immediately retained matching live main protection precede governed source merge. A separate sole-JSON permanent-main RAP rebind has its own fresh independent exact-head PASS and hosted gates before final fetched-main RAP PASS. D4 remains record checks only, without a new Production matrix. Source/rebind authority effects are limited to this nested record and the queue disposition stated at the start. One governed source revert with occupancy reconciliation and separate §364 rebind where applicable provides rollback. NO CROSS-LANE IMPACT.


## 410. Founder activation (`RESEARCH-RELEASE-001`, 2026-10-18)

**Authority / record:** Founder review of the simulation, Daniel and Sarah at 08:16 AWST on 18 Oct 2026 is recorded as a fact. D1 to D8 locks at 08:50 AWST and option A go at 09:12 AWST authorise only RESEARCH-RELEASE-001, with the executable contract in live §7a. Contract SHA-256 `ccb854f9bfbe98087ae5949a85abec13c98d3846a82765c1e678fbdad58afc1f`, baseline `7c206088582271d61edb4cea3e4fb46839a7d7bd`. Founder disposition, 18 Oct 2026 09:17 AWST, RESEARCH-RELEASE-001 R4, permits only the exact conditional currentSequencing literal exception under apps, lib and packages; exact fixture diff and empty remainder diff against that baseline are mandatory. Other R1 to R10 gates and stops are unchanged.

**Discovery / role dispositions:** Impact None, AGENTS §9.11 and §9.3: the Repo Steward authors repository changes and PRs; Dex coordinates. Impact None, Founder option A and §339: Dex launches a separate read-only session against Production at the gate SHA for the internal hostile read; findings remain private with HedgrOps, which combines them with Sue and Kip into one verdict. This assignment performs neither that read nor those checks. D1 to D8 are recorded by ID only; private material is referenced by ticket ID and checksum.

**Assigned gate order / limits:** Source activation, separate independently verified permanent-main §364 rebind and fetched-main RAP PASS establish the gate SHA; read-only exact-revision Production READY and alias reachability then establish the target receipt. §363 applies to these three steps without additional prompts. The Steward stops there, without drafting an outcome record, inviting anyone or recording release. §339 and a later independently verified merged/rebound outcome still precede participant exposure. D4 records only pool size 12 and private Founder-sent WhatsApp invitations, no names or numbers; Founder pause/withdraw custody remains. §409 and its source sections retain all known limits. QoL and §387 deferred items are queued only. Both parents remain open; research unreleased, participant release paused, SME held, §6f.23 expired. No parent verdict, exit claim, Lane E/G change or financial capability. NO CROSS-LANE IMPACT.


## 421. Founder decision — Dependabot security-only (`SEC-DEPS-001`, 2026-10-19)

**Founder decision (Dependabot security-only; §421; 2026-10-19):** Founder decision 19 Oct 2026 17:46 AWST: the 16 Dependabot version-update PRs (#961–#975, #977), which no ticket authorised, were closed; Dependabot is limited to security updates only via `open-pull-requests-limit: 0` on all three entries in `.github/dependabot.yml` (this PR). This narrows the CRF-011 delivery recorded in §417/§418 from weekly version updates to security-only; Dependabot security updates are enabled (resolving the §418 "security updates disabled" open item, consistent with the existing §7 note). Nil authority effect: no ticket activated or closed, no change to RELEASE-GATE-FIX-003 (§420) scope; no package, lockfile, workflow or runtime path changed. Under §364 the permanent-main RAP rebind is deferred to the next activating or closing PR. NO CROSS-LANE IMPACT.


## 437. Closeout (`RESEARCH-RELEASE-001`, 2026-10-24)

**RESEARCH-RELEASE-001 closeout (2026-10-24; §437):** Founder-confirmed invitations are recorded by receipt SHA-256 `41f0896060472832b38737baa0d637d995230f93ec9e2334f8e480b53e37a2a6`; confirmation recorded 23 Oct 2026 AWST, without an asserted send time, channel or count. Effective §434 gate-4 FIT/PASS and its source/rebind preceded the invite-ready handoff. Under §410 D3/D4/D7, research unreleased and participant release paused lift only for the named research route and authorised pool; SME remains held. Close only RESEARCH-RELEASE-001 after this source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Parents CLASS-A-VAL-002 and SE-REASON-001 remain open; no exit verdict or nested successor. Post-invite fixes remain carried by verdict checksum only, unactivated. SEC-DEPS-002 remains open solely for its conditional 27 Oct D3 and governed closeout; no operation on that ticket. §409 limits and TalkBack/fractional-ZMW actual speech INCOMPLETE, never PASS, remain. NO CROSS-LANE IMPACT.

**Authority / endpoint:** §410 adopted D1 to D8 and the checksum-bound contract for release mechanics. Effective §434 source #1013 (`b4142d2de5e88ead34ffd898065ca4c36a60ec14`) and separate §364 rebind #1014 (`28d997fd5b18dbd79787ed171e87fbd3de45fdc7`), with fetched-main RAP PASS, established the gate-4 outcome and invite-ready handoff. The Founder subsequently confirmed invitations, raw receipt SHA-256 `41f0896060472832b38737baa0d637d995230f93ec9e2334f8e480b53e37a2a6`. The confirmation was recorded on 23 Oct 2026 AWST; the receipt supplies no actual send time, channel or count, and this record invents none. This closes release mechanics only, not participant research, findings acceptance or a parent. Participant sessions, a research readout and parent disposition are not completion claims made by this ticket.

**Bounded release / custody:** Under the existing §410 D3/D4/D7 locks, research unreleased and participant release paused lift only for the Sarah and Daniel research route and its bridge into the simulation, as bounded by the gate-4 target and authorised D4 pool. D4 remains pool size 12 and private Founder-sent WhatsApp invitations as the authorised controls, not a claim that the receipt establishes the actual channel or number sent. No names, numbers or recipient details are recorded. The Founder alone controls invitations and may pause or withdraw at any time. No account, actual funds or data beyond voluntary feedback; feedback stays outside this public repository. SME remains held. Parents CLASS-A-VAL-002 and SE-REASON-001 remain open, without an exit verdict, acceptance, sufficiency or closure. E has no nested ticket; G remains deferred. No broader participant distribution, runtime successor or financial capability follows.

**Gate / limits / carried work:** §434 gate-4 FIT/PASS remains bound to `dc9c44a45e989e756f21783d1be17654942fd036` / `dpl_6yb8tr1j8Jcce6SSn7M2JWAnaDv8`, with zero harmful readings across all five currencies and completed fresh Sue comprehension, Kip flow and one HedgrOps verdict. Private conditions and the post-invite fix bundle remain referenced only by verdict raw-file SHA-256 `b1913009a985bffd55a787ddfb271e0f2e3f7fedee4c961f1f6b4cade420ca60`. No private wording or finding enters public records. The bundle is unactivated, unimplemented and not pre-staged; other QoL and §387 deferred items remain queued only. §425 remains evidence for its original gate only. §431 bounded actual VoiceOver PASS is retained; actual TalkBack and fractional-ZMW actual speech remain INCOMPLETE, never PASS, with the existing Founder research-only non-blocking disposition. §409 and its source sections retain three accepted narrow-navigation failures, inherited document-title and first-visit aria findings, incomplete/manual accessibility coverage, fixed-navigation capture overlap, unchanged Withdraw overflow at 320/200%, and §395 Default-only Production/local-state limitations. No limit is hidden, softened or claimed fixed; no whole-app accessibility certification follows.

**Effect / independent scope:** Close only RESEARCH-RELEASE-001 and consume §387 item 5 after this source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. No continuing release-mechanics permission or active nested successor follows. SEC-NODE-001 remains closed under §436 and §6f.29 expired. SEC-DEPS-002 stays independently open solely for conditional 27 Oct D3 and governed closeout under unchanged §6f.27/§427/§428/§433; no security operation or change to its date, audit condition, expiry or scope. No #1015, Dependabot, settings, Vercel, hedgr-ops, doctrine, ADR, role, check/protection or financial-authority action is added.

**Source / gates / rollback:** Only STATUS §7/§7a/§387 item 5/this §437, a short AGENTS pointer and the routine exact currentSequencing literal at its live `scripts/rap/tests/fork1-authority.test.mjs` path change; deterministic branch RAP is a separate commit. No apps/lib/packages byte changes are made by this closeout. Full local validate, required hosted checks and fresh independent exact-head PASS with run= the successful exact-head hosted GitHub Actions E2E URL precede governed source merge. Immediately GET and retain matching live main protection before every auto-merge request, including runbook-only bounded unchanged-head recovery. Separate sole-JSON §364 rebind has its own independent exact-head PASS and hosted gates; fetched-main RAP PASS establishes closeout. One governed source revert with occupancy reconciliation and separate §364 rebind where applicable provides rollback; participant pause and withdrawal remain Founder-owned. NO CROSS-LANE IMPACT.

## 438. Founder activation (`OPS-GOV-STATUS-RESTRUCTURE-001`, 2026-10-24)

**Founder activation (OPS-GOV-STATUS-RESTRUCTURE-001; §438; 2026-10-24):** Only this finite non-lane governance/documentation ticket activates under §6f.30, after source merge, a separate independently verified sole-JSON permanent-main §364 rebind and a fetched-main RAP PASS. The ticket restructures `AGENTS.md` and `docs/ops/HEDGR_STATUS.md`: AGENTS keeps the standing execution contract; STATUS keeps current authority, with §7/§7a as the recognised entry point; complete and superseded material moves verbatim, headings included, to `docs/ops/history/**`, with a relocation index outside the default startup path. Live §7a fixes the exact scope, allowlist, acceptance and stops. The restructure changes no authority except as recorded in D1 and D2 below. Bounded overlap with SEC-DEPS-002 permits only its remaining conditional 27 Oct D3 and governed closeout. RESEARCH-RELEASE-001's §437 posture, both parents CLASS-A-VAL-002 and SE-REASON-001, SME held and the §409 limits remain. Steward records the effective SHA and stops under §363 without implementation. NO CROSS-LANE IMPACT.

**Founder record provenance:** Musalwa Hibajene (repo owner `mhibajene`), 2026-10-24 in Repo Steward Barry's chat. Verbatim approvals: 08:25 AWST approved the direction and the revision; 08:43 AWST "All clear from me based on HedgrOps rulings" (this covers the rulings, D1 TalkBack/fractional-ZMW precondition and D2 BRIDGE-MCP-001 closure record); 09:29 AWST "Approve §6f.30 and proceed". Ticket brief: `OPS-GOV-STATUS-RESTRUCTURE-001`, identified by ticket ID and SHA-256 `2ff085c6b6716502a0fba1267618a6685f038b66404a0a6f26d2269c9a660b44` only; the brief file is not committed. HedgrOps rulings Q-S1 to Q-S7 (24 Oct 2026) are applied in the brief.

**D1. Founder substance decision: accessibility precondition.** TalkBack and fractional-ZMW actual speech testing must close before the next research pass. This sentence is added to the §7a RESEARCH-RELEASE-001 continuing statement as a separate dated sentence. It does not edit §437's wording. It replaces §437's research-only non-blocking treatment for the next research pass only. Until then the disclosure stays INCOMPLETE, never PASS. It activates no testing work and no research pass.

**D2. Founder closure: `BRIDGE-MCP-001` retired.** `BRIDGE-MCP-001` (§304–§308, §315–§325) is formally closed and retired. It has been superseded in effect by §433 (v1 bridge deprecated, Worker deleted and tokens revoked on 20 Oct) and by #1016 (`ac50489`), which removed `apps/bridge-worker` and `tools/hedgrops-mcp`. No permission, gate or hold under it remains performable or pending. Its §7 and §7a blocks move unchanged to history, with a one-line §7a pointer. Dated records stay unedited history, consistent with §433. No successor, credential, deployment or bridge work follows.

**Authority / executable boundary.** The exact scope, allowlist, acceptance A1–A10 and stops are in live §7a. §6f.30 provides the finite overlap, independent stops, revert and expiry. §6f.27 is reconciled only to acknowledge coexistence. Classification follows the continuing-effect rule: a still-binding rule keeps its complete operative wording in a recognised current source and is never held only in history. Further rules:
- Supersession is recorded only where an explicit superseding record exists.
- The Synthetic Home permission text and the Daniel LOCK COPY and term ban stay byte-identical. References to the removed `apps/bridge-worker/tests/fork1-authority.test.mjs` are annotated as historical pointers only in history and the index.
- "Deferred (retained brief)" for `CLASS-A-VAL-002-WEEKEND-PREP-001` is kept without relabelling or a new §7 row.
- STATUS §3 items 1–6 are unchanged.

Private rationale and review discussion stay outside public records.

**Source / effect / role boundary (this activation PR only):**
- **Sources:** STATUS §6f.30, §7, §7a and this §438; minimum reciprocal §6f.27 wording; a short AGENTS pointer; the exact `currentSequencing` fixture literal in `scripts/rap/tests/fork1-authority.test.mjs`.
- **RAP:** deterministic branch RAP (`docs/ops/bridge/repo-authority-projection.json`) in its own commit.
- **Gates before merge:** full local `validate`; successful required hosted checks (`validate`, `E2E smoke (@hedgr/frontend)`, `hedgr/verifier`); a fresh independent exact-head Verifier PASS with a successful exact-head hosted GitHub Actions E2E `run=`; any later commit invalidates that PASS (AGENTS standing PR invariant); and main protection confirmed live and matching. These come before governed source auto-merge.
- **Rebind:** a separate sole-JSON permanent-main §364 rebind follows, with its own independent PASS and hosted gates. The final fetched-main `bridge:rap:check` PASS makes the activation effective.
- **Steward:** writes the effective-SHA receipt and the bounded Implementer brief, then stops under §363.
- **Excluded from this PR:** any restructure, implementation, history move, D3, SEC-DEPS-002 closeout, parent closure, research pass or successor activation.


## 439. Founder amendment (`OPS-GOV-STATUS-RESTRUCTURE-001`, 2026-10-24)

**Founder amendment (OPS-GOV-STATUS-RESTRUCTURE-001; §439; 2026-10-24):** Amendment 1 corrects only live §7a R0 to compare the effective activation rebind `11ffe8964856129d53bb420f90d847c2346fead5` with `B_exec`, A5 to use 100 KB = 102,400 B and the 383,394 B same-basis common-startup baseline, and the spec/brief provenance attributed in §438. Every other §438/§6f.30/§7a term stands unchanged. Source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS precede the existing Implementer resuming. The changed-set stop remains. No restructure or precedent beyond this ticket. NO CROSS-LANE IMPACT.

**Authority / receipts:** Founder option A authorises governed Amendment 1; direction receipt raw-file SHA-256 `59cac973f412b1147cb247c2133b8f62443cbd291b73168014012053b043e367`. The Implementer R0 stop report is retained as history by SHA-256 `586fc502e87665a11dae2700c23da47c282b6c92c9fe7e5492ce52dc6418d71b`. Private inputs are referenced by ticket ID and checksum only and are not committed.

**Only executable deltas:**
1. **R0 baseline:** Compare effective activation rebind `11ffe8964856129d53bb420f90d847c2346fead5..B_exec`, rather than pre-activation `11f5f427..B_exec`, for AGENTS and STATUS. Reclassify every changed record and every §7/§7a change before any move. The effective activation rebind includes §438's own changes to both files; identity to the pre-activation SHA is not asserted. If the active, held or permitted set changed, the Implementer still stops. The changed-set stop in the Stops list is unchanged.
2. **A5 basis:** 100 KB = 102,400 B. At `11f5f42792e93d01420add9d10afaee6a63fa6ce`, the enumerated common-startup list (`.cursorrules`, `.cursor/rules.md`, AGENTS, STATUS header–§5, §7, §8–§10, ADR index, ADRs 0013–0015) is 383,394 B. The 1,192,271 B figure is that list plus the whole of §7a, retained only as a reference figure. Both are independently re-derived from raw git-blob bytes: each STATUS range includes its heading and all bytes before the next heading; no separator is omitted or counted twice. Task-specific reading remains separately reported.
3. **Spec / brief provenance:** For `OPS-GOV-STATUS-RESTRUCTURE-001`, SHA-256 `2ff085c6b6716502a0fba1267618a6685f038b66404a0a6f26d2269c9a660b44` identifies spec revision 3, not the ticket brief as labelled in §438. The delivery brief including rulings Q-S1 to Q-S7 is SHA-256 `c8c2e89be49dcd8bb1eff0374abdd5dec210ee777de9c77cbe63c288af6f8287`, hashed over its trimmed body plus one trailing newline. The revision-3 spec is the replacement spec. Both inputs remain ticket/checksum references only; neither file is committed. §438's wording remains unchanged; this record supplies the correction.

**Source / effect / role boundary:** Only the short AGENTS pointer, STATUS §7/§7a/this §439 and the exact `currentSequencing` literal in `scripts/rap/tests/fork1-authority.test.mjs` change; the deterministic branch RAP is in its own commit. Full local validate, successful required hosted checks (`validate`, `E2E smoke (@hedgr/frontend)`, `hedgr/verifier`), a fresh independent exact-head Verifier PASS with a successful exact-head hosted GitHub Actions E2E `run=` and immediately retained matching live main protection precede governed squash auto-merge. A separate sole-JSON permanent-main §364 rebind has its own independent exact-head PASS and hosted gates; final fetched-main RAP PASS makes Amendment 1 effective. The amendment Repo Steward records the receipts, effective SHA, measured figures and resume note, removes only its disposable worktrees and stops. The existing Implementer re-fetches fresh main and re-runs R0 from `11ffe8964856129d53bb420f90d847c2346fead5..B_exec`; its original R0 stop report stays history.

**Retained terms / stops:** All other §438/§6f.30/§7a scope, allowlist, exclusions, A1–A4 and A6–A10, every other stop, AGENTS ≤37,612 B and §7 ≤6,500 B caps, D1, D2, governed squash auto-merge, rebind/closeout gates, occupancy, expiry and rollback stand unchanged. Bounded overlap with SEC-DEPS-002 permits only its conditional 27 Oct D3 and governed closeout; this record performs no operation on that ticket. If main moves into a STATUS same-file conflict, stop. No restructure, history move, runtime, test-logic or app change, other than the routine fixture literal above, is performed here. No hedgr-ops, Dependabot, settings or Vercel action, research pass, parent closure, successor or precedent beyond this ticket follows. RESEARCH-RELEASE-001's §437 posture, both parents open, SME held and §409 limits remain. NO CROSS-LANE IMPACT.

## 441. Technical closeout (`OPS-GOV-STATUS-RESTRUCTURE-001`, 2026-10-24)

**OPS-GOV-STATUS-RESTRUCTURE-001 technical closeout (2026-10-24; §441):** Implementation #1030 (`83a913206f23a41fb96a5eacf8d1f23ccd6e569d`) delivered §438–§440 from independently verified head `577284afc42f2b9102cec3b239c04433bc5fd028`, against `B_exec=ae14bcc2a4551205125696a5a255bda403d500e7`. Close only this ticket and expire §6f.30 after this independently verified source closeout merge, its separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. No continuing support or successor follows; the rebind redesign (Option 2) remains a separate later proposal, unactivated. NO CROSS-LANE IMPACT.

**Delivery / independent evidence:** [#1030](https://github.com/mhibajene/hedgr-copilot/pull/1030) squash merged at 2026-10-24T05:23:37Z with the reviewed tree unchanged. [Independent exact-head PASS](https://github.com/mhibajene/hedgr-copilot/pull/1030#issuecomment-6380321057), run=https://github.com/mhibajene/hedgr-copilot/actions/runs/40063987448, and required hosted gates preceded governed auto-merge. Hosted E2E was 369 passed plus one flaky `release-gate-fix.spec.ts:75` passing on Playwright retry; no retry-free 370/370 claim is made. Exact-head [validate](https://github.com/mhibajene/hedgr-copilot/actions/runs/40063987414) passed. Main since B_exec contained only #1030 before its separate implementation §364 rebind #1031 (`ded7f30808c70f1129e046302616c1d1ff2f87b0`); that rebind had its own independent exact-head PASS and hosted gates, followed by fetched-main RAP PASS. Private proofs and findings remain outside committed records.

**Measured reading / caps:** On the §439 raw UTF-8 common-startup basis, B_exec → implementation is 390,265 → 97,687 B (cap 102,400 B); AGENTS 176,851 → 36,529 B (cap 37,612 B); STATUS §7 157,533 → 5,191 B (cap 6,500 B). The same-basis `11f5f42792e93d01420add9d10afaee6a63fa6ce` reference is 383,394 B. The 1,192,271 B reference includes all §7a and is not common startup; task-specific reading remains separately reported. After this closeout's maintenance, common startup is 97,041 B / 1,867 LF; AGENTS 36,529 B; STATUS §7 4,545 B. Every cap remains satisfied.

**A1–A10 result:** A1/A1a PASS: complete operative wording, §437, D1, Home permissions and LOCK COPY/term ban remain current and byte-identical. A2 PASS: deterministic RAP and semantic payload-field equivalence to B_exec, with only 12 provenance leaves changed and all four permission flags false. A3/A3a/A4 PASS: 752 moved blocks / 2,815,743 B verbatim, headings included, one index row per block plus nested lookups, 432 numbered records accounted for without renumbering, source SHA/ranges retained, and all 1,194 fragments resolve. A5 PASS: the three reading caps above. A6 PASS: independently scored fresh-reader answers for SEC-DEPS-002, CLASS-A-VAL-002, a closed ticket and no assigned ticket. A7 PASS: history is non-operative and outside mandatory startup/authority sources. A8 PASS: current metadata corrected; historical dates preserved. A9 PASS for the completed implementation and separate implementation-rebind gates; this closeout's own source/rebind/fetched-main gates remain the explicit effect condition. A10 PASS: history-source guard and its actual failing negative fixture. Full implementation local validate passed all stages, including 60 governance tests and 1,227 frontend tests, on Node 24.22.1 / pnpm 9.12.0. These findings establish bounded delivery, not new authority.

**Closeout maintenance / continuing terms:** Index: [docs/ops/history/RELOCATION_INDEX.md](history/RELOCATION_INDEX.md). This PR moves its completed §7a execution brief and three source statements, superseded §7 row/sequencing text and consumed §440 record verbatim to history, with source SHA, original ranges and index rows. §438 stays current whole for D1/D2; §439 stays current whole for its spec/brief provenance correction. The complete operative wording of every continuing term remains current; AGENTS stays the standing contract. The routine exact `currentSequencing` literal changes only at `scripts/rap/tests/fork1-authority.test.mjs`; deterministic branch RAP is its own commit. No generator, contract, workflow, runbook, app, package, dependency or setting change is made.

**Gates / stops / rollback:** Full local validate, successful required hosted checks and a fresh independent exact-head PASS with run= the successful exact-head hosted E2E URL precede this source merge. Immediately GET and retain matching live main protection before every auto-merge request, including the runbook's single unchanged-head recovery. Separate sole-JSON §364 rebind repeats independent exact-head PASS and hosted gates; fetched-main RAP PASS establishes closeout and §6f.30 expiry. Until then the existing finite closeout boundaries and independent stops remain. SEC-DEPS-002 source records serialise on main; any STATUS same-file or research-priority conflict stops this work. One governed source revert with occupancy reconciliation and separate §364 rebind remains rollback; D1/D2 can be reverted only by a new Founder record.

**Retained boundaries:** SEC-DEPS-002 stays open solely for conditional 27 Oct D3 and its separate governed closeout under unchanged §6f.27/§427/§428/§433; no operation on that ticket or validate.yml. CLASS-A-VAL-002 and SE-REASON-001 stay open, with no exit verdict or active nested successor; G deferred. §437's bounded research release, exclusive Founder invitation/pause/withdrawal custody, SME held and §409/accepted navigation limitations remain. VoiceOver PASS; TalkBack and fractional-ZMW actual speech INCOMPLETE, never PASS. D1 requires those speech gaps to close before the next research pass and activates no testing or pass. Post-invite fixes and other deferred work remain unactivated. No #1015, Dependabot, hedgr-ops, settings, Vercel, doctrine/ADR, role, check/protection, broader participant exposure, parent closure or financial-authority action. Public private-input references are ticket ID and checksums only. NO CROSS-LANE IMPACT.

## 442. Activation (`CI-EFF-001`, 2026-10-24)

Only CI-EFF-001 activates as one finite non-lane CI-support ticket under §6f.31 after this source merge, a separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. The exact §7a technical contract, checksum references, allowlist, R1–R9, exclusions, stops, rollback and closeout expiry control. Coexistence with §6f.27 covers only the remaining conditional 27 Oct D3 and governed closeout; CI-EFF-001 never edits the named dependency-audit step. No concurrent open PRs edit `validate.yml`; the second delivery rebases and receives fresh verification. Governance source records serialise on main; research retains priority.

The runtime PR may not merge until the separate evidence-rule source record and its own independently verified rebind/RAP gates are effective. Full local validate, required hosted checks and fresh independent exact-head PASS with a successful full exact-head hosted E2E `run=` precede each activation source/rebind merge. Immediately retain matching live main protection before every governed squash auto-merge request. The activation source changes only STATUS §6f.27/§6f.31/§7/§7a/this record, the routine exact `currentSequencing` literal in `scripts/rap/tests/fork1-authority.test.mjs` and deterministic branch RAP in its own commit. No workflow is implemented here.

After both serial source records and their separate sole-JSON §364 rebinds are effective, the Steward records their receipts and effective SHAs, supplies the exact Implementer handoff and stops under §363. Keep CI-EFF-001 open through its post-merge observation, draft close-unmerged dry-runs and separate conditional scanner blocking-switch disposition. Independently verified closeout source/rebind/fetched-main RAP gates expire only §6f.31. Existing parent, research, SME and §409/§438 D1 controls remain; no successor or continuing support follows. NO CROSS-LANE IMPACT.

## 443. Evidence-rule amendment (`CI-EFF-001`, 2026-10-24)

This record amends only the runbook PR Posture evidence passage: for a PR whose exact head the CI-EFF-001 classifier marks docs-only, a Verifier's `run=` may cite that exact-head hosted E2E run whose E2E status carries exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`. The Verifier must independently confirm the diff is docs-only under the recorded rule. Every other PR, including any runtime, CI, test or script change and the CI-EFF-001 implementation PR itself, still requires successful full exact-head hosted E2E. A SKIPPED result is never described as executed or passed E2E. This exception takes practical effect only once the classifier is on main.

**Serial effect / gates:** §442 source #1034 (`8cedf2f3b14228a6e9cd9e64e50c3205a0572870`), separate sole-JSON §364 rebind #1035 (`914c2c6e326ecca783ea5e94dca3f17665e2e89c`) and fetched-main RAP PASS precede this source record. This amendment is effective only after its own independently verified source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. The CI-EFF-001 runtime PR cannot merge before those gates. This source and its rebind require full local validate, required hosted gates and fresh independent exact-head PASS with successful full exact-head hosted E2E `run=`; they are not yet eligible for the exception. Immediately retain matching live main protection before each governed squash auto-merge request, including the runbook's single unchanged-head recovery.

**Exact scope:** `docs/ops/runbook.md`, only the evidence passage originally at lines 15–27; the `OPS verifier run URL is exact-head hosted E2E` preservation case in `scripts/ci/frontend-typecheck.test.mjs`, only the assertions pinning that passage; STATUS §7/§7a/this §443; the routine exact `currentSequencing` literal in `scripts/rap/tests/fork1-authority.test.mjs`; deterministic branch RAP in its own commit. No generator, contract, workflow or other test change. A generator/contract need stops rather than widening this allowlist. The attestation format, independent role, current-head binding, all three protected contexts, protection and settings remain unchanged.

**Retained boundaries / endpoint:** All §442/§6f.31/§7a allowlist, acceptance, exclusions, stops, D3 coordination, seven-full-day observation, draft close-unmerged dry-runs, conditional scanner blocking-switch disposition, expiry and rollback terms remain. No D3 operation or runtime implementation occurs here. Governance source records serialise on main; a STATUS same-file or research-priority conflict stops. After this source/rebind/fetched-main RAP chain, the Steward records both effective SHAs and exact handoff, removes only its disposable worktrees and stops under §363. No parent, research, SME, §409/§438 D1, successor or financial-authority change. NO CROSS-LANE IMPACT.

## 444. Activation (`IDENTITY-001` Step 0, 2026-10-24)

Only IDENTITY-001 Step 0 activates under finite §6f.32 after this independently verified source merge, a separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. The exact live §7a contract controls separate draft PR-A ownership, PR-B 25 action pins plus guard preservation, PR-C additive template, and deferred PR-D three validate.yml pins after D3 and the CI-EFF scanner-switch disposition. Step 1 is cancelled in full; Step 2 is a separate later record. Existing verification and every required check remain unchanged. No bypass or settings action is authorised.

This authority source changes only STATUS §6f.27/§6f.31/§6f.32/§7/§7a/this record, the routine exact `currentSequencing` literal in `scripts/rap/tests/fork1-authority.test.mjs`, and deterministic branch RAP in its own commit. No CODEOWNERS, workflow, guard or template implementation occurs here. Full local validate, successful required hosted checks and independent exact-head Verifier PASS with a successful full exact-head hosted E2E `run=` precede source merge. The separate sole-JSON §364 rebind has its own full validate, independent exact-head PASS and required hosted gates under the existing runbook evidence rule (§443). Any exact-head docs-only SKIPPED result is identified as SKIPPED, never as executed or passed E2E. Immediately retain matching live protection and both repositories' ruleset detail read-backs before every governed squash auto-merge request; any active ruleset with code-owner review ON stops the work.

Coexistence covers only SEC-DEPS-002's conditional 27 Oct D3/closeout and CI-EFF-001. Governance source records and validate.yml PRs serialise; neither ticket's scope changes or transfers. Keep Step 0 open through A–D or an express recorded Founder disposition for D, followed by its governed closeout/rebind/RAP chain expiring §6f.32. Existing independent stops, rollback, parent, research, SME, §409 and §438 D1 controls remain. Public private-input references use IDENTITY-001 and the §7a checksums only. Once effective, the Steward writes the effective-SHA receipt and exact per-PR Implementer handoff, removes its disposable worktrees and stops under §363. No implementation, later identity stage, successor or financial authority follows. NO CROSS-LANE IMPACT.

## 445. Activation (`IDENTITY-001` Step 2, 2026-10-25)

Only Step 2 activates under finite §6f.33 after this independently verified source merge, a separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. The exact §7a contract separates hedgr-dex builder operations from independent Founder-account attestations, fixes the Founder-side App permissions, 90-day credential rotation, workflow landing boundary and both cutover dry-runs. The Founder alone enables code-owner review after both dry-runs pass and D3, the gitleaks blocking switch and Step 0 PR-D have merged, whichever completes later; it stays OFF before then. While OFF, independent exact-head verification and all required checks remain mandatory for `.github/**` and `scripts/ci/**` (R3). Founder-confirmed 25 Oct: ops-dex Issues read/write is enabled, without agent API verification; §7a fixes R1/R2 conduct and trusted handoff actors. No settings or tooling action occurs in this record.

This source changes only STATUS header date, §6f.32/§6f.33/§7/§7a/this record, the routine exact `currentSequencing` fixture literal and deterministic branch RAP in its own commit. Source and separate sole-JSON §364 rebind open as Founder-account drafts. Full local validate and successful applicable hosted checks precede each head handoff to Dex, who launches the independent Verifier. The Steward stops before readiness or auto-merge arming until that exact head receives independent PASS. The fixture-bearing source requires full exact-head hosted E2E; the sole-JSON rebind follows §443, with SKIPPED never described as executed or passed E2E. Matching live protection and both repositories' ruleset details are retained immediately before each governed squash auto-merge request; no bypass or direct merge.

Step 2 may run now alongside Step 0's deferred PR-D and closeout under §6f.32, with the existing §6f.27 D3/closeout and §6f.31 coexistence; no operation on either ticket follows. Source records serialise on main, same-file work is excluded and research retains priority. Step 0 stays open and §6f.32 does not expire here; Step 1 remains cancelled. Keep Step 2 open through the cutover acceptance and governed closeout/rebind/RAP gates in §6f.33. Rollback is Founder suspension of hedgr-dex, the Founder-account path and code-owner review OFF. Once this activation is effective, the Steward records the effective SHA and stops under §363. Existing parent, research, SME, §409 and §438 D1 controls remain. NO CROSS-LANE IMPACT.

## 447. Technical closeout (`SEC-DEPS-002`, 2026-10-27)

**Effect / sequence:** Close only SEC-DEPS-002 and expire §6f.27 after this independently verified source merge, a separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Until then only the current §7a closeout gates remain; consumed dependency, removal and D3 permissions do not resume. Founder 27 Oct 2026 receipt SHA-256 `9a479529c8ce19f471c0d15034f8ff2c25cff73623631f9b41c9583bb005c39d` fixes the serial order: SEC-DEPS-002 effective closeout, then SEC-DEPS-004 effective closeout, before separately governed SEC-DEPS-005 activation. This record activates no successor and performs no SEC-DEPS-004 closeout or SEC-DEPS-005 implementation.

**Activation / amendments:** §427 source #995 (`cc9c5b35`) and sole-JSON rebind #996 (`c01da950`) established activation after fetched-main RAP PASS. §428 source #997 (`44f65aee`) and rebind #998 (`c017301b`) established the exact three-regex exception. §433 source #1010 (`869f5890`) and rebind #1012 (`abc689c2`) established the removal/relocation amendment. Each retained its independent exact-head PASS and hosted evidence; the original #1010 failed revision was corrected before its fresh-head PASS. Private evidence is retained by ticket ID/checksums only.

**Dependency delivery / R1–R7:** Runtime #999 merged `054de0366fd14c380c54bd75bcbbe65fba6e2295` from independently verified head `88e48f276d8c854789300a99c60850ef2afee289` ([PASS](https://github.com/mhibajene/hedgr-copilot/pull/999#issuecomment-6291628654); [full hosted E2E](https://github.com/mhibajene/hedgr-copilot/actions/runs/39425139969), 328 passed). The seven existing-major overrides meet §427 floors; Next 15.5.28, sharp 0.35.5 and protected pins stayed unchanged. Only the seven overrides, necessary lock resolutions and §428's three exact regex literals changed; all other app source/config/test bytes were preserved. Full local validate and independent bundle-trace checks passed; no newly demonstrated Production request-path exception trigger was established. Mock/stub traces do not prove complete live reachability. Production `dpl_FSXvC2qbhvj1jDdLbYCR5EZCVxUi` was READY at the exact runtime revision; scoped read-only smoke passed 4/4 currency/viewport cells and 60/60 stages in ZMW/NGN at 1440/390, plus root reachability and an optimised image. No page/console errors or non-GET requests; retained RSC navigation cancellations are not claimed absent. App source equality and example screenshot comparison supported no observed behaviour change, without a new research or accessibility verdict.

**Bridge removal / evidence deviation:** #1016 merged `ac504894daf8a95314df9d43b83c6f35b43d93bc`, retiring the v1 bridge and relocating RAP/contracts/tests under the consumed §433 allowlist; frontend bytes remained identical to `dc9c44a4`. #1000 is closed as duplicate and #1001 closed superseded. Independent technical PASS [comment 6363576901](https://github.com/mhibajene/hedgr-copilot/pull/1016#issuecomment-6363576901) names head `e11bdbb416fbbce80014560a15743e0215076417`, but its `run=` is a cursor.com agent URL, not a GitHub Actions URL. This is a recorded attestation-evidence-format process deviation; it does not satisfy the runbook's hosted-Actions URL requirement and is not reclassified as compliant. Separately, [hosted E2E run 39943847726](https://github.com/mhibajene/hedgr-copilot/actions/runs/39943847726) is successful on that exact head, with 369 passed directly and one flaky test passing on retry. That technical evidence does not cure the attestation-format deviation. No retrospective attestation is fabricated by this Steward.

**D3 disposition / completion:** After SEC-DEPS-004 #1055 merged `f28b0a24`, the Founder manually authorised D3 under §446 and the fresh main audit reported 0 critical / 0 high / 1 moderate. #1056 merged `b0692605e51c87b2e737a829e07dc255b331f52e` from independently verified head `016a5763810089d4a41b4b0a67d7682564e5e9cb` ([PASS comment 6440826047](https://github.com/mhibajene/hedgr-copilot/pull/1056#issuecomment-6440826047); [full hosted E2E](https://github.com/mhibajene/hedgr-copilot/actions/runs/40494089425), 370 passed, attempt 1, no retries/skips/flakes). Its sole deletion removed `continue-on-error: true` from `SEC-DEPS-001 dependency audit`; the name and `pnpm audit --audit-level=high --prod` command are unchanged. This audit step is now blocking. Full local/hosted validate passed; the exact text-format high-threshold audit exited 0. JSON-format audit exited 1 for the remaining moderate PostCSS GHSA-fxqj-rqcc-2cmp; both exits are retained. This remaining advisory is separately scoped, not silently remediated here. D3's explicit Founder merge gate was separate from the normal governance-record arming order.

**Qualifications / live controls:** Activation rebind #996 had one existing study-reset retry; Amendment 3 source #1010 had 369 direct passes plus one study-reset retry, with successful required checks while aggregate API wrappers were still unfinished at verifier observation. Those observations are retained as qualified evidence, never zero-retry claims. #1016's separate retry and format deviation are recorded above. At this closeout preflight, classic main protection requires exactly validate, E2E smoke (@hedgr/frontend) and hedgr/verifier, strict up-to-date branches and admin enforcement, linear history/conversation resolution, no force pushes/deletions, and null review/restriction fields. Active hedgr-main ruleset `25778284` exists with code-owner review OFF and no bypass actors; hedgr-ops ruleset `25783105` also has no bypass actors. The runbook still says “no rulesets”: documentation lag only, not a control change. This PR changes no control or runbook text.

**Maintenance / gates / rollback:** The completed §7a brief, consumed §6f.27 wording and complete §427/§428/§433 records move verbatim to history with original source revision/ranges and relocation rows. Complete operative wording remains in current sources, including §6f.27, §7/§7a, this record and the continuing §446 contract for SEC-DEPS-004. §7 is trimmed toward its 6,500-byte target without changing other tickets' operative controls. Only the exact currentSequencing fixture literal changes; deterministic branch RAP is a separate commit. Full local validate, required hosted checks and fresh independent exact-head PASS precede source merge; this fixture-bearing source requires full exact-head hosted E2E. The separate sole-JSON §364 rebind repeats independent PASS and hosted gates under §443; a docs-only SKIPPED result is never executed or passed E2E. Immediately retain matching live main protection and both repositories' ruleset details before each squash auto-merge request. Arm while checks are pending, then stop for Dex's distinct Verifier. Never arm already-CLEAN, direct/admin merge, repair controls or bypass gates. A changed head invalidates PASS; same-file, scope, research-priority or current-authority conflict stops for Founder disposition. One governed runtime revert with source occupancy reconciliation and separate §364 rebind where applicable remains rollback.

**Retained boundaries:** SEC-DEPS-004 remains independently open through its own closeout chain under §6f.34/§446; CI-EFF-001 and IDENTITY-001 retain their own scope and remaining scanner-switch/PR-D/cutover gates. No continuing SEC-DEPS-002 support or overlap, parent closure or nested successor follows. Items 1/3/O1 remain consumed by §421; O2 root-dependency removal stays post-release governance tidy and O3 dev-only findings stay excluded. The retired bridge is not redeployed. CLASS-A-VAL-002 and SE-REASON-001 remain open, G deferred, §437's bounded research route/pool release and exclusive Founder invitation/pause/withdrawal custody unchanged, SME held, §409 and accepted navigation limitations retained. VoiceOver PASS; actual TalkBack and fractional-ZMW speech INCOMPLETE, never PASS; §438 D1 requires both gaps to close before the next research pass and activates no testing. Post-invite fixes and other deferred work remain unactivated. No manifest, lockfile, workflow, application, Dependabot, provider, setting, doctrine/ADR, role, required-check/protection, participant-exposure or financial-authority change. NO CROSS-LANE IMPACT.

## 448. Technical closeout (`SEC-DEPS-004`, 2026-10-27)

**Effect / serial prerequisite:** SEC-DEPS-002 §447 is effective: source #1057 merged `001facd3f667148d7a9ed308809dc804103855c1`, separate independently verified sole-JSON §364 rebind #1058 merged `9d108ac39cd4bd7e77b1914bdf746ee36ee9f010`, then freshly fetched main passed RAP, warning-free; §6f.27 expired. Both merges completed unaided, with no recovery toggle. Close only SEC-DEPS-004 and expire §6f.34 after this independently verified source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Only those closeout mechanics remain until then. Founder closeout-order receipt SHA-256 `9a479529c8ce19f471c0d15034f8ff2c25cff73623631f9b41c9583bb005c39d` requires both effective closeouts before separately governed SEC-DEPS-005 activation. This record activates no successor or dependency work.

**Activation / delivery:** §446 source #1053 (`c791599b732a8d912eee64b507378c9d11f65408`) and separate rebind #1054 (`6adea26cf643df5bfaefa72817348dff092b4e00`) established effective activation after fetched-main RAP PASS, each with its own independent exact-head PASS and hosted gates. The source's full hosted E2E executed 370 tests without retry; the sole-JSON rebind's exact status was `SKIPPED (docs-only, E2E not executed) CI-EFF-001`, never executed or passed E2E. Runtime #1055 merged `f28b0a24544d825ddcb4bb5dc14a6cf4b4e8d409` from independently verified head `b7134e82363da543e06ee848dabed2de6703bebb` ([PASS comment 6438820304](https://github.com/mhibajene/hedgr-copilot/pull/1055#issuecomment-6438820304)). Merged and reviewed trees are identical. #1046 closed unmerged as superseded after delivery ([comment 6439982226](https://github.com/mhibajene/hedgr-copilot/pull/1046#issuecomment-6439982226)). [PR note 6440231575](https://github.com/mhibajene/hedgr-copilot/pull/1055#issuecomment-6440231575) records the pre-merge live-call outcome and equal merged tree.

**R1–R3 technical completion:** Exactly `apps/frontend/package.json`'s existing version fields changed to zod 4.6.6 and openai 6.7.0, plus the pnpm 9.12.0 regenerated lockfile; the patch matched the recommended candidate byte-for-byte. Root package.json and overrides, all app source/config/tests, workflows and controls stayed unchanged. Next 15.5.28, sharp 0.35.5, React/React DOM 19.1.1 and Playwright 1.55.1 remained pinned; no unrelated retained dependency version changed. Frozen install, full local validate (60 governance tests, 1,227 frontend tests, typecheck/lint/trust/RAP/snapshots), UI/frontend production builds, 88 focused policy/chat tests and 20 SDK checks passed. The 36-case policy differential matched apart from the two documented Infinity/error-text differences. Production build compatibility is not a live Production smoke claim. The exact-head high-threshold production audit exited 0 at 0 critical / 0 high / 1 moderate; retained fresh post-merge audit on f28b0a24 reports the same counts. PostCSS GHSA-fxqj-rqcc-2cmp remains separately scoped and is not remediated here.

**R4 hosted evidence / qualification:** [Full exact-head E2E 40441715822](https://github.com/mhibajene/hedgr-copilot/actions/runs/40441715822) completed successfully on attempt 1: 369 passed directly and one flaky study-reset-1440 test passed on configured retry. This is full Playwright execution, not docs-only SKIPPED and not a zero-retry result. The unchanged study-reset timing assertion had also flaked at 320 before this dependency change; no fix or reliability claim follows here. Exact-head hosted validate 40441715566 and other applicable checks succeeded. The independent Verifier's first local validate failed because its harness supplied an unsupported FX-mode value; the corrected environment passed. That retained environment failure is not a repository defect or a silent validation retry. No tracked test was changed.

**R5 live gate / Founder merge:** Two Founder-run real responses passed through existing `POST /api/chat` on exact head b7134e82 before independent PASS and Founder go, at 09:38Z and 09:40Z on 27 Oct. Whitelisted receipts identify HTTP 200, source/header openai, SDK openai 6.7.0 and zod 4.6.6, cache disabled/bypassed, clean tracked tree before/after and a distinct fresh requested-token echo per call. The independent Verifier checked the receipts, helper and route/provider semantics before PASS; earlier unsuccessful attempts are not called PASS. Runs used `next dev`; they do not claim production-server or deployed-Production testing. Receipt custody remains with the Founder. Provider credential is never handled by agents. No live call was repeated. Founder confirmed the record-defined gate (receipt SHA-256 `2f9b4618e4faf2935aeab3cbe5b225de54aab71d14c79171ac59cebcd27d9d87`) and gave explicit merge go after PASS (receipt `010e24bf8e766e8e4056a1d9bf4a093df44e455357491d1b5f5a3d72b4ff4b87`). Implementation auto-merge stayed unarmed under the ticket exception; that exception is consumed. Governance records retain normal pending-check readiness/arming before independent verification.

**Recorded helper amendment / deviation:** Dex amended the untracked live-call helper because Next rewrites generated `apps/frontend/next-env.d.ts`, causing the original clean-tree check to reject the run. Original helper SHA-256 `3d4df7922d26fa1dfd3925828156f630821edc0e04310fa0dba674566b6c00d7` became `f3a9f522499ba504607cbb341a2405e498e5ec6bf8fea01b53f3107978375e79`. The bounded change excludes only that exact generated path from the two clean-tree checks and restores it on exit; all other helper lines/gates remain identical. Both accepted receipts bind the revised hash. The independent Verifier checked the byte diff and confirmed the generated type-reference file has no runtime effect on the chat route. This is recorded as a deviation from the original helper/brief, not hidden or treated as a tracked app/config allowance or broader precedent. No provider, CI or required-control change followed.

**D3 / occupancy / carried notes:** D3 #1056 merged b0692605 after the fix and Founder go, preserving the named dependency-audit step/command and making it blocking. SEC-DEPS-002 then completed its own §447 source/rebind/fetched-main RAP chain above. The former SEC-DEPS-004 brief's D3-pending/non-blocking wording is preserved verbatim in historical context; current §6f.34/§7/§7a/this record state D3 is delivered and authorise no repeat. Other tickets' legacy D3 references are attributable legibility lag, not pending D3 authority; their independent scanner-switch/PR-D/cutover gates remain. SEC-DEPS-004's delivered implementation consumed its dependency/lockfile permission; its exclusivity “until SEC-DEPS-002 closes” lapsed with §6f.27. No ticket holds lockfile authority until separate governed SEC-DEPS-005 activation. The old trimmed §7 paragraph/rows from the earlier closeout remain recoverable at b0692605; this PR also archives the complete pre-§448 sequencing paragraph and replaced rows with source revision/ranges. No continuing binding term is moved only to history.

**Maintenance / record gates / rollback:** Completed §7a brief, consumed §6f.34 text and complete §446 move verbatim to history, with relocation rows and immutable source ranges at 9d108ac3. Current closeout wording preserves all continuing controls; §7 remains below its 6,500-byte target. Only the exact currentSequencing fixture literal changes; deterministic branch RAP is a separate commit. Full local validate, required hosted checks and fresh independent exact-head PASS precede source merge. This fixture-bearing source requires successful full exact-head hosted E2E; the later sole-JSON rebind follows §443 and its own independent PASS, with SKIPPED never described as executed or passed E2E. Immediately retain matching live main protection and both repositories' ruleset details before each squash auto-merge request. Mark ready and arm while checks are pending, then stop for Dex's distinct Verifier. Never arm already-CLEAN, direct/admin merge, bypass or silently repair controls. New head invalidates PASS; same-file, scope, authority or research-priority conflict stops for Founder disposition. No concurrent same-file/lockfile work; source records serialise with research priority. One governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remains rollback.

**Live controls / retained boundaries:** Classic main protection and active hedgr-main ruleset 25778284 remain unchanged: exactly validate, E2E smoke (@hedgr/frontend), hedgr/verifier protected, strict up-to-date branches, admin enforcement, linear history/conversation resolution, no force pushes/deletions, null review/restriction fields; code-owner review OFF and no bypass actors. hedgr-ops ruleset 25783105 also has no bypass actors. Runbook “no rulesets” wording remains documented lag, not a control change; no runbook/settings repair occurs here. SEC-DEPS-002 remains closed; §6f.27 stays expired. CI-EFF-001 and IDENTITY-001 retain their own independent scope/gates, with no permission inherited here. Parents CLASS-A-VAL-002 and SE-REASON-001 remain open, no nested successor, G deferred; §437 bounded research route/pool release and exclusive Founder invitation/pause/withdrawal custody unchanged, SME held, §409 and accepted navigation limitations retained. VoiceOver PASS; actual TalkBack and fractional-ZMW speech INCOMPLETE, never PASS; §438 D1 requires both gaps closed before the next research pass and activates no testing. Post-invite fixes and other deferred work remain unactivated. No manifest, lockfile, workflow, app, provider, setting, doctrine/ADR, role, required-check/protection, participant-exposure or financial-authority change. No continuing support or successor. NO CROSS-LANE IMPACT.


**SEC-DEPS-005 activation record (§449):** Complete record preserved verbatim in [history](history/HEDGR_STATUS_RECORDS_400_499.md#449-activation-sec-deps-005-2026-10-27). Activation was effective after #1061, #1062 and fetched-main RAP at dc75c80c. Implementation is delivered; current closeout permissions, continuing controls and endpoint are §7/§7a, §6f.35 and §450. No prior implementation permission resumes.

## 450. Technical closeout (`SEC-DEPS-005`, 2026-10-28)

**Effect / endpoint:** Close only SEC-DEPS-005 and expire §6f.35 after this independently verified source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Until then only closeout mechanics remain, with no further dependency or lockfile work. All SEC-DEPS-005 writer/overlap authority expires; no ticket holds lockfile authority afterward. No continuing support or successor activates.

**Activation / delivery:** Activation source [#1061](https://github.com/mhibajene/hedgr-copilot/pull/1061) merged 926f484cd3d9d83e1b5604026c57d0a57eae7b51; separate sole-JSON [#1062](https://github.com/mhibajene/hedgr-copilot/pull/1062) merged dc75c80c12890808e556782710b8ce785abda7be, followed by fetched-main RAP PASS. Implementation [#1063](https://github.com/mhibajene/hedgr-copilot/pull/1063) merged 6cb57358d7266be6812e0eedb1e3aa6ab082c004 by the Founder after explicit go, from independent GPT-6.1 high [PASS](https://github.com/mhibajene/hedgr-copilot/pull/1063#issuecomment-6447435674) on a4adb58d55cfaf45d6ee728c69cf8521dbea71f4. Merged tree equals reviewed head. Exactly two files, +17/-17: root package.json's existing pnpm.overrides.postcss 8.5.18 → exact 8.5.23 and regenerated pnpm-lock.yaml. Full patch SHA-256 3026dd1e326b0394311873439bdc24040294f640dca482a93b4e3e005a18a515 matches the approved patch byte-for-byte. Frontend manifest, direct ranges and other retained package versions are unchanged.

**Acceptance / fresh audit:** Independent frozen install, full validate, production build and CSS-sensitive Playwright subset passed under Node 24.22.1 / pnpm 9.12.0; 11/11 CSS cases passed with zero retries. Full hosted exact-head [E2E 40536811234](https://github.com/mhibajene/hedgr-copilot/actions/runs/40536811234) passed 370 tests on attempt 1, with no reported retry/flake; hosted validate 40536811037 and other applicable checks passed. Independent first local validate exited 0 with an unsupported local FX-mode warning; a complete rerun with only disposable-process FX mode fixed passed with a clean guard. Both attempts are retained; no repository test/config change or hidden failure is claimed. Fresh closeout audit on fetched main 6cb57358, in a new clean detached worktree using Node 24.22.1 / pnpm 9.12.0, ran pnpm audit --prod and its JSON form: both exit 0, zero critical/high/moderate/low/info, 146 production dependencies. Command receipts, counts and clean-tree proof are retained. No deployed-Production or whole-app acceptance claim follows.

**Remaining Founder queue:** After this effective closeout: #27 ZOD-CVE-001, then #24 SEC-DEPS-003, then #31 SEC-TEST-001, then #32 DOCS-DRIFT-001. Each requires separate governed activation and its own gates; none activates here. Lockfile tickets proceed one at a time. Queue-order receipt SHA-256 42ff1ddcc9caf31db8203c94b2acb67b78ffc5d2cc2994b606bb0d40d0ba1fd3. CI-EFF-001, IDENTITY-001 Steps 0/2 and OPS-GOV-STATUS-RESTRUCTURE-001 retain only their independent contracts. Source records serialise, no concurrent same-file/lockfile work, research priority and independent stops/rollback remain.

**Maintenance / record gates:** Complete §449, completed §7a brief, consumed §6f.35, reciprocal SEC-DEPS-005 overlap paragraphs and replaced §7 material move verbatim to history, indexed with immutable source ranges at 6cb57358. Complete operative continuing terms remain current; §7 stays below 6,500 bytes. Only the exact currentSequencing fixture literal changes; deterministic branch RAP is a separate commit. Full local validate, required hosted gates and independent current-head PASS apply to each record. Source requires successful full hosted exact-head E2E; sole-JSON rebind follows §443's independent classifier/diff confirmation, with SKIPPED never called executed/passed E2E. Founder-account DRAFT, source:agent, ticket-ID-only public references and Evidence pack apply. Mark ready and arm squash auto-merge while checks remain pending, then STOP with the exact head for Dex's independent PASS report. Immediately retain matching live main protection and both repositories' ruleset lists/details before arming. Never arm already-CLEAN; no direct/admin merge, bypass or control repair. New head invalidates PASS; scope, same-file, control, authority, resource or research-priority conflict stops for Founder disposition. One governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remains rollback.

**Retained boundaries:** Classic main protection and active hedgr-main 25778284 retain exactly validate, E2E smoke (@hedgr/frontend), hedgr/verifier, strict up-to-date branches, admin enforcement, linear history/conversation resolution, disabled force pushes/deletions and null review/restriction fields. Code-owner review stays OFF; both repositories' rulesets, including hedgr-ops 25783105, have no bypass actors. Runbook no-rulesets wording remains the documented §448 legibility lag, not a control change. SEC-DEPS-002/004 stay closed, §6f.27/§6f.34 expired. V/E parents stay open, no active nested successor, G deferred; §437 bounded route/pool release and exclusive Founder invitation/pause/withdrawal custody unchanged, SME held, §409/navigation limits retained. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; §438 D1 requires both closed before the next research pass and activates no testing. Post-invite/deferred work remains unactivated. No manifest, lockfile, app, workflow, setting, doctrine/ADR, role, check/protection, participant-exposure or financial-authority change. NO CROSS-LANE IMPACT.

**ZOD-CVE-001 activation record (§451):** Complete record preserved verbatim in [history](history/HEDGR_STATUS_RECORDS_400_499.md#451-activation-zod-cve-001-2026-10-28). Activation was effective after #1066, #1067 and fetched-main RAP at c2347c4c. Implementation is delivered; current closeout permissions, continuing controls and endpoint are §7/§7a, §6f.36 and §452. No prior implementation permission resumes.

## 452. Technical closeout (`ZOD-CVE-001`, 2026-10-29)

**Effect / endpoint:** Close only ZOD-CVE-001 and expire §6f.36 after this independently verified source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Until then only closeout mechanics remain. All ZOD-CVE-001 overlap permission expires; no further implementation, continuing support or successor follows. No ticket holds lockfile authority.

**Activation / delivery:** Activation source [#1066](https://github.com/mhibajene/hedgr-copilot/pull/1066) merged 675015dd5f350172259c9ea3bc3a8964cfc37692; separate sole-JSON [#1067](https://github.com/mhibajene/hedgr-copilot/pull/1067) merged c2347c4c5b5d842275e31b7f9dc8973eb17cbcb3, followed by fetched-main RAP PASS. Implementation [#1068](https://github.com/mhibajene/hedgr-copilot/pull/1068) merged 28ddbc5b31096437e84823fe96e063dd8aae6e21 by the Founder from independently verified head 132917d7d22b45159409461debc7e1933124d425. Merge and reviewed tree both equal 79c9b3930f2c32d91ccb1617ba2c4305bf7ff409. Exactly eight allowlisted files changed: four public Pages API config exports, the two Flask transaction read substitutions and shared bounded helper, Flask boundary tests and the hermetic HTTP spec. No other implementation path changed. The Founder's merge go was conditional on Wes's exact-head security sign-off; that sign-off with non-blocking notes was recorded on the same head before the Founder merged.

**Explicit representation disclosure:** `sizeLimit` is written in Next's public string form per Founder decision A — '64kb' / '16kb' / '1kb' / '1kb' — which resolve to exactly the §451 byte values 65,536 / 16,384 / 1,024 / 1,024 for /api/chat, /api/auth/verify, /api/health and /api/version respectively. This is a disclosed representation change with identical byte values; no amendment of §451 was required. The implementer's first attempt stopped on the numeric/string type mismatch and resumed on the Founder's disposition; no workaround was applied. Next's enabled bounded parser rejects excess before handlers/downstream Zod. The Flask POST limits remain 4,096 raw bytes, with bounded reads and 413/411 behavior. No private Next parser import, wrapper, method expansion or Zod/dependency change follows.

**Acceptance / merge evidence:** Independent GPT-6.1 high [PASS comment 6465821948](https://github.com/mhibajene/hedgr-copilot/pull/1068#issuecomment-6465821948) binds head 132917d7. The Verifier produced a fresh complete local Flask receipt, 63/63, with imports resolving that exact checkout; real-production-server hermetic HTTP boundaries passed 48/48 with zero retries. Frozen install, full validate and production build passed under Node 24.22.1 / pnpm 9.12.0. Full hosted exact-head [E2E 40663927493](https://github.com/mhibajene/hedgr-copilot/actions/runs/40663927493) passed 418 tests, attempt 1, no observed retries; hosted validate/build and applicable evidence-pack gates succeeded before independent PASS and merge. Hosted CI does not run pytest. Existing hosted FX_MODE=stub is disclosed; independent local validate/build/HTTP used process-only fixed mode. The retained report is output/zod-cve-001/runtime/verify/REPORT.md. Fresh main CI [40725909458](https://github.com/mhibajene/hedgr-copilot/actions/runs/40725909458) on 28ddbc5b is green before closeout drafting. No deployed-Production or whole-app acceptance is claimed.

**Non-blocking follow-ups / remaining queue:** Wes's notes are tracked only as unactivated ZOD-CVE-001 follow-ups in hedgr-ops #34: a pytest CI step for apps/backend/tests/test_body_limits.py; the Flask cap is per-route, so future POST routes must opt in or a separately approved app-wide MAX_CONTENT_LENGTH/default must be considered; App Router app/api/fx and app/api/policy remain uncapped and read no body today. No follow-up is activated here; any CI change requires separate approval. REPLIT-PURGE-001 (#33) is complete and closed as a no-build ticket without activation; .replit was already deleted in SEC-DEPS-003 slice 1. After Founder go, Dex deleted the two empty -9qox GitHub environments. Only Barry's spec-v0 'Replit retired' note remains as hygiene. Remaining order: SEC-DEPS-003 (#24, next), then ZOD-CVE-001 follow-ups (#34), SEC-TEST-001 (#31), DOCS-DRIFT-001 (#32). Each requires separate governed activation and its own gates. Dependabot #162/#163 were already fixed via SEC-DEPS-004; no alert operation follows. CI-EFF-001, IDENTITY-001 Steps 0/2 and OPS-GOV-STATUS-RESTRUCTURE-001 retain only their independent contracts.

**Maintenance / record gates / rollback:** Complete §451, completed §7a implementation brief, consumed §6f.36, four reciprocal ZOD-CVE-001 overlap paragraphs and replaced §7 material move verbatim to history, indexed with immutable source ranges at 28ddbc5b. Complete operative continuing terms remain current; §7 stays below 6,500 bytes. Only the exact currentSequencing fixture literal changes, every other byte preserved; deterministic branch RAP is a separate commit. Full local validate, required hosted gates and fresh independent current-head PASS apply to each record. Source requires successful full hosted exact-head E2E; sole-JSON rebind follows §443's independent classifier/diff confirmation, with SKIPPED never called executed/passed E2E. Founder-account DRAFT, source:agent, ticket-ID-only public references, neutral wording and an Evidence pack with a real HTTP(S) link apply. Mark ready and arm squash auto-merge while checks remain pending, then STOP with the exact head for Dex's independent PASS report. Immediately retain matching live main protection and both repositories' complete ruleset lists/details before arming; stop for drift, code-owner review ON or any bypass actor. Never arm already-CLEAN, direct/admin merge, bypass or repair controls. New head invalidates PASS; scope, same-file, control, authority, resource or research-priority conflict stops for Founder disposition. No concurrent same-file/lockfile work; source records serialise with research priority. One governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remains rollback.

**Retained boundaries:** Exactly validate, E2E smoke (@hedgr/frontend) and hedgr/verifier remain protected, with strict up-to-date branches, admin enforcement, linear history/conversation resolution, disabled force pushes/deletions and null review/restriction fields. Active hedgr-main 25778284 and hedgr-ops 25783105 retain code-owner review OFF and empty bypass lists. Runbook no-rulesets wording remains the documented §448/§450 legibility lag; no control changes. SEC-DEPS-002/004/005 stay closed, §6f.27/§6f.34/§6f.35 expired. V/E parents remain open, no active nested successor, G deferred; §437 bounded route/pool release and exclusive Founder invitation/pause/withdrawal custody unchanged, SME held, §409/navigation limits retained. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; §438 D1 requires both closed before the next research pass and activates no testing. Post-invite/deferred work stays unactivated. No app code, application test, lockfile, manifest, workflow, protection, setting, doctrine/ADR, role, participant-exposure or financial-authority change. NO CROSS-LANE IMPACT.


**SEC-DEPS-003 slice-1 activation record (§453):** Complete record preserved verbatim in [history](history/HEDGR_STATUS_RECORDS_400_499.md#453-activation-sec-deps-003-slice-1-2026-10-29). Activation was effective after #1071, #1072 and fetched-main RAP at d2cdffe9. Implementation is delivered; current closeout permissions, continuing controls and endpoint are §7/§7a, §6f.37 and §454. No prior implementation permission resumes.

## 454. Slice-1 technical closeout (`SEC-DEPS-003`, 2026-10-29)

**Effect / endpoint:** Close only SEC-DEPS-003 slice 1 and expire §6f.37 and all its overlap permission after this independently verified source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Until then only closeout mechanics remain. SEC-DEPS-003 / delivery #24 stay open. No continuing support, successor activation or pnpm-lock.yaml authority follows.

**Activation / delivery:** Activation source [#1071](https://github.com/mhibajene/hedgr-copilot/pull/1071) merged 8ebab7d642af8f22682231c50bbf13ab0254e08b; separate sole-JSON [#1072](https://github.com/mhibajene/hedgr-copilot/pull/1072) merged d2cdffe92f5a69fc28f8ad601df69f41122013a3, followed by fetched-main RAP PASS. Implementation [#1073](https://github.com/mhibajene/hedgr-copilot/pull/1073) squash-auto-merged as 9788be307afe96f0b01e36630380a6b3fcf0cf1c at 2026-10-29T00:58:25Z from independently reviewed head 934c3f7d09612430a6711601b43611ddb7c81496. Both trees equal 698488d7c7e1f7d7a51fcaff40aa09bcbd8f8e5b. Exactly four paths changed: root package-lock.json deleted; .replit deleted under retired D7; only package-lock.json added to .gitignore; only npm install replaced with pnpm install --frozen-lockfile in .cursor/worktrees.json. All 967 other tracked files, pnpm-lock.yaml, manifests/root dependencies/overrides, Next/tar/Vitest, app/tests/workflows/.github and all 11 tracked bridge artifacts remain byte-identical to the implementation base. No wider Replit purge occurred.

**Acceptance / verification:** Independent GPT-6.1 high [PASS comment 6484874983](https://github.com/mhibajene/hedgr-copilot/pull/1073#issuecomment-6484874983) at 2026-10-29T00:57:49Z binds head 934c3f7d. Successful full hosted exact-head [E2E 40741425040](https://github.com/mhibajene/hedgr-copilot/actions/runs/40741425040) passed 418 tests, attempt 1, no retries; validate, build/fork-safe and applicable evidence-pack gates passed before merge. Independent pinned Node 24.22.1 / pnpm 9.12.0 frozen install, full validate and production build passed first attempt; no npm lock regenerated. The exact-head Vercel preview dpl_3LnjWsLMnhvUE2gpP76TVyRN4JPR is READY; its log confirms frozen pnpm install and Next 15.5.28, with actual hosted pnpm 9.15.9 distinguished from local 9.12.0. Production audit passed with zero findings; full pnpm audit exited 1 with 3 critical / 28 high / 21 moderate / 2 low, distinct from Dependabot's artifact counts. No clean-full-audit, deployed-Production or whole-app acceptance claim. Evidence: output/sec-deps-003/runtime/IMPLEMENTATION.md and runtime/verify/REPORT.md. Fresh main CI [40797495650](https://github.com/mhibajene/hedgr-copilot/actions/runs/40797495650) passed; the separate Dependabot sharp-update run failure is not implementation CI and grants no remediation authority.

**Disclosed merge-gate deviation:** §453 required Wes's exact-head security sign-off before arming. At 2026-10-29T00:50:47Z the Founder directly instructed “Run verifier on #1073 and auto merge”. The Founder account armed SQUASH auto-merge at 00:50:49Z; GitHub merged on independent current-head PASS before Wes's sign-off. The Founder's later halt request arrived after merge had completed. Wes then signed off with no new risk; both requested checks pass on main: .cursor/worktrees.json contains only frozen pnpm setup, and .gitignore ignores package-lock.json at root and apps/frontend. This is a disclosed deviation from §453's pre-arm gate, authorised by the Founder for #1073 only; later sign-off does not make the original sequence compliant with that gate. No other gate was skipped. Founder go for closeout: “You can go”. Direction receipts are bound by raw-file SHA-256 b29228ed6badc084f6c678d3c950fefb3131f97ac63ba03016bb988f87595fa2 and 680dc28a6ef26bf6e8bdfd174be20c780e8a19ea0e49b6d15ff7b1c67b01278a, retained under output/sec-deps-003/decisions/; no standing gate is changed or precedent created.

**Post-merge rescan / staged acceptance:** Fresh all-state paginated GitHub reads reconcile every expected root npm-lock alert (2–62, 155, 156): all 63 are fixed with fixed_at present and dismissed_at/dismissed_by/auto_dismissed_at null; none remains open or was dismissed. This meets staged automatic dependency-graph resolution, not an audit-only claim. Removed inventory is 5 critical / 32 high / 23 medium / 3 low. Alert [156](https://github.com/mhibajene/hedgr-copilot/security/dependabot/156) fixed at 2026-10-29T00:58:42Z, 17 seconds after merge; the REST alert exposes no fixing-commit SHA, so the record claims the matching artifact/time relationship without stronger direct commit attribution. Before: 117 open, 9 critical / 59 high / 44 medium / 5 low. After: 57 open, 4 critical / 30 high / 21 medium / 2 low; zero open raised by package-lock.json. All 54 predicted non-npm-lock baseline alerts remain open; three newly raised highs explain the difference from predicted 27 high. Dex's post-merge receipt and the Steward's fresh read agree. Per-alert reconciliation and raw receipts: output/sec-deps-003/closeout/ALERT_RECONCILIATION.md and raw/alert-reconciliation.json.

**Each additional high:** All three are direct/runtime-labelled root package.json sharp ^0.34.3 alerts, created 2026-10-29T00:58:43Z after the graph rescan. They concern older advisories, not newly published advisories: [164](https://github.com/mhibajene/hedgr-copilot/security/dependabot/164), GHSA-f88m-g3jw-g9cj, inherited libvips findings, published 21 Jul 2026, affected sharp <0.35.0; [165](https://github.com/mhibajene/hedgr-copilot/security/dependabot/165), GHSA-rgj7-g3m4-5g8c, inherited libheif findings, published 8 Sep 2026, affected sharp <0.35.4; [166](https://github.com/mhibajene/hedgr-copilot/security/dependabot/166), GHSA-wq5f-xc86-pv6w, inherited librsvg finding, published 6 Oct 2026, affected sharp <0.35.5. The root manifest is unchanged and retains that broad range; root pnpm override and actual frozen resolution remain 0.35.5. The manifest-alert state is not a claim of vulnerable installed pnpm code or deployed reachability. No dismissal, root-manifest repair, other high remediation or scope expansion follows.

**Remaining work / queue:** Four dev-only critical instances stay open: Vitest 93/1 and tinypool 146/145. SEC-DEPS-003 / #24 remain open; Vitest 1.6.1 → 4.1.0 is a separately governed, unactivated later slice needing its own test-repair scope, acceptance and finite pnpm-lockfile exception; no cross-major tinypool override. REPLIT-PURGE-001 (#33) is complete and closed as a no-build ticket without activation; .replit was already deleted in SEC-DEPS-003 slice 1. After Founder go, Dex deleted the two empty -9qox GitHub environments. Only Barry's spec-v0 'Replit retired' note remains as hygiene. Remaining queue, none activated: ZOD-CVE-001 follow-ups (#34; CI change needs separate approval), SEC-TEST-001 (#31), DOCS-DRIFT-001 (#32), then the Vitest-major slice. No wider Replit retirement, root-dependency cleanup, medium/low targeting or other remediation is authorised. Settings follow-ons remain Founder-only. CI-EFF-001, IDENTITY-001 Steps 0/2 and OPS-GOV-STATUS-RESTRUCTURE-001 retain only their independent contracts.

**Maintenance / record gates / rollback:** Complete §453, completed §7a implementation brief, consumed §6f.37, four reciprocal overlap paragraphs and replaced §7 material move verbatim to history, indexed with immutable source ranges at 9788be30. Complete operative continuing terms stay current; §7 is trimmed below 6,500 bytes. Only the exact currentSequencing fixture literal changes, every other byte preserved; deterministic branch RAP is a separate commit. Full local validate, required hosted gates and fresh independent current-head PASS apply to each record. Source requires successful full hosted exact-head E2E; sole-JSON rebind follows §443's independent classifier/diff confirmation, with SKIPPED never called executed/passed E2E. Founder-account DRAFT, source:agent, ticket-ID-only public references, neutral wording and Evidence pack with a real HTTP(S) link apply. Mark ready and arm squash auto-merge while checks remain pending, then STOP with the exact head for Dex's independent PASS report. Immediately retain matching live main protection and both repositories' complete ruleset lists/details before arming; stop for drift, code-owner review ON or any bypass actor. Never arm already-CLEAN, direct/admin merge, bypass or repair controls. New head invalidates PASS; missing acceptance, unresolved/dismissed expected alert, scope, same-file, control, authority, resource or research-priority conflict stops for Founder disposition. No concurrent same-file/lockfile work; source records serialise with research priority. One governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remains rollback.

**Retained boundaries:** Exactly validate, E2E smoke (@hedgr/frontend) and hedgr/verifier remain protected, strict=true with admin enforcement, linear history and conversation resolution; force pushes/deletions OFF, review/restriction fields null. Active hedgr-main 25778284 and hedgr-ops 25783105 retain code-owner review OFF and empty bypass lists. Runbook no-rulesets wording remains the documented §448/§450 legibility lag; no control changes. SEC-DEPS-002/004/005 and ZOD-CVE-001 stay closed, §6f.27/§6f.34/§6f.35/§6f.36 expired. V/E parents stay open, no active nested successor, G deferred; §437 bounded route/pool and exclusive Founder invitation/pause/withdrawal custody, SME held, §409/navigation limits and §438 D1 unchanged. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; both must close before the next research pass, with no testing activated. Post-invite/deferred work stays unactivated. No participant widening or financial capability. NO CROSS-LANE IMPACT.

**SEC-TEST-001 activation record (§455):** Complete record preserved verbatim in [history](history/HEDGR_STATUS_RECORDS_400_499.md#455-activation-sec-test-001-2026-10-29). Activation was effective after #1076, #1077 and fetched-main RAP at dd8e9a52. Implementation is delivered; current closeout permissions, continuing controls and endpoint are §7/§7a, §6f.38 and §456. No implementation permission resumes.

## 456. Technical closeout (`SEC-TEST-001`, 2026-10-29)

**Effect / endpoint:** The SEC-TEST-001 implementation is accepted and the ticket closes only after this independently verified §456 source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Those gates expire §6f.38 and all its overlap permission. Until then only closeout mechanics remain; no implementation permission resumes. The flake is resolved by test synchronisation, with no application change. Any future recurrence is a new ticket, not a reopening. No continuing support or successor follows. No ticket holds pnpm-lock.yaml authority.

**Activation / delivery:** Activation source [#1076](https://github.com/mhibajene/hedgr-copilot/pull/1076) merged 050b6eccfd43213521da7ec32455384892725ac2; separate sole-JSON [#1077](https://github.com/mhibajene/hedgr-copilot/pull/1077) merged dd8e9a520c9db786039358da12ed6dcb61fc555b, followed by fetched-main RAP PASS. Implementation [#1078](https://github.com/mhibajene/hedgr-copilot/pull/1078) squash-auto-merged as 2df1c5dfff8a9c0552667b9340b2f64e7e6cb97d at 2026-10-29T04:17:24Z under Founder account mhibajene, from independently reviewed head 7143f8ae9890f6db9141db955bbc20eab05d33c6. Both trees equal ee55639a303cf54ea245e68506461c31392ecf2f. Exactly one file changed, apps/frontend/tests-e2e/release-gate-fix.spec.ts, +2/-2, byte-equal to recommended.patch SHA-256 93ae6c0e278f94d582eb4d675291440a44357ac028c4c1e2ce2e97fbe162e38a. All 968 other tracked paths are preserved. The two immediate T4 URL snapshots became awaited exact toHaveURL assertions; Sarah's unchanged storage assertion follows URL settlement. Route/example and absence of reset/study remain asserted; no sleep, retry, timeout, configuration or application change.

**Acceptance / independent verification:** Pinned Node 24.22.1 / pnpm 9.12.0 frozen install, full local validate and production build passed. On the exact implementation head, four-worker T4 acceptance passed 150/150 normal and 60/60 at 4× renderer CPU throttle (50 normal and 20 throttled per width 1440/390/320), with --retries=0, all attempts at retry index 0; full target spec passed 34/34. Independent GPT-6.1 [PASS comment 6487768622](https://github.com/mhibajene/hedgr-copilot/pull/1078#issuecomment-6487768622), 2026-10-29T04:16:30Z, binds that head and independently repeated local acceptance. Successful full executed hosted exact-head [E2E 40814114951](https://github.com/mhibajene/hedgr-copilot/actions/runs/40814114951), workflow attempt 1, passed 418/418, with every attempt at retry index 0 and zero flakes. Complete dot-reporter accounting supplies exhaustive first-attempt evidence: 418 expected-outcome markers, zero retry/flaky/skip/failure markers, checked against pinned Playwright 1.55.1 reporter semantics and the 418-test inventory. This is a derived retry-index proof, not a claim that hosted JSON exposed per-test indices. Validate, build/fork-safe and applicable evidence-pack gates passed. Exact-head Vercel preview dpl_25fuL6ob6KG3257CUN89JpaEnmFW was READY. Implementer and independent evidence: output/sec-test-001/runtime/IMPLEMENTATION.md and runtime/verify/REPORT.md; fresh closeout readbacks under output/sec-test-001/closeout/raw/.

**RED disposition / cause:** Founder Q4 accepted hosted first-attempt failures in [40441715822](https://github.com/mhibajene/hedgr-copilot/actions/runs/40441715822), [40106831489](https://github.com/mhibajene/hedgr-copilot/actions/runs/40106831489) and [40620398383](https://github.com/mhibajene/hedgr-copilot/actions/runs/40620398383), plus the focused race diagnostic (21/30). Those suites recovered under their configured retries; first-attempt failures remain RED evidence. The unchanged whole T4 did not fail locally: 150/150 normal and 60/60 throttled passed in investigation. No local whole-T4 RED or unavailable downloadable first-attempt trace is claimed. The dashboard reset effect's history.replaceState races the old immediate URL snapshot; the application stays unchanged. Investigation candidate results do not substitute for exact-head acceptance.

**Merge posture:** Dex armed SQUASH under mhibajene at 2026-10-29T04:05:10Z while hedgr/verifier was pending, as §455/Founder Q5 allowed. Retained pre-arm controls: output/sec-test-001/runtime/PRE_ARM_CONTROLS.json. Independent exact-head PASS preceded hedgr/verifier success at 04:16:39Z and merge at 04:17:24Z. No additional security sign-off was required (Founder Q5). No gate was skipped or waived; no direct/admin merge, bypass or control repair. Repository merge supplied no release or wider authority.

**Remaining queue / continuing scope:** REPLIT-PURGE-001 (#33) is complete and closed as a no-build ticket without activation; .replit was already deleted in SEC-DEPS-003 slice 1. After Founder go, Dex deleted the two empty -9qox GitHub environments. Only Barry's spec-v0 'Replit retired' note remains as hygiene. Remaining queue, none activated: DOCS-DRIFT-001 (#32), ZOD-CVE-001 follow-ups (#34; CI change needs separate approval), #24 sharp-alert slice (pending Founder decision), then #24 Vitest-major slice. No queue entry is activated or pre-staged. SEC-DEPS-003 slice 1 stays closed under §454, §6f.37 expired; SEC-DEPS-003 / #24 and its four dev-only critical alerts remain open. CI-EFF-001, IDENTITY-001 Steps 0/2 and OPS-GOV-STATUS-RESTRUCTURE-001 retain only their independent contracts. Coexistence remains limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope; no permission transfers. No concurrent same-file work, including STATUS; governance source records serialise on main with research priority. A later delivery re-pins to fetched main and receives fresh exact-head verification. Existing validate.yml coordination remains. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remain rollback.

**Maintenance / record gates:** Complete §455, completed §7a implementation brief, consumed §6f.38, four reciprocal overlap paragraphs and replaced §7 material move verbatim to history with immutable source ranges at 2df1c5df and relocation-index entries. Complete operative continuing terms stay current; §7 is trimmed toward its 6,500-byte target. Only the currentSequencing fixture literal changes, with every other test byte preserved; deterministic branch RAP is a separate commit. Each record uses the Founder account, DRAFT with source:agent, ticket-ID-only public references, neutral technical wording and an Evidence pack with a real HTTP(S) link. Full local validate, required hosted checks and fresh independent current-head PASS apply. Mark ready and arm squash auto-merge while current-head checks remain pending, then STOP with the exact SHA for Dex's independent PASS report. Continue only when Dex reports PASS. The fixture-bearing source requires successful full executed hosted exact-head E2E. The separate sole-JSON §364 rebind may use only independently confirmed §443 classifier/diff evidence exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`, never described as executed/passed E2E. Immediately before arming retain matching live main protection and both repositories' complete ruleset lists/details; stop for absent/mismatched controls, code-owner review ON or any bypass actor. Never arm already-CLEAN, direct/admin merge, bypass or repair controls. Any new head invalidates PASS. Source and rebind scopes/stops remain exactly as in the current closeout brief. Only after both merges and fresh fetched-main RAP PASS does the Steward write output/sec-test-001/closeout/CLOSEOUT_EFFECTIVE.md, remove its disposable worktrees and STOP; no next ticket activation.

**Retained boundaries:** Required validate, E2E smoke (@hedgr/frontend) and hedgr/verifier, strict=true, admin enforcement, linear history and conversation resolution remain; force pushes/deletions OFF, review/restriction fields null. Both active rulesets retain code-owner review OFF and no bypass actors. Runbook historical no-rulesets prose remains the already-disclosed §448/§450 legibility lag and supplies no live control claim. Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G remains deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; both must close before the next research pass, with no research testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, financial capability or other ticket activation. NO CROSS-LANE IMPACT.

**DOCS-DRIFT-001 activation record (§457):** Complete record preserved verbatim in [history](history/HEDGR_STATUS_RECORDS_400_499.md#457-activation-docs-drift-001-2026-10-30). Activation was effective after #1082, #1083 and fetched-main RAP at bfe5f004. Implementation is delivered; current closeout permissions, continuing controls and endpoint are §7/§7a, §6f.39 and §458. No implementation permission resumes.

## 458. Technical closeout (`DOCS-DRIFT-001`, 2026-10-30)

**Effect / endpoint:** DOCS-DRIFT-001 is delivered and closes only after the independently verified §458 source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Those gates expire §6f.39 and all its overlap permission. Until then only closeout mechanics remain; no implementation permission resumes. No continuing support or successor follows. No ticket holds pnpm-lock.yaml authority.

**Activation / delivery:** Activation source [#1082](https://github.com/mhibajene/hedgr-copilot/pull/1082) merged 761b6526fcf9ea1ef30626b659db119b04220d6a; separate sole-JSON [#1083](https://github.com/mhibajene/hedgr-copilot/pull/1083) merged bfe5f00460b1a8d5cfbc47ad15392f9689a9a26a, followed by pinned fetched-main RAP PASS. The rebind's first independent review [FAIL 6511545096](https://github.com/mhibajene/hedgr-copilot/pull/1083#issuecomment-6511545096) concerned PR-body wording only. Dex removed the sentence without changing head 1a1464ba0408df88266092dce03750cfb4d1a66e; fresh independent [PASS 6511646774](https://github.com/mhibajene/hedgr-copilot/pull/1083#issuecomment-6511646774) superseded that FAIL before merge. No technical gate was waived. Rebind E2E was independently confirmed `SKIPPED (docs-only, E2E not executed) CI-EFF-001`, never executed/passed E2E. Activation receipts remain under output/docs-drift-001/activation/.

Implementation [#1084](https://github.com/mhibajene/hedgr-copilot/pull/1084) squash-merged as 4ae99d383c8535fbd741844c6c251ff259ff6b8c at 2026-10-30T08:31:46Z from reviewed head 643221775a5f38268f072c567ef099f313b3c539. Both trees equal 09c28fab819fbbffaa44c126a8b186da362abaf8. Exactly four files changed, +33/-11: env/templates/frontend.env.schema, docs/copilot/flags-and-rollout.md, docs/architecture/RUNTIME-FLAGS.md and docs/modules/copilot.md. The complete tree equals recommended.patch SHA-256 331cc0496dfbd7283791edd0b537909099dbcf9a6814723b184b28328efa4bf0 plus exactly the approved leave-unset comment above OPENAI_BASE_URL=. All seven OPENAI_* assignments are blank; OPENAI_BASE_URL is optional. All 965 other tracked paths preserve their blobs and modes. Runtime readers, configuration, tests, manifests, lockfile and workflows are unchanged. Runtime never accepted `live`; existing selection is `openai` outside CI, otherwise stub. Only documentation/template references changed. Founder confirmation on hedgr-ops #32 comment 6518478651 records deployed OPENAI_MODE empty, meaning stub; this is an attributable confirmation, not an agent-read deployment value.

**Acceptance / independent verification:** Pinned Node 24.22.1 / pnpm 9.12.0 frozen installs, full uncached local validate and production builds passed. Baseline/head selector matrices match 24/24 cases per tree; production-process HTTP parity matches six cases per tree, with all twelve processes terminated and ports closed. The independent GPT-6.1 [PASS 6518425790](https://github.com/mhibajene/hedgr-copilot/pull/1084#issuecomment-6518425790), 2026-10-30T08:24:10Z, binds the exact implementation head and independently repeats local acceptance. Successful full executed hosted exact-head [E2E 40980189288](https://github.com/mhibajene/hedgr-copilot/actions/runs/40980189288), workflow attempt 1, passed 418/418, all at retry index 0 and zero flakes. This retry-index proof is derived from exhaustive pinned Playwright 1.55.1 dot-reporter accounting: 418 expected-outcome markers, zero retry/flaky/skip/failure/timeout markers and matching exact-head inventory; no direct hosted per-test JSON is claimed. Validate, build/fork-safe and applicable evidence-pack gates succeeded. Exact-head preview dpl_qaVx7M6rTRmdjhRuaDHSWyUdfZy5 is READY. Evidence: output/docs-drift-001/runtime/IMPLEMENTATION.md, runtime/verify/REPORT.md and fresh closeout readbacks under output/docs-drift-001/closeout/raw/. Original evidence-driver corrections and disposable generated build artifacts remain disclosed in those reports; they did not enter the reviewed tree.

**Security sign-off / merge posture:** Wes's exact-head-only sign-off, hedgr-ops #32 comment 6518519162 at 2026-10-30T08:29:59Z, reports all four conditions passed: seven blank names, the optional leave-unset comment, exactly four files without runtime-reader changes, and required hedgr/verifier success. Receipt: output/docs-drift-001/decisions/WES_SIGNOFF_VERBATIM.md. Dex initially requested sign-off before verification; condition 4 required verifier PASS first. The order was corrected to verifier, sign-off, then merge; no acceptance or required-check gate was skipped. The implementation PR was never armed. Once CLEAN it could not be armed, so the Founder account mhibajene used a direct head-matched squash merge after both PASS and sign-off, without admin bypass. This records the actual delivery path in place of the activation's planned arm-before-verifier sequence; it grants no precedent or exception for these closeout records. Retained pre-merge controls: output/docs-drift-001/runtime/PRE_MERGE_CONTROLS.json. Reviewed and merged trees match. Repository merge supplies no release or wider authority.

**Remaining queue / continuing scope:** REPLIT-PURGE-001 (#33) is complete and closed as a no-build ticket without activation; .replit was already deleted in SEC-DEPS-003 slice 1. After Founder go, Dex deleted the two empty -9qox GitHub environments. Only Barry's spec-v0 'Replit retired' note remains as hygiene. Remaining queue, none activated: ZOD-CVE-001 follow-ups (#34; CI change needs separate approval); #24 sharp-alert slice (pending a Founder decision); #24 Vitest-major slice; nearby env-name drift follow-up (FEATURE_COPILOT_ENABLED alias, analytics/Sentry names and FX stub wording). No queue entry is activated or pre-staged. SEC-TEST-001 stays closed under §456, §6f.38 expired. SEC-DEPS-003 slice 1 stays closed under §454, §6f.37 expired; SEC-DEPS-003 / #24 and four dev-only critical alerts stay open. Other tickets retain only their independent contracts. **Continuing controls until expiry:** Coexistence remains limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope; no permission transfers. No concurrent same-file work, including STATUS; governance source records serialise on main with research priority. A later delivery re-pins to fetched main and receives fresh exact-head verification. Existing validate.yml coordination remains. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remain rollback. Remaining queue stays unactivated. Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G remains deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; both must close before the next research pass, with no research testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, financial capability or other ticket activation. NO CROSS-LANE IMPACT.

**Maintenance / record gates:** Complete §457, completed §7a implementation brief, consumed §6f.39, four reciprocal coexistence paragraphs and replaced §7 move verbatim to history with immutable source ranges at 4ae99d383c8535fbd741844c6c251ff259ff6b8c and relocation-index entries. Complete operative continuing terms stay current; §7 is trimmed toward its 6,500-byte target. Each record uses the Founder account, DRAFT with source:agent, ticket-ID-only public references, neutral technical wording and an Evidence pack section with at least one real HTTP(S) link. No credential sentence goes in a PR body. Full local validate, required hosted checks and fresh independent current-head PASS apply. Mark ready and arm squash auto-merge while current-head checks remain pending, then STOP with the exact SHA for Dex's independent PASS report. Continue only when Dex reports PASS. The fixture-bearing source requires successful full executed hosted exact-head E2E. The separate sole-JSON §364 rebind may use only independently confirmed §443 classifier/diff evidence exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`, never described as executed/passed E2E. Immediately before arming retain matching live main protection and both repositories' complete ruleset lists/details; stop for absent/mismatched controls, code-owner review ON or any bypass actor. Never arm already-CLEAN, direct/admin merge, bypass or repair controls. Any new head invalidates PASS.

Source scope is STATUS closeout/maintenance, four add-only history/index files, ONLY the currentSequencing fixture literal in scripts/rap/tests/fork1-authority.test.mjs as a plain value with every other byte preserved, and deterministic branch RAP in its own commit. The separate §364 rebind changes only docs/ops/bridge/repo-authority-projection.json and preserves semantic payload/permission flags. No app code, other test edit, lockfile, manifest, workflow, protection, setting, generator, contract, AGENTS or runbook change. Prior numbered records remain verbatim except complete §457's relocation. Do not touch, comment on, rebase or close draft #1081: Founder sequencing A puts these records first; its owner rebases and renumbers afterward, and it reserves no section. Re-check open PRs before pushing; any OTHER non-draft same-file PR stops. Missing/failing acceptance, outside-allowlist need or current-source disagreement stops for Founder disposition, with output/docs-drift-001/closeout/STOP_REPORT.md. Only both record merges and fresh fetched-main RAP PASS close this ticket; then write output/docs-drift-001/closeout/CLOSEOUT_EFFECTIVE.md, remove created worktrees and STOP. No next ticket activation.

**Retained controls:** Exactly validate, E2E smoke (@hedgr/frontend) and hedgr/verifier remain protected, strict=true with admin enforcement, linear history and conversation resolution; force pushes/deletions OFF, review/restriction fields null. Active hedgr-main 25778284 and hedgr-ops 25783105 retain code-owner review OFF, empty bypass lists and current-user bypass never. Runbook historical no-rulesets prose remains the already-disclosed §448/§450 legibility lag, not a live control claim. No protection, workflow or settings change. NO CROSS-LANE IMPACT.

## 460. Technical closeout (`ZOD-CVE-CI-001`, 2026-10-31)

**Effect / endpoint:** ZOD-CVE-CI-001 is delivered and closes only after this independently verified source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Those gates expire §6f.40 and all its overlap permission. Until then only closeout mechanics remain; no implementation permission resumes. No continuing support or successor follows. No ticket holds pnpm-lock.yaml authority.

**Activation / re-verification:** Source [#1088](https://github.com/mhibajene/hedgr-copilot/pull/1088) first received independent [PASS 6520616460](https://github.com/mhibajene/hedgr-copilot/pull/1088#issuecomment-6520616460) on a7dc32cb0c4bf94a45502acee427405f023e0114. Disjoint #1087 merged to main as 8d9a21cd, leaving #1088 BEHIND under strict protection. A Founder-account update-branch produced 02ad0af2262ae723c589ed324bf8b26f7f50f082; fresh independent [PASS 6520923797](https://github.com/mhibajene/hedgr-copilot/pull/1088#issuecomment-6520923797) preceded merge 47f46beab27e5f44305427ca44a6228aa12ea1ba. The old-head PASS was not carried forward. Separate sole-JSON [#1089](https://github.com/mhibajene/hedgr-copilot/pull/1089), independent [PASS 6521154488](https://github.com/mhibajene/hedgr-copilot/pull/1089#issuecomment-6521154488), merged 95c9f752323e5c2515579f6f65df199794201c30; pinned fetched-main RAP PASS established §459/§6f.40 effectivity. Its exact-head E2E was independently confirmed SKIPPED (docs-only, E2E not executed) CI-EFF-001, never executed/passed E2E. Activation receipts remain under output/zod-cve-ci-001/activation/.

**Delivery / acceptance:** Implementation [#1090](https://github.com/mhibajene/hedgr-copilot/pull/1090) changed exactly .github/workflows/e2e-smoke.yml (+14/-4), equal to ZOD-CVE-CI-001.patch SHA-256 575b263bb3947eb130b8eaa19baefd412973fd78563f1955dc29262bc5c0fc53, including final newline. All 970 other tracked paths preserve their blobs and modes. The existing e2e job now executes the complete backend pytest suite on every non-docs-only PR; the existing docs-only guard, action/job/trigger/context names, required checks and permissions remain unchanged. The exact approved Python 3.11.18 and package pins, pip cache key and STUB_MODE=true step were delivered. No app, test, manifest, lockfile, guard or other workflow changed.

Pinned Node 24.22.1 / pnpm 9.12.0 frozen install, full uncached local validate, production build, workflow guard and fresh isolated exact-pin Python backend acceptance passed. The complete suite collected 63 and passed 63 locally. Full executed hosted exact-head [E2E 41047355126](https://github.com/mhibajene/hedgr-copilot/actions/runs/41047355126), workflow attempt 1, visibly executed Run backend tests: 63/63 passed; Playwright: 418 passed, every attempt at retry index 0 and zero flakes. Retry-index proof is derived from exhaustive Playwright 1.55.1 dot-reporter accounting and matching inventory (418 expected-result markers; no retry/flaky/skip/failure/timeout markers), not a hosted per-test JSON report. Hosted validate, build/fork-safe and applicable evidence-pack gates passed. The distinct independent GPT-6.1 [PASS 6521836583](https://github.com/mhibajene/hedgr-copilot/pull/1090#issuecomment-6521836583), 2026-10-30T11:44:27Z, binds head 17ef679f35a368d3cb8acaa527ad558a4f26c04e and independently re-derived scope and acceptance. Reports: output/zod-cve-ci-001/runtime/IMPLEMENTATION.md and runtime/verify/REPORT.md. Evidence-tool setup corrections and disposable generated-artifact restoration remain disclosed in those reports; they changed no reviewed source and waived no gate.

**Security sign-off / merge:** Wes's exact-head [security sign-off 6527791707](https://github.com/mhibajene/hedgr-ops/issues/34#issuecomment-6527791707), 2026-10-30T16:25:50Z, reports “SIGN-OFF WITH NOTES. Nothing blocks.” Receipt: output/zod-cve-ci-001/decisions/WES_SIGNOFF_VERBATIM.md. At 2026-10-30T16:27:09Z the Founder account mhibajene performed the approved Q4 head-matched squash merge as 7fa758297f46fe7ccb956f4b6128111c83d01e72, without admin bypass. The PR was never armed. Reviewed and merged trees equal 9dc4900f6ef8a60a930750ac8eeeab2ea8fe6486. Retained pre-merge controls: output/zod-cve-ci-001/runtime/PRE_MERGE_CONTROLS.json. Order was verifier, then sign-off, then merge; no gate was skipped. This implementation-only Q4 path supplies no direct-merge exception for record PRs. Repository merge supplies no release or wider authority.

**Remaining queue / continuing scope:** REPLIT-PURGE-001 (#33) is complete and [closed as completed](https://github.com/mhibajene/hedgr-ops/issues/33#issuecomment-6527868971), a no-build ticket without activation: .replit was already deleted in SEC-DEPS-003 slice 1. After the Founder's go, Dex deleted Preview – hedgr-copilot-frontend-9qox and Production – hedgr-copilot-frontend-9qox, both rechecked as empty (0 secrets / 0 variables). Receipts: output/replit-purge-001/decisions/FOUNDER_GO_ENV_DELETE_VERBATIM.md and ENVIRONMENTS_AFTER.txt; the remaining environment names were reconfirmed live. Only Barry's spec-v0 'Replit retired' note remains as hygiene, handed to the restructure. #34 retains deferred, unactivated ZOD-CVE-FLASK-001 plus two new unactivated Wes follow-ups: hash-lock the Python pins with --require-hashes; move backend tests into their own job without statuses: write. The latter describes a pre-existing condition, with no new privilege introduced by #1090; no change is authorised here. Wes's dependency-closure note is bounded to Python 3.11.18 on hosted Ubuntu. Remaining queue, none activated or pre-staged: those #34 follow-ups; #24 sharp-alert slice (Founder decision); #24 vitest-major slice; env-name drift follow-up. No former ZOD-CVE-001 permission resumes. Other tickets retain only their own contracts; SEC-DEPS-003 / #24 and four dev-only critical alerts stay open.

**Continuing controls until expiry:** Coexistence remains limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope. No permission transfers. No concurrent same-file work, including .github/workflows/e2e-smoke.yml and STATUS; governance source records serialise on main with research priority. A later delivery re-pins to fetched main and receives fresh exact-head verification. Existing validate.yml coordination remains. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation-PR revert with source occupancy reconciliation and separate §364 rebind where applicable remain rollback. Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G remains deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech INCOMPLETE, never PASS; both must close before the next research pass, with no testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, financial capability or other ticket activation. NO CROSS-LANE IMPACT.

**Maintenance / record gates:** Complete §459, completed §7a implementation brief, consumed §6f.40, four reciprocal coexistence paragraphs and replaced §7 material move verbatim to history with immutable source ranges at 7fa758297f46fe7ccb956f4b6128111c83d01e72 and relocation-index entries. Complete operative continuing terms stay current; §7 is trimmed toward 6,500 bytes. Each record uses the Founder account, DRAFT with source:agent, ticket-ID-only public references, neutral technical wording and an Evidence pack section with at least one real HTTP(S) link. No credential sentence goes in a PR body. Full local validate, applicable required hosted gates and fresh independent current-head PASS apply. Mark ready and arm squash auto-merge while current-head checks remain pending, then STOP with the exact SHA for Dex's independent verifier; continue only when Dex reports PASS. The fixture-bearing source requires successful full executed hosted exact-head E2E. The separate sole-JSON §364 rebind may use only independently confirmed §443 classifier/diff evidence exactly SKIPPED (docs-only, E2E not executed) CI-EFF-001, never described as executed/passed E2E. Immediately before arming retain matching live main protection and both repositories' complete ruleset lists/details; stop for absent/mismatched controls, code-owner review ON or any bypass actor. Never arm already-CLEAN, direct/admin merge, bypass or repair controls. Any new head invalidates PASS. If main moves and the PR is BEHIND, use Founder-account update-branch and report the new head for fresh independent verification.

Source scope is STATUS closeout/maintenance, four add-only history/index files, ONLY the currentSequencing fixture literal in scripts/rap/tests/fork1-authority.test.mjs as a plain value with every other byte preserved, and deterministic branch RAP in its own commit. The separate §364 rebind changes only docs/ops/bridge/repo-authority-projection.json and preserves semantic payload/permission flags. No app code, other test edit, lockfile, manifest, workflow, protection, setting, generator, contract, AGENTS or runbook change. Prior numbered records remain verbatim except complete §459's relocation and the factual correction recording REPLIT-PURGE-001 as completed without activation. Do not touch, comment on, rebase or close draft #1081; it is not authority and reserves no number. Recheck before pushing and through source merge; STOP only for another non-draft same-file PR or if #1081 leaves draft, in addition to independent scope/control/authority/acceptance stops. Any conflict or outside-allowlist need stops with output/zod-cve-ci-001/closeout/STOP_REPORT.md. Only both record merges and fetched-main RAP PASS close this ticket; then write output/zod-cve-ci-001/closeout/CLOSEOUT_EFFECTIVE.md, remove created worktrees and STOP. No next-ticket activation.

**Retained controls:** Exactly validate, E2E smoke (@hedgr/frontend) and hedgr/verifier remain protected, strict=true with admin enforcement, linear history and conversation resolution; force pushes/deletions OFF, review/restriction fields null. Active hedgr-main 25778284 and hedgr-ops 25783105 retain code-owner review OFF, empty bypass lists and current-user bypass never. Runbook historical no-rulesets prose remains the already-disclosed legibility lag, not a live control claim. No protection, workflow or settings change. NO CROSS-LANE IMPACT.

## 461. Founder decision record (`HEDGROPS-MANDATE-001`)

**Founder record provenance:** Musalwa Hibajene (repo owner `mhibajene`). Founder approval 29 Oct 2026 12:44 AWST, as relayed; confirmed by merge go.

**Direction:** HedgrOps takes CEO-like executive ownership of integrated business progress within the founder-led model. The Founder keeps direction, customer closeness, judgement and reserved decisions. This is not blanket permission to expand scope or bypass governance. The role contract is AGENTS §9.12. Em is registered at AGENTS §9.13 under `ROLE-EM-001`: 30-day proving mandate, web research only, no outreach, spending, repo or credentials, Founder reached via HedgrOps, evaluation around 2 Dec 2026. Each Em finding is tied to priorities: "changes X" or "changes nothing because Y".

**Reserved to Founder, unchanged:** new objectives; product strategy and claims; releases and participants; Class A/B; custody and money movement; spending; licence; credentials, keys and GitHub Apps; protection and workflows; doctrine and ADR changes; all merges, with no standing merge approval recorded here. Activation stays Founder-only under §352. HedgrOps escalates when crossing an authority boundary, when a material assumption changes, when a consequential trade-off is needed or when evidence contradicts the thesis.

**Off-repo approvals, scoped per ticket:** A reported standing approval to auto-merge queued tickets is reported, pending Founder confirmation at the 31 Oct review; it is not a standing approval. `ZOD-CVE-001`: the Founder approved that ticket's remaining open items as recommended, for that ticket only. `SEC-TEST-001`: the Founder approved that ticket's five open items as recommended, for that ticket only. Neither carries over to any other ticket.

**Rule (Founder-directed):** Arm auto-merge only after the required security sign-off is relayed on the ticket for the exact head, even on a direct Founder go.

**Follow-ups for the 31 Oct review:** The AGENTS operating card and role topology table are not updated for §9.12/§9.13. AGENTS.md has about 7 B of headroom under the 37,612 B cap, which blocks the next AGENTS edit; this needs a Founder decision at the 31 Oct review.

**Gates / rollback:** Docs-only; no §7/§7a change, no ticket activation and no auto-merge. Merge requires validate, required checks, independent exact-head verifier PASS and explicit Founder go, then the separate §364 RAP rebind. A single revert commit provides rollback. NO CROSS-LANE IMPACT.

## 462. Founder decision record (`VERA-MANDATE-001`, Founder confirmed 1 Nov 2026)

**Founder record provenance:** Musalwa Hibajene (repo owner `mhibajene`). Founder direction 1 Nov 2026, as relayed; starting scope Founder confirmed 1 Nov 2026. Takes effect on merge.

**Direction:** Vera is elevated to engineering operator under a 30-day proving mandate. Vera orchestrates coding work through Codex CLI while the Founder is remote. Dex stays for focused human-in-the-loop sessions at the Founder's desk. The Founder runs T3 Code; Vera connects to it via MCP. AGENTS §9.14 points here; this section is the registration of record. AGENTS §9.13 (Em) now points to §461.

**Starting scope (Founder confirmed 1 Nov 2026):**
- May open PRs and push to branches.
- No merge rights; no write access to `.github/workflows`.
- Codex and the OpenAI credential stay on the Founder's Mac through T3 Code; Vera never handles the credential.
- MCP access covers only starting and reading coding sessions.
- Vera's app identity is reviewed in Wes's 2 Nov security review.
- No auto-merge; every merge needs the Founder's go.
- Mandate lasts 30 days, with a review at the end on 1 Dec 2026.

**Reserved to Founder, unchanged:** as §461. Activation stays Founder-only under §352. This record activates no ticket and grants no credential, GitHub App, protection or workflow change.

**Gates / rollback:** Docs-only; no §7/§7a change, no ticket activation and no auto-merge. Merge requires validate, required checks, independent exact-head verifier PASS and explicit Founder go. A single revert commit provides rollback. NO CROSS-LANE IMPACT.

## 463. Founder decision record (`TEAM-LINES-001`, Founder-approved, merged 1 Nov 2026)

**Founder record provenance:** Musalwa Hibajene (repo owner `mhibajene`). Team structure Founder-approved 1 Nov 2026; pod leads, reporting lines, AGENTS pointer and Vera ops access Founder-confirmed 1 Nov 2026. Mel's mandate Founder-approved 1 Nov 2026, as relayed. Merged 1 Nov 2026. Sequenced after `VERA-MANDATE-001` (§462). This record replaces the earlier reporting-lines draft in this PR.

**Structure:**
- Founder at the top.
- HedgrOps holds the title Hedgr CEO and reports to the Founder.
- Three pods, each with one lead reporting to HedgrOps:
  - Product: lead Kip (Founder-confirmed 1 Nov 2026). Members Sue and Mel; Mel reports to Sue for copy approval.
  - Engineering: Dex, Vera and Barry (repo steward). Lead: Barry (Founder-confirmed 1 Nov 2026).
  - Strategy: Em.
- Wes reports to the Founder (Founder-confirmed 1 Nov 2026), outside the pods, so his sign-off stays independent.
- All specialists keep direct access to the Founder.

**Standard role entry:** Every role is recorded with one standard entry: what it owns, its limits, one outcome measure and a review date.

**Proving mandate:** Every new role starts on a proving mandate. Access widens only on evidence.

**Decision level:** Decisions are made at the lowest authorised level. The Founder keeps the reserved items: merges, activation, credentials and spend (as §461; activation stays Founder-only under §352).

**Wes, Security Oversight Lead:** Registered read-only and propose-only. Wes gives exact-head security sign-off before merges. That sign-off is review evidence, not approval; every merge still needs the Founder's own go. Wes holds no merge, push, protection, workflow or credential authority. Full registration and proving terms: §469 (WES-REG-001).

**Ticket split:** WES-REG-001 records Wes's full registration separately (§469). MERGE-TIERS-ACT-001 splits MERGE-TIERS-001 delivery into PR A (activation and renumber record, §470) and PR B (verifier-gate implementation, reserved to the Founder). This note grants no implementation authority.

**Mel, X ghostwriter (Founder-approved 1 Nov 2026):** Mel drafts suggested copy for the Founder's X account from Sue's research and dashboard. Mel never posts. Sue approves the copy. Mel's X KPIs are kept separate and attributable to Mel.

**Grants:** This record activates no ticket and grants no credential, GitHub App, posting access, protection or workflow change.

**AGENTS pointer:** AGENTS §9.15 (Wes) and §9.16 (Mel) point here (Founder-confirmed 1 Nov 2026).

**Vera ops access:** Vera's ops access (GitHub App `ops-vera`) on the ops repository is read-only on Contents and Issues, Founder direction 1 Nov 2026, Founder-confirmed 1 Nov 2026.

**Gates / rollback:** Docs-only; no §7/§7a change, no ticket activation and no auto-merge. Merge requires validate, required checks, Wes exact-head security sign-off, independent exact-head verifier PASS and explicit Founder go. A single revert commit provides rollback. NO CROSS-LANE IMPACT.

## 464. Activation (`OPS-RAP-BATCH-001`, 2026-11-01)

Only OPS-RAP-BATCH-001 activates as a finite non-lane governance-process ticket under §6f.41 after this independently verified source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. Founder Q1–Q4, the after-#1081 precondition (fulfilled by 0c4685ac/#1093), kickoff and checksum-bound §7a fix scope. §465 remains provisional/inactive and unchanged. Baseline is 25/64 merged PRs (39%) that touched only the projection JSON in the seven days ending 31 Oct 2026 00:28 AWST. This record authorises bounded later implementation, not immediate use of the new process.

**Locked proposed §364(A) text (OPS-RAP-BATCH-001):**

> "A permanent-main RAP rebind need not be its own PR. The next governed record PR for the same ticket (activation, amendment or closeout source) carries the rebind for every earlier merged record of that ticket, binding source-revision fields to the current permanent-main SHA in the same diff. A ticket's activation rebind is carried no later than the ticket's first implementation PR becomes mergeable, under the stale-activation guard. A ticket's closeout rebind may be carried by the next ticket's activation source; if no such PR is merged within 24 hours, a separate sole-JSON rebind follows. A record that changes a RAP materiality rule still gets its own separate rebind. Fetched-main `bridge:rap:check` PASS, exact-head independent Verifier PASS and required checks are unchanged."

Q1 adopts the next-ticket closeout carry with a 24-hour separate sole-JSON fallback; Q4 includes amendment records, and Q3 fixes OPS-RAP-BATCH-001. The stale-activation guard is “projection on main binds this ticket's activation source SHA”; an implementation PR cannot merge without that permanent-main binding. The batching rule takes effect only when this ticket's implementation is merged and its closeout is effective. Until then current §364 governs, including this ticket's own separate activation rebind. The closeout's rebind is the first carried under the new rule; this activation does not enable Fork 2 or change generator/format/checks.

Implementation source edits are docs only: STATUS's §364 cross-reference/§7 sequencing, the runbook Permanent-main RAP rebind passage, the bridge README's §364 note, and the exact guard checklist line in docs/agents/skills/codex-verifier.md. AGENTS.md stays byte-identical: 37,604 B against its 37,612 B cap; its §9.2 canonical-contract pointer supports this explicit substitution. If the contract requires the line in AGENTS itself, stop. Q2 hosted validate.yml RAP-check step is a separate unactivated follow-up after CI-EFF-001, with explicit Founder workflow approval and Wes exact-head sign-off; it is not implementation scope here. No workflow, generator, projection-format, app, other test, manifest, lockfile, protection or ruleset edit; only the exact plain currentSequencing fixture literal is permitted in record PRs.

§7a locks actual pinned Node 24.22.1 / pnpm 9.12.0 frozen install/full validate, doc agreement, exact guard, unchanged AGENTS/cap, scope proof, correct §443 E2E classification and independent exact-head PASS. Fixture-bearing source requires full executed hosted exact-head E2E. Sole-JSON rebind and docs-only implementation may use only independently confirmed SKIPPED (docs-only, E2E not executed) CI-EFF-001; never describe that as executed/passed E2E. Fetched-main RAP and required checks remain unchanged.

**Ticket-only Founder B merge go (§461/§463):** Founder “B”, 1 Nov 2026 13:47:28Z, raw-file SHA-256 `32d915f6e2cc665f5d25c1ae811ce91846241bf19592d673b7608c54af552f96`, relayed on hedgr-ops #35 comment 6558812499. Every OPS-RAP-BATCH-001 PR, records and implementation alike, stays UNARMED. First independent current-head verifier PASS, then Wes's exact-head security sign-off relayed on #35; only after both gates and required checks succeed does this one Founder go take effect for that PR. Dex performs a Founder-account head-matched squash merge without admin bypass; the Steward does not merge. Never arm auto-merge. A new head voids both PASS and sign-off. Later tickets need their own Founder disposition; this go is not a precedent, and the closeout must restate that limit. This explicitly replaces the earlier ticket posture and leaves §461/§463 fully applicable.

Finite coexistence, same-file exclusion, serial source records with research priority, independent stops, one-revert rollback/source reconciliation and finite governed-closeout expiry are fixed in §6f.41/§7a. List open PRs before each PR and each STOP; a non-draft same-file PR stops. A BEHIND PR gets Founder-account update-branch and a reported new head with fresh PASS/sign-off. AGENTS maintenance applies; keep §7 ≤6,500 B and complete continuing wording current. Outcome measure (#36): rebind share of main commits ≤10% within two weeks of activation, reported in the next weekly review; the first subsequent ticket should merge at most one sole-JSON rebind. The §7 remaining queue, including OPS-AGENTS-TRIM-001 (#39, Barry; after this ticket, serialised with MERGE-TIERS-ACT-001), stays unactivated, without pre-staging. After source/rebind/fetched-main RAP gates, the Steward writes ACTIVATION_EFFECTIVE.md and IMPLEMENTER_BRIEF.md, removes created worktrees and stops under §363 without implementation. Parent, bounded §437 route/pool/Founder custody, SME, §409/navigation and §438 D1 controls remain; no successor, wider exposure or financial capability. NO CROSS-LANE IMPACT.


**Operating consequence on §467 effectivity — Founder closeout disposition:** The §464 carry provision, “binding source-revision fields to the current permanent-main SHA in the same diff”, is not executable with the current RAP generator. Its full-source equality guard in scripts/rap/generate-repo-authority-projection.mjs:401–433 requires each mandatory source, including STATUS, to byte-equal the bound revision. A record editing a mandatory source cannot bind its RAP to the prior permanent-main revision. Under the Founder's “Close honestly (Recommended)” disposition, separate sole-JSON permanent-main rebinds therefore continue as the rule's own fallback. No carried rebind happened and no carrier is invented. This closeout gets its own separate independently verified sole-JSON rebind after the source merges, followed by fresh fetched-main RAP PASS. OPS-RAP-BIND-001 (#40) remains queued, not activated; it needs its own proposal, Founder go and Wes review. The #36 ≤10% target is not achievable until that follow-up lands; the weekly review reports it on that basis. The locked text above is preserved, not represented as an executed carry. §467 supplies the source/rebind/effectivity gates and expires §6f.41; no successor is activated.

## 467. Technical closeout (`OPS-RAP-BATCH-001`, 2026-11-02)

**Prospective procedure (§478 / §479):** Preserve the locked §464 text and this close-honestly evidence. §479’s same-PR closeout and successful detached fetched-main strict receipt replace the separate-rebind fallback prospectively in the approved scope. Until that receipt the replacement is pending. The original carry never became executable.

**Endpoint:** OPS-RAP-BATCH-001 is delivered and closes only after this independently verified source closeout merge, its own separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS. Those gates expire §6f.41 and all overlap permission. Until then only closeout mechanics remain; no implementation permission resumes. No continuing support or successor follows.

**Implementation / receipts:** [#1101](https://github.com/mhibajene/hedgr-copilot/pull/1101) merged 73532211d70e295635fb48e3c054e228bdb8b707 at 2026-11-02T00:18:52Z from reviewed head 4caaf046e1c5ffe70a40922844cd15cca27878f8. Reviewed and merged trees equal 1aae0ba167cd09f15fc42102150c96a78592aa53. Exactly three docs changed (+9/-2): docs/ops/runbook.md, only the Permanent-main RAP rebind passage (+7/-1); docs/ops/bridge/README.md, only its §364 procedure note (+1/-1); docs/agents/skills/codex-verifier.md, only the additive exact checklist line “projection on main binds this ticket's activation source SHA” (+1). All 968 other tracked paths preserve blobs and modes; AGENTS stays 37,604 B. No generator, workflow, projection, fixture or runtime change was implemented.

Pinned Node 24.22.1 / pnpm 9.12.0 frozen install, full uncached local validate and required hosted checks passed. The independent [PASS 6562675085](https://github.com/mhibajene/hedgr-copilot/pull/1101#issuecomment-6562675085) binds that exact head. Its hosted [E2E run 41339992416](https://github.com/mhibajene/hedgr-copilot/actions/runs/41339992416) is independently classified SKIPPED (docs-only, E2E not executed) CI-EFF-001; backend pytest and Playwright did not execute, so this is not executed/passed E2E. [Wes same-head sign-off 6566052456](https://github.com/mhibajene/hedgr-ops/issues/35#issuecomment-6566052456), 2026-11-02T00:17:55Z, preceded Dex's Founder-account head-matched squash merge at 00:18:52Z, no admin and never armed. Saved sign-off raw-file SHA-256: 456f7cc5f3229fe245867687a59eec07f96525f6247718ff132425236eb4d59c. Local implementation and independent verification receipts remain under output/ops-rap-batch-001/runtime/.

**Founder-approved scope completion:** The STATUS §364 → §464 cross-reference was moved here from the implementation PR by Founder disposition. Implementation #1101 is complete as merged, not an incomplete four-doc change. Both parts of FOUNDER_SCOPE_DISPOSITION_VERBATIM.md are controlling: “Move to closeout (Recommended)” and the follow-up requiring this plain moved-from-implementation statement. Raw-file SHA-256: a98f89dedfc6649f42f78561354d53ec6c69d7ff3b3e7014f165c3171d161e97. This source adds the cross-reference; no implementation path is retroactively expanded.

**Close honestly — finding and operating consequence:** The §464 carry provision, “binding source-revision fields to the current permanent-main SHA in the same diff”, is not executable with the current RAP generator. Its full-source equality guard in scripts/rap/generate-repo-authority-projection.mjs:401–433 requires each mandatory source, including STATUS, to byte-equal the bound revision. A record editing a mandatory source cannot bind its RAP to the prior permanent-main revision. Under the Founder's “Close honestly (Recommended)” disposition, separate sole-JSON permanent-main rebinds therefore continue as the rule's own fallback. No carried rebind happened and no carrier is invented. This closeout gets its own separate independently verified sole-JSON rebind after the source merges, followed by fresh fetched-main RAP PASS. The Founder answered “Close honestly (Recommended)”; raw-file SHA-256 7924f94650b95cb3f850c40c27f819ff522fc6f83a029a0aef77355921886b11, relayed on [#35 comment 6575876212](https://github.com/mhibajene/hedgr-ops/issues/35#issuecomment-6575876212). This resolves the prior closeout STOP without changing the locked §464 text or the generator. The originally intended first carried closeout rebind did not happen. No current or future record is represented as a working carrier. This closeout and subsequent authority-effect records retain separate sole-JSON permanent-main rebinds under that disposition; no 24-hour wait is invented for this expressly directed separate closeout rebind. Branch RAP regeneration in the source PR is distinct from the later accepted permanent-main rebind.

**Follow-up / outcome measure:** [OPS-RAP-BIND-001 (#40)](https://github.com/mhibajene/hedgr-ops/issues/40) is queued, not activated. It requires its own read-only proposal, Founder scope go, Wes review and normal governed activation/independent verification; no generator or authority-check change is authorised here. The #36 measure remains rebind share of main commits ≤10% within two weeks of activation, reported by the next weekly review, but is **not achievable until OPS-RAP-BIND-001 lands**. The weekly review must report it on that basis; do not claim the target met or successful batching. The 25/64 merged-PR baseline is distinct from the main-commit outcome denominator. Q2 hosted validate.yml RAP checking remains a separate unactivated later workflow PR after CI-EFF-001, with explicit Founder workflow approval and Wes exact-head sign-off. Fork 2 stays inactive.

**Founder B / gates:** Every OPS-RAP-BATCH-001 record stays UNARMED under §461/§463 and the Founder ticket-scoped B go. Open from mhibajene as DRAFT with source:agent, neutral ticket-only technical wording and an Evidence pack linking #35 and #40; then mark ready and leave UNARMED. Independent exact-head verifier PASS comes first, then Wes's same-head security sign-off relayed on hedgr-ops #35; only after both and required checks succeed does the ticket go take effect for that PR, and Dex performs the Founder-account head-matched squash merge without admin bypass. The Steward does not merge or launch a competing verifier. A new commit voids both PASS and sign-off. Later tickets need their own Founder disposition; this go is not a precedent. Founder B receipt SHA-256: 32d915f6e2cc665f5d25c1ae811ce91846241bf19592d673b7608c54af552f96. This applies to the closeout source and its separate rebind; no historical armed posture is adopted. Fixture-bearing source requires full pinned frozen install/validate and successful full executed hosted exact-head E2E before the independent verifier handoff. The sole-JSON rebind may use only independently confirmed §443 disposition SKIPPED (docs-only, E2E not executed) CI-EFF-001, never called executed/passed E2E. Required checks, current-head binding and independent roles are unchanged.

**Maintenance / source scope:** Completed §7a brief, consumed §6f.41, four reciprocal coexistence paragraphs and replaced §7 row/sequencing move verbatim to history with immutable 73532211 ranges and relocation-index entries. The continuing §464 decision and locked quotation remain current, with this explicit operating disposition alongside; no duplicate numbered record is archived. Complete operative continuing terms stay current under §6f.41/§7a/§464/this §467. Source changes only STATUS, three append-only history/index files, ONLY the plain currentSequencing fixture literal and deterministic branch RAP in its own commit. AGENTS stays byte/mode-identical; §7 ≤6,500 B. No generator, format, app, other test, manifest, lockfile, workflow, protection or ruleset edit. §465 remains provisional and unchanged. The later permanent-main rebind is sole JSON.

**Continuing controls until expiry:** Coexistence until expiry is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parent scope. No permission transfers. No concurrent same-file work, including STATUS; source records serialise on main with research priority. Existing validate.yml coordination stays unchanged. A later delivery re-pins to fetched main and receives fresh exact-head verification. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation revert with source occupancy reconciliation and separate §364 rebind where applicable remain rollback. Before each PR and each STOP list open PRs; #1099 stays DRAFT and untouched, and another non-draft same-file PR stops. Retain matching live protection and both complete ruleset inventories/details; do not bypass or repair controls. A BEHIND PR gets Founder-account update-branch and a reported new head requiring fresh verifier PASS and Wes sign-off. Missing/failing acceptance, authority or scope conflict stops for Founder disposition. After source merge, separate rebind merge and fresh fetched-main RAP PASS, write output/ops-rap-batch-001/closeout/CLOSEOUT_EFFECTIVE.md, remove created worktrees and STOP; do not activate another ticket.

Remaining queue, none activated or pre-staged: SEC-DEPS-003 sharp (#24, draft #1099 §466); OPS-RAP-BIND-001 (#40); MERGE-TIERS-ACT-001 (#38, §470); OPS-AGENTS-TRIM-001 (#39, Barry; after this ticket, serialised with MERGE-TIERS-ACT-001); vitest-major; #34 follow-ups (ZOD-CVE-FLASK-001 deferred, hash-lock pins, split backend-test job without statuses: write; pre-existing condition, no new privilege); env-name drift; Q2 hosted RAP-check step.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G stays deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. Actual TalkBack/fractional-ZMW speech stay INCOMPLETE, never PASS; both must close before the next research pass, with no testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, financial capability or other ticket activation. NO CROSS-LANE IMPACT.

## 468. Sharp-slice technical closeout (`SEC-DEPS-003`, 2026-11-03)

**Endpoint:** Only this sharp slice closes after this independently verified source closeout merge, its separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS. Those gates expire §6f.42 and all overlap permission. Until then only closeout mechanics remain; no implementation permission resumes. No continuing support or successor follows. SEC-DEPS-003 / #24 stays open for the Vitest-major slice and four dev-only critical instances, without activation or test-repair/lockfile authority. Slice 1 remains closed under §454/§6f.37.

**Implementation / acceptance:** [#1105](https://github.com/mhibajene/hedgr-copilot/pull/1105) squash-merged fee3e76cee8145cfde6b6aeb157da12acb19a09d at 2026-11-03T11:18:31Z from reviewed head 1e620798bc0bd64cffe90c51a04eb8435e92dcaf. Reviewed and merged trees equal cf2ee06f06994b6af5ab31dc8e4cba42ae39ea9f. Exactly one line in root package.json changed sharp ^0.34.3 to ^0.35.5 (+1/-1); override 0.35.5 retained. Lock SHA-256 before/after frozen install and final proof is 65e163bf097d2c9953cd2ee23e591af782a2a384872f7aab6654b64a3ac5c9e1; all 970 other tracked paths/modes and native graph preserved. Root and Next resolve sharp 0.35.5. Pinned Node 24.22.1 / pnpm 9.12.0 frozen install/full validate/production build/production audit passed, no production advisory; actual local next/image optimisation smoke decoded three HTTP 200 raster responses. No full development-audit clean claim. The independent [PASS 6601540806](https://github.com/mhibajene/hedgr-copilot/pull/1105#issuecomment-6601540806), 10:44:34Z, preceded [Wes same-head sign-off 6602169547](https://github.com/mhibajene/hedgr-ops/issues/24#issuecomment-6602169547), 11:06:33Z, then the merge. Wes receipt output/sec-deps-003-sharp/decisions/WES_SIGNOFF_IMPL_VERBATIM.md is SHA-256 e704f628ff1a62128ee3f5db2b12fcc8d7fea94249027c34fd0127861c3c7ea6. Dex performed the Founder-account head-matched squash, no admin and never armed.

Full executed exact-head [E2E 41616503709](https://github.com/mhibajene/hedgr-copilot/actions/runs/41616503709), attempt 1: 63 backend tests and 418 Playwright tests passed, zero test retries/flakes/skips. Required/applicable checks succeeded, including validate, build, bridge-snapshots, evidence-pack and verifier. Exact-head [preview](https://hedgr-copilot-frontend-ysjmchz3h-hedgr.vercel.app) READY, deployment dpl_Bmh6rvGV4TtR9uM36fZqHTgcAP8d. Preview used pnpm 9.15.9; local and GitHub acceptance used pinned 9.12.0, lock unchanged. Implementation and independent receipts remain under output/sec-deps-003-sharp/runtime/. Activation receipt is activation/ACTIVATION_EFFECTIVE.md at f7062a7db8256f58f24ed87e39fab847ca38dac8.

**Default-branch alert proof:** Separate authenticated GETs of alerts [164](https://github.com/mhibajene/hedgr-copilot/security/dependabot/164), [165](https://github.com/mhibajene/hedgr-copilot/security/dependabot/165), [166](https://github.com/mhibajene/hedgr-copilot/security/dependabot/166) after fee3e76c each return state=fixed, fixed_at=2026-11-03T11:18:48Z, updated_at equal to fixed_at, and null dismissed_at, dismissed_by, dismissed_reason and auto_dismissed_at. That is 17 seconds after merge and evidences the default-branch processing; the API exposes no separate rescan start/completion time or fixing SHA. No fixing SHA is attributed to the alerts. Raising manifest package.json and range ^0.34.3 remain exposed. All three are high severity: #164 GHSA-f88m-g3jw-g9cj, vulnerable <0.35.0 / first patched 0.35.0; #165 GHSA-rgj7-g3m4-5g8c, <0.35.4 / 0.35.4; #166 GHSA-wq5f-xc86-pv6w, <0.35.5 / 0.35.5. Advisory objects and request/observation timestamps are retained in output/sec-deps-003-sharp/closeout/raw/alert-164.json, alert-165.json, alert-166.json and matching receipts. These are fixed states, not dismissals or a clean-audit inference.

**Inventory reconciliation:** Saved authenticated pre-merge inventory (31 Oct 2026 03:33:11–03:33:12Z, cb514acb) had 57 open: 4 critical / 30 high / 21 medium / 2 low. Post-merge inventory has 55: 4 critical / 27 high / 22 medium / 2 low. Exactly 164/165/166 left the open set; unrelated medium #167 entered it, so 57 − 3 + 1 = 55. Every other prior open alert remains open. Raw before/after inventories, baseline receipts, #167 GET and inventory-reconciliation.json are retained; no predicted-count closure claim. Critical instances #1/#93 (Vitest) and #145/#146 (tinypool) remain open, carried for the separate dev-tooling/Vitest-major slice. Preserve the raw API scope labels, including runtime labels for lockfile entries; they are not reclassified by this record. This slice closes no other alert or ticket.

**Gates / Founder B:** Every sharp-slice PR, including this source and its separate rebind, stays UNARMED under §461/§463. Open from Founder account mhibajene as DRAFT with source:agent, neutral ticket-ID-only technical wording and an HTTP(S) Evidence pack link; then mark ready and leave autoMergeRequest null. Independent exact-head verifier PASS comes first, then Wes's same-head security sign-off on hedgr-ops #24 through his GitHub App. Only after both and required checks succeed does the slice-only Founder B go take effect for that PR; Dex performs the Founder-account head-matched squash with --match-head-commit, no admin and no auto-merge. The Steward never attests, arms, merges, launches verifiers or requests sign-offs. A new head voids PASS and sign-off; head/base updates require fresh checks and reviews. Vitest and later tickets need their own Founder disposition; this go is not a precedent.

Founder B for #24 receipt: output/sec-deps-003-sharp/decisions/FOUNDER_TICKET_MERGE_GO_VERBATIM.md, SHA-256 202282068c376251e5518b659e58f11ff8aeea01afcbd33b552bebfc37e118e6; venue confirmation FOUNDER_GO_VENUE_CONFIRM_VERBATIM.md, SHA-256 1e83108d45ff218086f9ecd98ff7dca259d9d0470eeb295af8272450830376ec.

Before each update/readiness transition, fetch main, reconfirm §468/§6f.42 and list all open PRs; another non-draft STATUS/RAP or concurrent manifest/lockfile PR stops work. A BEHIND PR gets Founder-account update-branch and a reported new head for fresh gates. Full pinned Node 24.22.1 / pnpm 9.12.0 frozen install and full validate apply to each record. This fixture-bearing source requires successful full executed hosted exact-head E2E, including backend pytest, with zero retries before STOP for Dex. The later sole-JSON rebind may use §443 only after independent diff/classifier confirmation, exactly SKIPPED (docs-only, E2E not executed) CI-EFF-001, never described as executed/passed E2E. Retain live main protection and both complete ruleset inventories/details immediately before any later authorised merge: exactly validate, E2E smoke (@hedgr/frontend), hedgr/verifier required; strict/admin/linear-history/conversation resolution ON; force pushes/deletions OFF; review/restriction fields null; code-owner review OFF and bypass lists empty. Missing/drifted controls stop; never bypass or repair settings.

**Maintenance / source scope:** Completed §7a brief, consumed §6f.42, four reciprocal coexistence paragraphs, replaced §7 row/sequencing and complete §466 move verbatim to add-only history with immutable fee3e76c line ranges and relocation-index rows. Complete operative continuing terms remain current under §6f.42/§7a/this §468. All other prior numbered records, including §464/§465/§467, stay verbatim. Source changes only STATUS, the four approved history/index files, ONLY the plain currentSequencing fixture literal, and deterministic branch RAP in its own commit. AGENTS stays byte/mode-identical; §7 ≤6,500 B. No app, other test, manifest, lockfile, generator, contract, runbook, workflow, protection or ruleset edit. Source branch RAP is distinct from the later separate sole-JSON permanent-main §364 rebind; no carried rebind or successful batching is claimed (§467), #40 remains queued and Fork 2 inactive.

**Continuing controls / serial handoff:** Coexistence until expiry is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parents, each within its own contract. No permission transfers. Use separate branches/worktrees; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority. Existing validate.yml coordination remains. A later delivery re-pins to fetched main and receives fresh exact-head verification. Current-authority, scope, control, resource, same-file or research-priority conflict stops for Founder disposition. Independent stops and one governed implementation-PR revert, source occupancy reconciliation and separate §364 rebind remain rollback; the retained override still pins 0.35.5.

RAP generated_at follows the merged source commit's UTC date. Founder Option 1 covered #1104 only. A merge near 00:00Z (08:00 AWST), or any generated_at roll, stops for a fresh disposition with options and recommendation in output/sec-deps-003-sharp/closeout/STOP_REPORT.md; the old acceptance does not carry forward.

STOP at this source's green head with PR/head/check states for Dex, without verifier launch, sign-off request, merge, arming or hedgr-ops comment. Resume only after Dex reports source merge for the separate sole-JSON rebind and STOP at its green head. Resume again only after Dex reports rebind merge, then fetch main and run pinned RAP; write output/sec-deps-003-sharp/closeout/CLOSEOUT_EFFECTIVE.md only on PASS. Retain SOURCE.md/REBIND.md/raw receipts, remove created worktrees and STOP; any STOP has STOP_REPORT.md with options and recommendation. No next-ticket activation.

Remaining queue, none activated or pre-staged: OPS-RAP-BIND-001 (#40); MERGE-TIERS-ACT-001 (#38, §470); OPS-AGENTS-TRIM-001 (#39, Barry; serialised with #38); SEC-DEPS-003 Vitest-major slice (#24) and four dev-only critical instances; #34 follow-ups (ZOD-CVE-FLASK-001 deferred, hash-lock pins, split backend-test job without statuses: write; pre-existing condition, no new privilege); env-name drift; Q2 hosted validate.yml RAP-check step after CI-EFF-001 with separate explicit Founder workflow approval and Wes exact-head sign-off. No test-repair or lockfile authority is granted.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor, E has no nested ticket and G stays deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech stay INCOMPLETE, never PASS; both must close before the next research pass, with no testing activated here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent closure, participant widening, release or financial capability. NO CROSS-LANE IMPACT.

## 469. Founder decision record (`WES-REG-001`)

**Founder record provenance:** Musalwa Hibajene (repo owner `mhibajene`). Founder start-work direction 3 Nov 2026, 21:05 AWST in Dex chat: “you can move to Wes Full registration entry”. Founder decisions 3 Nov 2026, ~21:20 AWST through Dex's structured question dialog, recorded in output/wes-registration-001/decisions/FOUNDER_DECISIONS_VERBATIM.md for WES-REG-001. These decisions authorise this bounded registration record, not merge approval. Effective only after source merge, separate independently verified permanent-main §364 RAP rebind and fetched-main RAP PASS.

**Direction:** Wes remains Security Oversight Lead, reporting directly to the Founder outside the pods. This completes his standard role entry under §463; AGENTS §9.15 continues to point through §463 to this registration of record. Registration activates no work and widens no access.

**Owns:** independent security oversight of authorised repository work: examine security and agent-access risks, review sensitive diffs and control changes, and provide attributable exact-head security findings/sign-off. The Founder owns risk acceptance and reserved decisions; the independent Verifier owns formal verification.

**Starting scope:**
- **May:** inspect authorised repository evidence, diffs, checks, identities and controls; propose mitigations; recommend a hold and withhold sign-off when evidence is insufficient; communicate findings and sign-offs through existing authorised `ops-wes` channels. No technical remediation follows from a recommendation.
- **Identity:** GitHub App `ops-wes` (App ID `5578662`), actor `ops-wes[bot]`. The ops-wes App has technical write permissions on Issues, PRs and Discussions. “Read-only/propose-only” describes Wes's authority, not every technical permission: READ_ONLY for inspection and PROPOSE_ONLY for recommendations. Existing communication permissions confer no execution authority. This record creates no App, installation, permission or credential grant.
- **Must not:** merge, push, arm auto-merge, change protection/rulesets or workflows, handle credentials, activate or expand tickets, change doctrine, approve for the Founder, or substitute security sign-off for independent Verifier PASS.
- **Sign-off contract:** name the PR and full current head SHA; state reviewed scope, evidence/checks, findings and conditions; re-read the head before sign-off. A new commit voids the sign-off and requires a fresh review. State: “This is not approval; the Founder go applies.” A relay preserves authorship, original wording and SHA. No sign-off covers a later PR or rebind automatically. Later tier changes require their own effective Founder record.
- **Reporting / escalation:** report to the Founder directly. Escalate missing or conflicting authority, material security findings, scope/access widening, insufficient evidence and self-review conflicts before sign-off. Route proposed changes through Dex/Barry and the governed ticket chain; do not repair controls or make the decision by inference.
- **Proving / review:** 30 days from this record's effectivity, with no access expansion. The review date is effectivity + 30 days; lock the corresponding AWST calendar date at effectivity. At review the Founder decides retain, narrow or retire; no automatic access widening follows.

**One outcome measure:** zero applicable merges in the proving window that lack a valid same-head security sign-off. Any miss is reported to the Founder with its cause. Measure only merges requiring sign-off under effective rules; disclose no-activity periods and report no eligible merges as no observation, not demonstrated success. Do not reward finding count or infer causation from an absence of incidents.

**Reserved to Founder, unchanged:** §461 reserved matters; activation under §352. No ticket, implementation, App, credential, protection or workflow change is authorised. This record creates no new authority.

**Gates / rollback:** Docs-only; no §7/§7a change, ticket activation or auto-merge. Each WES-REG-001 PR stays UNARMED and requires validate, required checks, independent exact-head Verifier PASS, then Wes's conflict-disclosed same-head security sign-off, then the Founder's personal substantive security review and explicit Founder merge go posted on the WES-REG-001 ticket before Dex's head-matched squash without admin bypass. A changed head voids both reviews and Verifier PASS. Source merge is followed by the separate independently verified sole-JSON §364 rebind and fetched-main RAP PASS; source-branch RAP refresh is not that rebind. One governed source revert, covering the §463 pointer too, followed by RAP refresh/rebind, restores the previous registration. NO CROSS-LANE IMPACT.

## 470. Activation record (`MERGE-TIERS-001`, `MERGE-TIERS-ACT-001`)

**Status:** Active from merge of this PR. Founder-approved 1 Nov 2026. Renumbered from provisional §465 to §470 under MERGE-TIERS-ACT-001; relocated after §469 to preserve ascending record order (§353).

**Founder record provenance:** Musalwa Hibajene (repo owner `mhibajene`). Founder direction, as relayed: reviewing every PR is not efficient, and bot verifications should pass. Wes set the boundaries below. Founder-approved 1 Nov 2026, as relayed by HedgrOps on 2 Nov 2026 (MERGE-TIERS-ACT-001 provenance receipt, SHA-256 2ac545ed5e2151187e15712ae28a6dd140ffa5bd210bc45fece4197918948740). The Founder accepted that relayed record as provenance on 5 Nov 2026 at 07:25 AWST; receipt FOUNDER_PROVENANCE_ACCEPT_RELAY_VERBATIM.md, SHA-256 f2c093568ff5a9030ee19fe54adc8be31d805e7026e81599687c9f23a1603e8c. This acceptance is not a merge go. MERGE-TIERS-ACT-001 amendment: on 5 Nov 2026 at 15:50 AWST, the Founder retained SECURITY.md as Tier 1 eligible; receipt SHA-256 b8dd6d128332ce3bb9b09a85291c593de16e0441910d895bdaf35f8233fea5ca.

**Founder decision (Founder-approved 1 Nov 2026, as relayed by HedgrOps on 2 Nov 2026):** "I approve Barrys proposal and allow that low risk PRs can be merged once the verifier passes and Wes signs-off without any review from me. Governance files will follow a stricter tier with my approval required." (1 Nov 2026, 20:24 AWST). The Founder accepted that relayed record as provenance on 5 Nov 2026. On merge of this PR with the Founder's separate merge go, this record amends Wes's mandate so that Tier 1 needs no Founder go, subject to the PR B prerequisite below. The verifier-gate workflow change remains a separate Founder-reserved PR B under MERGE-TIERS-ACT-001.

**§463 amendment (on activation):** Once active, this record amends the statement in §463 (`TEAM-LINES-001`, merged 1 Nov 2026) that Wes's sign-off is review evidence, not approval, and that every merge needs the Founder's go. Under Tier 1, a verifier PASS plus Wes's sign-off on the same SHA is sufficient; Tier 2 still needs the Founder's go.

**Precondition:** Tier 1 is usable only after MERGE-TIERS-ACT-001 PR B has merged and the verifier-provenance prerequisites below are satisfied. Until then, every merge still needs the Founder's go and the Founder's OWNER comment remains the verifier trigger. This record grants no PR B implementation authority.

**Classification:** Mechanical, by changed paths, not by the author's label. Any Tier 2 path makes the whole PR Tier 2. Exploration branches are not tiered because they never merge to main.
- **Tier 2 (Founder go required):** money, custody, permissions, workflows, branch protection, main-branch product behaviour and reserved items; governance docs (AGENTS.md, HEDGR_STATUS.md decision records and mandates, repo-authority-projection.json, CODEOWNERS, agent-scope text); test config, network-touching fixtures, env or secret handling, CI gates, `.github/**`, `scripts/ci/**`, `package.json`, lockfiles and overrides.
- **Tier 1 (no Founder go):** only paths on this allowlist: `docs/**` excluding `docs/ops/**`, plus `README` and `*.md` files outside governance paths (AGENTS.md, `docs/ops/**`, CODEOWNERS, agent-scope text, `.github/**`, `scripts/**/*.md`). Anything not on the allowlist is Tier 2.
- **Test files:** Tier 2 until a separate backend-test CI job without `statuses: write` lands. They can move to Tier 1 only by a later Founder-approved amendment of this record.

**Tier 1 conditions, all required:** an independent verifier PASS on the exact head from the trusted verifier identity, which is not the author; Wes's sign-off on the same SHA; all required checks green; no auto-merge; a `--match-head-commit` merge; Barry does not count his own authored PR as a review. Vera cannot merge in either tier during her proving period (§462). Wes spot-audits a weekly sample of Tier 1 merges.

**Verifier provenance (prerequisite for Tier 1):**
1. `cursor[bot]` is not a trusted identity, because authoring sessions also post as it.
2. A dedicated verifier GitHub App, installed only on this repo, with comments, statuses and contents read-only permissions. The Founder holds its credential; no authoring agent ever does. The gate trusts it by numeric app ID only.
3. The attestation names the full head SHA, checked against the current head at evaluation time, so any push voids it. It also names the verifier run and the PR author; the gate rejects it if the run was started by the author.
4. The gate runs from the default branch, never checks out or runs PR code, gets only `statuses: write` and `pull-requests: read`, and has no secrets.
5. Edited comments are ignored, or the latest per SHA is used. A PASS on an old SHA never satisfies a new one.
6. Audit trail per Tier 1 merge: verifier comment ID, Wes sign-off SHA, merger.

Until PR B has merged and all of this is built, the Founder's OWNER-comment trigger remains. This PR A records the mandate amendment; PR B implements the verifier gate, remains reserved to the Founder and requires Wes's review. No workflow, App or setting change occurs in PR A.

**Open item:** The verifier gate currently trusts only OWNER/MEMBER/COLLABORATOR comments, so a bot PASS needs a workflow change, reserved to the Founder as a separate PR.

**Gates / rollback:** PR A activation/renumber record with the Founder-approved one-literal currentSequencing fixture update; full executed hosted exact-head E2E is required. §7/§7a remaining-queue references are updated mechanically. AGENTS.md stays untouched. No further ticket activation, PR B implementation, workflow or settings change or auto-merge. Merge requires validate, required checks, independent exact-head verifier PASS, then Wes's same-head sign-off and the Founder's separate explicit merge go. Same-PR branch RAP refresh precedes the later separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. A single governed source revert with RAP refresh/rebind provides rollback. NO CROSS-LANE IMPACT.

### 470a. Low-risk documentation lane — INACTIVE

**Status / effect:** This sub-clause changes only the requirement for pre-merge Wes sign-off on qualifying low-risk documentation PRs. The lane is INACTIVE and remains OFF until the governed amendment record is merged and effective, Wes has assessed the contemporaneous Iris shadow baseline below, and the Founder has made an explicit activation decision in his own words on GitHub. Drafting direction, review agreement, a green check or a shadow PASS alone cannot activate it. Until activation, the existing independent exact-head Verifier PASS, Wes same-head sign-off and separate Founder go remain required for every applicable merge.

**Classification / authority:** Removing a pre-merge security sign-off requirement is a governance change, identified by Wes as **Tier 3**. The record PR remains mechanically **§470 Tier 2** because it changes governance paths and mandates. The existing §470 mechanical Tier 1/Tier 2 definitions remain unchanged. The lane supplies no ticket activation, standing parallelism, implementation, research, participant-release, financial, App, credential, workflow or settings authority. §7/§7a and all stricter ticket gates continue to control.

**Relation to §470 Tier 1:** The existing Tier 1 list reads (historical definition, unchanged):

> **Tier 1 (no Founder go):** only paths on this allowlist: `docs/**` excluding `docs/ops/**`, plus `README` and `*.md` files outside governance paths (AGENTS.md, `docs/ops/**`, CODEOWNERS, agent-scope text, `.github/**`, `scripts/**/*.md`). Anything not on the allowlist is Tier 2.

“§470 Tier 1 allowlist” was the wrong name for the proposed low-risk set. This lane has its own narrower eligible path list and content exclusions. A path's presence on the existing Tier 1 list does not establish low-risk eligibility. SECURITY.md retains its historical §470 treatment and is excluded from this lane. Tier 1 remains OFF; PR B, its provenance prerequisites and Iris cutover remain separately governed. This amendment does not enable merges without the Founder's go.

**Eligible paths and content, all required:** Every changed old and new path must be a regular Markdown file under `docs/**`, or the root `README.md`, and must not fall under any exclusion. Eligible `docs/**` excludes `docs/ops/**`, `docs/decisions/**`, `docs/doctrine/**`, `docs/agents/**`, `docs/contracts/**`, `docs/trust.md`, `docs/HEDGR_EXECUTION_SYSTEM.md` and `docs/README.md`. On current main that leaves content such as `docs/strategy/**`, `docs/brand/**`, `docs/thesis/**`, `docs/research/**`, `docs/modules/**`, `docs/copilot/**`, `docs/architecture/**`, `docs/ui/**`, `docs/ux-principles.md`, `docs/validation/**` and the two archive/progress pages; the verifier re-derives the list per PR rather than relying on this snapshot. Additions, rewrites and deletions are allowed within eligible paths. Renames, copies, mode/type changes, symlinks and any non-eligible path return the whole PR to the normal lane. Path eligibility alone is insufficient: any change, in any eligible file, to an authority map, mandate, merge/CI instruction, environment/configuration instruction, safety, trust or capability claim, money/custody statement, participant-release claim, research-activation claim, live-route or authorised-pool claim, product behaviour or governing interpretation returns the whole PR to the normal lane. A mixed PR cannot split its gates by hunk. Uncertain classification returns to the normal lane before merge. (Founder own-words approval of the broader set: MERGE-TIERS-ACT-001 SHA-256 `af865ff570944f8aba7f153768be5d8e70e1f59de59afa5e308cdc2e5b3938cf`. Root `README.md` is eligible only with this fail-closed content rule.)

**Exclusions, overriding eligibility:** The whole PR follows the normal lane if it touches any app/runtime code (`apps/**`, `packages/**`), tests or fixtures, any `package.json` or lockfile at any depth, workflows or `.github/**`, `scripts/**`, environment/schema/configuration files, STATUS, AGENTS, CODEOWNERS, SECURITY.md, `docs/ops/**`, `docs/decisions/**`, `docs/doctrine/**`, or agent-scope files or text. Agent-scope material includes `.cursor/**`, `.agents/**`, `docs/agents/**`, agent instructions, skills, rules and role/permission definitions wherever located. `docs/ops/**` includes weekly/MVP reviews, every bridge JSON and rebind. Money, custody, permissions, security/trust controls, authority grants and changes to governance meaning are excluded wherever expressed, including in an otherwise eligible README.

The five RAP files are explicitly excluded:

- `docs/ops/HEDGR_STATUS.md`
- `AGENTS.md`
- `docs/decisions/SPRINT-2-ADR-INDEX.md`
- `docs/doctrine/HEDGR_ACTIVE_DOCTRINE_INDEX.md`
- `docs/ops/bridge/repo-authority-projection.json`

**Gates that remain, all required:** A distinct independent Verifier reviews the exact current head and records PASS through the existing effective verifier path. The review includes an old/new path and per-path classification receipt, content-exclusion checks, and the public-text scan for secrets, private inputs/locators, unsupported claims and authority drift. Every applicable required check must be green on that same head, including `validate`, `E2E smoke (@hedgr/frontend)` and `hedgr/verifier`. The Verifier independently confirms docs-only classification under §443; only then may the exact-head hosted E2E run report exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`. SKIPPED is never represented as executed or passed E2E. Otherwise successful full executed exact-head hosted E2E is required.

No auto-merge. The Founder gives the merge go as today, and the permitted merge is head-matched with `--match-head-commit` against the reviewed full SHA, under the unchanged effective protections and without bypass. Re-read the head, base, classification, checks, activation and suspension state immediately before merge; any movement requires fresh applicable evidence. The independent verifier PASS never carries to another SHA. Barry cannot count his own authored PR as review. Existing requester, identity, proving-period and stricter ticket restrictions remain. Once this lane is activated, only qualifying PRs replace Wes's per-PR pre-merge sign-off with the audit below; every excluded or uncertain PR retains the normal sign-off cycle.

**Wes audit / suspension:** Wes spot-audits low-risk merges weekly after the fact: audit all merges if there are three or fewer in the week, and at least one if there are more than three. A week with no eligible merges is reported as no observation. Record the eligible population, sampled PRs/full SHAs, independent classification/public-text/gate evidence and findings through the existing authorised reporting channel. Wes may suspend the lane immediately for any finding. Suspension takes effect immediately, requires the normal pre-merge Wes sign-off cycle for subsequent merges, and holds until the Founder explicitly lifts it. Missing audit or unresolved eligibility evidence stops reliance on the lane for Founder/Wes disposition. No retrospective audit can cure a missed merge gate.

**Iris baseline / activation:** Iris shadow-verifies contemporaneously alongside the counted independent verifier on live, unmerged PR heads, publishing only `hedgr/verifier-iris`, never `hedgr/verifier`. Shadow evidence replaces no counted gate or sign-off. The existing requester allowlist and prohibition on ops-dex requesting review of hedgr-dex-authored PRs stand. `output/iris-shadow/AGREEMENT_LOG.md` must identify each PR, full reviewed SHA, counted verdict/comment, Iris verdict/status and receipt, timing showing the head was unmerged during the shadow run, and differences/disposition.

Before activation Wes assesses that log for agreement with no unexplained disagreement across at least **five distinct live PRs**, including at least **one docs-only PR** and **any FAIL that occurs in the window**. Include FAILs rather than selecting only PASSes; if none occurs, disclose that absence and do not invent a negative observation. A late receipt for an already-merged PR, including the rejected late #1142 receipt identified in MERGE-TIERS-ACT-001 SHA-256 `145bc1f8170370f2291189c9c6d71a0733ec2df81dfc7328d40fc2ae0cee44b7`, does not count. Missing timing, head binding or difference disposition supplies no qualifying observation. Wes records his assessment; a thin baseline may still warrant waiting for the Iris pin. Only after the baseline and effective record does a separate explicit Founder decision in his own words on GitHub activate the lane, naming the amendment and assessed evidence. The baseline and decision do not activate Tier 1, pin Iris, flip transition mode, change protection or revisit the rejected weekly/MVP-review exemption.

**Record scope / sequencing / rollback:** The amendment record queues behind the effective OPS-RAP-BIND-001 closeout; only one STATUS PR at a time, with no same-file/RAP overlap or interference with its steward worktree. Record preparation establishes no next-ticket occupancy and does not displace OPS-AGENTS-TRIM-001 or any other live §7 sequence. Re-read live authority before publication. The record file set is `docs/ops/HEDGR_STATUS.md` (the prospective §470 sub-clauses and §480 record), `docs/ops/bridge/repo-authority-projection.json`, and the `docs/ops/runbook.md` PR Posture pointer. AGENTS and §7/§7a remain unchanged. No other source, evaluator, test, manifest, lockfile or workflow change is included. If another path is required, stop for a bounded disposition.

After OPS-RAP-BIND-001 closeout is effective, regenerate the RAP **in this record PR under A-lite**, from the committed governing source S, committing the deterministic generated artifact later in the PR. The record is a changed-vector strict case, not an unchanged-base shortcut. Preserve strict independent exact-head review, Wes same-head sign-off, Founder record-PR merge go, required checks and the A-lite fetched-main effectivity proof and pending-effectivity holds. This amendment record cannot use its own proposed exemption. Do not apply A-lite early or assume a source merge alone proves effectivity. Immediate rollback is suspension and return to the normal cycle; durable rollback is one governed source revert with compatible RAP regeneration and the then-operative fetched-main proof. Existing V/E, research/SME, money/custody and §445/§471 controls remain. NO CROSS-LANE IMPACT.

### 470b. Sync-only successor — INACTIVE conditional preservation of Wes sign-off

**Status / scope:** This rule is INACTIVE. It becomes usable only after Wes has reviewed and accepted its exact record-PR head and the Founder has explicitly brought it into force through the governed repo record. This is a narrow prospective exception to §469’s new-commit/fresh-sign-off contract and §471’s head/base-movement/fresh-Wes-sign-off contract, solely for Wes’s sign-off on one qualifying H1. All independent verifier evidence remains exact-head and expires on head movement. Until then every sync needs fresh checks, independent exact-head verification, Wes same-head sign-off and the applicable Founder go. Once effective, the sole sign-off exception is that Wes's original unedited sign-off on H0 may remain applicable to one independently verified sync-only successor H1 satisfying every condition below. Independent verifier evidence at H0 expires on head movement; H1 always receives a fresh independent attestation. The rule grants no implementation, ticket, identity, permission, setting or cutover authority and cannot satisfy a stricter ticket condition without an express applicable amendment.

**Fixed names / original evidence:** H0 is the full PR head SHA on Wes's original unedited sign-off, with the original independent PASS, exact-head checks and reviewed scope retained. M0 is the immutable main/base SHA recorded for that original reviewed tuple. M is the immutable main commit merged into the branch. H1 is the proposed new head. Record all four full SHAs, their raw commit objects and tree IDs; verify M0 is an ancestor of H0 and M0..M is a contiguous first-parent main interval. M must be on main's first-parent chain and must still be the effective main/base for the H1 merge-readiness decision. An ambiguous original base, missing objects, incomplete history, graft/replacement-dependent graph or unsupported provenance fails closed.

**Written fail-closed checklist — every item required:**

1. **Exactly one sync merge.** The raw H1 commit has exactly two parents, in the order `[H0, M]`. The branch head changed directly from H0 to H1 by that merge alone. No other branch commit, conflict-resolution edit changing the PR patch, rebase, branch squash, rewritten history or force-push is permitted. No chain of sync successors is inferred from this exception. M is on main's first-parent chain, and the reviewed M0-to-M interval is complete. An unexplained branch update or head/base race returns to the full cycle.

2. **Verified signature and pinned identity.** H1 has a valid verified signature. Per Wes condition 5, its builder identity is the same authenticated GitHub App as H0, or the same recorded author-and-committer identity pair as H0. Pin numeric identities/App provenance and verification result, not display names or bot-looking email. Owner-account and Cursor commits are never attributed to an App identity they do not have. This test does not admit an identity barred by §445/§471 or the effective review/admission path. Where the effective path requires a verified allowlisted App-bot author, preserve that requirement; GitHub web-flow/19864447 is permitted only as the separately authorised verified App-bot service committer. Unknown mappings, changed pairs, unsupported provenance and an unproved builder-update path fail. No updater dry-run or identity grant is authorised here.

3. **Byte-identical PR patch.** Independently derive the original patch from `M0..H0` and the successor patch from `M..H1`, after confirming the respective unique merge bases are M0 and M. Compare complete old/new path identities, raw bytes/blob OIDs and file modes/types, including binary additions/deletions, with rename inference disabled. Produce both complete binary/full-index Git patch byte streams under the same pinned reviewer-controlled settings: no colour, external diff or textconv, fixed `a/` and `b/` prefixes, quoting, Myers algorithm, no indent heuristic, three context lines, and no rename detection. Record the exact commands/settings and Git version. Require byte equality and matching SHA-256 of the entire two patch streams, plus equality of the NUL-delimited raw path/blob/mode change lists. A digest without reconstructible patch evidence, a text-only comparison, aggregate stat or matching filenames is insufficient. Diff/attribute configuration must be fixed and accounted for independently.

4. **Disjoint main delta and evaluator integrity.** Enumerate every old/new path and mode/type change in the complete first-parent main interval `M0..M`, including intervening changes subsequently reverted. The interval must be disjoint from every old/new PR patch path and from the explicit evaluator set below. Also compare the endpoint trees; a transient evaluator change does not disappear from review because its final bytes match. Missing or renamed-away entries, partial listings, unexpected path normalisation or an unclassified evaluation dependency fail closed. Re-enumerate against the immutable tuple; never trust only the PR body, labels, a moving diff or Dex's report.

5. **Fresh H1 execution and required checks.** `validate`, `E2E smoke (@hedgr/frontend)` and `hedgr/verifier`, and every other applicable required gate, must be green on H1 before reliance or merge. Run the independent sync checklist first; attest through the existing path; then read back the resulting H1 `hedgr/verifier` and other required checks. Do not wait for the new verifier check to pass before producing the very independent attestation that legitimately satisfies it. Independently confirm successful full executed hosted exact-head E2E unless §443's on-main classifier and the actual H1 diff establish docs-only. For that exception the exact-head run must carry exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`; identify it as SKIPPED, never executed/passed E2E. Record run IDs, attempts, head binding, test execution or the exact skip, and applicable RAP route/tuple evidence; SKIPPED alone cannot prove docs-only. Missing, pending, failed or stale-head checks block completion.

6. **Fresh independent H1 attestation through the existing path.** The session is neither Dex nor the PR author/implementer. The 9 Nov requester allowlist stands: Founder, ops-hedgrops and ops-barry only with the effective numeric user/App bindings; ops-dex does not request review of hedgr-dex-authored PRs. Preserve all other admission and separation rules. An authorised independent Verifier reconstructs the checklist and receipt, then immediately re-reads current H/B and aborts if either differs. It publishes its fresh normal exact-head attestation at H1 only through the effective verifier path, under the existing explicit per-review posting permission. In legacy staging its `Hedgr-Verifier:` line uses the runbook format and H1's hosted Actions E2E URL; any separately authorised future path retains its own contract. No H0 PASS or status is copied, carried, set or spoofed onto H1, including `hedgr/verifier`, `hedgr/verifier-legacy` or `hedgr/verifier-policy`. Iris shadow writes only `hedgr/verifier-iris` and supplies no counted gate. Dex and stewards never attest or override a failed checklist.

7. **Time, original sign-off and Founder go.** The original Wes sign-off remains unedited, attributable and bound to H0, with its comment ID, creation time, exact body and SHA-256 retained and re-read. Verification, receipt completion and merger reliance on this exception occur within 72 hours of that original sign-off; syncing or a new receipt does not restart the clock. No other commits are allowed. The Founder may give the successor-aware go up front, only in his own words on GitHub, naming the full H0 SHA:

   > Go for #N at <H0>, or its verified sync-only successor

   Substitute the actual PR number and all forty hexadecimal characters of H0. That form applies only to an H1 passing this rule within the same 72-hour window. It supplies no go for another kind of change. A bare go for H0 and an agent relay do not carry. The Founder may instead give an explicit own-words go naming H1. Missing, withdrawn, ambiguous or edited approval evidence requires a fresh unambiguous Founder go and blocks reliance meanwhile.

8. **Receipt, pre-merge reread and failure route.** Before merger reliance, retain and post a reproducible, public-text-scanned carry-forward receipt on both the PR and its ticket through the existing separately authorised communication path. This record authorises no such post. Receipt contents are specified below. Immediately before the permitted head-matched merge, re-read PR H/B, live main, required checks and rules, original sign-off, the fresh independent H1 attestation/receipt and the Founder's applicable go; require the same tuple, no intervening branch commit, no expiry and no applicable hold. Any failed, missing, unexplained or raced condition is **FAIL** and returns to the full current checks/review/Wes-sign-off/Founder-go cycle. Dex cannot override it or reinterpret a partial result as PASS. A second sync or other commit invalidates the H1 PASS and the exception and returns to the full current checks/review/Wes-sign-off/Founder-go cycle; no automatic rolling carry-forward and no clock reset.

**Explicit evaluator set (all entries apply at any depth where indicated):**

- Every `package.json` and every lockfile, including additions, deletions and renamed paths at any depth. Current exact manifest/lock paths are `package.json`, `apps/frontend/package.json`, `packages/ui/package.json` and `pnpm-lock.yaml`. The rule also covers any subsequently introduced workspace manifest or lockfile, including npm/yarn/pnpm, Bun, Python, Cargo and other dependency-manager locks; an unknown candidate lockfile fails closed rather than being omitted.
- `pnpm-workspace.yaml`, `doppler.yaml`, `apps/backend/pyproject.toml`, and any later workspace definition. Fail closed on `**/pyproject.toml`, `requirements*.txt`, `uv.lock`, `poetry.lock` at any depth, and equivalent Python, Rust or other manifests/locks; unknown manifest/workspace candidates force the full cycle.
- `tsconfig.json` and `tsconfig.base.json`.
- The five RAP files: `docs/ops/HEDGR_STATUS.md`, `AGENTS.md`, `docs/decisions/SPRINT-2-ADR-INDEX.md`, `docs/doctrine/HEDGR_ACTIVE_DOCTRINE_INDEX.md`, and `docs/ops/bridge/repo-authority-projection.json`.
- `CODEOWNERS`, `.github/CODEOWNERS`, any other `**/CODEOWNERS`, `SECURITY.md` and `**/SECURITY.md`; `.github/**`; and **all** `scripts/**`, including `scripts/ci/**`, `scripts/rap/**`, `scripts/bridge/**` and `scripts/verifier/**`.
- `.nvmrc`, `turbo.json`, every `next.config*` and `**/next.config*`, `vercel.json` and `**/vercel.json`, and every `.gitattributes` at any depth. The current exact Next config is `apps/frontend/next.config.mjs`. Attribute coverage preserves the separately governing A-lite evaluator-integrity requirement and deterministic patch comparison.
- Current exact environment/configuration entry points: `.cursor/environment.json`, `env/templates/frontend.env.schema`, `apps/frontend/config/env.ts`, `apps/frontend/config/market.ts`, `apps/frontend/config/useSelectedMarket.ts`, `apps/frontend/lib/env/mode.ts`, `apps/frontend/next-env.d.ts`, and `scripts/validate-env.ts` (also covered by `scripts/**`). All `apps/backend/src/routes/**` are evaluators, including the current `health.py` route and future routes. Backend environment entry points are `apps/backend/src/__main__.py`, `apps/backend/src/app.py`, `apps/backend/src/routes/fx.py` and `apps/backend/src/routes/tx.py`. Environment test paths are `apps/frontend/__tests__/env.test.ts` and `apps/frontend/__tests__/env/mode.test.ts`.
- Current exact schema/validation paths outside the already-covered scripts tree: `apps/frontend/lib/policy/schema.ts`, `apps/frontend/lib/live-rate/exchange-rate-api.ts` and `apps/backend/src/lib/validation.py`. Current exact Phase 0 schema paths, also covered by `scripts/**`, are `scripts/rap/contracts/phase0/conflict-record.schema.json`, `scripts/rap/contracts/phase0/fail-closed-error.schema.json`, `scripts/rap/contracts/phase0/provenance.schema.json`, `scripts/rap/contracts/phase0/repo-authority-projection.schema.json`, `scripts/rap/contracts/phase0/response-envelope.schema.json` and `scripts/rap/contracts/phase0/source-manifest.schema.json`.
- Current exact backend middleware/registration paths: `apps/backend/src/lib/correlation.py` and `apps/backend/src/app.py`. There is no tracked Next `middleware.*` or `vercel.json` at the drafting baseline; absence creates no exemption for a future addition. Include every future `middleware.*` or middleware directory at any depth, `.env`/`.env.*` at any depth, and additions/renames under `env/**`, `**/env/**`, `**/schema/**`, `**/schemas/**`, or matching `**/*.schema.*` and `**/schema.*`. Verify by path/type inventory only; never inspect secret values. A new environment/schema/middleware entry point outside these patterns is an unclassified evaluator dependency and forces full review.

This set includes the original proposal's whole evaluator set plus Wes condition 4's additions and the applicable live A-lite evaluator protection. Later narrowing requires a new explicit Founder decision through the governed record; the reviewer cannot shrink the set by interpretation.

**Receipt, enough for Wes to rerun independently:** Identify the repository, PR and ticket; full H0/H1/M0/M and all tree IDs; raw ordered parents, main first-parent/branch history and merge-base proof; original Verifier/Wes evidence and unedited-comment digest/time; authenticated author/committer/App numeric bindings and signature verification; complete PR and per-main-commit old/new path/blob/mode lists; both full patch SHA-256 values and raw-list equality; full evaluator inventory and disjointness results; fixed commands, settings, Git/tool versions, observation times and checklist outputs; H1 run/check IDs, URLs, attempts, head binding, actual E2E execution or exact authorised SKIPPED result and any required RAP route/tuple; new independent reviewer/session/request provenance and attestation reference; applicable Founder own-words comment; 72-hour expiry; final H/B/main/control reread; and explicit PASS/FAIL with reasons. Preserve complete supporting evidence for repeat execution; public prose must not expose credentials or private inputs/locators. Private sources are referenced only by permitted ticket IDs and SHA-256. A receipt is evidence, not a replacement verifier or approval.

**Controls unchanged / implementation boundary:** Ruleset **main / 26932204**, strict up-to-date enforcement, existing required contexts and their native pins, linear history, no bypass, review-thread resolution and other effective rules remain unchanged. Add no merge queue. `hedgr/verifier` remains required and is satisfied freshly at H1 through the existing path. Tier 1 remains OFF. Iris's identity, pin, shadow-only status, PR B staging and cutover remain untouched; no credential, signer, raw status or transition-mode action follows. No auto-merge is enabled by this rule; existing stricter head-matched/manual merge gates remain. §445/§471 identity and permission constraints remain.

No new `scripts/ci/` path or other executable checker is added now: the written independent checklist, fresh H1 attestation, reproducible receipt and green H1 hosted gates implement the conditional review procedure. This prospectively replaces original Wes condition 3's CI-script requirement only as accepted in MERGE-TIERS-ACT-001 SHA-256 `2fb6c10690d27dbe3b1320acb40e43803c5c3a77b763ed9ca58f7c256d686106`. Any future `scripts/ci/` checker is a Tier 1 control-change PR under Wes’s change classification, requiring its own Founder go, Wes exact-head sign-off and tests; it is not authorised here. This classification does not create a third mechanical merge tier or activate §470 mechanical Tier 1. The prospective successor-aware Founder form refines original condition 6 only as accepted in that same follow-up receipt. All other original conditions remain, with no weaker verifier or protection guarantee.

**Record gates / rollback:** The rule record itself needs normal independent current-head PASS, Wes same-head sign-off on its exact text, required checks and separate Founder go before the authorised merge and applicable RAP/fetched-main effectivity proof. It cannot rely on its own proposed carry-forward. Queue behind effective OPS-RAP-BIND-001 closeout, one STATUS PR at a time, with no other steward/worktree or live-sequence interference. After that closeout, use strict changed-vector A-lite generation in-PR from committed S and the then-operative pending-effectivity/fetched-main proof. Suspension of use immediately restores the full cycle; durable rollback is one governed source revert and compatible RAP regeneration/effectivity proof. Existing ticket occupancy, parent/research/SME holds and money/custody limits are unchanged. NO CROSS-LANE IMPACT.

## 471. PR B build amendment (`MERGE-TIERS-ACT-001`, 2026-11-10)

**Provenance / scope:** Founder build go, MERGE-TIERS-ACT-001 SHA-256 `68f183a6d3093fa3a811192d3ce3c23e93699848971b643245f3cff25172a6ee`, authorises the bounded PR B build with Tier 1 OFF. Privacy decision SHA-256 `82471dd5c9a8b14cdbcd782a0ae312caaa4f573932c2708d521ccaa70a747f0f`; launcher view SHA-256 `88ab160a05b79cbcb98ca946c051ef557a8513adbf19b77bbe491d0cef1f768a` is design evidence, not sign-off. This new record amends §470's provenance contract prospectively; §470's historical words and Tier 1 prerequisites remain. No activation or setting change follows from draft bytes. Effect requires independently verified source merge, separate independently verified sole-JSON permanent-main §364 rebind and fetched-main RAP PASS. The §7a PR B brief fixes the build boundary.

**Founder-authorised grant / protection consolidation (10 Nov 2026):** MERGE-TIERS-ACT-001 receipt SHA-256 `b994c05efb45aabf7318a247f1ab5af36d5280ea62b029f0fc28f5840e140a94` records the Founder-authorised Workflows write grant to hedgr-dex App **5463521**, after disclosure of the §445 hold. Scope is PR B publication plus the later cutover TRANSITION_MODE flip; the Founder approved revocation **by 30 Nov 2026**. The approved expiry/code-owner-OFF receipt is MERGE-TIERS-ACT-001 SHA-256 `54df0c7902fb2000e04fdaee3260474a9d265e67c09cb9a0ab7d910ea2cb9fd2`; this is an approved decision, not a proposed term. The Founder confirmed the Workflows grant, revocation by 30 Nov 2026 and code-owner review OFF as a §445 deviation in his own words on 10 Nov 2026 (MERGE-TIERS-ACT-001 SHA-256 `5d72290e29b0de9443172344b266ef29cf6121c0e3d52eb71a79e0c515655d89`). Code-owner review remains **OFF**: this is the Founder's accepted bounded deviation from §445, not compliance with its old code-owner-ON precondition or a standing grant. Tier 1 remains OFF. The Founder consolidated protection into one active, no-bypass ruleset **main / 26932204**, requiring validate/15368, E2E smoke (@hedgr/frontend)/15368 and hedgr/verifier/15368 with strict up-to-date checks. Live classic protection GET returns 404; no classic required-check source remains. Old ruleset 25778284 was deleted. All cutover proposals target **26932204 only**; no classic PATCH. Preserve its other rules, parameters, ref condition and empty bypass list. This express bounded Founder disposition supersedes the older two-source/readback assumptions for PR B; no settings action is performed here.

**Requester mapping evidence:** Public users API confirms Founder mhibajene **216588125**, ops-hedgrops[bot] **347654255**, ops-barry[bot] **347654527** and Iris **353659287**. Live authenticated request-comment metadata confirms performed_via_github_app IDs **5463600** for ops-hedgrops and **5463604** for ops-barry; no private locators are published. Founder human requests have no App provenance. ops-dex[bot] **347654037** is not eligible for hedgr-dex PRs. Numeric allowlisting requires both bot user and expected App; an unconfirmed mapping fails closed.

**Status contract:** At cutover Iris alone publishes raw `hedgr/verifier`, App **5653778**, on the exact fetched head. No `target_url`. Description is anchored `v1 PASS|FAIL pr=<n> run=<id> author=<login> starter=<numeric id>`, at most 140 ASCII characters: PR 1–10 decimal digits, opaque verifier-session run 1–32 letters/digits/underscore/hyphen, GitHub login up to 39 characters plus optional `[bot]`, starter a positive safe integer up to 16 digits. No unknown, duplicate or trailing fields. SHA binding comes from the API resource queried by full current SHA, not a description field. `run=` is Iris's protected session ID; hosted E2E remains separate exact-head evidence under §443. Private receipts precede raw publication and retain request/run/head/base, raw status ID, creator/App mapping, E2E, Wes's same-head sign-off and actual merger. Public references use ticket IDs and SHA-256 only for private inputs.

**Gate / transition:** The metadata-only default-branch `pull_request_target`/`status`/`issue_comment` workflow never checks out or executes PR code, interpolates PR text into scripts, installs dependencies or receives custom secrets. The automatic scoped GITHUB_TOKEN provides statuses W (policy/legacy output), PR R (fresh binding/commits), issues R (legacy comments), actions R (hosted E2E metadata). It re-fetches H/B and status before output; filters status events to raw `hedgr/verifier`; never writes raw on status events; serialises evaluations. Pinned Iris bot **user** ID is **353659287** (hedgr-verifier[bot]), confirmed through the public users API; App **5653778** is Founder-confirmed under the grant receipt below. Any missing/unknown mapping remains fail-closed. App IDs and user IDs are separate namespaces. Latest invalid/non-success/wrong-creator evidence never falls back to an older PASS. `hedgr/verifier-policy` and `hedgr/verifier-legacy` remain separately labelled Actions contexts.

Proposed finite staging mechanism: literal `TRANSITION_MODE = 'legacy'` in the trusted workflow retains the effective comment binder while new Iris policy stays fail-closed. Legacy revocation is monotonic per head: an unedited PASS must be created strictly after every recorded non-success in either raw or legacy context; later successes do not erase revocations. Marker-bearing edits/deletions (current or previous body) and missing edit/delete provenance write failure; edited PASS never counts. Fresh comment/status reads precede output, so unrelated later events cannot restore an older PASS; recovery needs a fresh unedited PASS after revocation. After legacy-head disposition, independently reviewed delivery and fresh shadow evidence, the Founder updates only ruleset main **26932204** (raw integration 15368 → 5653778; add policy/15368) and a governed change of this literal to `'iris'` during a no-merge window. In iris mode the workflow cannot write raw `hedgr/verifier`; OWNER comments only produce separately labelled legacy evidence, never Iris/Tier 1. No setting or mode flip is performed by this PR. Unknown mode aborts. Stage expiry is cutover or rollback; Tier 1 is OFF throughout staging. The exact flip requires the Founder's cutover approval.

**Authorship clarification (Dex, correcting the launch paraphrase):** “service committer web-flow permitted only for verified App-bot-authored commits; owner/web/unsigned rejected”. This implements the settled acceptable bar in MERGE-TIERS-ACT-001 Wes launcher-view receipt SHA-256 `88ab160a05b79cbcb98ca946c051ef557a8513adbf19b77bbe491d0cef1f768a`, not a new policy or sign-off. Commit author.id must be an allowlisted builder bot; committer.id must be **19864447** (GitHub web-flow signing service) or that same bot; verification.verified must be true and reason valid. Human authors, including owner web-UI and owner merge/update-branch authors, unknown bots, unsigned/invalid signatures and different-human committers reject. Bot-looking attribution alone is insufficient. The installation-authenticated Git Data API path supplies no custom author, committer or signature fields. Flag this exact service-committer interpretation for Wes to confirm at sign-off; no sign-off is implied or requested here.

**Admission / remaining risk:** Iris runs `scripts/verifier/admission.mjs` from trusted main inside her controller, never PR code. The trusted adapter fetches the fixed private ticket/comment and complete PR/commit metadata; the deterministic guard checks numeric requester and App mappings, unedited request, exact H/B, 24-hour expiry, one-use nonce/comment, all commits and valid bot-signature provenance. More than 250 commits, partial pages/count mismatch, null/unsigned/owner/unknown-bot authors or unsupported committers and same-principal requests reject. Founder, ops-hedgrops and ops-barry are the eligible requester set; an unknown App mapping fails closed. ops-dex cannot request hedgr-dex work. The requester App cannot be the author App. Allowed builder bot authors are hedgr-dex **347652043** (App 5463521) and live-public-API-confirmed hedgr-vera **351051048**. Vera's App ID remains UNVERIFIED: bot-origin requests involving that unknown mapping fail closed; an independent Founder human request needs no requester App comparison. Unknown builder authors reject. Before starting, the controller atomically reserves returned replay/run state, enforces one active generation and records its native session. Before private receipt/raw publication it repeats admission, re-fetches H/B, checks active run and exact-head E2E. This module grants no signing capability and does not deploy a controller.

An interim verifier-runtime isolation risk is accepted by the Founder; details in a private receipt (MERGE-TIERS-ACT-001 SHA-256 28c61a5380abacf51065140a641b1cec4e11919ba19bdc1a46762499ecc660a2). Dex/stewards never read, list or use Iris credentials. Tier 1 remains deferred under §470 and the existing IDENTITY-001 prerequisites, including a valid code-owner reviewer/enforcement path. App pinning does not replace owner review. A signer/receipt outage does not erase a previously green raw status; hold merges and re-read current request/run/receipt/H/B immediately before head-matched merge.

**Delivery / stops / rollback:** All new commits and PR publication use hedgr-dex's installation-authenticated Git Data API with no custom author, committer or signature; require valid verified bot signatures. No owner-account workflow publication or bot-email push. The Founder-authorised Workflows grant below permits workflow publication within this scope; it does not permit settings mutation or cutover now. Branch-update dry-run and legacy-head disposition remain deferred. PR B is READY/UNARMED; successful full hosted exact-head E2E, independent verifier PASS, Wes's same-head sign-off and separate Founder go precede merge. No self-attestation, verifier request, Wes contact, arming or merge here. A new H/B requires fresh checks/review. Rollback is governed source/workflow revert, RAP refresh/separate rebind and Founder restoration of captured native pins as needed; never remove verifier enforcement for throughput. Existing V/E, research/SME and financial boundaries remain. NO CROSS-LANE IMPACT.

## 473. Technical closeout (`SEC-DEPS-003` Vitest slice and parent, 2026-11-19)

**Endpoint:** Only the independently verified §473 source closeout merge, separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS remain. Those gates close the final Vitest slice and SEC-DEPS-003 parent, and expire §6f.43/all overlap permission. Until then only closeout mechanics remain; implementation and lockfile authority are consumed by #1120. No continuing support or successor follows. Live §6f.43 and the completed brief explicitly made the final critical-zero acceptance and closeout the SEC-DEPS-003 parent endpoint; no remaining slice is named. Predecessors stay closed. This unmerged source, implementation merge or alert resolution alone closes no ticket and grants no effectivity. Medium/Low scope and acceptance remain unchanged and out of scope. No unrelated remediation follows.

**Implementation / acceptance:** [#1120](https://github.com/mhibajene/hedgr-copilot/pull/1120) squash-merged **faf86b4e50dd68ed7b7de9d543670368b2f03c92** at 2026-11-19T08:50:12Z by the Founder, from reviewed head b24fb24d17642e5904f87c0babc1dbab0099f6ca; reviewed/merged trees both dda3f6cd5afd4c6aaf1ea6b1085f0f6d401fcbe1. Signed hedgr-dex[bot] implementation commit, five paths, +223/-583: frontend Vitest/@vitest 4.1.0 and Vite 6.4.6, dependency-only lock and only four approved test repairs. No app runtime/feature/config/override/workflow change, skip or assertion weakening. All 971 other tracked paths/modes preserved. Packages and snapshots each +25/-70 with no common record modified; jsdom 27.4.0 unchanged. Whole lock bd3608c98e458333d1dca8e4467efd6fbef59a9f59be193e4ef2c2d76382675d, including lightningcss-linux-x64-gnu@1.30.1 cpu: [x64], survived pinned frozen install byte-identically.

Pinned Node 24.22.1 / pnpm 9.12.0 frozen install, full uncached validate (60 governance tests; 95 frontend files/1,227 tests; complete typechecks/lint), production build and production audit passed. Full development audit retained findings; it is not alert closure. Full executed exact-head [E2E 44264491084](https://github.com/mhibajene/hedgr-copilot/actions/runs/44264491084), attempt 1: 63 backend + 418 Playwright passed, zero retries/flakes/skips. Required/applicable implementation checks passed; [independent PASS](https://github.com/mhibajene/hedgr-copilot/pull/1120#issuecomment-6973503805) preceded Wes same-head sign-off, then the Founder Option B merge. SEC-DEPS-003 Wes receipt SHA-256 4c0b12da43f207bb4a7f4e7a952610bf35c2430e158869ae5fd3b22bb25b354b. Implementation report/acceptance and preview evidence remain in output/sec-deps-003-vitest/runtime/REPORT.md. Preview was READY at that exact head, with existing platform frozen pnpm 9.15.9 disclosed separately from pinned local/Actions 9.12.0. No Production/release claim.

**Default-branch alert proof:** After the merge, individual authenticated reads of alerts [146](https://github.com/mhibajene/hedgr-copilot/security/dependabot/146), [145](https://github.com/mhibajene/hedgr-copilot/security/dependabot/145), [93](https://github.com/mhibajene/hedgr-copilot/security/dependabot/93), [1](https://github.com/mhibajene/hedgr-copilot/security/dependabot/1) each return state=fixed, fixed_at=2026-11-19T08:50:21Z, updated_at equal to fixed_at and null dismissed_at/dismissed_by/dismissed_reason/auto_dismissed_at. Four fixed, not dismissed; processing is 9 seconds after merge. Independent complete open-critical query returns **0**; full open inventory is 45 (0 critical, 26 high, 18 medium, 1 low). The API exposes neither a fixing SHA nor a separate scan start/completion timestamp; none is attributed. Raw authenticated GETs, observation times, raising metadata and inventory are retained in output/sec-deps-003-vitest/closeout/raw/. This is observed default-branch acceptance, not candidate reasoning, dismissal or a clean-audit substitute. Other findings remain outside this ticket; no additional package or alert disposition occurs here.

**Founder receipts / held work:** The protected S18 two-suffix normalizer remains ticket-specific under receipt acae3bff20afc6c2a83ea901eaa6123a00040088c4289c277d9d69f765f7974c; all historical hashes/pins stayed unchanged. Implementation overlap with held #1109 used the one-off SEC-DEPS-003 receipt 208854b5f416714da63597d6952e7fadd7faaddadc2006a9ceff1858be5b138f; no other exception follows. #1109 must re-sync to post-Vitest main and receive fresh applicable checks/reviews before its own merge; it remains outside this ticket and is untouched. New Dependabot #1122/#1123 were closed unmerged at Founder direction, resolving the closeout occupancy stop, receipt 57774de5d382dc2c4e653cfaea4a8ff2749c144d346ca3d880dfb7a5dac6a8ad. Neither their upgrade nor another ticket is activated by this record.

**Gates / publication:** Every source/rebind PR stays READY/UNARMED with source:agent and HTTP(S) evidence. Publish installation-authenticated signed hedgr-dex[bot] Git Data API commits, no custom author/committer/signature or git push; verify author 347652043, service committer web-flow 19864447 and valid signature. Independent current-head verifier PASS comes first, then Wes same-head sign-off and required checks; only then Dex performs head-matched squash under the receipt-bound Option B go. New head/base invalidates evidence and needs fresh checks/reviews; unsupported updater provenance stops. No self-attestation, verifier request, Wes contact, merge, arming, private-channel comment or settings action by this Steward. Tier 1 remains OFF, §471 legacy staging unchanged, no cutover or signer access.

Before publication/readiness/STOP fetch main and list open PRs; another STATUS/RAP or concurrent manifest/lockfile delivery stops. #1109 remains unmerged under the Founder hold and must re-sync onto post-Vitest main with fresh applicable checks and reviews before its own merge; it is outside this ticket and is not amended here. Dependabot PRs #1122/#1123 were closed unmerged at Founder direction; no general concurrency exception follows. Full pinned Node 24.22.1 / pnpm 9.12.0 frozen install and full uncached validate apply. This fork1-bearing source requires successful full executed hosted exact-head E2E including backend pytest, with counts/attempts/retries recorded; SKIPPED is not executed E2E. A later sole-JSON rebind may use §443 only after independent diff/classifier confirmation, exactly SKIPPED (docs-only, E2E not executed) CI-EFF-001. Retain live ruleset 26932204 and effective main rules: strict validate/15368, E2E smoke (@hedgr/frontend)/15368 and hedgr/verifier/15368; code-owner review OFF, no bypass, linear history, deletion/non-fast-forward prevention and review-thread resolution. No control bypass or settings repair.

**Maintenance:** Source scope is STATUS date/§6f.43/necessary reciprocal coexistence/§7/§7a/§473; append-only byte-verbatim relocation of the completed §472 activation, completed §7a brief, consumed exception and replaced summaries in docs/ops/history/HEDGR_STATUS_RECORDS_400_499.md, HEDGR_STATUS_RECORDS_BRIEFS.md, HEDGR_STATUS_RECORDS_CURRENT_SUMMARIES.md and RELOCATION_INDEX.md; ONLY the plain currentSequencing fixture literal in scripts/rap/tests/fork1-authority.test.mjs; deterministic docs/ops/bridge/repo-authority-projection.json in its own commit. All other numbered records remain verbatim. AGENTS stays byte/mode-identical (≤37,612 B), §7 ≤6,500 B. No app, other test, manifest, lockfile, config, override, generator, runbook, workflow or settings edit. Complete continuing terms remain current. Outside-scope need stops. All newly authored closeout prose uses counts and alert numbers; relocated historical text remains byte-verbatim. Source/RAP and each later rebind remain separate commits/steps, with no claimed effectivity before the serial gates.

**Continuing controls:** Finite coexistence until expiry is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parents, each within its own contract. No permission transfers. Use isolated branches/worktrees; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority; independent stops remain. Missing evidence or scope/control/resource/current-authority or research-priority conflict stops for Founder disposition. One governed implementation-PR revert, occupancy reconciliation and separate §364 rebind where applicable remain rollback.

After this source merges and Dex resumes, author only its separate sole-JSON permanent-main §364 rebind and STOP at that green head. After that merges and Dex resumes again, fetch main, run pinned RAP acceptance and write output/sec-deps-003-vitest/closeout/CLOSEOUT_EFFECTIVE.md only on PASS. Separate rebinds continue under §364/§467; no carried rebind, batching success, Fork 2 activation or next-ticket activation is claimed. RAP generated_at follows the explicitly bound commit's UTC date; derive and disclose it at each step. This branch RAP is not the later permanent-main rebind. Retain SOURCE.md/REBIND.md/raw receipts and STOP at each serial handoff.

STOP at this source's green head with PR/head/check states for Dex. No verifier request, Wes ping, arming, merge or next-ticket activation.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor; E has no nested ticket and G stays deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech remain INCOMPLETE, never PASS; both close before the next research pass, without activating testing here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent/research/participant widening, release or financial capability. NO CROSS-LANE IMPACT.

## 475. Technical closeout (`SEC-DEPS-006`, 2026-11-21)

**Endpoint:** Only the independently verified §475 closeout source merge, separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS remain. Those gates close only SEC-DEPS-006 and expire §6f.44/all overlap permission. Until then only closeout mechanics remain; implementation and lockfile authority are consumed by #1128. No continuing support or successor follows. Actual default-branch fixed-not-dismissed high-zero AND full audit zero critical/high acceptance are met below. Source merge, separate rebind and fetched-main RAP remain mandatory; no closure or exception expiry is claimed by this branch alone.

**Implementation / acceptance:** Implementation #1128 squash-merged 8d752d8090a42962e1a0ffef2b27450996caef92 at 2026-11-20T13:17:14Z by the Founder from independently reviewed 417486ffa8bd36ff8357f55913cd0395f75b2470; both complete trees are 8a7517e4a167c5b43a5b804573bb528aaaf42cec. Only pnpm-lock.yaml changed against then-main, +195/-141; candidate B lock SHA-256 948b44bb32620268004a474ade5f9f55884bef760adb4820b2df17b4729535c4, patch SHA-256 2a45d78599b360615649946f20c417a725b45e9ed564824cc8cec46473772738. No manifest, new override, major, runtime/config/workflow change or test repair. Frozen whole-lock byte identity holds.

Founder acceptance of all five finite §474 allowances is bound to SEC-DEPS-006 receipt SHA-256 e3249c348dfb7796c81d9f00c1e50802a07cf817a96d226dd782dc8d685f2b48. Source #1126 merged ecb3fd87bf294c291142b4bdab315f636f695f8d; separate rebind #1127 merged d640d2ccbe4d82a6ab0cb5e430478987c01c4063. Fetched-main pinned RAP acceptance at d640d2cc completed 2026-11-20T09:50:45.491802+00:00, recorded in output/sec-deps-006/activation/ACTIVATION_EFFECTIVE.md. Those activation gates and the later implementation are fulfilled; their consumed permissions do not resume.

Rollup newly supported platform examples are corrected to the four actually added: android-x64, linux-loong64-musl, linux-ppc64-musl, openbsd-x64. Independent package-key comparison shows 22 → 26 platform variants, no removal. This restatement corrects the examples; complete historical activation/brief text is relocated byte-verbatim and not rewritten. The checksum-bound accepted graph is unchanged.

Pinned frozen install, full uncached validate and build passed for the implementation. Full executed exact-head [E2E 44731642946](https://github.com/mhibajene/hedgr-copilot/actions/runs/44731642946), attempt 1: 63 backend pytest + 418 Playwright passed, zero retries/flakes/skips. Independent exact-head PASS preceded Wes same-head sign-off and the Founder Option B merge. SEC-DEPS-006 Wes receipt SHA-256 86ac79fce02de8468ede05ca67e0cd1787558a90d3d3ddf8f6148036a6304704. Detailed implementation/sync evidence is output/sec-deps-006/runtime/REPORT.md. Exact-head Preview was READY; its existing frozen platform pnpm 9.15.9 remains disclosed separately from pinned local/Actions 9.12.0. No Production/release claim.

**Default-branch alert proof:** Fresh authenticated default-branch reads at 2026-11-20T23:19:56.148869+00:00 independently show open critical 0 and high 0; complete open inventory 16: 0 critical / 0 high / 15 medium / 1 low. All 27 high alerts (67, 73, 74, 75, 76, 77, 78, 79, 82, 83, 84, 101, 102, 103, 104, 112, 113, 114, 115, 117, 118, 126, 127, 138, 139, 140, 141) individually read state=fixed, with fixed_at between 2026-11-20T13:18:08Z and 2026-11-20T13:18:11Z, after the merge; dismissed_at/dismissed_by/dismissed_reason/dismissed_comment/auto_dismissed_at are null. All 26 baseline highs are included; 0 high dismissals since merge. No fixing SHA or separate rescan time is exposed or inferred. This is default-branch acceptance, not an audit-only closure claim. Medium/Low remain out of scope, with no remediation or dismissal authorised. Evidence retains counts, alert numbers, timestamps and dismissal fields only under output/sec-deps-006/closeout/raw/.

**Full audit:** Fresh fetched-main full audit on 24a06efd82b2d1fbe6a43d0339df90325cf0c778, actual Node 24.22.1 / pnpm 9.12.0: 0 critical / 0 high / 11 moderate / 1 low; production: 0 critical / 0 high / 3 moderate / 0 low. Both exit 1 due to lower-severity findings; zero critical/high acceptance holds. Medium/Low findings remain out of scope. Local audit counts and default-branch alert inventory are separate observations. Full audit payloads are not published.

**Gates / publication:** Every source/rebind/closeout PR stays READY/UNARMED, source:agent, with HTTP(S) evidence. Publish installation-authenticated signed hedgr-dex[bot] Git Data API commits, commit requests only message/tree/parents, no custom author/committer/signature or git push; require author 347652043, service committer web-flow 19864447 and verified=true/reason=valid. Ref updates use force=false and expected-head checks. Independent current-head verifier PASS first, then Wes same-head security sign-off and required checks, then Dex alone performs head-matched squash with no sync under the SEC-DEPS-006 Option B go. New head/base voids applicable evidence/sign-off and requires fresh checks/review; unsupported updater provenance stops. Tier 1 OFF, §471 legacy mode unchanged. Expected legacy-path hedgr/verifier-policy FAILURE does not waive a required gate. No self-attestation, verifier request, Wes contact, arming, merge, private-channel comment, settings repair, cutover, signer access or Iris credential read/list/use by this Steward.

Before publication/readiness/STOP fetch main and enumerate open PRs: any other non-draft STATUS/RAP or manifest/lockfile PR stops. #1130 is closed unmerged and #1131 is DRAFT/reference-only after Founder-directed triage following #1121 merge at 24a06efd82b2d1fbe6a43d0339df90325cf0c778; this resolves the earlier occupancy STOP without a concurrency exception. No later dependency patch is activated. #1109 remains held, outside this ticket and untouched; it needs its own current-main sync and fresh applicable checks/reviews before merge. Full pinned Node 24.22.1 / pnpm 9.12.0 frozen install and full uncached validate apply. This fork1-bearing source requires successful full executed hosted exact-head E2E including backend pytest, with counts/attempts/retries disclosed; SKIPPED is not executed E2E. A later sole-JSON rebind may use §443 only after independent diff/classifier confirmation, exactly SKIPPED (docs-only, E2E not executed) CI-EFF-001. Retain active main-only ruleset 26932204 with no bypass, strict validate/15368, E2E smoke (@hedgr/frontend)/15368 and hedgr/verifier/15368, code-owner review OFF, linear history, deletion/non-fast-forward prevention and review-thread resolution. No control or setting change.

**Maintenance:** Source scope is STATUS date/§6f.44/necessary reciprocal coexistence/§7/§7a/§475; append-only byte-verbatim relocation of complete §474, completed §7a, consumed exception and replaced summaries to docs/ops/history/HEDGR_STATUS_RECORDS_400_499.md, HEDGR_STATUS_RECORDS_BRIEFS.md, HEDGR_STATUS_RECORDS_CURRENT_SUMMARIES.md and RELOCATION_INDEX.md; ONLY the plain currentSequencing fixture literal in scripts/rap/tests/fork1-authority.test.mjs; deterministic docs/ops/bridge/repo-authority-projection.json in its own commit after two byte-identical explicit-source generations. Other numbered records remain verbatim. AGENTS byte/mode-identical ≤37,612 B; §7 ≤6,500 B. No app, other test, manifest, lockfile, config, override, generator, runbook, workflow or settings edit. Complete continuing terms remain current; outside-scope need stops. Newly authored closeout prose contains no advisory identifiers/families; historical text is relocated verbatim. Source and branch RAP are separate commits; no later permanent-main rebind is claimed.

**Continuing controls:** Finite coexistence until expiry is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001's remaining closeout (§6f.30) and unchanged V/E parents, each within its own contract. No permission transfers. Use isolated branches/worktrees; no concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority; independent stops remain. Missing/conflicting authority, evidence or resources, competing occupancy/research priority, a new high, needed override/major, test breakage or unreviewed graph change stops to the Founder; no bypass or settings repair. One governed implementation-PR revert, source occupancy reconciliation and separate §364 rebind where applicable remain rollback; old alerts may reopen.

STOP at this green source head. Only after its merge and a distinct Dex resume may the Steward author the separately independently verified sole-JSON permanent-main §364 rebind, then STOP green. Only after that merge and another resume may fresh fetched-main pinned RAP PASS establish effectivity and output/sec-deps-006/closeout/CLOSEOUT_EFFECTIVE.md. The branch RAP is not that later rebind or closure. generated_at follows the explicit source commit UTC date; disclose it. Separate rebinds continue under §364/§467; §464 carry is not executable, no batching-success claim, Fork 2 or next-ticket activation. OPS-AGENTS-TRIM-001 and all other queue items remain unactivated. Retain SOURCE.md, REBIND.md and evidence at each serial handoff.

Parents CLASS-A-VAL-002 and SE-REASON-001 stay open, no exit verdict or active nested successor; E has no nested ticket and G stays deferred. Bounded §437 route/pool and exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation limits and §438 D1 remain. VoiceOver PASS; actual TalkBack/fractional-ZMW speech remain INCOMPLETE, never PASS; both close before the next research pass, without activating testing here. Post-invite fixes stay checksum-only, unactivated and not pre-staged. No parent/research/participant widening, release or financial capability. NO CROSS-LANE IMPACT.

## 477. Technical closeout (`SEC-DEPS-007`, 2026-11-24)

**Endpoint.** Implementation #1136 is delivered and the default-branch alert acceptance is met. The independently verified §477 closeout source merge, separate independently verified sole-JSON permanent-main §364 rebind and fresh fetched-main RAP PASS close SEC-DEPS-007 and expire §6f.45 and its overlap permission. Until those gates pass, only closeout work remains. The implementation and lockfile authority were consumed by #1136. No continuing support or successor follows.

**Implementation.** Implementation #1136 squash-merged to default-branch commit `ced424e6e2020dfa9f5254067a542cfc4e8966a1` at 2026-11-24T08:41:28Z from reviewed head `cbed00cbb0577efdfde95995f288124593f7cbff`. The reviewed and merged trees both equal `a8332e5d995e2893d3e1ddfb7ff98b38a9ff4ee5`. The delivered change is exact `next` 15.5.28 → 15.5.29 in `apps/frontend/package.json` and its lock closure in `pnpm-lock.yaml`. Whole lock SHA-256 `453dec155c88f34bfe4406d2b23d598b11aa936ebb556847db3c88421ae946cf`. The two §476 resolver allowances were ticket-specific. Activation became effective at `fd02174e61843b928e6eb8206d7049dfaeaaf4b5` on 2026-11-23T15:00:32Z after the separate source/rebind/RAP gates.

SEC-DEPS-007 merge approval receipt SHA-256 `a15577f4627909c533055cbf8e900d04e679eda792240c55615ee82864a5e735`. SEC-DEPS-007 same-head security sign-off receipt SHA-256 `d8bc94755dcab214779b77039326f63247da12f3449f4c7bc3dbe727bd10a70d`.

The implementation full audit returned 0 critical, 0 high, 8 moderate and 1 low. Its production audit returned zero at each severity. The implementation [hosted E2E](https://github.com/mhibajene/hedgr-copilot/actions/runs/45203701747) ran 63 backend and 436 Playwright tests on attempt 1 with no retries, flakes, skips or failures.

**Default-branch acceptance.** Independent default-branch reads at 2026-11-24T09:46:43.425099+00:00 confirmed all six carried `next` medium alerts individually fixed, with populated fixed_at at 08:41:48–49Z on 24 Nov 2026 and null dismissal fields. The fixing default-branch revision is `ced424e6e2020dfa9f5254067a542cfc4e8966a1`. The open set in the complete 175-record inventory matches the pre-ticket open set minus those six. Open changed from 15 medium and 1 low to 9 medium and 1 low, with 0 high, 0 critical and no new alert. Remaining alerts are outside this closeout.

**Publication and controls.** Every closeout PR stays READY/UNARMED under Option B. Independent current-head PASS precedes Wes same-head security sign-off and required checks, then Dex head-matched squash with no sync. A new head or base voids applicable evidence. Tier 1 stays OFF and §471 legacy staging remains. The expected legacy-path policy failure waives no required gate. Retain main-only ruleset 26932204, its no-bypass and strict checks, and the existing review and history controls. No self-attestation, verifier request, security contact, arming, merge, settings or credential action by this Steward.

Publish via installation-authenticated signed hedgr-dex[bot] Git Data API commits using message/tree/parents only. Require author 347652043, committer web-flow 19864447 and verified=true/reason=valid. Use force=false for ref updates and check the expected head. Fetch main and enumerate complete open-PR paths before publication, readiness and STOP. Any competing non-draft STATUS/RAP or manifest/lockfile PR stops. This fixture-bearing source requires pinned Node 24.22.1 / pnpm 9.12.0 frozen install and full uncached local validate, plus full executed exact-head hosted E2E with backend pytest. The later sole-JSON rebind may use the §443 docs-only disposition only after independent diff/classifier confirmation.

SEC-DEPS-007 occupancy disposition receipt SHA-256 `8cc0629767cda0d4d93fb73ea5a5996eb146323b26c9106cb0b8654313e554e4`. The `turbo` Dependabot PR is draft and reference-only for a separate future ticket. It supplies no concurrency or dependency authority.

**Preservation.** Source maintenance covers STATUS date/§6f.45/reciprocal coexistence/§7/§7a/§477, append-only history and index preserving the complete §476 and consumed briefing and summaries byte-for-byte, and only the plain currentSequencing fixture literal. The deterministic RAP JSON goes in its own commit after two byte-identical explicit-source generations. AGENTS.md remains byte/mode-identical within 37,612 B. §7 stays within 6,500 B. No app, manifest, lockfile, other test, config, runbook, workflow or generator edit.

The complete §476 activation and former brief are preserved through [the relocation index](history/RELOCATION_INDEX.md).

Until expiry, coexistence is limited to CI-EFF-001 (§6f.31), IDENTITY-001 Steps 0/2 (§6f.32/§6f.33), OPS-GOV-STATUS-RESTRUCTURE-001 closeout (§6f.30) and unchanged V/E parents, each within its own contract. Use isolated worktrees. No concurrent same-file, manifest or lockfile work. Source records serialise on main with research priority. Independent stops apply for conflicting authority, missing evidence, competing occupancy, new alerts, wider graph or test breakage. One governed implementation-PR revert, occupancy reconciliation and separate §364 rebind where applicable remain rollback. Old alerts may reopen.

STOP at the green source head. Separate §364 rebind and fetched-main RAP are later serial stages. The branch projection uses the source commit UTC date. Separate rebinds continue under §364/§467. §464 carry and Fork 2 remain inactive. OPS-AGENTS-TRIM-001 is next in the Founder sequence and remains unactivated, serialised with MERGE-TIERS-ACT-001. Other queue items remain unactivated.

CLASS-A-VAL-002 and SE-REASON-001 remain open with no exit verdict or active nested successor. E has no nested ticket and G stays deferred. Bounded §437 route/pool, exclusive Founder invitation/pause/withdrawal custody, SME hold, §409/navigation and §438 D1 remain. VoiceOver PASS stands. Actual TalkBack and fractional-ZMW speech remain INCOMPLETE and are required before the next research pass. No testing is activated. Post-invite fixes stay checksum-only and unactivated. No widening of research, participant exposure, release or financial capability. NO CROSS-LANE IMPACT.

## 478. Founder activation (`OPS-RAP-BIND-001`, 2026-11-25)

**Decision.** OPS-RAP-BIND-001 activates before OPS-AGENTS-TRIM-001 under finite §6f.46 only after independently verified source merge, one final separate independently verified sole-JSON permanent-main legacy §364 rebind and fresh fetched-main RAP PASS. Scope, conditions and exact allowlists are in §7a. §470 Tier 2, Wes sign-off required for all four stages. Tier 1 stays OFF. ADR 0026, the Bridge capability contract and Phase 0 policy continue to govern.

**Founder own-words scope.**

> Authorised to proceed

OPS-RAP-BIND-001 SHA-256 `88e7de567b04f6eea6161d03f9c4deac37fe1307f1136f32dfe02ceb96dda7b2`. This covers the original two-file schema and validator scope.

> A-lite approved (Option A, ADR 0026 unchanged). In scope: package.json (three script entries), response-envelope.schema.json, scripts/rap/validate/rap-artifact.test.mjs, and rap-provenance-rebind.mjs + test only if needed for legacy compatibility.

OPS-RAP-BIND-001 SHA-256 `292706643c669162c6e4a9671c641e08f6f0c9bae3402f86724a4244a1b6fc07`.

> I wrote the A-lite comment; it should cover the shared RAP tests and fixtures, the `fork1-authority.test.mjs` digest change, and the runbook, Bridge README and verifier-skill doc edits; I accept the risk that a PR can edit its own check.

OPS-RAP-BIND-001 SHA-256 `1b3ee58615320c9f0800009291cb8dded30640742db3f913c231787e76efdcc8`.

> Hi team -  I approve the literal-only currentSequencing edit in fork1-authority.test.mjs for the §478 activation and closeout records, and the fixture decoupling (no hard-coded §7 copy) in the implementation scope.

OPS-RAP-BIND-001 SHA-256 `996b352b5e85850bd51b10723176ec02deb8a0d9536b3935b6139e554d63ea0c`.

**Transition.** The source contains the bounded fork1 literal and a separate deterministic legacy branch RAP. The source Steward stops at green and later records activation effectivity under §363 for Dex's distinct Implementer. The implementation lands code and artifact under the existing governed merge procedure, with a strict fetched-main modern seed receipt. The closeout is the first same-PR RAP record exempt from a standalone rebind, including the one-time exception to §364(A) materiality. Clean detached fresh main, explicit S retrieval through the producing PR, and strict check with PR/S/M/time evidence are mandatory. Stop with effectivity unproven on failure. Only successful closeout effectivity replaces the approved runbook, Bridge README, verifier-skill and §364(A)/§467 cross-references. Expire §6f.46 at that point. Apply the §7a KPI, including its strict < 10% target and separate activation and closeout effectivity measurement starts. NO CROSS-LANE IMPACT.


## 479. Technical closeout (`OPS-RAP-BIND-001`, 2026-11-28)

**Endpoint and effectivity.** Implementation #1143 is delivered. This is the first governed same-PR RAP closeout under §478, including its one-time §364(A) materiality exception; no separate sole-JSON rebind follows. Independent exact-head PASS, Wes same-head sign-off, required checks and separate Founder merge go precede merge. The Founder must accept the closeout-only E2E acceptance change in his own words in the governance review before that go. Only the closeout’s successful fresh detached fetched-main strict proof under §7a condition 11 closes OPS-RAP-BIND-001, expires §6f.46, lifts the pending-effectivity hold and makes the prospective procedure replacements effective. This record permits only its own bounded closeout process after reviewed proof (b); publication does not itself establish effectivity. After its squash, subsequent source, RAP and dependent merges remain held until the applicable receipt. No continuing support or successor is created.

**Implementation and seed.** [#1143](https://github.com/mhibajene/hedgr-copilot/pull/1143) squash `2ba162af2d439588cbf8a7ac750c3455248e9a0a`, signed reviewed head `4dbf3c122f98a73c8ae23dcb407c3cbe2b801e9a`, source `63a53362c775b11c85e19663ef80815d6f2dae79`. Its modern seed receipt is PASS at T=M `2ba162af2d439588cbf8a7ac750c3455248e9a0a`, after explicit H/S transport, source-byte/digest/date proof and separate ancestry/squash reconstruction. OPS-RAP-BIND-001 seed-receipt SHA-256 `6436a0517cf8575102e7263edf30885e526461cea67c80fa42e13507e47720a1`. A standalone byte check alone supplies no lineage or new effectivity.

**Live unchanged proof (b).** [Validate run 45951779400](https://github.com/mhibajene/hedgr-copilot/actions/runs/45951779400), attempt 1, job `140349057835`, is green for N=1150, B=`2ba162af2d439588cbf8a7ac750c3455248e9a0a`, H=`12a0ed50fb22148f088c7c8afba1a0ac55fd3348`, C=`3b10880ee9e5651cf9c0fdc5696f92c4ed58987f`. Its full-depth live Trust check logs `UNCHANGED_FROM_BASE` with that event-matched tuple and no S read or probe. Wes review c7216407444 is retained by OPS-RAP-BIND-001 SHA-256 `39dd9219a50e0ac81f00c404c39954820d46694b64dae6edf0a37311455ce3e7`. It accepts condition 5’s reconstructed S-unreachability for this proof only: no ref-tip inventory was archived at run time. This is no precedent; future proofs must capture all refs with commit IDs before the run. The review is not a current-head sign-off of the closeout. CONTENT_ONLY is not proof (b), acceptance or effectivity.

**Docs-only main-push exclusion.** #1151 squash `1d7336b7b155e8fda03947f3ab494b72d8847734`, parent `2ba162af2d439588cbf8a7ac750c3455248e9a0a`, changes only `docs/ops/bridge/latest-weekly-review.json`, `docs/ops/bridge/review-index.json` and `docs/ops/reviews/weekly/2026-11-27-weekly-review.md`. Every path matches ci.yml’s existing `paths-ignore: ['docs/**', '**/*.md']`. The complete exact-SHA Actions inventory has no CI push run; the separate dormant RAP push run `45994949800` attempt 1 is skipped. PR-only validate/E2E absence on a push is not claimed as a path-filter result. This meets the docs-only push exclusion acceptance; no workflow changed.

**Closeout-only E2E disposition.** OPS-RAP-BIND-001 disposition c7240547432, supplied receipt SHA-256 `e3c8fc38b7301ef5f0c1941b8ab97a65e8a24ff2de013db14d852f75c0f8dc3f`, accepts §443’s docs-only skip for this closeout only, with all six conditions retained: independent confirmation of only the five Record-allowlisted docs paths and `docs_only=true`; exact-head hosted validate logging `STRICT_OPTION_A_VERIFIED` with full N/B/H/C/S; the cited proof (b), bounded condition-5 acceptance and Wes review; runtime identity below; no workflow edit or dummy path; and Founder own-words acceptance before merge go plus Wes exact-head closeout sign-off. E2E SKIPPED (docs-only) under this disposition. The classifier status remains exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`; closeout pytest/Playwright did not run. A test, script, runtime, workflow or other non-docs edit invalidates the disposition and STOPs. This is no precedent for another ticket. Founder own-words acceptance of this closeout-only E2E disposition is recorded by OPS-RAP-BIND-001 SHA-256 `30de866fcd744b2acdaf85515b75e8462613f7ab68d8c595f738f43d5329509d`; this acceptance is distinct from Wes current-head sign-off and separate Founder merge go.

**Unchanged runtime anchor.** Main `79eedf4dd4e32a452a17babd2e03d5d181d0c0eb` (#1150) has the same tree as reviewed runtime head `cf670014aebc23f50ad60dffddd74b7612e6c8c0`. [Runtime E2E run 45996518533](https://github.com/mhibajene/hedgr-copilot/actions/runs/45996518533) records 63 backend and 441 browser tests. Between that main tree and this closeout head there are only the five allowlisted closeout docs; the runtime evidence is retained at its own head and is not represented as a closeout-head E2E run. Any other intervening change requires renewed proof or STOP.

**Forward procedure and receipt.** After successful closeout effectivity, changes to any of the four mandatory sources or the RAP use strict immutable attribution: commit source S first; generate twice identically from that exact full S; commit RAP later in the same PR. Hosted validate pins N/B/H/C, proves S in H/C ancestry and logs strict verification. Unchanged five-file vectors use `UNCHANGED_FROM_BASE` continuity only, without reading S; shallow shared checks use content assertions only. Neither result is CURRENT or effectivity. After each governed record squash M, the operator fetches its producing PR head explicitly, checks exact signed H, S ancestry and approved B/H/C, M’s parent B and first-parent membership through fresh T, equal five-file bytes/modes and reviewed evaluator continuity; recomputes raw four-source SHA-256 values and S-derived UTC date; runs strict `pnpm bridge:rap:check` on clean detached T; and re-reads main. Retain full N/B/H/C/S/M/T, times/operator/tools, approvals/runs, transport/readback, digests and strict output. Stop on drift, missing lineage, unknown anchor or failed strict proof, with effectivity unproven. Pending source/RAP/dependent holds and §7a condition 11’s coordinated rollback remain. The runbook, Bridge README, verifier checklist and §364(A)/§467 cross-references take effect only with that receipt; §364(B), locked §464/§467 evidence, history and all evaluator code remain unchanged. No source is bound to a prior unequal main revision.

**KPI and carried findings.** The activation measurement began 25 Nov 2026 22:54:15 AWST and runs to approximately 9 Dec, target <10% standalone-rebind share on the same first-parent main basis. The window is still running; the target is not claimed met. Steady-state measurement begins separately at this closeout’s successful fetched-main strict proof. Carried High verifier provenance remains until Iris pin cutover; Medium requester allowlist and Founder-accepted Medium unbound evaluator remain. Generic governance-review wording replaces the prior private-thread wording; no private thread address is an authority surface. The PASS run= link issue and prior private-thread phrase were confined to the implementation PR body; neither occurs in this record’s source text and no historical attestation is rewritten.

**Boundaries.** READY/UNARMED; no arming or merge by this Steward. No scripts/rap, test, runtime, workflow, settings, ruleset, credential, branch-deletion or history-relocation change. AGENTS remains byte/mode-identical within 37,612 B and §7 within 6,500 B. OPS-AGENTS-TRIM-001 remains next and unactivated, serialised with MERGE-TIERS-ACT-001; Tier 1 OFF, Fork 2 inactive. V/E parents remain open, no exit verdict or nested successor; G deferred. Bounded §437 route/pool and exclusive Founder custody, SME hold, §409/navigation and §438 D1 remain. Actual TalkBack/fractional-ZMW speech remain INCOMPLETE, never PASS; no testing or participant widening is activated. NO CROSS-LANE IMPACT.


## 480. Inactive governance amendments (`MERGE-TIERS-ACT-001`, 2026-11-29)

**Record only.** §470a records the low-risk documentation lane and §470b records sync-only carry-forward. Both are INACTIVE. The governance/sign-off-practice changes are Tier 3 in Wes’s change classification; this STATUS/RAP/runbook record is mechanically **§470 Tier 2, Wes sign-off required**. No third mechanical merge tier is created. Tier 1 remains OFF. Neither amendment can be used by this record PR.

**Provenance, not merge approval.** Founder own-words direction to draft the low-risk amendment, for activation only after the Iris baseline: MERGE-TIERS-ACT-001 SHA-256 `adfe36c8a15ab09af88ba27ff3264a6542371a14611352ae604f57c79949963a`. Founder own-words approval of the broader eligible set: MERGE-TIERS-ACT-001 SHA-256 `af865ff570944f8aba7f153768be5d8e70e1f59de59afa5e308cdc2e5b3938cf`. Founder proceed direction, Dex chat 29 Nov 2026 18:34 AWST, is retained by MERGE-TIERS-ACT-001 SHA-256 `9179dbe3be3b3fc4a1aaffc7767d9d0d009172ddcaa281c76d3896499aed3e99`. This authorises record preparation/publication through the gates, not merge or either amendment’s activation.

**Reviewed text and conditions.** Posted low-risk draft: MERGE-TIERS-ACT-001 SHA-256 `753c471c5a832de90d5b408ee63ea99118d7522b9e3d0a4bac9e3b6bf28366fc`. Posted sync draft: MERGE-TIERS-ACT-001 SHA-256 `b41f594b9c3a4a052751fe0d6d4e8b25f0dfeaa653be790ab22addb8da12b9e4`. Original Wes conditions: MERGE-TIERS-ACT-001 SHA-256 `d08d2a0b9ea302b6f31121bc988ac319eeefee3598e16c653c9a327e18ae1771`; follow-up accepting the written independent checklist and successor-aware Founder form: MERGE-TIERS-ACT-001 SHA-256 `2fb6c10690d27dbe3b1320acb40e43803c5c3a77b763ed9ca58f7c256d686106`. Wes exact-text conditional acceptance: MERGE-TIERS-ACT-001 SHA-256 `145bc1f8170370f2291189c9c6d71a0733ec2df81dfc7328d40fc2ae0cee44b7`. The sub-clauses apply all conditions: participant-release/research-activation/live-route/authorised-pool content exclusions; the Founder-approved broader path set and root README fail-closed rule; Wes-assessed contemporaneous five-head Iris baseline and later Founder own-words activation; expanded evaluator/workspace/manifest/config/backend-route coverage; and one sync successor with no rolling chain or clock reset. Design acceptance is not current-head sign-off.

**Publication and record gates.** Publication waits for independent confirmation of §479 / §7a condition 11 closeout effectivity, with RESULT: PASS; a steward EFFECTIVE label alone is insufficient. Re-read fetched main and all open-PR paths; another non-draft STATUS/RAP or manifest/lockfile PR stops publication. Build and run full pinned Node 24.22.1 / pnpm 9.12.0 frozen-install, uncached local validate first. Commit governing source S, generate the RAP twice byte-identically from full S, then commit that RAP later in this same PR. Require hosted validate `STRICT_OPTION_A_VERIFIED` with full N/B/H/C/S. For this docs-only record, use §443 only after independent actual-diff and on-main classifier confirmation, exactly `SKIPPED (docs-only, E2E not executed) CI-EFF-001`, never executed/passed E2E. §479’s closeout-only E2E disposition is not extended to this record; any separately applicable executed-E2E requirement remains binding and stops publication if unresolved. No dummy path or workflow change is permitted.

Publish READY/UNARMED, source:agent, area:docs, risk:low, label `tier:2 wes-signoff`. Preserve signed installation-authenticated hedgr-dex Git Data API authorship, effective ruleset 26932204 and all required contexts/native pins. No merge or arming by this Steward. Independent current-head PASS, Wes exact record-head sign-off and separate Founder merge go precede any separately authorised head-matched merge. A head/base change requires fresh applicable evidence; this record cannot use its own exemptions. After squash, the §479 / §7a condition 11 fetched-main strict receipt establishes record effectivity and lifts its pending source/RAP/dependent holds; no standalone rebind follows. Record effectivity alone activates neither amendment.

**Activation, boundaries and rollback.** §470a requires the effective record, Wes’s agreement-log assessment and a later Founder own-words GitHub activation decision. §470b requires Wes signing the exact record-PR head and the Founder expressly bringing that rule into force; until then every sync needs fresh Wes sign-off. Neither condition is supplied by this record’s preparation/publication. The narrow prospective §469/§471 exception is confined to §470b’s original Wes sign-off, never an old verifier PASS. Runbook PR Posture points to these canonical sub-clauses. No checker is implemented; any future scripts/ci checker needs its own Tier 1 control-change PR. Immediate suspension restores the full cycle; durable rollback is one governed source revert with compatible RAP regeneration and fetched-main proof.

§7/§7a, ticket occupancy, OPS-AGENTS-TRIM-001 sequencing, AGENTS, verifier/requester identities, Iris shadow-only status and PR B cutover remain unchanged. No settings, workflows, scripts, tests, manifests, locks, app/runtime, history or other authority file changes. V/E parents remain open, G deferred, bounded research route/pool and Founder custody, SME hold, §409/navigation and §438 D1 remain. TalkBack/fractional-ZMW actual speech remain INCOMPLETE, never PASS. No participant widening, testing activation or financial capability follows. NO CROSS-LANE IMPACT.


## 481. Founder activation (`PLAN-INTENT-001`, 2026-12-01)

**Decision.** PLAN-INTENT-001 activates as the sole nested Lane V ticket under open `CLASS-A-VAL-002`, with VIS-SCALE-001 named inside it. It is delivered only by the existing PR #1109, after this source merge and its fetched-main strict RAP receipt under §479 A-lite. It takes no §6f exception slot, following the nested Lane V precedents §365, §398, §400, §406 and §429. This record also closes JOURNEY-REVIEW-001 as delivered. Scope, allowlist, approved copy and gates are in §7a. §470 Tier 2, Wes sign-off required. Tier 1 stays OFF.

**Founder own-words approval.**

> I approve the adopted #1109 activation brief (PLAN-INTENT-001), sha256 c9927cacac461d0ed6d498e8826fb7e99dae9ee974be781572bbb75affd2fd04.

PLAN-INTENT-001 adopted brief SHA-256 `c9927cacac461d0ed6d498e8826fb7e99dae9ee974be781572bbb75affd2fd04`, approved 2026-12-01 11:59 AWST.

> Lift the #1109 hold and merge it first, then OPS-AGENTS-TRIM-001, then the three ARCH-GUARD-001 PRs

Given 2026-12-01 10:40 AWST and confirmed 10:42 AWST. This lifts the Founder merge hold on #1109 noted in §473 and sets the order: #1109, then OPS-AGENTS-TRIM-001, then ARCH-GUARD-001.

> F-1: fix the copy first, then merge
> F-2: drop regular costs and fold Goals into Reserve before merge, using Sue's wording
> F-3: yes, a separate docs-only PR 0
> F-4: #1109 closeout goes in records PR C
> F-5: PLAN-INTENT-001, with VIS-SCALE-001 named inside
> F-8: record JOURNEY-REVIEW-001 as delivered and close it

Given 2026-12-01 11:45 AWST. "PR 0" is this activation source; "records PR C" is the later records PR that carries the PLAN-INTENT-001 closeout.

> I approve Sue's #1109 two-reason wording as proposed, keeping the label Reserve.

Given 2026-12-01 11:52 AWST. The approved strings are listed in §7a.

**Scope.** The own-simulation purpose read and Home hierarchy; one fixed chart scale per own-simulation journey that never shrinks until confirmed Restart; and the copy fix, which removes Regular costs and Goals and leaves two Reserve reasons plus Skip. Only the 23 `apps/frontend/` paths listed in §7a may change. The purchase-currency read and its §343 decision, a read-first Home order, Goals as a user-set target, Sarah's example, amounts, ledger, FX, live rate, new routes and all other paths stay out.

**Protected tests.** #1109's S18 and SC14 additions are ticket-specific to PLAN-INTENT-001, in the same way the §473 normalizer is specific to SEC-DEPS-003. Its new files are pinned by their own digests and its exact page edits are reversed fail-closed. No historical S18 hash, `PROTECTED_BLOBS` entry or earlier SC14 baseline may change. The copy fix changes only #1109's own assertions and pins, and needs a separately recorded Founder test amendment before those commits. Wes assesses every re-derived pin.

**JOURNEY-REVIEW-001.** Delivered on main by #1121 (`24a06efd82b2d1fbe6a43d0339df90325cf0c778`), #1137 (`19425ccdb8f30e00f736dd29e8dbca1ecda7f58c`) and #1150 (`79eedf4dd4e32a452a17babd2e03d5d181d0c0eb`), and closed by this record. Its five remaining items are tracked in one separate follow-up ticket. Nothing is carried into PLAN-INTENT-001 and no successor is activated here.

**Gates.** #1109 re-syncs onto current main as its own author, with no owner-account update. Every historical pin is re-verified on the new head or the work stops. The copy fix lands RED-first. Then: READY; pinned frozen install and full validate; full executed hosted exact-head E2E with counts and zero retries, flakes or skips; preview READY; independent exact-head verifier PASS; Wes same-head sign-off on the Founder's yes. §470b does not carry sign-off forward for these heads because they are not sync-only, so each new head needs fresh Wes sign-off. A separate Founder merge go and a head-matched squash follow. The closeout is a later records PR.

**Effect and limits.** OPS-AGENTS-TRIM-001 follows the #1109 merge. V/E parents stay open with no exit verdict; E has no nested ticket and G stays deferred. The bounded research route and pool, Founder custody, SME hold, §409/navigation limits and §438 D1 remain. TalkBack/fractional-ZMW actual speech remain INCOMPLETE, never PASS. No participant widening, testing activation or financial capability follows. Rollback is one governed revert of the #1109 squash, with occupancy reconciled in the next records PR. NO CROSS-LANE IMPACT.


## 485. Founder activation and ADR 0028 acceptance (`ARCH-GUARD-001`, 2026-12-04)

**Decision.** Activate only ARCH-GUARD-001 under finite non-lane §6f.49 after the TRIM endpoint in §486 and on independently verified PR A merge followed by fresh detached fetched-main strict RAP proof. Adopted brief SHA-256 `9e4c3744eff1ac307cd5a5bbc7890f7b934e30fa61a7326be9754b7ab2d7a640`. PR A records ADR 0028 / Internal D-153, the documentation-only `EngineState.yieldCapPct` flag for a later Founder decision, the §437 named route/pool clarification and the executable §7a brief. The field, behaviour and pins stay intact. PR B implements only G1/G2 under §7a after §363 handoff, and PR C records governed closure. Tier 1 stays OFF. NO CROSS-LANE IMPACT.

**Founder adoption.** 2026-11-30 14:06:50 UTC, ARCH-GUARD-001 receipt SHA-256 `3ff52c943efc14f90e44025c8428615885d00f153e1ce1c9ef75c3f0a036a257`:

> I approve ARCH-GUARD-001 as adopted, sha256 9e4c3744…a640. Happy to fold PR C into the next records PR

The fold requires a records PR already due and compatible with this sequence. The full adopted digest above binds the abbreviated citation.

**Founder assignment.** 2026-12-04 03:00:11 UTC, ARCH-GUARD-001 receipt SHA-256 `7f5b4168fa1efc93adeecf5d7d594b805e30f78807a661295c3cf9cc8e7d7445`:

> I assign ARCH-GUARD-001 PRs A, B and C to Dex, authored through the signed hedgr-dex identity. Barry completes the TRIM post-merge receipt only; the ARCH-GUARD-001 steward verifies it independently before taking §6f.49. Adopted brief SHA-256 9e4c3744…a640 stands. ADR 0028 acceptance, gap handling and each PR's go remain separate decisions.

**ADR acceptance and export.** 2026-12-04 09:09:28 UTC, ARCH-GUARD-001 receipt SHA-256 `9aeeed60a09b8a65884310511d9ed9296214130951dc969bb8688294e71562fa`:

> I accept ADR 0028 "Read independence and ledger primacy" as drafted (SHA-256 6b1c803e5dd00183bdf8d1d9dbfe97bef152313ad067a09d7672c1d42c99131c, header fields completed at publication) and confirm it may be published in the public repo with PR A.

Accepted ADR 0028 SHA-256 `b1cb386985217887c48c51963ee91ab509dcabea0594b0dd301ea4e62c3888b3`. The draft differs only in the completed header fields. Provenance requirements apply to new or version-bumped reads. Engine-owned schema versioning, ledger primacy and currency-tagged amounts govern new shared types. N-currency direction authorises no ledger build.

**Founder gap dispositions.** Separate decisions in the same 2026-12-04 09:09:28 UTC ARCH-GUARD-001 receipt SHA-256 `9aeeed60a09b8a65884310511d9ed9296214130951dc969bb8688294e71562fa`:

> Gap 1: approve the split assertion in PR B (equality and stable engineVersion for Daniel/Sarah; RangeError with no output for Sarah currency-match; no engine or pin change). Gap 2: defer beside the Dashboard provider-output candidate.

Gap 1 is a PR B preservation assertion within its existing test allowlist. Gap 2 covers purpose-shaped reads outside the G1 Engine boundary. PR A implements neither.

**Founder confirmation of placement and final ADR bytes.** 2026-12-04 10:48:53 UTC, ARCH-GUARD-001 receipt SHA-256 `f4dfc6a586389c8dcb0f9edc1461cdcc01fe0eba97fe6ea94afcf30d27c49d74`:

> The TRIM closeout and the AGENTS §5 history relocation ride in ARCH-GUARD-001 PR A (§485 activation, §486 closeout); #1158 stays closed. I accept final ADR 0028 SHA-256 b1cb386985217887c48c51963ee91ab509dcabea0594b0dd301ea4e62c3888b3 (header-only completion of 6b1c803e…131c).

### Prospective Founder supersession of the §483 re-sync direction

Record the 2026-12-03 08:48:40 UTC Founder decision, SEC-DEPS-009 receipt SHA-256 `fefef0a5e3006f096dc9661df3d05a802378cd96a2e810b6fdb0f0a5b1bb5f5b`, placed here by the 2026-12-04 03:12:07 UTC ARCH-GUARD-001 Founder direction, receipt SHA-256 `4767ef202c44aa13d6962fe599e586ed01d2825f16a984fb42c31156a101ce3f`. Quoted decision excerpts:

> I approve source-first replacement under SEC-DEPS-009.
>
> #1138 is not re-synced; it is closed once the SEC-DEPS-009 PR is READY.
>
> withdrawn. It will not be re-synced. Its four publication rules can come back later as a new ticket if still wanted.

Hedgr-copilot #1117 was withdrawn and remains closed unmerged. Hedgr-copilot #1138 stays draft pending READY of the SEC-DEPS-009 replacement under its own source-first governance. This prospectively supersedes §483’s re-sync direction for those two PRs. §483 remains verbatim. This record grants no SEC-DEPS-009 build, manifest or lockfile authority and does not close hedgr-copilot #1138.

**PR A scope and gates.** Only `docs/decisions/0028-read-independence-and-ledger-primacy.md`, `docs/decisions/SPRINT-2-ADR-INDEX.md`, `docs/ops/HEDGR_STATUS.md`, `docs/ops/history/HEDGR_STATUS_RECORDS_400_499.md`, `docs/ops/history/HEDGR_STATUS_RECORDS_BRIEFS.md`, `docs/ops/history/HEDGR_STATUS_RECORDS_CURRENT_SUMMARIES.md`, `docs/ops/history/RELOCATION_INDEX.md` and `docs/ops/bridge/repo-authority-projection.json`. The history paths implement the separately directed §484 fold and AGENTS §5 relocation. AGENTS stays byte- and mode-identical; §7 stays within 6,500 B. Require stale-RAP RED on committed source S, two identical explicit-S generations, a later RAP-only commit, frozen pinned local gates, hosted strict Option A, and independent docs-only classification under CI-EFF-001. Each slice is §470 Tier 2, Wes sign-off required. PR A is published DRAFT/UNARMED for exact-head review. Under the ARCH-GUARD-001 conditional design receipt SHA-256 `6eafedd4a60e0adde8281125c7da50db5e6da668a7dd64d46d62d9d0ee6e6131`, the counted verifier re-checks `STANDALONE_BYTES_VERIFIED` at PR A’s exact head. Require independent current-head PASS, Wes same-head sign-off after the Founder’s yes in Wes’s chat, separate Founder merge go and head-matched squash. Source records serialise with research priority. Stop for another non-draft STATUS/RAP PR, overlapping paths, pin or gate drift, or failed/flaky hosted evidence. Governed revert with compatible RAP restoration and fresh fetched-main proof. Retain §437 named route/pool limits, exclusive Founder custody, SME hold, §409/navigation and §438 D1. NO CROSS-LANE IMPACT.

## 486. Folded TRIM technical closeout (`OPS-AGENTS-TRIM-001`, 2026-12-04)

**Placement and endpoint.** §484 directs the TRIM closeout to fold into the ARCH-GUARD-001 records PR. Hedgr-copilot #1158 was closed unmerged. #1157 squashed at 2026-12-04 02:02:59 UTC. Under C5–C7, §6f.48 expired on the fresh detached fetched-main `STANDALONE_BYTES_VERIFIED` receipt plus the counted independent exact-head PASS for #1157. The exception covered only that PR between squash and proof. The §7 row records the endpoint. No continuing TRIM implementation, support or successor follows.

**Receipt and lineage.** OPS-AGENTS-TRIM-001 independent receipt SHA-256 `4e00063ebed9f67ca079f2130a9b43e000f6ea0d187f6fd1c3a00d7bc6f47b86`. N=1157, B=`d41d8f20af2c89647b8fbb1b5b05b9304b1d3dfe`, H=`389adb5e99b287364fb11981c91197435e04799b`, C=`2b4f5cde632cc2e6a626f8be9197f15c3bdafefd`, S=`67241c1decf1efc99ad4c1532e6fe7a5fcaf338e`, M=T=`9e964f0be54e2d3c402a342dcefc24ba6de9d2b3`. The strict main check was re-run at T with Node 24.22.1 and direct pnpm 9.12.0. GitHub verified H’s signature (`verified=true`, `reason=valid`). C has ordered parents B/H, S is in H and C ancestry, and M is T’s tip with sole parent B. H, C and M have identical complete trees (`3e00f11a0b7423fd91264c103c81ee6254733ae1`). The four RAP source blobs and modes agree at S/H/C/M/T, and the five-file and evaluator vector at H/C/M/T agrees. The RAP is 8,307 B, SHA-256 `b737d3226d6295578183166ec44dbe0015c5c4a816331e10dd9624ab51698b86`, derived from S with `generated_at` `2026-12-03T00:00:00.000Z`. The local `MAIN_HISTORY_UNVERIFIED` advisory reported matching content after squash. The separate lineage proof establishes continuity. The counted independent [exact-head PASS](https://github.com/mhibajene/hedgr-copilot/pull/1157#issuecomment-7377902253) and [executed exact-head E2E](https://github.com/mhibajene/hedgr-copilot/actions/runs/47101125445) bind H. Wes's same-head sign-off, OPS-AGENTS-TRIM-001 receipt SHA-256 `34f77b595074816e81e4b9149b864eaa0edbd4892c9de5d15f919a7ba2d0c33f`, carries C5–C7. The [main run](https://github.com/mhibajene/hedgr-copilot/actions/runs/47248543105) binds M.

**Founder card selection (4 Dec 2026, 10:59 AM AWST).** The quoted option text is the card selection recorded in the body of hedgr-copilot #1158. SHA-256 of the UTF-8 option text `b639ac146d8d0c25f109ddf4a024253c447d0cdc33109a9a1633b044cf1153ee`:

> Founder disposition: accept C as structurally equivalent to the merged tree, have the Steward record H's GitHub-verified signature and the C disposition in §486, and expire §6f.48

**Iris exclusion.** The Founder confirmed option 2 for H only, OPS-AGENTS-TRIM-001 receipt SHA-256 `3450871e636df91d75998b01d4a8af0598983eeb37cd90f1dfdc7835f2260715`. Iris was not run because the PR author was not an allowlisted builder bot and the commit authors were outside the §471 builder allowlist. The counted `hedgr/verifier` gate remained required. Iris remained shadow. This sets no precedent and changes no builder allowlist, requester set or Iris admission.

**Fresh PR A base re-check.** Fetched detached main T=`886e84fb7759a971a2fe8b90456221b6fc21f364` is the immediate review-only child of the #1157 squash M=`9e964f0be54e2d3c402a342dcefc24ba6de9d2b3`. All four RAP inputs and the RAP match at M and this T by raw bytes and mode. `pnpm bridge:rap:check` returned `STANDALONE_BYTES_VERIFIED` for the same TRIM S with `MAIN_HISTORY_UNVERIFIED`, matching content and no authority effect. OPS-AGENTS-TRIM-001 builder re-check receipt SHA-256 `b6bd2f698038aa1b0bd9dfb116fcfe00e0fae2cf2d36804de292198d34c03d12`. The counted verifier’s PR A exact-head re-check remains a separate gate.

**Measured bytes at receipt and PR A base.** At M and the current PR A base T, AGENTS.md is 34,541 B, §7 is 6,414 B and §439 common startup is 96,922 B. The remaining AGENTS §19 pin is 337 B, SHA-256 `7bb16ceac3021ea1966cf8094362ebde01496c12e8c28e3e182be476391d2dac`.

**History and continuing controls.** Under AGENTS §5, history retains §484, the complete former §7a brief and the retired TRIM §7 row verbatim, each with an index entry. Current §6f.48 and §7 carry expiry and its boundaries, with the standing governance and admission controls still operative. NO CROSS-LANE IMPACT.

## 487. Technical closeout (`ARCH-GUARD-001`, 2026-12-06)

**Placement.** The Founder kept #1161 at its verified head and placed the PLAN-INTENT-001, VIS-SCALE-001 and SEC-DEPS-008 closeouts, their §7 reconciliation and the 2026-12-04 weekly review correction in PR C. ARCH-GUARD-001 Founder placement receipt SHA-256 `6b53f649b1a1f5e2eb4a46c342f28dabf14961d1cff4d247700741de35fd5067`. ARCH-GUARD-001 Founder PR C build go, 6 Dec 2026 20:41 AWST, receipt SHA-256 `b19c824e89fe8c3516548497d07420c6894863a0dc61035d017afefeac20f186`.

**Founder §7 clarification.** ARCH-GUARD-001 receipt SHA-256 `c0f9b8effe4bbb9255810850d3b1de1fbfadcaf0758924b46106e0cfbd5637e7`, 6 Dec 2026 13:23:35 UTC:

> For PR C §7: remove the SEC-DEPS-008 row; remove only the PLAN-INTENT-001 reference from the shared CLASS-A-VAL-002 / SE-REASON-001 row and the sequencing paragraph, leaving both parents open; VIS-SCALE-001 has no §7 entry, so record its closure only.

**PR A.** #1160 squashed at `d6a78f739ae5a2d1514b8b67e3d06b560da3b418`, sole parent `886e84fb7759a971a2fe8b90456221b6fc21f364`. The squash and reviewed head `0092aeff1dafb9f039ea67052e96e337f8bd657c` share tree `9beec7502ba3a5ab606d10add4728a0732ac221c`. PR A recorded §485 activation, §486 TRIM closeout and ADR 0028. ARCH-GUARD-001 Founder PR A placement and final ADR receipt SHA-256 `f4dfc6a586389c8dcb0f9edc1461cdcc01fe0eba97fe6ea94afcf30d27c49d74`. ARCH-GUARD-001 PR A draft publication receipt SHA-256 `bd42808219186c6783cb89c844604e81150b28c1a6813220424d59c2be40887b`. ARCH-GUARD-001 independent review receipt SHA-256 `687e1bc0ab0f4c97281f5df2145243469d5cdf3a3f1b0e58b15faf901bece6ff`. ARCH-GUARD-001 Wes same-head sign-off receipt SHA-256 `90c614291ecc8279692f4d2228461e84f13a06878d39f39f62f66f8c7533f62f`. ARCH-GUARD-001 separate Founder merge go receipt SHA-256 `ac1b0f96990877ae60724a6237f7d5ae4db38675da702bf203ec8dd865c69e4c`.

**PR A waiver and effectivity.** The counted independent PASS on #1160 cited validate run 47320814514 in `run=` because Dex's verifier brief named the wrong run. The required exact-head E2E run was [47320814517](https://github.com/mhibajene/hedgr-copilot/actions/runs/47320814517), success with `SKIPPED (docs-only, E2E not executed) CI-EFF-001`. The first effectivity receipt correctly returned FAIL despite passing strict RAP and squash lineage. The Founder waived the citation defect for reviewed head `0092aeff1dafb9f039ea67052e96e337f8bd657c` only, with no precedent or runbook change. Wes required the corrected run in the reissued receipt and this closeout. ARCH-GUARD-001 Founder waiver SHA-256 `2ab1952f65f3bd39a75f6dee4dd07b36d0f08c11a404d190e0fce7c9c7455791`, Wes waiver assessment SHA-256 `391c655ae3b455cae6c3adbf17161792d69b5c7d1f894764bb80e199ca733ae7`, first effectivity receipt SHA-256 `bae44dd3e93b247e923082743d0d1b986de76832baafb86e4f2fcdab23a66405`, reissued effectivity receipt SHA-256 `08e7f3b647b4933827a41aa973630ca4df140ee768da5a61a422139b805eac3c`. The reissued PASS established §6f.49 effectivity at 09:39:04 AWST on 5 Dec 2026.

**PR B.** #1161 delivered G1, G2 and the approved gap 1 preservation assertions and squashed at `2cc180f9c113fd8dca7d728711199b8fb8c0455e`, sole parent `d6a78f739ae5a2d1514b8b67e3d06b560da3b418`. The squash and reviewed head `6a26ea09cd1e387071a9434711aba8a816da80b7` share tree `76efa73f6dd19d654fe2c4255405a07d72cc0496`. ARCH-GUARD-001 Founder chat build go SHA-256 `2bd2223a6c0f8f022d1e552a3b396240f3a168d7af91f5dab458a956b641cd52`, Founder signed-build approval SHA-256 `02fd8f244b20a3e3f46a8cc0284a7bbc36a79f279ac3897e4be0ab5ededdb190` and Founder correction go SHA-256 `19a0b75a6abb77822935726d1ffbab11abf9d47a94281f38d34f731320ec1050`. ARCH-GUARD-001 build and publication receipt SHA-256 `a056c348b81153a53bb68adec0827067a1159c48d9b6331eaa24fdd8e0b4e9c3`.

**PR B verification rounds.** Round 1 returned FAIL at `8eb641c14ef73b303bc587e8851d4fa849dde78d`. An inline ESLint directive suppressed the import restriction even though the AST scanner rejected the import. The requested standalone Bridge snapshots workflow was path-filtered. Round 2 added the scoped no-inline configuration and directive checks. The round-2 brief removed the standalone workflow requirement and retained local snapshot and Bridge/RAP checks. Round 2 returned independent PASS at `6a26ea09cd1e387071a9434711aba8a816da80b7`. Its [hosted E2E](https://github.com/mhibajene/hedgr-copilot/actions/runs/47615649355) executed 63 backend and 472 Playwright tests. ARCH-GUARD-001 round 1 verifier receipt SHA-256 `d7a461a529b0a55408f19f921a4629cd471c8a742f63a0befe89cc2ccdb31481`, round 2 verifier receipt SHA-256 `0ee86496199401323e34e53087a7a34a59fe856a016867c3fc60507294242126`, Wes same-head sign-off receipt SHA-256 `9fa994ace686412641dbd5b57000e8161a59c0f88e6cbaf2a9a1dae4806ec7ac`, separate Founder merge go receipt SHA-256 `b66a3dd5ec3eea98f011280f79f5d31cd825588abe5f0f94446e21ab1798a087`.

**PR B effectivity and gap 2.** Fresh detached main at the squash returned `STANDALONE_BYTES_VERIFIED`, with matching source bytes and independently checked squash parent and tree. [Main CI](https://github.com/mhibajene/hedgr-copilot/actions/runs/47650041314) completed green. ARCH-GUARD-001 PR B effectivity receipt SHA-256 `a0c916b42a3cf5dcb65101926a9450cded7178c656c1be02be7a2a1936098284`. Gap 2, purpose-shaped reads outside the Engine, remains a deferred candidate alongside the deferred Dashboard output candidate. G1 covers the Engine import boundary. Gap 2 has separate scope and would require its own activation.

**Endpoint.** The PR B merge consumed implementation permission. Following verified PR C merge under §479, close ARCH-GUARD-001 and expire §6f.49 only on PR C's own fresh detached fetched-main strict RAP receipt. Tier 2, independent exact-head PASS, Wes same-head sign-off and separate Founder merge go apply. No successor follows. §485 retains the accepted ADR and prospective SEC-DEPS-009 direction. CLASS-A-VAL-002 and SE-REASON-001 remain open with no exit verdict. Lane G remains deferred. The §437 named route and pool, exclusive Founder custody, SME hold, §409/navigation limits and §438 D1 remain in force. NO CROSS-LANE IMPACT.

## 488. Technical closeout (`PLAN-INTENT-001`, 2026-12-06)

**Founder disposition.** The Founder chose to fold both PLAN-INTENT-001 and VIS-SCALE-001 closeouts into the next records PR. PLAN-INTENT-001 receipt SHA-256 `610938b3d660b8d4c1164e7e5dec906f2407b0b6a99fc1d529f8ff9b9ae517e8`. §487 records placement and the exact §7 reconciliation.

**Delivery and endpoint.** #1109 delivered the purpose read and the approved two-reason copy under §481 and the §482 amendment. Reviewed head `ec2bc17df21b6bf9399c131d96d705b752fb0dad` passed independent exact-head review and [executed hosted E2E](https://github.com/mhibajene/hedgr-copilot/actions/runs/47023309348) before squash `d41d8f20af2c89647b8fbb1b5b05b9304b1d3dfe`. Close this nested ticket on the governed records merge and its fresh detached fetched-main strict RAP receipt. Both parents stay open. There is no successor activation or change to participant and research controls. NO CROSS-LANE IMPACT.

## 489. Technical closeout (`VIS-SCALE-001`, 2026-12-06)

**Founder disposition.** The Founder chose to fold both VIS-SCALE-001 and PLAN-INTENT-001 closeouts into the next records PR. VIS-SCALE-001 receipt SHA-256 `610938b3d660b8d4c1164e7e5dec906f2407b0b6a99fc1d529f8ff9b9ae517e8`. §487 records placement. VIS-SCALE-001 has no §7 entry.

**Delivery and endpoint.** Delivered within #1109 under §481 on the same independently verified head and squash recorded in §488. The own-simulation chart retains one scale over the journey until confirmed Restart. Close VIS-SCALE-001 on the governed records merge and its fresh detached fetched-main strict RAP receipt. Both parents stay open and there is no successor activation. NO CROSS-LANE IMPACT.

## 490. Technical closeout (`SEC-DEPS-008`, 2026-12-06)

**Founder disposition.** The Founder chose to wait for the folded closeout record. SEC-DEPS-008 receipt SHA-256 `d4e795f8da206e8967efffa0ae4d100f484ce996521ecf276bfc17482205b921`. §487 records placement and the §7 row removal.

**Delivery and endpoint.** #1156 squashed at `cc84090170c22cc23b1893b3dd60caaab1c07249` from independently verified head `4e728ae721ff6a21e40a737a235630e2c341737b`, after three FAIL verdicts on `dfea977791288a87ad6cb5a0705eb168c0d5629e`. Its [hosted E2E](https://github.com/mhibajene/hedgr-copilot/actions/runs/46834489921) executed 63 backend and 441 Playwright tests. The fresh detached fetched-main strict receipt and completed fixed-not-dismissed alert inventory made §483 effective and expired §6f.47 at 17:03:02 AWST on 2 Dec 2026. SEC-DEPS-008 effectivity receipt SHA-256 `454f276788d65eb2b5d82a43e30ffc2a864faaed0f5e878e5c66587dc42c551c`. Record closure in this governed records PR, with effectivity on its own fresh detached fetched-main strict RAP receipt. The §485 prospective direction for SEC-DEPS-009 continues. No lockfile authority, continuing support or successor follows from this closeout. NO CROSS-LANE IMPACT.

## 491. Founder activation record (`SEC-DEPS-009`, 2026-12-07)

**Decision.** The Founder authorises a source-first SEC-DEPS-009 replacement with the exact two-path fix and seven-for-seven graph in §7a. Dex builds the separate activation records PR and later fix as signed hedgr-dex[bot]. Scope SHA-256 `fefef0a5e3006f096dc9661df3d05a802378cd96a2e810b6fdb0f0a5b1bb5f5b`; Founder go receipt SHA-256 `a437dfdfbee36916431edd8a994ee85467796c80314406d21c6dd777613bbada`; allocation and closure decision receipt SHA-256 `7d31477280a6302524d43d0187b478f8dd081f5c019f6fa30255def9b6c72c9e`. Wes pre-activation ruling SHA-256 `53238578841c53ba58555012a519c46f817d3eb3228c253d38dcebe11a2ebf6f`. Candidate recheck SHA-256 `c50290194f37ffa3e8c22d35ffb17c3f22102b38326bca182a9390d9e123a5ed`. Tier 2 under §470; Tier 1 remains OFF.

**Endpoints and supersession.** OPS-AGENTS-TRIM-001 and §6f.48 ended under §486. ARCH-GUARD-001 closed and §6f.49 expired under §487 at `26b9ef55`; ARCH-GUARD-001 effectivity receipt SHA-256 `e0ed8caf2bf24cab761b7c47bad80031e5bd3cc5e5c5fa08b8b87280f5a0d061`. SEC-DEPS-008 is effective and §6f.47 expired at `cc840901` under §490, reconciling §483's pending-effectivity wording. SEC-DEPS-008 receipt SHA-256 `454f276788d65eb2b5d82a43e30ffc2a864faaed0f5e878e5c66587dc42c551c`. The Founder's SEC-DEPS-009 decision supersedes §483's re-sync direction for #1117 and #1138 and §485's READY timing for #1138. #1117 was withdrawn and closed. Dependabot #1138 was closed unmerged on 7 Dec 2026 per Founder decision, without a re-sync. §483's separate #1109 disposition stands.

**Records PR and activation gate.** Only `docs/ops/HEDGR_STATUS.md` and `docs/ops/bridge/repo-authority-projection.json` may change. Commit STATUS alone as S, demonstrate stale-RAP RED on S, generate twice byte-identically from explicit S, and commit the RAP alone afterward. Require strict local bytes and hosted A-lite validation, the applicable exact-head hosted E2E disposition, independent current-head PASS, Wes same-head sign-off and separate Founder merge go. Publish and retain DRAFT/UNARMED. §6f.50 takes effect on governed records merge and fresh detached fetched-main strict A-lite proof. Under §363, record activation effectivity before the separate fix handoff. Close only through the §7a fix gates and subsequent closeout record. NO CROSS-LANE IMPACT.

## 493. Technical closeout (`HOME-DAILY-RATE-001`, 2026-12-14)

**Delivery.** Records PR [#1165](https://github.com/mhibajene/hedgr-copilot/pull/1165) supplied §492 at `3a3a9167af981a9496f190ff3dfe6140857b9823`. Runtime [#1166](https://github.com/mhibajene/hedgr-copilot/pull/1166) squashed at `5d03f1bb7df105f53e597ce1fbb82b782d964262` from reviewed head `fd26a244ebf50f9b96ac5f9cebeaa300002ea253`, with the [counted PASS](https://github.com/mhibajene/hedgr-copilot/pull/1166#issuecomment-7643773400) and [executed hosted E2E](https://github.com/mhibajene/hedgr-copilot/actions/runs/48916704179) (63 backend and 484 Playwright tests). Rounds 1 to 4, 6 and 8 returned FAIL, rounds 5 and 7 returned PASS superseded by later heads, and round 9 returned the final PASS. Wes same-head sign-off recorded. The Founder disposed all four Iris shadow STOPs. The structured exact-head admission limitation left `hedgr/verifier-iris` unset.

**Operative terms carried from §492.**

These terms record the approved boundaries of HOME-DAILY-RATE-001. The newer rulings below qualify earlier rules where specified. The approvals and scope limits apply to #1166 and create no authority for new work.

**Scope.** Own-simulation figures in all five display currencies (Home hero, glance, rate slider, then-and-now, deposit and withdraw receipts) use the ExchangeRate-API daily reference rate with an as-of date and attribution, in four modes: live, stale (48 h to 7 days), frozen (research) and unavailable. No figure falls back to a fixed example rate.

**Approved strings (Founder, 1 Dec 2026 1:10 PM AWST; Sue S1 to S11).** Label "Daily rate". "Not a live rate" exactly once per screen, counted without the trailing full stop because the S2 glance follows it with a comma. S5 limit line replaces the locked slider limit. S1 to S11 as in Sue's strings file, SHA-256 `7ce5cdd2c23a7744aef34248e86bdf0892f2105ce9446d92c0cdbb165f24da5c`. Provider credit per Wes ruling 10.

**Frozen research rates (FD8).** As recorded in §492: ZMW 21.15759, KES 130.18491, NGN 1366.173231, GHS 11.892557, PHP 64.134547; as-of 4 December 2026. Bands, inclusive at both edges, per 1 USD: ZMW [10, 60], KES [50, 400], NGN [300, 5000], GHS [3, 60], PHP [20, 150].

**Reopened decisions.** §492 reopened, for own-simulation figures only: §359 (the fixed ZMW rate of 27 as Home's kwacha source) and the slider stops 24.5 / 27 / 29.5; the "Not a live rate" fence, which stays exactly once per screen under Test Amendment 002 C6; Sue's approved 25 Nov strings that say the daily rate is not used in any figure; the purpose-shaped glance guardrail "no live rates or market data"; the R2 example-rate-history fixture delivered on #1137; and the 17 Nov, 19 Nov and 25 Nov display-only decisions, including the item 3 work delivered on #1150. Daniel and Sarah examples, research routes and live/default Home stay unchanged.

> A simulated deposit converts only at a live reference rate from one validated response in the current page load, captured once at confirm, immutable, with ZMW `fx_rate` and the display-currency rate from the same response and as-of date.

Conditions: (a) no conversion at a stale, frozen or locally stored rate; (b) no rate ever reaches the live deposit path; (c) H8 and H11 prove same-response capture and restore of the captured rate.
1. Class: own-simulation financial-figure input, no real-money path. (b) the live and non-simulated deposit and withdraw paths never read the reference rate, proven by a named test; (c) the receipt keeps "Real money moved: None".
2. Adapter widening: five codes, all-or-nothing, every other field stripped, request controls and CI guard unchanged. (a) Bands are fixed constants in the adapter, mirrored exactly in client validation, and recorded here; (b) the FD8 captured values sit inside every band, otherwise STOP and re-propose; (c) A3 and A4 test both edges of every band and the single-code failure; (d) any later band change needs a fresh Wes sign-off.

   | Code | Band (inclusive at both edges, per 1 USD) | FD8 captured value | Inside band |
   |---|---|---|---|
   | ZMW | [10, 60] | 21.15759 | yes |
   | KES | [50, 400] | 130.18491 | yes |
   | NGN | [300, 5000] | 1366.173231 | yes |
   | GHS | [3, 60] | 11.892557 | yes |
   | PHP | [20, 150] | 64.134547 | yes |

   **Wes security confirmation (7 Dec 2026, about 8:36 AM AWST, in Barry's chat).** This is a Wes security confirmation, not an approval. Wes confirms that, per 1 USD, ZMW [10, 60], KES [50, 400], NGN [300, 5000], GHS [3, 60] and PHP [20, 150] are the fixed adapter constants, and that all FD8 values sit inside them. His conditions, now recorded here, are: (1) the bands are inclusive at both edges, and this must be stated in this record and in the adapter; (2) the client validation and the stored-value re-validation use the same constants, from one source if possible; (3) A3 and A4 test both edges of every band plus a single-code failure that rejects the whole response; (4) any later band change needs a fresh Wes sign-off.
3. §470b: (c) any PR whose M0..M interval includes the #1166 merge goes through the full cycle; (d) `reference-rate.ts`, `useReferenceRate.ts` and `reference-rate-last-known.ts` are named validation paths for review purposes. No evaluator-set change without a Founder decision.
4. Condition 12: replacement text above.
5. Stale mode: a deposit at a stale rate is not allowed; stale is treated as unavailable for entry and switches to USD. Last-known provider data survives Restart; then-and-now history is cleared on Restart. Maximum stale age is 7 days (Founder, 1 Dec 1:10 PM AWST, above). Stale age is computed from the provider as-of date, never from fetch or save time. Stored last-known is re-validated on every read with the same schema and bands; a value older than 7 days, or with a future or unreadable as-of date, is unavailable on read. Boundary tests: just under and at 48 h, at 7 days, just past 7 days, and a future as-of date.
6. Fetch on Home load: the browser calls only the same-origin route; (a) keep `credentials: 'omit'`, `referrerPolicy: 'no-referrer'`, `redirect: 'error'` and `no-store`; (b) one request per page load, no retry loop; (c) the browser never contacts the provider directly (H9 and the isolation test); (d) frozen research sessions make zero requests (H5).
7. Slider stops at plus or minus 10%: what-if figures, not rates. (a) Labels say what-if moves, not a rate, quote or forecast; (b) slider values never reach the ledger, a receipt or then-and-now; (c) stops come from the same rate and as-of date as the centre, and are hidden when unavailable.
8. Lane: #1166 was nested Lane V under `CLASS-A-VAL-002`, with no §6f slot. One STATUS PR at a time.
9. Amendments C and D: unit and E2E setup clears the last-known and history keys before every test; only explicitly stale-path tests seed them, and one guard test fails if a spec without a seed renders a stale marker. The USD switch applies to unavailable and stale, only on the existing deposit form, with S10; no new Home control, no `lib/fx` or `/api/fx`, and no change to `app/api/live-rate/route.ts`, `config/**` or `lib/state/**`.
10. Provider attribution: every page or view that shows a figure derived from the rate carries the link `Rates By Exchange Rate API` to `https://www.exchangerate-api.com`, with `rel="noopener noreferrer"`. The glance line (S2) or the provenance row (S8) carries it wherever the glance shows a rate. Deposit and withdraw receipts (S9), including restored receipts, carry it. Frozen research views carry it. The copy "for display only and is not used in any figure" is removed only together with the new credit. `/api/live-rate` serves the app's own pages only; no figure is presented as a quote or transaction data.

**Wes Medium finding, ledger `fx_rate` provenance (Founder-accepted, 1 Dec 2026 3:21 PM AWST, card answer, now covered by the 7 Dec own-words confirmation).** With `lib/state/**` frozen (FD6), ledger rows keep a varying `fx_rate` with no source, as-of date or mode after the session ends. Condition: no surface displays or re-derives a rate from a stored `fx_rate`. The later `lib/state` ticket to add provenance fields remains unactivated.

SHA-256 `a1b1b850f540e6410760fd8e766aac91e30d39b8d9653d900770eb4e572a0113`. These five values are the frozen research rates and the test snapshot. No re-capture at publication.

Stated date for S11 and the frozen constant: 4 December 2026 (provider as-of date). The Implementer copied these five values and the as-of date unchanged into `frozen-research-rate.ts` and `__tests__/fixtures/reference-rate-snapshot.json`. H5c asserts they are equal.

**Additional Wes condition wording.**

The condition 9 ruling below gives the two dated-history exceptions. The runtime delivery has ended.

1. **Class change: accept with conditions.** The rate moves from a display-only row to an integrity input for participant-visible figures, receipts and the simulated ledger `fx_rate`. The ledger is device-local (`lib/state/ledger.ts:196`) and the synthetic deposit path never calls the backend (`app/(app)/deposit/page.tsx:203-205`), so no real money moves. Class: own-simulation financial-figure input, no real-money path. Conditions: (b) the live and non-simulated deposit and withdraw paths never read the reference rate, proven by a named test; (c) the receipt keeps "Real money moved: None".
2. **Adapter widening: accept with conditions.** Five codes, all-or-nothing, every other field stripped, request controls and the CI guard unchanged (`lib/live-rate/exchange-rate-api.ts:4-13, 28-31, 45`). Conditions: (a) bands are fixed constants in the adapter, mirrored exactly in client validation, and recorded in the activation record; (b) the FD8 captured values sit inside every band, otherwise STOP and re-propose; (c) A3 and A4 test both edges of every band and the single-code failure; (d) any later band change needs a fresh Wes sign-off. A second source is not required: it would add a provider, which the ticket excludes.
3. **§470b exposure and landing window: accept with conditions.** `exchange-rate-api.ts` is in the §470b evaluator set (`docs/ops/HEDGR_STATUS.md` §470b, "Current exact schema/validation paths"). Conditions: (c) any PR whose M0..M interval includes the #1166 merge goes through the full cycle; (d) the activation record names `reference-rate.ts`, `useReferenceRate.ts` and `reference-rate-last-known.ts` as validation paths for review purposes (no evaluator-set change without a Founder decision).
4. **Condition 12 (no participant amount converted at the live rate): accept the reopen with conditions.** Replacement text for the record: "A simulated deposit converts only at a live reference rate from one validated response in the current page load, captured once at confirm, immutable, with ZMW `fx_rate` and the display-currency rate from the same response and as-of date." Conditions: (a) no conversion at a stale, frozen or locally stored rate; (b) no rate ever reaches the live deposit path; (c) H8 and H11 prove same-response capture and restore of the captured rate.

5. **Stale mode: accept with conditions.**
   - Deposit at a stale rate: **no.** Treat stale as unavailable for entry and switch to USD (brief default).
   - Last-known survives Restart: **yes**, provider data only. Then-and-now history (`reference-rate-history.ts`) records visit-linked readings, so Restart clears it, as `clearExampleRateHistory()` does today (`app/(app)/dashboard/page.tsx:250`).
   - After 7 days the rate is unavailable: the deposit USD switch (S10) and the S4 unavailable string apply, and no figure shows the old rate.
   - Stale age is computed from the provider as-of date (`time_last_update_utc`, carried as `time_last_update_unix`), never from the fetch or save time.
   - Stored last-known is re-validated on every read with the same schema and bands as a live response. A stored value older than 7 days, or with a future or unreadable as-of date, is treated as unavailable on read.
   - Tests cover the boundaries: just under and at 48 h (live to stale), at 7 days, just past 7 days (unavailable), and a future as-of date (unavailable).

6. **Fetch on Home load: accept with conditions.** The browser calls only the same-origin route. The server makes at most one provider attempt per instance per 24 h (`exchange-rate-api.ts:48-50`), so Home-load fetches do not increase provider traffic, and the provider never sees participant IPs. Conditions: (a) keep `credentials: 'omit'`, `referrerPolicy: 'no-referrer'`, `redirect: 'error'` and `no-store` (`LiveRateRow.tsx:23-28`); (b) one request per page load, no retry loop; (c) the browser never contacts the provider directly (H9 and the isolation test); (d) frozen research sessions make zero requests (H5).

7. **Slider stops at plus or minus 10%: accept with conditions.** They are what-if figures, not rates. Conditions: (a) labels say they are what-if moves, not a rate, quote or forecast (Sue, §343 D2, §347); (b) slider values never reach the ledger, a receipt or then-and-now; (c) stops come from the same rate and as-of date as the centre, and are hidden when unavailable.

9. **Amendments C and D: accept with conditions.**
   - C: unit and E2E setup clears the last-known and history keys before every test. Only explicitly stale-path tests seed them, inside the test. One guard test fails if a spec without a seed renders a stale marker.
   - D: the USD switch applies to unavailable and stale, only on the existing deposit form, with S10. No new Home control, no `lib/fx` or `/api/fx`, and no change to `app/api/live-rate/route.ts`, `config/**` or `lib/state/**`.

10. **Provider attribution for Sue’s strings S1 to S11: accept with conditions.** Attribution is required.
   - Every page or view that shows a figure derived from the rate carries the link `Rates By Exchange Rate API` to `https://www.exchangerate-api.com`, with `rel="noopener noreferrer"` as today (`app/(app)/dashboard/RateAttribution.tsx`).
   - The glance line (S2) or the provenance row (S8) carries the credit wherever the glance shows a rate. Leaving it out of both is not accepted.
   - The deposit and withdraw receipts (S9), including restored receipts, carry the credit, because they display the rate.
   - Frozen research views show the same credit, since the values come from the provider (FD8).
   - The current copy "for display only and is not used in any figure" is removed only together with the new credit (Sue).
   - `/api/live-rate` serves the app's own pages only; no figure is presented as a quote or as transaction data, and receipts keep "Real money moved: None".

**Test Amendment 001 (HOME-DAILY-RATE-001-TEST-AMENDMENT-001).**

The historical line numbers below are from the named bases. Later amendments apply within their named boundaries.

The eight pins, all under `apps/frontend/` unless named. Line numbers below are as re-checked on main `26b9ef55`. Where a brief §8 line number has since moved, the current location is given inline below. The original amendment allowed the runtime PR to change only these pins, and only as described.
1. `__tests__/live-rate.test.ts`: the minimal-result assertion (still at :47-64) changes to the five-rate shape, and new tests A2 to A4 are added. The CI guard, single-attempt, timeout, 48 h and stripping checks stay as they are.
2. `__tests__/live-rate-isolation.test.ts`: the import-graph rule is rewritten. Only `useReferenceRate.ts` calls `/api/live-rate`, the adapter stays the sole provider, and storage lives only in `reference-rate-last-known.ts` and `reference-rate-history.ts`. The reversal map is extended, not deleted.
3. `__tests__/live-rate-row.test.tsx` and `__tests__/live-rate-attribution.test.tsx`: "not used in any figure" is replaced by provenance and stale-rate checks.
4. SC14 in `__tests__/home-stability-claims.test.tsx`: exact reversal entries are added for `app/(app)/dashboard/page.tsx` and `app/(app)/dashboard/CurrencyInsight.tsx`, and all 17 `PROTECTED_BLOBS` hashes are kept. On this main the 17 hashes are at :145-163, and the approved-edit entries for those two paths are at :236 and :398.
5. S18 in `__tests__/dashboard.page.test.tsx`: the own-route DOM hashes are re-captured on the pre-runtime base, and the withdraw edit goes in through the reversal path. The Daniel, Sarah, default and live hashes, and the excluded-root digest, are kept. On this main the excluded roots are at :1039-1042, the `synthetic-journey.ts` pin is at :1060, the DOM hash table is at :1242-1251, and the excluded-root digest assertion is at :1252.
6. The amount reversal map in `__tests__/journey-amount-preservation.ts`: exact entries for deposit and withdraw. On this main `AMOUNT_EDITS` runs :8-116, with deposit at :50 and withdraw at :77.
7. Own-simulation fixed-rate value pins in all five currencies (the unit and E2E files listed in adopted brief §7 and §2.4) move to the 4 Dec snapshot values. The five-currency tables move as a whole: `tests-e2e/currency-insight.spec.ts` (still :37-38), `tests-e2e/display-currency.spec.ts` (now :272-277), `__tests__/withdraw.page.test.tsx` (still :707, :757) and `__tests__/deposit.page.test.tsx` (still :567-579).
8. These are named as staying unchanged: `__tests__/simulation-display-currency.test.tsx`, `__tests__/synthetic-journey-state.test.ts`, the Daniel engine read pin at `__tests__/engine-daniel-read.test.ts:216` (still `toBe(27)`), and the Sarah pins.

**Test Amendment 002 (HOME-DAILY-RATE-001-TEST-AMENDMENT-002).**

Section references in this amendment identify sections of the approved amendment. The pin classes and file scope below apply together.

The amendment permits only these edits, in the files listed in Section 8. Anything else in those files is unchanged and a STOP if touched.

- C1 Fixed rate line or figure replaced by the FD8 value. Where Sue defines the string (S2 glance line, S1 hero caption), pin the exact Sue string. Where Sue does not (Deposit and Withdraw form rate block, frozen-mode hero caption), pin only the structural core `1 USD = {rate} {CODE}` and the absence of the old "Example rate" text.
- C2 Old hero caption "Example figure, not a quote" on an own-simulation hero replaced by S1 (Home) or its absence (other own surfaces). The S1 caption must keep data-testid local-balance-caption so the caption-under-figure geometry checks remain valid.
- C3 Slider accessible name "Try an example rate" replaced by the S5 label "What if the daily rate moved?". Slider position and value checks are unchanged.
- C4 Hermetic rate for own-simulation specs: route GET /api/live-rate to the FD8 snapshot and fix the clock at snapshot as-of plus 1 hour (2026-12-04T01:02:32.000Z) before the first navigation. Unit tests: the fetch stub and fake Date from Vera's RED file. Start from empty localStorage and sessionStorage (amendment C). Clock override per test, not file-wide, where a spec already pins another clock. Specs that assert a calendar date use timezoneId UTC (release-gate-fix.spec.ts already does) because as-of 4 December 2026 00:02:32 UTC reads as 3 December in zones west of UTC.
- C5 Ledger expectations after an own-simulation deposit: fx_rate and amount_zmw come from the ZMW rate of the same response (21.15759), per H8. Expected USD amounts recomputed at the display currency's rate (or the typed amount changed so the USD amount is unchanged, where stated).
- C6 Once-per-screen fence: `split('Not a live rate.')` length 2 becomes "the phrase 'Not a live rate' occurs exactly once per screen", counted without the trailing full stop, because S2 reads "Not a live rate, a central-bank rate ..." (Section 6, Q3).

Explicitly kept in every amended test: hierarchy order, route and example gating (card appears only on own routes), accessibility names and roles, focus and keyboard checks, text-scale and nav-clearance checks, write-isolation (display-currency key not written by study navigation), Daniel and Sarah routes and fixtures, and every illustration or example pin (27, 24.5, 29.5, ZMW 21,600.00, 5,999.94, etc.).

The C6 test counts `/Not a live rate/g` in `apps/frontend/tests-e2e/journey-quality.spec.ts:55`.

Under "Modified, tests (only under the Founder test amendment in brief section 8)", the approved addition was `HOME-DAILY-RATE-001-TEST-AMENDMENT-002`, covering exactly these files and only the pin classes C1 to C6:

Tier 1 (the four flagged):
- `apps/frontend/__tests__/plan-intent.test.tsx`
- `apps/frontend/tests-e2e/plan-intent.spec.ts`
- `apps/frontend/tests-e2e/journey-quality.spec.ts`
- `apps/frontend/tests-e2e/stability-scenarios.spec.ts`

Tier 2 (found beyond the flagged four; each has a fixed-rate or fixed-figure pin, or needs the hermetic route to pass the no-skip gate):
- `apps/frontend/tests-e2e/journey-amount-formatting.spec.ts`
- `apps/frontend/tests-e2e/release-gate-fix.spec.ts`
- `apps/frontend/tests-e2e/release-gate-fix-002.spec.ts` (route and clock only)
- `apps/frontend/tests-e2e/release-gate-fix-003.spec.ts`
- `apps/frontend/tests-e2e/release-gate-fix-003-settlement.spec.ts`
- `apps/frontend/tests-e2e/qol-bundle-001-reload.spec.ts`
- `apps/frontend/tests-e2e/scope-first.spec.ts`
- `apps/frontend/tests-e2e/home-small-fixes.spec.ts`
- `apps/frontend/tests-e2e/shared-baseline.spec.ts`
- `apps/frontend/tests-e2e/wallet-redesign.spec.ts`
- `apps/frontend/tests-e2e/vis-scale.spec.ts`

Tier 3 (conditional, only if the named condition holds on Vera's runtime head):
- `apps/frontend/__tests__/journey-quality.test.tsx` (only if `formatExampleRateLine` is removed from RateLine.tsx, Q7)
- `apps/frontend/__tests__/qol-bundle-001.test.tsx` (only if it goes red at RED, Section 7.4)

Rules that go with it:
- Edits are limited to pin classes C1 to C6. No assertion is deleted, skipped, weakened to a no-op or converted to `test.fixme` or `test.skip`. Structural checks replace a fixed value only where Section 5 or 7 says so.
- Any further test file that goes red on the runtime head is a STOP and returns to the Founder as a delta (same format), not an in-PR change.
- Daniel, Sarah, research, default and live-route tests, goldens, engine tests and lib/state tests stay byte-identical.
- The release-gate-fix-002 T4 "ordinary no-journey" DOM hashes, the S18 digests and PROTECTED_BLOBS stay as they are.
**HOME-DAILY-RATE-001-TEST-AMENDMENT-002.** Founder-approved test-pin amendment, adding to HOME-DAILY-RATE-001-TEST-AMENDMENT-001. It covers existing own-simulation assertions that still require fixed example rates and so conflict with the daily-rate runtime and the executed no-skip E2E gate. Own-simulation Deposit and Withdraw are in scope (§7a: no figure falls back to a fixed example rate).

Pin classes: C1 fixed rate line or figure replaced by the recorded daily-rate value (exact Sue S2 and S1 strings where defined, structural `1 USD = {rate} {CODE}` otherwise). C2 old hero caption replaced by S1, keeping the local-balance-caption test id. C3 slider accessible name replaced by the S5 label. C4 hermetic rate (snapshot route, or fetch stub, and a clock pinned inside the snapshot's 48 hour window, UTC where a date is asserted). C5 ledger expectations follow the captured ZMW rate. C6 once-per-screen "Not a live rate" counted without the trailing full stop.

Recorded values (as-of 4 December 2026, per 1 USD): ZMW 21.15759, KES 130.18491, NGN 1366.173231, GHS 11.892557, PHP 64.134547.

Test files in scope: plan-intent.test.tsx; plan-intent.spec.ts; journey-quality.spec.ts; stability-scenarios.spec.ts; journey-amount-formatting.spec.ts; release-gate-fix.spec.ts; release-gate-fix-002.spec.ts; release-gate-fix-003.spec.ts; release-gate-fix-003-settlement.spec.ts; qol-bundle-001-reload.spec.ts; scope-first.spec.ts; home-small-fixes.spec.ts; shared-baseline.spec.ts; wallet-redesign.spec.ts; vis-scale.spec.ts; and, only if their stated condition holds, journey-quality.test.tsx and qol-bundle-001.test.tsx. All under apps/frontend.

Unchanged: hierarchy, accessibility, route-gating and write-isolation checks; Daniel, Sarah, research, default and live-route tests; goldens and engine tests; lib/state tests; every illustration or example pin. No assertion is deleted or skipped. Any further failing test file stops the work and returns for a new decision.

**Test Amendment 003 (HOME-DAILY-RATE-001-TEST-AMENDMENT-003).**

Scope approved, for `apps/frontend/__tests__/synthetic-journey-state.test.ts` test "RELEASE-GATE-FIX-001 T4 ordinary KES entry and blocked study storage" only:

1. Add a C4 snapshot fetch stub (the FD8 snapshot, unchanged) and a pinned clock inside the 48-hour window for the ordinary KES render (`/dashboard-synthetic-journey?reset=1`).
2. Wait for the existing `local-balance-figure` KES assertion instead of reading it synchronously. The assertion itself stays `toContain('KES')`.

Kept unchanged: the ordinary reset, the KES storage assertion, the blocked-storage study branch and its ZMW assertion, the rest of this file, and every other test. No runtime exception is granted. The Sarah hash test is preserved through the existing authorized Item 3 reversal helper with no change to that test file.
This adds the file to the §7a allowlist for this edit only.

**Test Amendment 004 (HOME-DAILY-RATE-001-TEST-AMENDMENT-004).**

Scope approved, for `apps/frontend/tests-e2e/release-gate-fix-003.spec.ts` test "T9 protected HomeHero source hash" (lines 112-113) only:

1. Before the existing SHA-256 comparison, strictly reverse the exact own-simulation daily-rate hunks in `apps/frontend/app/(app)/dashboard/HomeHero.tsx` in memory, and hash the reversed content.
2. Add a mutation control showing that any unrelated edit to `HomeHero.tsx` still fails T9.

Kept unchanged: the existing expected hash `d6d8ce3c9faf0b3188c113e644f6b89023d5ff2a6b475f0f0e83e0573a7d97ef`, the Daniel and Sarah values, and the other source and UI assertions in that spec, apart from the edits already authorized by amendment 002. No hash refresh, skip, altered example behavior or runtime exception is granted. The reversal is an exact reversal, as §492 requires for protected hashes.

**Test Amendment 005 (HOME-DAILY-RATE-001-TEST-AMENDMENT-005).**

Part 1: `apps/frontend/tests-e2e/home-cohesion.spec.ts` test "T10 preservation: protected route text is pinned before green" (lines 111-149) only.
1. In the eight changed own-simulation cells (the four Deposit and four Withdraw states), strictly reverse in memory only the authorized daily-rate and fallback rendered text, then compute the original SHA-256.
2. Add an unrelated-text mutation control showing that any other text change still fails T10.
Kept unchanged: the expected route-text map, the four ordinary Dashboard and four journey Activity cells, and all route, fixture, readiness and text assertions. No broad normalizer, digest refresh, runtime exception or skip.

Part 2: `apps/frontend/tests-e2e/currency-insight.spec.ts`, the four cases at lines 290-371 and 453-527 only.
1. The two Step 3a visit-marker cases: narrow replacements for the validated, dated, same-source visit marker, with its invalid and blocked, cancellation and reset controls.
2. "CI same-origin response leaves the example and disclosure unchanged": narrow replacements for the no-figure and no-attribution state when the rate is unavailable, and the same-origin request controls.
3. "simulated preview and receipt figures are byte-identical with 20.58 and unavailable": a condition 12 comparison of available local entry and estimate against unavailable USD-only entry and estimate, checking the immutable same-response capture, the zero technical fallback fields, and unchanged USD debit or equivalent credited USD where those controls apply.
Kept: same-origin, credentials, one-read, navigation, keyboard and focus, storage isolation, original row preservation, settlement, and the Daniel and Sarah checks. No deletion, skip or runtime exception.

**Test Amendment 006 (HOME-DAILY-RATE-001-TEST-AMENDMENT-006).**

Scope approved, for `apps/frontend/tests-e2e/rate-slider.spec.ts`, the open-sheet `once(openText, usdFigure, 2)` assertion in the own-simulation paired cell of "HOME-SOFTHALO-RATESLIDER-BUNDLE-001 AC1 AC2 AC6" (base line 107), at the three widths 1440, 390 and 320, only:

1. Assert the exact S6 dated then-and-now sentence occurs once.
2. Remove that exact single sentence in memory, then run the existing two-occurrence check on the USD figure.
3. Assert the Home hero and the sheet card each contain one exact USD amount.

Kept unchanged: the two-count rule in every other cell, and all geometry, keyboard, focus, example, route and isolation controls. No copy change, no fixture change to avoid pairing, no skip and no runtime exception.

**Test Amendment 007 (HOME-DAILY-RATE-001-TEST-AMENDMENT-007).**

This covers the two additional edits in the S5 follow-up scope STOP at `d68d3f26`, alongside the S5 fix itself (`CurrencyInsight.tsx` what-if `aria-valuetext` carrying Sue's S5 qualifiers verbatim, and `rate-slider.spec.ts:166/168`).
1. `apps/frontend/__tests__/journey-quality-preservation.ts`: in the CurrencyInsight entry of `REFERENCERATE_EDITS`, update only the authorized-side literal at the current-source match (line 73) so it carries the exact S5 `aria-valuetext` expression. Preserve the historical bytes, the one-match count check, the expected hash `b4e11d6da78ba0e8a2fc01ef0e0cedab2b04d0004c7a1a46dfb8bca0f1ac65dc` and the mutation guards. No edit to the four caller tests (`home-stability-claims.test.tsx` SC14, `journey-quality.test.tsx`, `live-rate-isolation.test.ts`, `sarah-home.test.tsx`).
2. `apps/frontend/__tests__/rate-slider.test.tsx:45`: change only the two expected what-if strings to `10% lower: 1 USD = 19.04 ZMW.` and `10% higher: 1 USD = 23.27 ZMW.`. The reference-stop assertion at line 44 and every other assertion stay unchanged.

No digest refresh, broad normalizer, skip or runtime exception. Both files are already within the 63 PR paths.

**Test Amendment 008 (HOME-DAILY-RATE-001-TEST-AMENDMENT-008).**

S4 is verbatim in the unavailable glance, with one rate read per document. The test-only module-reset extension below adds exactly two files to Part 3.

Part 1: `apps/frontend/tests-e2e/currency-insight.spec.ts`, the successful same-origin case at base lines 373-451. This narrows option (a) for that case only.
1. Start from the base case, as option (a) requires. Keep its same-origin, no-provider-host, GET, no-body, no-cookie and no-authorization checks, its one-read check, storage isolation, original row preservation, and the Daniel and Sarah checks.
2. Apply the FD8 snapshot fixture and pinned clock, set up before Home loads, and the FD8 value substitutions.
3. Where an original assertion cannot hold because the approved runtime changed the surface, change only that assertion, as follows:
   - The provenance row (S8, "Daily rate") is now rendered in the sheet before "How this is calculated", not inside it. Assert it in the sheet, and keep the count of one.
   - Display-only copy and example-rate labels and figures become the approved Sue strings and FD8 figures already used elsewhere in this PR.
   - After "Back to Home", Home attribution stays, because the glance carries it under condition 10. Assert that it stays, with its href, target and rel unchanged.
   - Count the single `/api/live-rate` GET from the Home load, since the own Home now fetches on load. Start monitoring before the Home navigation.
4. Keep the persona readiness waits only as timing. The byte-for-byte disclosure comparisons stay exact.

Part 2: `apps/frontend/__tests__/journey-quality-preservation.ts`, the `app/(app)/dashboard/page.tsx` entry of `REFERENCERATE_EDITS`.
1. Update only the authorized-side (current-source) literal for the glance, so it matches the S4 glance edit in `page.tsx`.
2. Preserve the historical bytes, the one-match count check, the expected hash `6cbbc22e8f62c9dec56659c536d8f262f5e68e4cc25cace697bfd1124292bf8c` and the mutation guards. No edit to the caller tests.

Part 3: test isolation for the document-scope rate memo, in these five unit files only: `live-rate-attribution.test.tsx`, `dashboard.page.test.tsx`, `deposit.page.test.tsx`, `plan-intent.test.tsx` and `synthetic-journey-state.test.ts`.
1. Between cases, give each test a fresh rate module, for example with `vi.resetModules()` and a re-import of the component under test, so one fixture's attempt or result cannot reach the next.
2. Keep every assertion and fixture expectation unchanged. Do not relax or reset the production cache in `useReferenceRate.ts`, and add no test-only export to runtime code.
3. If isolation needs a runtime change, STOP and report.

No digest refresh, broad normalizer, skip, deletion or runtime exception. All files are already within the 63 PR paths.

**Test Amendment 009 (HOME-DAILY-RATE-001-TEST-AMENDMENT-009).**

This applies only to `apps/frontend/tests-e2e/currency-insight.spec.ts`, the successful same-origin case at base lines 373-451. The Window A structural ruling below clarifies what “Every other request” means. The later readiness and seed-page rulings govern the boundary, and the later no-widening ruling supersedes the earlier provision for adding a reported late prefetch to Window B. Window B remains raw `[]`.

Split the observation into two windows, under these conditions:
1. Register the listener before the first Home navigation. Keep the full raw request array, and never drop a request before an assertion.
2. Window A, the Home-load window, runs from before the navigation to the readiness assertion (the FD8 local figure and Home attribution visible). In it:
   - No request goes to any host other than the app origin, whatever its type. Keep the base `open.er-api.com` check.
   - There is exactly one request whose pathname is `/api/live-rate`. Its URL equals the origin plus `/api/live-rate` with no query, it is a GET with a null body, and it carries no `cookie` or `authorization` header.
   - Every other request must match one allowlist entry exactly, or the test fails and prints the unmatched requests. The entries are: `GET /api/fx?quote=ZMW` with no body; `GET /api/policy` with no query and no body; and a Next prefetch for `/deposit`, `/withdraw` or `/activity`, where the `journey` parameter is allowed, `_rsc` is required and no other parameter is allowed, with an `rsc: 1` header and no body. Each entry is allowed at most once.
3. No wildcard entries. Nothing may match on a path prefix such as `/api/`, on the presence of `_rsc` alone, or on a substring. `/api/live-rate` must never match an allowlist entry, so `/api/live-rate?_rsc=1` fails. Any method other than GET, any body, or any unlisted URL fails.
4. Window B, the original interaction interval, runs from the readiness assertion to after the sheet is reopened. It keeps the base whole-array equality, and the expected array is empty, because the rate was already read on Home load. The rate-read total across both windows stays one, as at base. If Chromium emits a late prefetch in Window B, report the exact URL with evidence so it can be recorded as one more exact entry. Do not admit it yourself. Window B never admits a rate request, a non-GET request or a non-origin request.
5. Keep the persona loop and the final rate-count assertion that the head already has.
6. Optional: assert that the rate request carries no `referer` header, matching condition 6 and `referrerPolicy: 'no-referrer'`. It could be added only if it passed on the first green run.
7. Runtime unchanged. All other amendment 008 limits stay.

Do not restore the filtered rate-read equality or the startup path allowance at the then-head lines 445-454.

The H4b no-seed guard: Wes asks that the guard you report at `home-daily-rate.spec.ts:129` cover all three stale markers, not only the glance line: the caption "Shown at the last known daily rate, from", the glance "Not updated since", and the sheet "Last known rate".

**Test Amendment 010 (HOME-DAILY-RATE-001-TEST-AMENDMENT-010).**

This applies only to `apps/frontend/tests-e2e/currency-insight.spec.ts`, the successful same-origin case at base lines 373-451.

Add exactly two entries to the Window A allowlist, under all of the amendment 009 conditions:
1. A Next prefetch for `/dashboard-synthetic-journey`: pathname exactly `/dashboard-synthetic-journey`, `_rsc` required, no other parameter allowed, `rsc: 1` header, GET, no body.
2. A Next prefetch for `/settings`: pathname exactly `/settings`, `journey=class-a-val-002` allowed, `_rsc` required, no other parameter allowed, `rsc: 1` header, GET, no body.

Both entries are allowed at most once each. Every other 009 rule stays: no wildcard, prefix or substring matching, `/api/live-rate` never matches an allowlist entry, and any non-GET method, any body, any non-origin request or any unlisted URL fails. `/settings/trust` and any other route are not added. The keep-the-full-raw-array rule, the one exact rate read with no cookie or authorization, and the provider exclusion stay as in 009.

Window B stays a literal empty-array equality.

The deposit, withdraw and activity entries stay as written in 009, even though withdraw was not observed in your final captures.

**Wes ruling on the two dated-history seeds.**

The exception applies only when all five conditions hold. Last-known is never seeded except inside an explicitly stale-path test.

1. The history seed sits inside the individual test, or in a helper that test calls, after the clear. It is never in a shared `beforeEach` or a default helper.
2. It is a valid reading for a dated earlier visit: provider `ExchangeRate-API`, a schema-valid snapshot, an as-of date earlier than the current reading, and a `visit` equal to the seeded last-home-visit marker. It goes through the app's real read and validation path.
3. The test does not seed last-known and expects only fresh-state copy. A test that seeds last-known or expects a stale marker is a stale-path test and stays under condition 9 as written.
4. The seeds stay confined to the two named sites (`home-daily-rate.spec.ts:46` and `rate-slider.spec.ts:55`). The existing base tests that seed invalid or stale history in `currency-insight.spec.ts` are history-path tests and are unchanged. Any new history seed elsewhere needs a fresh Wes ruling first.
5. Seeds copy only the FD8 rates and the dated values already in the tests. No live or new capture is used.

A helper may write dated history only when the individual test explicitly requests it.

**Founder-approved zero-read assertions for the live cases.**

The Founder approved a per-test fetch spy and zero /api/live-rate assertion in deposit.page.test.tsx:122 and withdraw.page.test.tsx:704, existing assertions unchanged.

**Wes Window A structural ruling.**

The logo cap below supersedes at most once solely for the one exact logo URL.

**2. Ruling.** The URL allowlist governs application-initiated requests, meaning resource types `fetch` and `xhr`. That is not the whole of what has to hold. Every other resource gets a bounded, exact structural rule, and anything that fits none of them fails. In Window A (from before the Home navigation to the readiness assertion):
1. **All-resource checks, every type.** These stay as in 009: same origin and no provider host, GET with no body, and exactly one request on the `/api/live-rate` path, whatever its type. That one is the queryless, credential-free fetch.
2. **Application fetch and XHR.** They must match the seven exact startup classes (FX, policy, and the Deposit, Withdraw, Activity, synthetic Dashboard and Settings prefetches) or be the single rate read. Each class is allowed at most once.
3. **Document.** Exactly one request of type `document`. Its URL equals the app origin plus `/dashboard?journey=class-a-val-002`, and it is a GET with no body. A second document, such as an iframe, fails. If the capture shows a redirect hop, report it with evidence and do not loosen the rule.
4. **Build assets.** Types `script`, `stylesheet`, `font` and `image` are allowed only when the parsed pathname starts with `/_next/static/`. They must be same origin, GET and bodyless, with no `rsc` header and no `_rsc` parameter. There is no count requirement, because chunk counts change with every build.
5. **Fixed public assets.** Only exact URLs are allowed, one entry each, at most once. From the source I expect one: `/brand/hedgr_logo.svg`, an `image` request from `layout.client.tsx:163`. Next serves an `.svg` source without the optimizer, so I expect a direct request. That is why a `/_next/static/`-only rule would fail on the one image Vera saw. Confirm the exact URL from the capture. If it differs, or one more appears, report it with evidence for an exact entry ruling. No public prefix is allowed.
6. **Everything else fails.** Any other type, such as `eventsource`, `other`, `media`, `manifest` or `texttrack`, fails. So does any `document`, `script`, `stylesheet`, `font` or `image` request that fits none of rules 3 to 5. The test prints the unmatched list from the raw array it already attaches. Pings and beacons should land under `other`.
7. **No wildcards or widening.** `/_next/static/` is the only prefix. Never `/_next/`, `/_next/data/`, `/_next/image` or `/api/`, and never a substring or an `_rsc`-only match. `/api/live-rate` never matches any entry.
Each class is allowed at most once, and zero is fine. Do not add a presence requirement for any prefetch class. FX, policy and the rest are also at most once, not required.
Window B stays a raw empty array. If a lazy chunk or any late request shows up in Window B, report it with evidence. Do not widen B.

Prefetches require a single nonempty `_rsc` matching `^[A-Za-z0-9_-]+$` in a canonically serialized query. The only optional parameter is a single `journey=class-a-val-002`, excluded for synthetic Dashboard.

**Wes exact-URL logo cap.**

In Window A only, the one entry `GET {origin}/brand/hedgr_logo.svg` may appear 0, 1 or 2 times, under all of these:
1. The URL equals the app origin plus `/brand/hedgr_logo.svg`, compared exactly, with no query string and no fragment. Any other query or path, such as `?v=1` or a trailing slash, fails.
2. The resource type is `image`, the method is GET, the body is null, and there is no `rsc` header and no `_rsc` parameter.
3. A third occurrence in Window A fails. Any other public URL fails unless it has its own exact entry. Every other public asset stays at most once. No prefix, type or window is widened.
4. The logo is never required. Zero is allowed, as for the prefetch classes.
5. Window B stays a literal raw empty array, so a logo request in Window B fails. The all-resource checks still apply to every logo request: same origin and no provider host, GET and bodyless, and exactly one `/api/live-rate` request of any type. Rules 1 to 4, 6 and 7 of the Window A structural ruling are unchanged.
Keep the raw Window A attachment so later duplicates are visible. The duplicate logo fetch belongs in a separate queued low-priority ticket. If a capture shows three or more, STOP and report rather than raise the cap.

**Wes two-file module-reset extension to Test Amendment 008.**

The two additional files are `withdraw.page.test.tsx` and `synthetic-deposit-lifecycle.test.ts`. If isolation needs a runtime change, STOP and report.

1. It covers test-setup module resets only, in these two files only. No runtime bytes, no test-only export, and no reset of the production document memo from runtime code.
2. The resets strengthen isolation. They stop one case's document-scope rate attempt from reaching the next, which is the purpose of amendment 008 part 3. They do not weaken any assertion as far as the diff shows: no expectation, copy or rate value changed in these two files.
3. One condition on the lifecycle file. After `vi.resetModules()`, the test must use the re-imported ledger store, which it does through the reassigned binding. The verifier should confirm that the page under test and the assertions share that same store instance, so the lifecycle assertions are not checking a different store from the one the page writes. If they differ, the assertions could pass without exercising the page.
4. `stubDailyRate()` in the Withdraw case is the right fix for the clock dependence Iris found. It gives the case its own rate and clock instead of a leftover last-known value. It clears last-known but not the history key. That is acceptable here because history is only read when its visit matches the stored last-visit marker, and the case does not depend on history. Condition 9 asks setup to clear both keys before every test. If the verifier wants the literal match, adding `removeItem('hedgr:reference-rate-history')` to this case is optional and not required for security.
5. Assertions, expected copy and rates stay unchanged, and the fix stays test-only. Anything beyond that is a STOP.

**Wes deterministic readiness rules.**

The later fail-closed rule below supersedes the earlier conditional allowance for networkidle and retains the raw Window B boundary.

1. Test code only, in `currency-insight.spec.ts`, in the successful same-origin case. No runtime bytes, and no change to other assertions, copy or rates.
2. The boundary may move later only by waiting for a deterministic signal that the startup route chunks have finished, such as their `/_next/static/` script responses completing. No fixed sleep, and no `networkidle` unless Vera shows it is deterministic here. The wait must have a bounded timeout and fail if the signal never comes. It must not be a wait that ends when the array looks acceptable.
3. The boundary is decided only by when requests happen. It must never be decided by what they are. No request may be moved between windows, dropped, or reclassified by URL, type or count. The full raw array and the attachments stay.
4. Window B stays a literal raw `[]` over every resource type. No new types, prefixes, entries or count increases anywhere.
5. Late route scripts that now land in Window A are judged by the existing Window A rules, unchanged. They must be same origin, GET and bodyless, of a build-asset type, under `/_next/static/`, with no `rsc` header and no `_rsc` parameter. A late route script that is an RSC fetch, or anything else not covered, fails. Build assets have no count requirement under my ruling, and none is added.
6. The Window A all-resource checks stay as they are: same origin, no provider host, GET with no body, and exactly one `/api/live-rate` request of any type. A late rate request or provider call in the extended Window A still fails. So does the rate-count check across both windows, which stays at one.
7. The interaction checks that follow the boundary are unchanged, including the sheet, Back to Home, storage and persona comparisons.
Add one negative control: a request injected into Window B after the new boundary must still fail the raw `[]` assertion.

**Wes fail-closed readiness rules.**

1. Test code only, in the same successful same-origin case of `currency-insight.spec.ts`. No runtime, workflow, script, package, lockfile, gate, env or secret bytes. No test-only export. No committed mutation hook. The module-reset files from the two-file module-reset extension and the logo cap from the exact-URL logo ruling stay byte-identical.
2. Unobservable means FAIL. If the prefetch cache or the Webpack registry cannot be read, has an unexpected shape, or is empty, the wait fails. An empty view is never evidence. Zero expected registration IDs must be a failure, never a vacuous pass.
3. Union, not substitution. Readiness is the scheduled cache entries together with every route-chunk script request observed in the raw array under `/_next/static/`. Each observed route script must map exactly, through the build manifest, to its registration IDs and be confirmed registered. A script that cannot be mapped fails; it is not skipped. The observed set is taken when the wait completes and includes scripts that arrive during the wait, inside the same deadline. The wait must not end because the array looks quiet or stable.
4. Bounded and deterministic. One deadline of at most 10 seconds that fails when reached. No fixed sleeps and no `networkidle`. The wait must not call the router or change what is prefetched.
5. The boundary is decided only by time. No request may be moved between windows, dropped, filtered or reclassified. The full raw array and its attachments stay. Window B stays a literal raw `[]` over every resource type.
6. Nothing widens. No new types, prefixes, entries or count increases. Withdraw stays allowed at most once and is never required. No route is made mandatory. Late route scripts that land in Window A are judged by the existing Window A rules: same origin, GET, bodyless, a build asset under `/_next/static/`, no `rsc` header and no `_rsc` parameter. The all-resource checks and the single `/api/live-rate` request stay as they are.
7. Proof at two workers and zero retries, with the Window A counts and Window B empty reported for every run. Scratch mutation controls only, none committed. Each must FAIL: (a) an empty or unreadable cache view, (b) a cache with an unexpected shape, (c) a requested route chunk that never registers, and (d) a route chunk that was requested but is missing from the cache view and never registers. The existing controls must still fail: a late Window B request, a late rate GET and a late RSC request.
8. If a fail-closed wait cannot be made deterministic on Next 15.5.29 internals, stop and report the alternatives. Do not widen Window B.

Exclude the current document’s cache entry from scheduled work. Reject the cache when it has zero genuine scheduled entries and route scripts have been observed, regardless of the raw Map size or the expected registration ID count.

Await scheduled cache promises and reread the cache after each await. Map scheduled route-page chunks through the Next app/build manifests to Webpack registration IDs. Require no pending Webpack script.

Seal Window A by raw array length with no await after the final reconciliation of captured scripts.

The wait depends on Next 15.5.29 internals and the build manifests. Any Next upgrade requires re-review of this test.

**Wes seed-page isolation rules.**

The Founder chose a separate seed page that closes before the measured page opens, test code only, with all request checks unchanged. The finite two-commit publication exception is recorded below.

1. Test code only, in the same successful same-origin case of `currency-insight.spec.ts`. No runtime, workflow, script, package, lockfile, gate, env or secret bytes. No test-only export. No committed mutation hook. The module-reset files from the two-file module-reset extension and the logo cap from the exact-URL logo ruling stay byte-identical.
2. The seed page uses the existing seed helper unchanged, in the same browser context, so the per-test egress guard on non-local hosts and the per-test storage clear apply to it. The seeded storage state must equal the current setup. The storage snapshot diff must cover every key the case seeds or the app writes, including the last-known, history and last-visit keys, and not only the four keys the test helper reads today. Condition 9 on seeding is unchanged: no new seeding of last-known or history by the test itself.
3. The seed page is closed, and the close is awaited, before the measured page is created. The measured page must be the only open page when its raw listener is attached. The listener is attached before the measured page's first navigation, so the measured document request is captured. Nothing is captured from the seed page, and no seed page request is counted in, filtered from or moved into either window. The seed page may be excluded only by construction, because the listener is on the measured page alone. It must not be excluded by filtering. An audit-only attachment of the seed page's requests is allowed, and it must not feed any assertion.
4. The page-level setup that the case applies today, the fixed clock and the rate fixture route, must be applied to the measured page before its first navigation. The test origin must come from configuration or from the seed page before it is closed. It must never be taken from the measured page's own requests or from a blank page.
5. The measured page still makes exactly one `/api/live-rate` request of any type across both windows, with GET and no body, judged on the measured page's own raw listener. I do not rely on the memo being document-scoped for this check.
6. The measured page still has exactly one document request, for the navigated dashboard URL with the journey parameter. The startup allowlist, the all-resource checks, the build-asset rule under `/_next/static/`, the logo cap (0 to 2, exact URL), Withdraw at most once and never required, the fail-closed union wait, and the raw Window B `[]` are all unchanged. No entry, type, prefix or count is added, and none is removed without a fresh ruling.
7. All eight conditions in the Wes fail-closed readiness rules and the bounds in the Wes deterministic readiness rules apply unchanged to the successor head, including fail closed on an empty or unreadable cache.
8. Proof at two workers and zero retries, reporting the Window A counts and Window B empty for every run, with these scratch controls, none committed. All the negative controls Vera listed and the existing late-request controls must fail at their intended guards. Add three: (a) a request injected into Window B on the measured page still fails the raw `[]` assertion, (b) an extra `/api/live-rate` request on the measured page fails the single request check, and (c) a seed page that is not closed before the measured page opens is caught by the one-open-page check. The storage snapshot diff from condition 2 is part of the scratch proof.
9. If the measured capture still shows a loader whose route script never registers after the seed page is gone, stop and report. Do not widen Window B, and do not relax the union wait or add a per-loader exemption.

Keep exact Home balance and disclosure HTML, the storage comparison, and zero rate reads during the persona checks. The seed page cannot satisfy the measured rate check. Retain the per-class startup count attachment.

HOME-DAILY-RATE-001 Founder direction receipts SHA-256 `fd63c654dd4e0ab9ad9c08931712a373f67307bb2dc317037cb56fc7a73342dc` and `f61373055e92e23a9ec029c383b3af2746d207f92cbc4b8ceceb0b2bfddbd86c`.

**Two-commit sync.** Wes accepted a #1166-only exception on security grounds: one signed test commit limited to `currency-insight.spec.ts` on `f3125c53`, plus one signed two-parent main-sync merge whose first-parent diff equalled #1167 (`3a3a9167..170df719`) byte for byte. No conflict edits, rewrite, carry-forward or precedent. The final 63-path runtime PR diff retained fresh exact-head review and sign-off.

**Continuing product and security terms.** §492 superseded the fixed §359 own-simulation example rate and slider stops, the prior display-only rate copy and glance guardrail, and the R2 example-rate-history fixture only for own-simulation figures. Own-simulation Home, glance, slider, then-and-now and receipts use the dated, attributed daily reference rate in live, stale, frozen or unavailable mode, without fixed example-rate fallback. Daniel, Sarah, research routes and live/default Home keep their established boundaries. Keep the "Daily rate" label, Sue's S1 to S11 (SHA-256 `7ce5cdd2c23a7744aef34248e86bdf0892f2105ce9446d92c0cdbb165f24da5c`), S5 slider qualifiers and the phrase "Not a live rate" exactly once per screen, counted without the trailing full stop because S2 follows it with a comma. Each rate-derived figure, including glance, restored receipts and frozen research views, carries [Rates By Exchange Rate API](https://www.exchangerate-api.com) with `rel="noopener noreferrer"`. The same-origin route serves only the app's own pages. No quote, forecast, transaction-data or real-money claim. Preserve "Real money moved: None".

- **Rate isolation and historical pins.** Only `useReferenceRate.ts` calls `/api/live-rate`, the adapter stays the sole provider caller, and storage lives only in `reference-rate-last-known.ts` and `reference-rate-history.ts`. Only `exchange-rate-api.ts` references the provider host, and only `app/api/live-rate/route.ts` imports the adapter. Keep the route force-dynamic. Only Dashboard, Deposit and Withdraw import the hook. Only CurrencyInsight, Dashboard, Deposit and Withdraw import `LiveRateRow`. Only Dashboard, Deposit, LiveRateRow and Withdraw import `RateAttribution`. Keep the last-known, history and frozen-reference-rate storage keys confined to the two named storage modules. Other `lib/live-rate` modules and `LiveRateRow` cannot use localStorage or sessionStorage. `LiveRateRow` cannot reference the engine, state, FX or DeFi libraries. Keep the adapter's `node:process` import and exclude Next cache directives, revalidation and Bank of Zambia. Keep the credit link's `target="_blank"` and `rel="noopener noreferrer"`. Preserve the exact reversal maps, literal-count and unrelated-drift guards. Keep all 17 SC14 protected blob hashes, the S18 Daniel, Sarah, default and live DOM hashes, synthetic-journey source pin and excluded-root digest, the Deposit and Withdraw amount reversals, and the Daniel engine read (27) and Sarah pins. Keep the own-simulation unit and E2E value pins on the same five FD8 rates. Preserve the adapter's single-attempt, timeout, 48 h and stripping checks and the row's provenance and stale-rate checks.
- **Response and storage.** Keep the five-code, all-or-nothing adapter, strip other fields, preserve the request controls and CI guard, and use the same constants in client and stored-value validation. Inclusive bands per USD are ZMW [10, 60], KES [50, 400], NGN [300, 5000], GHS [3, 60] and PHP [20, 150]. A3 and A4 cover each edge and single-code rejection of the entire response. Any later band change needs fresh Wes sign-off. The FD8 frozen research and fixture values are ZMW 21.15759, KES 130.18491, NGN 1366.173231, GHS 11.892557 and PHP 64.134547, as of 4 December 2026. H5c keeps those values and the date identical in `frozen-research-rate.ts` and `__tests__/fixtures/reference-rate-snapshot.json`. Keep the FD8 capture fixed. Frozen research makes zero requests. The browser makes one same-origin rate request per Home document, with no retry or direct provider contact and with `credentials: 'omit'`, `referrerPolicy: 'no-referrer'`, `redirect: 'error'` and `no-store`. Use provider as-of age, never fetch or save time. Revalidate stored last-known on every read with the same schema and bands. Stale starts at 48 h and lasts through 7 days. Values older than 7 days or with future or unreadable as-of dates are unavailable. Keep boundary tests just under and at 48 h, at and just past 7 days, and at a future date. Last-known survives Restart. Then-and-now history clears on Restart.
- **Entry and ledger.** A simulated deposit converts only at a live reference rate from one validated response in the current page load, captured once at confirm, immutable, with ZMW `fx_rate` and the display-currency rate from the same response and as-of date. H8 and H11 prove same-response capture and restore. Stale, frozen and locally stored rates do not convert deposits. Stale and unavailable enter in USD with S10 on the existing deposit form. No new Home control, `lib/fx` or `/api/fx` use, or changes to the live-rate route, config or state are authorized by this record. Live and non-simulated Deposit and Withdraw never read the rate. No surface displays or re-derives a rate from stored ledger `fx_rate`. The later `lib/state` provenance-fields work remains unactivated. Slider stops are what-if moves at plus or minus 10% from the same centre rate and as-of date, hidden when unavailable. Label them as what-if moves and exclude claims that they are observed rates, quotes or forecasts. Slider amounts never reach the ledger, a receipt or then-and-now.
- **Review and follow-ups.** Any §470b review whose M0..M includes #1166 goes through the full cycle. `reference-rate.ts`, `useReferenceRate.ts` and `reference-rate-last-known.ts` remain named validation paths for review, with no evaluator-set change without a Founder decision. Carry the High verifier-provenance finding until Iris pin cutover, Medium requester allowlist, and Founder-accepted Medium unbound evaluator. Duplicate logo fetch in `layout.client.tsx` and load-sensitive 5 s unit timeouts are queued and unactivated.

**Maintenance and endpoint.** The completed §7a brief, §492 and replaced summaries are preserved verbatim in indexed history. Close only this nested ticket and expire its §492 activation on governed records merge and the fresh detached fetched-main strict RAP receipt under §479. Both parents remain open, with no nested successor or new research, participant or release authority. NO CROSS-LANE IMPACT.

## 494. Activation and technical closeout (`EXAMPLE-DATE-YEAR-001`, 2026-12-14)

**Founder disposition.** The Founder authorized a test-only fix and waived pre-build naming in §7 and bounding in §7a for this ticket only, with no precedent. This records PR supplies the deferred entry and closeout. EXAMPLE-DATE-YEAR-001 waiver receipt SHA-256 `42d455a3609085615e01162da53631604f1bd7bfc4b31cf60d330e05f36e3d97`.

**Delivery and endpoint.** [#1168](https://github.com/mhibajene/hedgr-copilot/pull/1168) squashed at `4837eb2cde14da4c6cb3d9fc6fe76a3e161bb250` from reviewed head `8f0b52166366c222472d3bb4438cc7cd0067c7b8`, with the [counted PASS](https://github.com/mhibajene/hedgr-copilot/pull/1168#issuecomment-7670349442) and [executed hosted E2E](https://github.com/mhibajene/hedgr-copilot/actions/runs/49092518738). The fix pinned the clocks of 13 Home unit tests to the fixture year and added 2027 guard tests. The §391 year rule and V16 remain unchanged. Close the ticket on this governed records merge and its fresh detached fetched-main strict RAP receipt. NO CROSS-LANE IMPACT.

## 495. Founder activation record (`PLAN-INTENT-READ-001` R1, 2026-12-15)

**Decision.** PLAN-INTENT-READ-001 item R1 activates as the sole nested Lane V ticket under open `CLASS-A-VAL-002`, after the HOME-DAILY-RATE-001 closeout (§493). It takes no §6f exception slot, following §492. This activation record lands in its own docs-only records PR, built by Dex. The ticket is delivered by one runtime PR, built by Vera on a new branch from current main, never on the old `vera/plan-intent-001` branch. Dex reviews that runtime PR and merges it on the Founder's go after an exact-head PASS. The PASS the gate counts must come from an OWNER, MEMBER or COLLABORATOR comment, not from the Dex bot. This record authorises no build, branch, runtime PR, test change outside the amendment below, or merge. The runtime PR needs its own Founder build go and a separate approval of the implementation resource. Scope, allowlist, approved strings and gates are in §7a. Wes sign-off required. NO CROSS-LANE IMPACT.

**Records PR and activation gate.** Only `docs/ops/HEDGR_STATUS.md` and `docs/ops/bridge/repo-authority-projection.json` may change. Commit STATUS alone as S, demonstrate stale-RAP RED on S, generate twice byte-identically from explicit S, and commit the RAP alone afterward. Require strict local bytes and hosted A-lite validation, the applicable exact-head hosted E2E disposition under CI-EFF-001, independent exact-head PASS from a trusted account, Wes same-head sign-off and separate Founder merge go. Publish and retain DRAFT/UNARMED. This activation takes effect only on governed records merge and a fresh detached fetched-main strict A-lite receipt. Record that effectivity before the separate Founder runtime build go.

**Expiry.** This activation expires on fetched-main effectivity of the later PLAN-INTENT-READ-001 R1 closeout record. The Founder chose this expiry on 15 Dec 2026 at 9:40 PM AWST.

**Basis.** Founder-approved brief of record (by digest, 15 Dec 2026 9:40 PM AWST) SHA-256 `adb15e96c6919e269694e51607d329ffe9ac1ed62650f94ebfba88e7468a1030` (24635 B), with Kip's experience input and Sue's strings folded in. The Founder decisions were recorded on [ops ticket: PLAN-INTENT-READ-001] by an ops-barry post on 15 Dec 2026 at 9:35 PM AWST, on the Founder's go.

**Founder own words (card answers in Barry's chat, 15 Dec 2026).**

8:41 PM AWST:

> Approve R1 for Vera, built fresh from main. Barry drafts the brief with Kip and Sue inputs.

9:32 PM AWST:

> One shared read for both reasons

> No new figure in the glance sentence

> Add the purpose first sentence to the dialog

> Yes, add a same-rate string from Sue

9:34 PM AWST:

> I approve Sue's four R1 strings as written

> Post the [ops ticket: PLAN-INTENT-READ-001] record as ops-barry exactly as shown

> Approve the Dex docs-only activation records PR route; show me the wording before it goes in

9:40 PM AWST:

> Approve both paths with this wording

> Approve brief v4 by digest

> Expires when the R1 closeout record takes effect on main

> Keep "PLAN-INTENT-READ-001 item R1"

**Purpose scope line.** R1 covers both current reasons, "Something unexpected" and "A planned purchase", with one shared read and no purchase currency. R4, the planned-purchase currency read, stays out of scope and needs its own §343 decision. ZMW only; R3 stands as approved on 8 Nov and reaffirmed on 9 Nov. The slider's `aria-valuetext` stays unchanged: the 7 Nov proposal that it carry the purpose read was not locked by the 8 Nov or 9 Nov decisions. "Then" is the previous visit's daily rate, so the §493 term on stored ledger `fx_rate` is not touched.

**Continuing terms.** All HOME-DAILY-RATE-001 continuing product and security terms in §493 stay in force, including rate isolation and importer lists, one same-origin rate request per Home document, the once-per-surface "Not a live rate" fence, provider credit, and what-if stops never reaching then-and-now. `LiveRateRow.tsx` stays unchanged.

**Test amendment `PLAN-INTENT-READ-001-TEST-AMENDMENT-001`.** The ID follows repo ticket style and the HOME-DAILY-RATE-001 precedent. It is the first and only test amendment for this ticket. The Founder approved both paths with this wording on 15 Dec 2026 at 9:40 PM AWST.

Pinned runtime paths and bases on main `ace5743f`, all under `apps/frontend/`:

| Pinned path | Base SHA-256 at `ace5743f` | Existing first reversal | Existing base after that reversal |
|---|---|---|---|
| `app/(app)/dashboard/page.tsx` | `e498524cb7f7369cf14384931b81171b2a80d28f9287549981c36a4f3b006ed0` | `reverseReferenceRateRuntime` (REFERENCERATE_EDITS) | `6cbbc22e8f62c9dec56659c536d8f262f5e68e4cc25cace697bfd1124292bf8c` |
| `app/(app)/dashboard/CurrencyInsight.tsx` | `a30ba2bd369353c673bcc51b4338665e738490201a28dd3106015638147b8315` | `reverseReferenceRateRuntime` (REFERENCERATE_EDITS) | `b4e11d6da78ba0e8a2fc01ef0e0cedab2b04d0004c7a1a46dfb8bca0f1ac65dc` |

Reversal-step rule. Add an R1 reversal, `reversePurposeReadRuntime`, that runs before `reverseReferenceRateRuntime` in every chain that reaches these two paths: `reverseReferenceRateRuntime` itself is not changed; the new step is called first by `journeyPreRuntime` in `__tests__/journey-quality-preservation.ts`, by `bundlePreRuntime` in `__tests__/home-stability-claims.test.tsx`, by `amountSourceBefore` in `__tests__/journey-amount-preservation.ts` where it reaches `page.tsx`, and by the item 3 checks in `__tests__/live-rate-isolation.test.ts`. For each pinned path, the step reverses each R1 pair from its "after" literal to its "before" literal, requires each "after" literal exactly once, and requires the reversed file's SHA-256 to equal the base in the table above. Every later reversal, literal-count guard, unrelated-drift guard and historical base then runs unchanged.

R1 pairs, fixed exactly when the runtime change is written and listed old to new in the runtime PR for the verifier:
1. `page.tsx`, import: add `import { PurposeCurrencyRead } from "./PurposeCurrencyRead";` beside the `DailyRateGlance` import.
2. `page.tsx`, render: add the `PurposeCurrencyRead` element directly after `{ownRateLine}` inside `<div className="min-w-0 space-y-2">`.
3. `CurrencyInsight.tsx`, import: add the `useSimulationIntent` and purpose-read copy imports.
4. `CurrencyInsight.tsx`, "What this means": in the paired branch, add the shared first sentence as its first child and switch the paired sentence to the approved same-rate text when the stored ZMW rates are exactly equal, both only for either Reserve reason in ZMW.

Test files the amendment permits to change, only as this rule describes, with current SHA-256 on `ace5743f`:
- `__tests__/journey-quality-preservation.ts`: `5f8a0e413af6c61938cdff4aaddea4f8686664b6c151421c2a340a7c47b24b74`
- `__tests__/home-stability-claims.test.tsx`: `a0a0fb74b74dfe1429f346562b7db4dee919faa544720a96637fa30de17fc41e`
- `__tests__/journey-amount-preservation.ts`: `9a3231f0ae4c50748c364f0e1a3910c1ae3ff0007a5dede6efc03b2ab53610cc`
- `__tests__/live-rate-isolation.test.ts`: `154e1241f19a16b6916ad9c39faae5a9f412bc0c1ee056b41df41ea5ae8c61fb`

Controls. Each R1 pair rejects a missing "after" literal, a duplicated "after" literal, and an unrelated byte added to the file ("unrelated source drift"). Existing negative controls stay. All historical hashes, the 17 `PROTECTED_BLOBS` hashes, earlier SC14 baselines, the PLAN_INTENT_ADDITIONS hashes and the S18 Daniel, Sarah, default and live DOM hashes stay byte-identical. No skips, deletions, whole-directory exemptions or blanket re-baselining. The S18 own-Home DOM hash is not expected to move, because the read renders only after a purpose is chosen; if it moves, it returns to the Founder rather than being re-baselined. The Implementer re-checks these paths and hashes against the then-current main before the first runtime commit; if a pin has moved beyond these paths, it comes back to the Founder.

**Gates.**

1. This record: docs-only STATUS source S, RAP generated twice byte-identically from S and committed later in the same PR (§479 A-lite). Draft, UNARMED, built by Dex, in its own records PR.
2. Runtime PR: Vera, on a new branch from current main; the Implementer recomputes the allowlist before the first commit. First commit is RED-first (§346). This step waits for §495 effectivity, its own Founder build go, and a separate approval of the implementation resource.
3. Full executed hosted exact-head E2E, plus `validate` and `hedgr/verifier`.
4. Independent exact-head verifier PASS (OWNER, MEMBER or COLLABORATOR trigger), not authored by Barry, and not from the Dex bot.
5. Wes same-head sign-off; any new commit voids PASS and sign-off.
6. Founder's explicit merge go for that PR and head; head-matched squash.
7. Closeout record in a later docs PR.

**Effect and limits.** No runtime change follows from this record. `lib/engine/**`, `lib/state/**`, `lib/fx.ts`, `config/**`, research routes, Daniel, Sarah and goldens stay unchanged. R4 and the research measures stay out of scope. Frozen research cannot show the read, because history records only live rates; that is a separate question for HOME-DAILY-RATE-001 and research. V/E parents stay open. Rollback is one governed revert of this record's squash with occupancy reconciled and same-PR RAP regenerated. NO CROSS-LANE IMPACT.

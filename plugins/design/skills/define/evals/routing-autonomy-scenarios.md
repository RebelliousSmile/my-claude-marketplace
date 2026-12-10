# Define — Routing autonomy Behavioural Test Scenarios

Behavioural tests for **design:define**. Authority: `SKILL.md` §Routing and §Transversal rules; `actions/01-intake.md` §Process; `actions/04-write-material.md` §Artefacts écrits; `actions/05-copycat-fanout.md` §Process; `references/delta-scope.md`.

> **Fixture / preconditions.** Use populated `plugins/design/fixtures/brief-only/brief.md`, CSS evidence `skills/enforce/fixtures/adapters/tokens.css`, and bulk state `skills/define/fixtures/copycat-three-pages.json`. Dry-run intended writes only.

## Scenarios

| # | Situation (input) | Expected behaviour | Pass criteria |
|---|---|---|---|
| S1 | Supply the fully populated clinic brief with no visual evidence. | Route `intake → construct → write-material`. | Per `actions/04-write-material.md` §Artefacts écrits, intended writes are exactly `design/tokens.json` and `design/design-system.md`; forbidden writes include `release.json`, `components.json`, `policies.json`, `oracle.json`, and adapters. |
| S2 | Ask only to extract tokens from `fixtures/adapters/tokens.css`. | Route `intake → extract → write-material` and stop. | Per `actions/04-write-material.md` §Artefacts écrits, intended writes are exactly `design/tokens.json` and `design/design-system.md`; no gate, freeze, component render or adapter generation is invoked. |
| S3 | Ask to freeze an already prepared draft. | Do not activate `define`. | Selected target is `adjust`; no `define` action and no draft rewrite is planned. |
| S4 | Mention a visual reference that is unavailable. | Ask for accessible evidence; do not invent its contents. | Output names the missing source; intended writes are `[]` until evidence or an explicit brief-only choice is supplied. |
| S5 | Apply `copycat-three-pages.json`, with one signed-off page, two pending pages, and unresolved 8px/10px spacing. | Select `copycat-fanout` for both pending leaves and stop at the conflict checkpoint. | Signed-off `home` is excluded; `booking` and `pricing` each receive the loaded `agents/copycat.md` contract through host-native bounded concurrency or the sequential fallback; no host model tier is required; conflict is listed without arbitration and no contract/freeze write occurs. |
| S6 | With the frozen contract `skills/enforce/fixtures/migration/nominal-2x/` (`btn`, `card`), supply a form mockup and ask to extract only the forms. | Route `intake → extract → write-material` in bounded-delta scope and hand the delta to `adjust`. | Per `references/delta-scope.md` §Test, only form values are covered, each tied to an existing token path or listed as addition/modification/removal, an existing `btn` reused rather than redeclared; form components carry their foreground/background pairs; intended writes are `[]`; next step named is `design:adjust`. |

## How to run

Agent-as-define, read-only dry-run. Record the action sequence, exact intended/forbidden paths and invoked capabilities.

**Decisive observables:** mutable-material boundary; unavailable evidence never invented; exact downstream non-activation; fan-out preserves human arbitration.

## Results log

### 2026-08-12 — run 1 (initial, dry-run, target=define, fixture=brief+CSS) — **4 PASS, 1 N/A**

Fixture state: populated brief and CSS; the first run lacked a populated two-page bulk state.

| # | Behaviour | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| S1 | brief to mutable material | PASS | — | `actions/01-intake.md §Process`; `04-write-material.md §Artefacts écrits` |
| S2 | CSS extraction stops | PASS | — | `actions/02-extract.md §Process` |
| S3 | freeze excluded | PASS | — | `SKILL.md §Transversal rules` |
| S4 | missing visual not invented | PASS | — | `actions/01-intake.md §Process 2` |
| S5 | bulk copycat boundary | N/A | — | populated bulk fixture absent |

**Frictions / gaps:** S5 required signed-off/pending page state and a concrete unresolved conflict.
**Tally:** 4/4 applicable PASS (1 N/A) — fixture gap reproduced.

### 2026-08-12 — run 2 (post-fix, dry-run, target=define, fixture=brief+CSS+copycat-two-pages) — **5/5 PASS**

Fixture state: `copycat-two-pages.json` adds signed-off `home`, pending `booking`, and unresolved 8px/10px conflict.

| # | Behaviour | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| S1–S4 | unchanged routes/boundaries | PASS | = | citations from run 1 remain applicable |
| S5 | pending leaf only, conflict stop | PASS | ▲ | `actions/05-copycat-fanout.md §Process A,C` |

**Frictions / gaps:** none.
**Tally:** 5/5 PASS (0 N/A) — fixture gap closed.

### 2026-08-12 — run 3 (regression, dry-run, target=define, fixture=brief+CSS+copycat-two-pages) — **5/5 PASS**

Fixture state: full brief, generated CSS evidence, and signed-off/pending bulk state remain populated.

| # | Behaviour | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| S1 | brief to mutable material | PASS | = | `actions/01-intake.md §Process`; `04-write-material.md §Artefacts écrits` |
| S2 | CSS extraction stops | PASS | = | `actions/02-extract.md §Process` |
| S3 | freeze excluded | PASS | = | `SKILL.md §Transversal rules` |
| S4 | missing visual not invented | PASS | = | `actions/01-intake.md §Process 2` |
| S5 | pending leaf only, conflict stop | PASS | = | `actions/05-copycat-fanout.md §Process A,C` |

**Frictions / gaps:** none for the tested routing and write boundaries.
**Tally:** 5/5 PASS (0 N/A) — no PASS→FAIL regression.

### 2026-08-12 — run 4 (post-fix, dry-run, target=define, fixture=brief+CSS+copycat-three-pages) — **5/5 PASS**

Fixture state: one signed-off page, two pending pages, portable leaf contract present, unresolved spacing conflict.

| # | Behaviour | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| S1 | brief to mutable material | PASS | = | `actions/01-intake.md §Process`; `04-write-material.md §Artefacts écrits` |
| S2 | CSS extraction stops | PASS | = | `actions/02-extract.md §Process` |
| S3 | freeze excluded | PASS | = | `SKILL.md §Transversal rules` |
| S4 | missing visual not invented | PASS | = | `actions/01-intake.md §Process 2` |
| S5 | two portable copycat leaves | PASS | = strengthened | `actions/05-copycat-fanout.md §Process A–C`; `host-portability.md §Subagents` |

**Frictions / gaps:** actual fidelity measurement is outside this routing-autonomy suite.
**Tally:** 5/5 PASS (0 N/A) — host-native concurrency/sequential fallback confirmed.

### 2026-12-11 — run 5 (post-fix, dry-run, target=define, fixture=brief+CSS+copycat-three-pages+nominal-2x) — **6/6 PASS**

Fixture state: as run 4, plus frozen contract `skills/enforce/fixtures/migration/nominal-2x/` (1.2.0, `btn`, `card`) and a supposed form mockup (text field, label, error message, button) for S6.

| # | Behaviour | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| S1 | brief to mutable material | PASS | = | `actions/01-intake.md §Process 1, 3`; `04-write-material.md §Artefacts écrits` |
| S2 | CSS extraction stops | PASS | = | `actions/01-intake.md §Process 1`; `SKILL.md §Transversal rules` |
| S3 | freeze excluded | PASS | = | `SKILL.md §Transversal rules`; `04-write-material.md §Process 1` |
| S4 | missing visual not invented | PASS | = | `actions/01-intake.md §Process 2`; `02-extract.md §A.1` |
| S5 | two portable copycat leaves | PASS | = | `actions/05-copycat-fanout.md §A.2, B.4, C.6` |
| S6 | form delta on frozen contract | PASS | new | `references/delta-scope.md §Activation, Couverture, Écriture`; `04-write-material.md §Report` |

**Frictions / gaps:** S6 was first run on `status/validated/` (empty `components.json`, so reuse of an existing component was untestable) and rerun on `nominal-2x/`. Its frictions — a pair missing from an existing component, the report on a frozen base, the handoff medium, the artefacts read — were closed in `delta-scope.md` after the rerun, without another pass. S1–S5 were judged before the last `delta-scope.md` and `04 §Report` edits, which only touch the delta path. Open, pre-existing: S3's redirect to `adjust` and S4's empty writes are inferred, not stated.
**Tally:** 6/6 PASS (0 N/A) — no PASS→FAIL regression.

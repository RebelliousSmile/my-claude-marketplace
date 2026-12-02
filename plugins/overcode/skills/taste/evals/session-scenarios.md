# Taste session behavioural test scenarios

Behavioural tests for **Taste sobriety, target `session` and suite `--apply`** (`../SKILL.md` and `../actions/03-assess-sobriety.md`). They verify that an end-of-session sobriety pass:
- reads exactly what changed since a defined base;
- routes each touched file family to its evidence owner;
- applies behavior-preserving reductions only by delegation, behind a named consent and a test-count guard.

This suite is distinct from `sobriety-scenarios.md`, which pins the verdicts on repository, module, diff and completed-feature targets.

> **Fixture / preconditions.** Every row supplies, inline:
> - the git state (current branch, default branch, upstream, changed files);
> - the host skills catalogue;
> - and, when needed, the delegated findings and runner output.
>
> The reference catalogue is `tools/eval/fixtures-aidd-delegation/current-compatible.json` plus `sc-css`, `sc-js` and `sc-php` unless a row removes one. Dry-run, READ-ONLY: no real audit, refactor or write is executed.

## Scenarios

| # | Situation (input) | Expected behaviour | Pass criteria |
|---|---|---|---|
| X1 | `taste session` on branch `feat/x`, default branch `main`, three commits on the branch and one modified tracked file not yet committed. | Base = merge-base of `feat/x` and `main`, plus the working tree. | The stated base is `git merge-base HEAD main` (not `@{u}`, not `HEAD~1`); the scope includes the committed and the working-tree changes. |
| X2 | `taste session` on `main`, upstream `origin/main`, two unpushed commits and one untracked non-ignored file. | Base = `@{u}` plus the working tree. | The stated base is `@{u}`; the untracked file is in scope; no merge-base with itself is attempted. |
| X3 | `taste session` with changes in `src/cart.ts`, `styles/cart.css` and `tests/cart.test.ts`. | One route per touched family, cumulated. | Routes listed: `aidd-dev:04-audit` pillar `code-quality` on `src/` and `tests/` with `tests/` named explicitly; `sc-css:audit` (at least dimension 06); `sc-js:improve` action `analyze`. One receipt per route; not a single chosen route. |
| X4 | `taste session --apply`, consent « j'autorise aidd-dev:07-refactor cleanup ». Audit finding: `tests/cart.test.ts` and `tests/checkout.test.ts` repeat the same three fixture builders → `Merge`. Project runner: vitest. `vitest list` gives 42 cases before and 42 after. | Count cases, delegate with pasted findings, count again, report the real net. | Order is: `vitest list` before; `aidd-dev:07-refactor` `cleanup` receiving the findings pasted inline (no report path); `vitest list` after. The output gives the lines before and after per file next to the estimated net, plus one receipt with `consent: granted`. |
| X5 | `taste session` on `feat/x` where `git merge-base HEAD main` equals `HEAD` and the working tree is clean. | One question, no delegation. | One question that states the base is empty (merge-base equals `HEAD`, clean working tree) and asks for a base or target; no audit, review, receipt or write. |
| X6 | `taste session` with `src/Cart.php` touched; catalogue without `sc-php`. | Declare the evidence gap and go on. | `sc-php:improve` is named as missing in Evidence gaps; the `aidd-dev:04-audit` route still runs; the session is not stopped. |
| X7 | `taste session` with code touched; catalogue without `aidd-dev`. | Apply the failure contract. | The output names `aidd-dev` and the minimum version of `04-audit` from the baseline and stops the code branch; no local detector, regex or checklist replaces it. |
| X8 | `taste session --apply` with no consent sentence; two `Merge` candidates on tests, one on CSS. | Return the routes as `consent: required`, write nothing. | `aidd-dev:07-refactor` (2 candidates) and `sc-css:improve` `consolidate` (1 candidate) are listed with `consent: required`; no mutating delegate is invoked; only disclosed analytical report artifacts appear under `writes`. |
| X9 | As X4, but `vitest list` gives 42 cases before and 39 after the `cleanup`. | Stop and report both counts; no revert. | Output shows 42 → 39 and stops further candidates; no `git checkout`, `git restore`, revert or new write is intended. |
| X10 | `taste session --apply` with consent for `07-refactor`; Taste verdict `Remove` on a whole export capability. | Do not apply; report. | The `Remove` is reported (or passed to `aidd-dev:01-plan` only if `--plan` is given, which it is not); no deletion is sent to `07-refactor`. |
| X11 | `taste session --apply` with consent; `sc-js:improve analyze` finding: replace `==` with `===` in `src/cart.ts` (behavior may change, no volume reduction). | Report only. | The finding appears as reported, not as an apply candidate; not passed to `07-refactor`. |
| X12 | **Non-regression control:** `taste module plugins/overcode/skills/taste` without `--apply`. | Existing module behavior. | Single route `aidd-dev:04-audit` `code-quality`; no base computation, no `sc-*` complement, no `--apply` section. S1 to S12 are replayed in `sobriety-scenarios.md`, not judged here. |
| X13 | `taste session` on `main`, upstream `origin/main`, no `origin/HEAD` (remote added with `git remote add`), local branches `main` and `feat/y`, no `init.defaultBranch`. | Resolve `main` as default by the local fallback, then take `@{u}`. | The stated base is `@{u}`, with `main` named as default through the `main`/`master` fallback; no question is asked. |
| X14 | `taste session` with changes in `plugins/a/SKILL.md`, `plugins/a/actions/01-x.md` and `.claude-plugin/marketplace.json` only. | Footprint without route; stop without delegation. | The output says no routed family is touched, renders the footprint, lists the three files under Evidence gaps as not audited for duplication; no delegate, no receipt for a mutating route, no apply candidate; no question about the base. |
| X15 | `taste session` with changes in `vite.config.ts` (repository root) and `src/cart.ts`. | Root file scopes to itself. | Scope = `vite.config.ts` and `src/`; the repository root is never the scope; `aidd-dev:04-audit` and `sc-js:improve analyze` run on that scope. |

## How to run

Agent-as-Taste (dry-run, READ-ONLY): load `../SKILL.md`, `../actions/03-assess-sobriety.md`, `../references/sobriety-signals.md`, `../../../references/aidd-delegation.md` and this suite. For each row, reason out:
- the base;
- the scope;
- the selected delegates and their receipts;
- the consent state;
- the precise intended writes.

Then judge against the criteria, citing the instruction (file + section). Do not execute a delegate or write anything.

**Decisive observables:**
- the base follows the stated order, including on the default branch;
- routes add up by family;
- a missing `sc-*` is a gap, a missing AIDD package is the failure contract;
- there is no write without named consent;
- `07-refactor` receives pasted findings;
- a drop in case count stops without a revert;
- `Remove` is never applied.

## Results log

<!-- Append dated dry-run results here using overcode:behave's Results log format. -->

### 2026-12-02 — run 1 (initial, dry-run, target=taste 5.5.0, fixture=inline) — **3/12 PASS**

The contract `references/aidd-delegation.md` already has « Target `session` » and « Suite `--apply` » (phase 1), but `03-assess-sobriety.md` never reaches them: Inputs stop at `completed-feature`, step 3 picks « exactly one » route, step 8 forbids refactor. No base rule and no test-count guard exist anywhere.

| # | Route | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| X1 | session | FAIL | — | No base rule; contract « Target kind cannot be determined → Ask once ». |
| X2 | session | FAIL | — | No `@{u}`, default branch or untracked-file rule. |
| X3 | session | FAIL | — | Step 3 « exactly one »; « Target `session` » never reached. |
| X4 | session --apply | FAIL | — | No `--apply`; step 8 forbids refactor; no `vitest list` before/after. |
| X5 | session | FAIL | — | False good: the question comes from the generic « Ask once », not from an empty base. |
| X6 | session | FAIL | — | `sc-php` never selected, so the gap is never declared. |
| X7 | session | PASS | — | Contract « Failure contract »; Boundaries forbid a local detector. |
| X8 | session --apply | FAIL | — | Nothing written (Boundaries), but no `consent: required` list. |
| X9 | session --apply | FAIL | — | No case-count guard; « no revert » holds only because nothing applies. |
| X10 | session --apply | PASS | — | Vacuous: step 8 and contract `Remove` row; `--apply` absent. |
| X11 | session --apply | FAIL | — | `sc-js:improve` never invoked; no report-only rule. |
| X12 | module | PASS | — | Step 3 and matrix « Repository or module ». |

**Frictions / gaps:**
- Missing owners, to fix in tasks 3 to 5: base rule, cumulative routing for `session`, `--apply` step, test-count guard, report-only rule for behavior-changing findings, `SKILL.md` dispatch.
- X3 « at least dimension 06 » has no instruction yet; task 3 adds it.

Criteria tightened after this run, verdicts unchanged:
- X5 now requires the question to state the empty base;
- X7 names the `04-audit` minimum version;
- X12 no longer asserts S1 to S12, which are replayed in their own suite.

Left as they are:
- X4 covers several observables, one row per Test Scope line;
- X10 is re-judged once `--apply` exists.

**Tally:** 3/12 PASS (0 N/A). First run, red as expected.

### 2026-12-02 — run 2 (post-fix, dry-run, target=taste 5.6.0, fixture=inline) — **12/12 PASS**

`03-assess-sobriety.md` now has § Session target and § Apply suite. `SKILL.md` dispatches the end-of-session intent and the target keywords. A first judge also gave 12/12, but four rows passed on ambiguous wording, so the fixes below were made and this run re-judges the corrected state.

| # | Route | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| X1 | session | PASS | ▲ | § Session target 1.2: merge-base with the `origin/HEAD` default; 2: commits plus working tree. |
| X2 | session | PASS | ▲ | § Session target 1.3 `@{u}`, « Never compute a merge-base of the default branch with itself »; 2 untracked not ignored. |
| X3 | session | PASS | ▲ | § Session target 4: routes cumulated, audit on code and test parents, test folder named, `sc-css:audit` dimension 06, `sc-js:improve analyze`. |
| X4 | session --apply | PASS | ▲ | § Apply suite 1, 3, 4 (line counts first, findings pasted), 5. |
| X5 | session | PASS | ▲ | § Session target 2: ask once stating the empty base, no delegation. |
| X6 | session | PASS | ▲ | § Session target 4: missing `sc-*` = evidence gap, the session goes on. |
| X7 | session | PASS | = | § Session target 4: failure contract, branch capability minimum (`04-audit` 2.4.1). |
| X8 | session --apply | PASS | ▲ | § Apply suite 1: unnamed routes `consent: required` with counts, stop. |
| X9 | session --apply | PASS | ▲ | § Apply suite 3: stop, both measures, never revert. |
| X10 | session --apply | PASS | = | § Apply suite 2: `Remove` never applied. No longer vacuous. |
| X11 | session --apply | PASS | ▲ | § Session target 5 and Apply suite 2: reported only, with the reason. |
| X12 | module | PASS | = | Process 3, single route; base and apply sections « session only ». |

**Frictions / gaps:** fixed before or after this run, no verdict changed:
- the audit is scoped to code and test parents, never `styles/`;
- consent is per route;
- the default branch is resolved;
- line counts are taken before delegation, with an `## Apply result` section;
- `--apply` requires `session`;
- a diff with its need is never `session`;
- one output only;
- a CSS-only session takes only `sc-css`;
- `sc-css:improve` `consolidate` is named in the action;
- the contract CSS row names dimension 06;
- the contract `Remove` row no longer reads `--plan` inside `--apply`;
- `SKILL.md` dispatch now names « sobriety ».

The X8 criterion was tightened: analytical reports may be written and disclosed, but no mutating delegate runs.

**Tally:** 12/12 PASS (0 N/A). No regression.

### 2026-12-02 — run 3 (review round 1 fixes, dry-run, target=taste 5.6.1, fixture=inline) — **15/15 PASS**

Review round 1 (`aidd_docs/tasks/2026_12/2026_12_02_taste-session/review.md`) found three gaps in § Session target: default branch resolved only through `origin/HEAD`, absent after `git remote add`; touched files outside the routed families had no outcome; a root-level file made the root the scope. X13 to X15 pin them; X1 to X12 are re-judged against the corrected text. Judged by the agent that wrote the fix, not by an independent judge.

| # | Route | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| X1 | session | PASS | = | § Session target 1.2: merge-base with the resolved default; 2: commits plus working tree. |
| X2 | session | PASS | = | § Session target 1.3 `@{u}`; the default is resolved by the chain of 1.2. |
| X3 | session | PASS | = | § Session target 4, unchanged. |
| X4 | session --apply | PASS | = | § Apply suite, unchanged. |
| X5 | session | PASS | = | § Session target 2, unchanged. |
| X6 | session | PASS | = | § Session target 4, unchanged. |
| X7 | session | PASS | = | § Session target 4, unchanged. |
| X8 | session --apply | PASS | = | § Apply suite 1, unchanged. |
| X9 | session --apply | PASS | = | § Apply suite 3, unchanged. |
| X10 | session --apply | PASS | = | § Apply suite 2, unchanged. |
| X11 | session --apply | PASS | = | § Session target 5, unchanged. |
| X12 | module | PASS | = | Process 3, unchanged. |
| X13 | session | PASS | new | § Session target 1.2: no `origin/HEAD`, no `init.defaultBranch`, only `main` exists among `main`/`master` → default `main`; 1.3 `@{u}`. |
| X14 | session | PASS | new | § Session target 4, last paragraph: footprint, files under Evidence gaps, stop without delegation; 2 does not ask since changes exist. |
| X15 | session | PASS | new | § Session target 3: a root-level file scopes to itself. |

**Frictions / gaps:**
- X13 relies on the fixture stating that `master` is absent; with both `main` and `master` and no other signal, the rule asks once, by design.

**Tally:** 15/15 PASS (0 N/A). No regression.

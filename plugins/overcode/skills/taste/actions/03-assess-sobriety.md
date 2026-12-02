# Assess-sobriety

Assesses whether a bounded repository target contains the right functionality and code in the right amount. AIDD supplies specialist evidence; Taste alone owns the product-value and volume verdict.

## Inputs

- `$ARGUMENTS` (required): `<repository | module | diff | completed-feature | session> [--base <ref>] [--plan | --apply]`
- Explicit sobriety intent without a bounded target asks once for one and performs no delegation or write.
- `--plan` and `--apply` are exclusive; given together, ask once which one and do nothing else.
- `--apply` requires `session`; with another target, ask once and do nothing else.

## Output

Return inline:

```md
# Sobriety — <target>

Purpose: <resolved purpose and authority>
Scope: <bounded target>
Base: <session only: ref and how it was chosen>

| Candidate | Verdict | Product value | Known footprint | Gross add | Gross remove | Net | Retained / lost | Confidence | Evidence |
|---|---|---|---|---:|---:|---:|---|---|---|

## Totals

<aggregate known additions, removals, net change, and unknown footprint>

## Apply candidates

<session only: one line per candidate — route, file, estimated gain; findings reported only, with the reason>

## Apply result

<--apply only: per file, lines before and after, real net beside estimated net; test measures before and after>

## Evidence gaps

## Delegation receipts
```

Do not persist a second local report. A delegated AIDD skill may write its required artifact; disclose every path in its receipt.

## Process

1. **Bound.** Require a repository, module, diff, completed feature, or `session`. If missing, ask once and stop before inspection or delegation. For `session`, resolve its base and scope as in [Session target](#session-target) first. A diff supplied with its need is target `diff`, never `session`.
2. **Purpose.** Load `@../references/sobriety-signals.md` and resolve product purpose by its authority order. Record contradictions and missing evidence.
3. **Delegate.** Read `@../../../references/aidd-delegation.md`, resolve through the host catalogue, and choose exactly one evidence route from its `taste assess-sobriety` matrix:
   - repository or module → `aidd-dev:04-audit`, pillar `code-quality`;
   - diff with its need → `aidd-dev:05-review`, axis `relevancy`;
   - completed feature or work with an agreed reference → `aidd-refine:02-challenge`.
   Exception, `session` only: the routes of [Session target](#session-target) add up, one per touched family. Ask once when target kind is genuinely ambiguous. Preserve each report unchanged and record its report paths under `writes`.
4. **Candidates.** Start from delegated findings and explicitly named product capabilities. Trace each named candidate's complete footprint using direct repository references; do not recreate a general audit or language scanner.
5. **Judge.** Apply `Add minimally`, `Retain`, `Simplify`, `Merge`, or `Remove` from the reference. Missing essential behavior may justify positive growth. Missing telemetry never proves uselessness; conflicting purpose or decisive evidence caps confidence at `low` and forbids unconditional removal.
6. **Quantify.** Report gross additions, gross removals, and net surface change across source, tests, configuration, and documentation. Keep unknown footprint explicit. Never rank product value by raw line count.
7. **Return.** Render the inline table, totals, apply candidates for `session`, evidence gaps, unchanged delegated report links, and one receipt per invocation. Make the final classification visibly Taste's verdict, not an AIDD rescore. With `--apply`, the apply suite completes this same output; there is no second one.
8. **Follow up.** Without `--plan` or `--apply`, stop with product source untouched. With `--plan`, pass the completed Taste output to `aidd-dev:01-plan`. With `--apply`, follow [Apply suite](#apply-suite). Never both; never call refactor or implementation directly outside the apply suite.

## Session target

1. **Base**, first that applies:
   1. `--base <ref>`;
   2. on a branch that is not the default branch: `git merge-base HEAD <default>`. The default branch is the first that resolves: the one `origin/HEAD` points to, `git config init.defaultBranch` when that branch exists locally, then whichever of `main` and `master` exists locally; when none or both of the last two resolve, ask once;
   3. on the default branch: `@{u}`; without an upstream, ask once for a base.
   Never compute a merge-base of the default branch with itself. State the base and the rule that chose it.
2. **Changes.** Changed files = commits since the base, plus the working tree: tracked changes and untracked files not ignored. When the base equals `HEAD` and the working tree is clean, or no base resolves, ask once, stating that the base is empty, for a base or a target; no delegation or write.
3. **Scope.** The direct parent folders of the changed files; a changed file at the repository root scopes to itself, never to the root. A duplicate outside them is an evidence gap naming the wider scope that would cover it.
4. **Routes**, cumulated by touched family:
   - code or tests → `aidd-dev:04-audit`, pillar `code-quality`, on the parent folders of the touched code and test files, every touched test folder named. A touched test folder absent from the scope the audit reports having read is an evidence gap, never « no duplicate »;
   - CSS → `sc-css:audit`, dimension 06 `duplication` at least;
   - JavaScript or TypeScript → `sc-js:improve`, action `analyze`; PHP → `sc-php:improve`, action `analyze`.
   CSS is not code here: a session touching only CSS takes only the `sc-css` route. A missing `sc-*` skill is an evidence gap and the session goes on. A missing AIDD skill follows the contract's failure contract for that branch, naming the minimum version of that branch's capability.
   Any other touched file (Markdown, JSON, YAML, configuration) enters the footprint without a route and is listed under Evidence gaps as not audited for duplication. When no touched file belongs to a routed family, say so, render the footprint, and stop: no delegation, no apply candidate.
5. **Apply candidates.** One line per `Merge` or `Simplify` without behavior loss: route that would apply it, file, estimated gain in lines. A delegated finding that does not reduce volume, or may change behavior, is listed as reported only, with that reason.

## Apply suite

Runs only with `--apply`, after the session target.

1. **Consent.** A route runs only when the user's consent sentence names it: `aidd-dev:07-refactor` `cleanup` for code or tests, `sc-css:improve` `consolidate` for CSS. Every route not named is listed with `consent: required` and its number of candidates. When no route is named, stop there. Consent is never inherited from `--plan` or a previous delegation.
2. **Candidates.** Only `Merge` and `Simplify` without behavior loss. Findings reported only stay reported. `Remove` of a capability is never applied; it stays reported.
3. **Test guard**, when a candidate touches a test file:
   - before: list the cases with the project runner (for example `vitest list`, `phpunit --list-tests`, `playwright test --list`), and measure coverage when a coverage tool is already configured;
   - after each delegation: the same measures. Fewer cases or lower coverage → stop the remaining candidates and report both measures; never revert, restore, or check out files;
   - no identifiable runner → test candidates are reported, not passed on.
4. **Delegation.** Record the line count of each candidate file first. `aidd-dev:07-refactor` `cleanup` receives the findings pasted inline, never a report path. `sc-css:improve` `consolidate` receives the `duplication` findings and keeps its own plan validation.
5. **Result.** Per file: lines before and after, the real net beside the estimated net; one receipt per route with its consent state.

## Boundaries

- Assessment never changes source, tests, configuration, product data, or documentation; only the apply suite writes, through its delegates.
- Contract-required AIDD report artifacts are allowed only when disclosed under `writes`.
- Never infer feature value from code size, Git age, absent telemetry, or lack of a direct caller alone.
- Never recommend removing behavior without naming the functional loss and proving essential purpose survives.
- Never add a local code-quality checklist, regex detector, or per-language catalogue.

## Test

- A large uniquely required capability is `Retain`, never removed for size alone.
- A whole-feature `Remove` verdict covers source, tests, configuration, documentation, loss, evidence, net change, and confidence.
- A missing essential capability can be `Add minimally` with justified positive net growth.
- A diff delegates to Review `relevancy`; a repository/module to Audit `code-quality`; completed work to Challenge.
- A missing target causes one question and no delegation or write.
- `session` on a feature branch states the merge-base; on the default branch, `@{u}`; an empty base asks once.
- `--apply` without named consent writes nothing; a drop in test cases stops without revert; `Remove` is never applied.

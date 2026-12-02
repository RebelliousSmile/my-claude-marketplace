# Review: taste, cible `session` et suite `--apply`

## Round 1

- Diff: `main...4868d5f`
- Uncommitted changes: no
- Axes: code, functional, relevancy
- Verdict: changes-requested, because two major findings leave the `session` target without a defined behavior in common repository states

### Criteria

- [x] Phase 1, 1: only the plan folder untracked before work — run.md task 1.1
- [x] Phase 1, 2: unknown-route message recorded — run.md task 1.2 (`catalog missing skill aidd-dev:07-refactor`)
- [x] Phase 1, 3: table carries `aidd-dev:07-refactor`, minimum 2.6.0 — `plugins/overcode/references/aidd-delegation.md:16`
- [x] Phase 1, 4: one route per family for `session`; apply route, `consent: required` and `Remove` fate for `--apply` — `plugins/overcode/references/aidd-delegation.md:100-120`
- [x] Phase 1, 5: guard requires `07-refactor`, fixture declares `aidd-dev` 2.10.0 — `tools/eval/aidd-delegation.mjs:22`, `tools/eval/fixtures-aidd-delegation/current-compatible.json:3`
- [x] Phase 1, 6: `pnpm test` green, both edge cases red, commit asked — run.md task 1.6
- [x] Phase 2, 1: clean tree, behave format read — run.md task 2.1
- [x] Phase 2, 2: dated red run with C1, C2, C3 failing — `plugins/sc-css/skills/improve/evals/consolidate-scenarios.md` run 1 (1/7)
- [x] Phase 2, 3: dimension 06 never `error`, ignores fallbacks and other contexts, cites the intermediate rule on `info` — `plugins/sc-css/skills/audit/actions/01-audit.md:64-76`
- [x] Phase 2, 4: `consolidate` merges re-checked `warning` only, never deletes on audit alone, writes nothing without « oui » — `plugins/sc-css/skills/improve/SKILL.md:49-53`, `plugins/sc-css/skills/improve/actions/02-plan.md:20-22`
- [x] Phase 2, 5: both `scenarios.json` carry positive and negative prompts — `plugins/sc-css/skills/audit/evals/scenarios.json:4-6`, `plugins/sc-css/skills/improve/evals/scenarios.json:4-6`
- [x] Phase 2, 6: 7/7 logged, versions consistent at 0.8.0, CHANGELOG in the bump commit, no push — run.md task 2.6, commit `792acac` (since moved to 0.8.1 by `4868d5f`)
- [x] Phase 3, 1: phases 1 and 2 committed — run.md task 3.1
- [x] Phase 3, 2: dated red run — `plugins/overcode/skills/taste/evals/session-scenarios.md:58-90`
- [ ] Phase 3, 3: base follows the planned order, including on `main` — the order is written (`plugins/overcode/skills/taste/actions/03-assess-sobriety.md:62-66`) but the default branch only resolves through `origin/HEAD`, which this repository does not have; see Findings
- [x] Phase 3, 3: every touched family has its route; a missing `sc-*` does not block — `plugins/overcode/skills/taste/actions/03-assess-sobriety.md:69-73`
- [x] Phase 3, 4: no write without named consent, no `Remove` applied, case drop stops without revert, pasted findings — `plugins/overcode/skills/taste/actions/03-assess-sobriety.md:80-86`
- [x] Phase 3, 5: guard requires the new tokens; `scenarios.json` prompts added — `tools/eval/aidd-delegation.mjs:180`, `plugins/overcode/skills/taste/evals/scenarios.json:94-114`
- [x] Phase 3, 6: 12/12 `session` and 12/12 `sobriety` logged, `pnpm test` green, versions consistent (6.3.0, Codex suffixed, taste 5.6.0), CHANGELOG in the bump commit, no push — run.md task 3.6, commit `78840a2`
- Unverified at runtime: every behave verdict — dry-run judges on inline fixtures; a real `taste session` run on this repository would show the base, the routes and the receipts actually produced

### Assumptions

- `aidd-dev:07-refactor` `cleanup` accepts pasted findings and skips its scan — holds, checked at `C:\Users\fxgui\.claude\plugins\cache\aidd-framework\aidd-dev\2.10.0\skills\07-refactor\actions\03-cleanup.md:7`
- The default branch is the one `origin/HEAD` points to — finding: `git rev-parse origin/HEAD` fails in this repository, whose `origin` exists, checked at `plugins/overcode/skills/taste/actions/03-assess-sobriety.md:64`
- Every changed file belongs to code, tests, CSS, JS/TS or PHP — finding: Markdown, JSON and config files have no route, checked at `plugins/overcode/skills/taste/actions/03-assess-sobriety.md:69-73`
- Consent is never inherited — holds, the session matrix points to the legacy-flags rule, checked at `plugins/overcode/references/aidd-delegation.md:120` and `:129`
- `sc-css:improve` reads the report that `sc-css:audit` writes — holds, both use `aidd_docs/tasks/audits/`, checked at `plugins/sc-css/skills/audit/SKILL.md:41` and `plugins/sc-css/skills/improve/actions/01-analyze.md:9`

### Findings

- `plugins/overcode/skills/taste/actions/03-assess-sobriety.md:64` : the default branch is resolved from `origin/HEAD` alone. `origin/HEAD` is only set by `git clone`, never by `git remote add` (the path `overcode:alias gitit` takes), and it is absent here: `git rev-parse origin/HEAD` → `unknown revision`. The rule then asks once on a feature branch, and rule 3 (« on the default branch ») cannot tell that `main` is the default, so the plan's main case (work on `main`, `@{u}`) asks too. Proof: the plan decision `plan.md:54` (« Le dépôt se travaille souvent sur `main` ») against the failed `git rev-parse origin/HEAD` in this repository. → resolve the default as `origin/HEAD`, else `git config init.defaultBranch`, else the one of `main` / `master` that exists locally; ask once only when none resolves — 🟡 major
- `plugins/overcode/skills/taste/actions/03-assess-sobriety.md:69-73` : the routes cover code, tests, CSS, JS/TS and PHP; a changed file outside these families (Markdown, JSON, YAML, config) gets no route, no evidence gap and no stated outcome. A session touching only such files has changes (step 2 does not ask) but no route (step 4 selects nothing), so the output is undefined. In this marketplace, a session is mostly `SKILL.md`, actions, evals and manifests. Proof: `sobriety-signals.md` footprint counts documentation and configuration, yet `03-assess-sobriety.md:69-73` routes none of them. → add a line: other touched files enter the footprint without a route and are listed under Evidence gaps; a session with no routed family says so and stops, with no delegation — 🟡 major
- `plugins/overcode/skills/taste/actions/03-assess-sobriety.md:68` : the scope is the direct parent folder of each changed file, so one changed root-level code file (`index.ts`, `vite.config.ts`) makes the repository root the scope, which is the whole-repository audit the plan meant to avoid. Proof: `plan.md:55` (« Tout le dépôt coûterait un audit complet à chaque séance »). → for a root-level file, scope the file itself, not the root — 🟢 minor

### Limits

- The branch also carries `c80ee2b` (eval fix for Git Bash and Python UTF-8), committed on `fix/eval-control-debrief` and inherited here; merging this branch merges it too. Whether it should land through its own branch first is a merge-order decision.
- The new `expect_target` keys in `plugins/overcode/skills/taste/evals/scenarios.json` are read by no runner (`tools/eval/coverage.mjs:189` reads `expect_action` only), like the existing `expect_proposed_delegate` and `expect_consent` keys. Only a routing judge that reads these keys would test them.
- `--apply` with consent but no candidate is not described. The likely reading is an empty `## Apply result` with no delegation; a behave row would settle it.

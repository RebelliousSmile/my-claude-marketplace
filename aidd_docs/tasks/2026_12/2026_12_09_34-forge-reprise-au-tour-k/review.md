# Review: forge reprend au tour k depuis le disque

## Round 1

- Diff: `main...a8f43ff`
- Uncommitted changes: yes
- Axes: code, functional, relevancy
- Verdict: changes-requested, because one major finding: a correction round never gets its own registry row, so the resume state the issue asks for is wrong from the second round of a single run.

### Criteria

- [x] Resume at the right round with the right count and the carried findings — `plugins/overcode/skills/alias/actions/10-forge.md:19-30` (table of resume, `Corrections made` = `corrected` rounds), judged on S31, S33 in `plugins/overcode/skills/alias/evals/forge-loop-scenarios.md`
- [x] 3 corrections already made and a round needing a 4th: stop `correction cap` — `10-forge.md:53` (« fewer than 3 corrections were made, counted in `forge.md` ») and `10-forge.md:54`, S32
- [x] Report of a resumed run has the same fields — `10-forge.md:56-69` (same eight fields, one added sentence), S40
- [x] Ambiguous disk state: stop before writing, with the reason, never from the start — `10-forge.md:21-25` and `:54`, S34, S35, S36, S42
- [x] Run stopped mid-round resumes without redoing `done` phases — `10-forge.md:27-28` (`open`, `routed`) and `:31` (« a phase already `done` is never rebuilt »), S37, S38, S41
- [x] Last round without blocking defect: review and challenge redone on the current diff before `clean` — `10-forge.md:26` (`closed` → next round, whose steps 3-4 run), S39
- Unverified at runtime: every criterion above — the scenarios are judged by reading the contract (`forge-loop-scenarios.md`, run 9); no `forge` run was executed against a real plan interrupted mid-round.

### Assumptions

- `02-implement` and `validate-plan` leave an unknown sibling `forge.md` alone — holds, checked in the plan's Decisions and by `validate-implement.cjs` exiting 0 on this folder with no `forge.md` present; limit: not checked with a `forge.md` present.
- Every route of the loop passes through step 1 before it adds a row — does not hold for a round that follows a correction, checked at `10-forge.md:30` and `:53`.
- The guard keeps the token — holds, `node tools/eval/aidd-delegation.mjs` fails with `missing route token forge.md` once the token is removed from the contract.

### Findings

- `plugins/overcode/skills/alias/actions/10-forge.md:53` : step 6 ends « Go back to step 2 » and the only instruction that adds a round's row is in step 1 (`:30`), so after a correction no row exists for the next round, its `routed` and `corrected` states have no row to be set on, and an interruption in that round leaves a registry whose last row is the previous round `corrected` while the review, challenge and routing of the new round are lost, proof `10-forge.md:30` and `:53` → at the end of step 6, open the next round's row (`open`, its `Corrections before` and `Phases before`) before going back to step 2 — 🟡 major
- `plugins/overcode/skills/alias/evals/forge-loop-scenarios.md:226` and `:241` : the run 9 journal counts 45 scenarios (« 43/45 », « 45/45 ») and `run.md:14` repeats it, while the suite stops at S44, proof `forge-loop-scenarios.md` table rows S1 to S44 → first pass 41/43, after correction 44/44 — 🟢 minor
- `plugins/overcode/skills/alias/actions/10-forge.md:24` : a `review.md` left by a manual `/aidd-dev:05-review` before any `forge` stops the run with « plan already reviewed by an earlier `forge` », which is false for it, and the stop names no way out, proof `10-forge.md:24` → word the motif without the claim (« `review.md` present, no `forge.md` ») and name the way out (add `forge.md` or remove the report) — 🟢 minor
- `plugins/overcode/skills/alias/actions/10-forge.md:53` : a `plan check` stop after `01-plan` wrote a valid `phase-<n>.md` closes the row without `corrected`, so the phase is not counted in `Corrections before` of the next round and the cap can allow one correction more than 3, proof `10-forge.md:26` (next round counts `corrected` rounds only) → write the phases added to the closed row and count them — 🟢 minor

### Limits

- Behaviour of `/aidd-dev:01-plan` under the constraint, and whether it asks anything when a `forge.md` sits in its folder — a real run against a plan with a registry would show it.
- Whether `endtask` step 3 meets an untracked `forge.md` before commit — `02-endtask.md:59` lists it as expected tracked; a run of `endtask` on this plan would show it.

## Round 2

- Diff: `main...a8f43ff`
- Uncommitted changes: yes
- Axes: code, functional, relevancy
- Verdict: approve, because every Done-when criterion is met and the one finding left is minor.

### Criteria

- [x] Resume at the right round with the right count and the carried findings — `plugins/overcode/skills/alias/actions/10-forge.md:19-30` (table of resume; `Corrections made` = `corrected` rounds; the round after a correction has its row from `:53`), S31, S33, S45
- [x] 3 corrections already made and a round needing a 4th: stop `correction cap` — `10-forge.md:51` (`routed` only « fewer than 3 corrections were made ») and `:54`, S8, S32
- [x] Report of a resumed run has the same fields — `10-forge.md:56-69` (same eight fields; `Open To decide` reads every round), S40, S47
- [x] Ambiguous disk state: stop before writing, with the reason, never from the start — `10-forge.md:23-25` and `:54` (« a stop of step 1 before the round resumes or opens … writes nothing »), S34, S35, S36, S42, S48
- [x] Run stopped mid-round resumes without redoing `done` phases — `10-forge.md:27-28` and `:31`, S37, S38, S41, S46, S49
- [x] Last round without blocking defect: review and challenge redone on the current diff before `clean` — `10-forge.md:26` (`closed` → next round, whose steps 3-4 run), S39
- Unverified at runtime: every criterion above — the scenarios are judged by reading the contract (`forge-loop-scenarios.md`, runs 9 and 10); no `forge` run was executed against a real plan interrupted mid-round.

### Assumptions

- `02-implement` and `validate-plan` leave an unknown sibling `forge.md` alone — holds, `validate-implement.cjs` and `validate-plan.cjs` both exit 0 on this folder with `forge.md` present.
- The guard keeps `registry missing` — holds, `node tools/eval/aidd-delegation.mjs` exits 1 with `missing route token registry missing` once the motif is changed, and 0 once restored (`run.md` run 2, task 4.8).
- `IMPLEMENT-03` accepts the plan status the constraint now asks for — holds, `10-forge.md:53` says `in-progress`, and `progress.cjs:13` forbids `pending` only with a phase `in-progress` or `done`.
- `Stop` holds the stop that concerns the `routed` row read at `10-forge.md:28` — does not hold once a later stop has been resolved, checked at `10-forge.md:54` (the only write) and `assets/forge-ledger.md:19-21`.

### Findings

- `plugins/overcode/skills/alias/actions/10-forge.md:28` : the resume of a `routed` round tests whether `Stop` holds a `plan check`, but `Stop` is written at a stop only (`:54`) and never cleared: a `plan check` accepted and redone in round 1 stays in `Stop`, so a later interrupted `routed` round, with no stop of its own, shows that old ✗ line and asks for its acceptance, proof `10-forge.md:54` and `assets/forge-ledger.md:19-21` → clear `Stop` when the redone call is approved or a round opens — 🟢 minor

### Limits

- Behaviour of `/aidd-dev:01-plan` under the constraint with a `forge.md` in its folder — a real run against a plan with a registry would show it.
- Whether `endtask` step 3 meets an untracked `forge.md` before commit — `02-endtask.md:59` lists it as expected tracked; a run of `endtask` on this plan would show it.
- The `Stop` field lists no value for a missing package or skill (`10-forge.md:12`) nor for a stop of `05-review` or `02-challenge` other than « no work » (`:32-36`) — it predates the diff, and the delegation contract's failure rules may name them; reading that contract's failure table would settle it.

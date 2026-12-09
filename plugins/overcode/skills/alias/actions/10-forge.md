# Forge

Fires the pre-crafted prompt that **implements a grounded plan, then reviews and challenges the diff against the issue**, correcting through new phases of the same plan until a round finds no blocking defect.

The issue is the reference and never moves; the plan only grows. `forge` never reopens the intent, never pushes and never merges: `endtask` closes.

## Context required

- An issue `#N` and its plan, ideally from `ground`. Without a number, the plan in context, with this warning in the report: *"No contract: the stop is less reliable."* If neither, ask before firing: *"Which plan should I implement?"*
- The run's state lives in `forge.md`, in the plan's folder, shaped by `@../assets/forge-ledger.md`: relaunched in a fresh session, `forge` resumes from it.
- Firing `forge` is the consent to implement the plan and the correction phases it adds: receipts carry `consent: granted`.
- Resolve `aidd-pm:01-ticket-info`, `aidd-dev:02-implement`, `aidd-dev:05-review`, `aidd-refine:02-challenge` and `aidd-dev:01-plan` through `@../../../references/aidd-delegation.md`. A missing package or skill stops the run under that contract's failure rules; without `aidd-pm`, only the run without a number remains.

## Prompt

Execute the following workflow verbatim. A proof is a `file:line`, or a command and its output.

1. **Source.** `#N`: read it with `/aidd-pm:01-ticket-info`; its body is the reference for every later step. The plan is the one feature folder under `aidd_docs/tasks/` whose `plan.md` `Source:` names `#N` or its issue URL. Unreadable: stop and report it. No plan: stop and propose `ground #N`. Several: ask which.
   **Resume.** Read `forge.md` in that folder. Before any write:

   | `forge.md` | Do |
   | --- | --- |
   | Absent, no `review.md` | Round 1, no correction made |
   | Absent, `review.md` present | Stop: *registry missing: `review.md` present without `forge.md`*; to restart from round 1, delete `review.md`, else restore `forge.md` |
   | Unreadable, a `Format` other than 1, or a `corrected` round while `review.md` or `challenge.md` is missing | Stop with that reason; never restart from round 1 |
   | Last round `corrected` or `closed` | Next round: last plus 1 |
   | Last round `open` | Resume that round at step 2 |
   | Last round `routed` | Check every phase the interrupted call wrote past the round's `Phases before` (the `phase-<n>.md` numbered above it and their rows in `plan.md`): a `done` one stops on `plan check` with it as the ✗ line, before any removal. When `Stop` holds a `plan check`, show its ✗ line and wait for the user to accept it; refused, stop again on `plan check` with the same ✗ line. Then list the files and rows to remove, if any, and wait for the user's consent before removing them; refused, stop on `state refused` naming those paths. Then redo step 6 (record, call, comparison) with the row's findings as its source, without counting it again |

   Corrections made are the `corrected` rounds, whatever their session. A round's row is added, `open`, when the round opens, with its `Corrections before` and `Phases before`, the highest phase number of the plan's Phases table: here for a new round, at the end of step 6 for the round that follows a correction (the first round creates `forge.md`); a resumed round keeps its row. A To decide open in an earlier round is settled, and moves to `To decide settled` in the row of the round that carries on, when the message that relaunches `forge` answers it; otherwise it stays open. Then carry on. Every receipt is appended to `Receipts` as it returns, a receipt that returns before the row exists is kept and appended with it, and the one of step 6's call comes after its last comparison.
2. **Implement.** The plan is not `implemented`: run `/aidd-dev:02-implement` on it; a phase already `done` is never rebuilt. `replan needed`: stop and propose `ground #N`. Any other stop or question: stop and report it.
3. **Review.** Run `/aidd-dev:05-review` on the feature branch (the one `02-implement` names, else the current one; on the default branch, ask which) against its default branch, every axis, the plan and the issue's Done-when as criteria, its report in the plan's folder. No work to review: stop and report.
4. **Challenge.** Run `/aidd-refine:02-challenge` with that branch as the work, run when it can run, the issue body as what it was asked to do, its report in the plan's folder, techniques:
   - Falsify the claims, against each Done-when;
   - Failure paths;
   - Assumptions check: what the diff takes from its callers, inputs and data is read where it is produced, the command and its output kept as the proof.
5. **Route** each finding of the round on the first row that matches; a defect named by both counts once:

   | Finding | Do |
   | --- | --- |
   | Shows, with its proof, that the issue itself cannot hold against the code | Stop; propose `delve #N` |
   | Matches, by its proof `file:line` or its criterion, a finding an earlier correction carried (the `Findings carried` of the `corrected` rounds, whatever their session), with its proof | Stop: the correction does not converge |
   | Review finding or unmet criterion that keeps the verdict from `approve`, with its proof | Into the round's correction |
   | Challenge deal-breaker against the issue, with its proof | Into the round's correction |
   | Either of the two above without proof | Note: dropped for lack of evidence |
   | To decide, with a recommendation | Joins the round's correction, reported as *settled* with the recommendation and its reason; without a correction to join, Note: settled, not applied |
   | To decide, without a recommendation | Question for the user, in the report |
   | Other review finding, or suggestion within the issue's scope | Joins the round's correction; without one, Note |
   | Suggestion outside the scope | Note |

   Then record the round's To decide settled and open and its Notes in its row; when a correction is decided and fewer than 3 corrections were made, set it to `routed` with the findings carried and their proof; a stop of this step or at the cap leaves it `open`.

6. **Correct.** A correction is one round's single `/aidd-dev:01-plan` call, whatever the number of findings it carries. The round has one and fewer than 3 corrections were made, counted in `forge.md`: record the content of `plan.md`, every `phase-<n>.md` and `forge.md`, and the output of `git status --porcelain --untracked-files=all`, then run `/aidd-dev:01-plan` with the round's findings as the source, in that folder, under this constraint: *"Write only `phase-<last+1>.md` onward, add their rows to the existing Phases table of `plan.md` and set its `status: in-progress`; no other line of `plan.md` and no `done` phase changes; validation findings on existing phases are reported, not fixed."* Then compare with the record. Allowed: the new `phase-<last+1>.md` onward and, in `plan.md`, their rows and `status: in-progress`. Every other change is a ✗ line: a recorded file changed beyond what is allowed, a path in the status and not in its recorded output. Undo the ✗ lines, and only them: a recorded file gets back its recorded content, `plan.md` keeping its allowed lines; any other tracked file, `git restore --source=HEAD --staged --worktree`; any other untracked file is deleted, then each directory those deletions left empty; never touch another path of the recorded output. When the call asked the user anything beyond its closing approval question, list the undo and wait for consent before doing it; a refused undo is never done later: stop, the refused paths being the ✗ line. Approve when the added phases and that comparison show no ✗ line, else ask it to correct once under the same constraint, compare and undo again, then stop if one remains. Approved: set the round's row to `corrected`, with the phases added, then add the next round's row, `open`, with its `Corrections before` and `Phases before`. Go back to step 2.
7. **Stop** and report at a stop of steps 1 to 6; at the first round that routes no correction, `clean` when the review approves and no proven deal-breaker remains, else `unresolved`; or at a round that needs a correction after 3 corrections, counted in `forge.md` whatever their session. A stop writes `Stop` and sets the round's `open` row to `closed`; a `routed` row stays `routed` (a `plan check`, or a removal refused on resume), a `corrected` row stays; a stop of step 1 before the round resumes or opens (source, plan or registry absent, unreadable, of an unknown format or inconsistent) writes nothing.

## Report

| Field | Value |
| --- | --- |
| Plan | path, with the phases each correction added; on a plan-check stop, the ✗ line |
| Review | path of `review.md`, final verdict |
| Challenge | path of `challenge.md` |
| Rounds | per round: corrections, findings joined, To decide settled by a recommendation, To decide open |
| Notes | out-of-scope suggestions, findings dropped for lack of evidence, findings and in-scope suggestions left without a correction to join, To decide settled and not applied |
| Open To decide | count of the questions open in any round, a question raised again counting once; the questions close the message (transversal rules) |
| Stop | clean, unresolved, issue unreadable, no plan, plan unreadable, implement stop (its reason), replan needed, no work, plan check, issue to revise, no convergence, correction cap, or state refused (its reason) |
| Receipts | one delegation receipt per invocation |

A resumed run reports like a run in one go: `Plan`, `Rounds`, `Notes` and `Receipts` read every round of `forge.md`, whatever its session, `Open To decide` every round's, a question raised again counting once (every round runs review and challenge again); `Review` and `Challenge` read the files.

Next, when the stop is clean and no To decide is open in any round: `endtask`.

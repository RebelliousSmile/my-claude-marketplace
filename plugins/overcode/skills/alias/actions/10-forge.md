# Forge

Fires the pre-crafted prompt that **implements a grounded plan, then reviews and challenges the diff against the issue**, correcting through new phases of the same plan until a round finds no blocking defect.

The issue is the reference and never moves; the plan only grows. `forge` never reopens the intent, never pushes and never merges: `endtask` closes.

## Context required

- An issue `#N` and its plan, ideally from `ground`. Without a number, the plan in context, with this warning in the report: *"No contract: the stop is less reliable."* If neither, ask before firing: *"Which plan should I implement?"*
- Firing `forge` is the consent to implement the plan and the correction phases it adds: receipts carry `consent: granted`.
- Resolve `aidd-pm:01-ticket-info`, `aidd-dev:02-implement`, `aidd-dev:05-review`, `aidd-refine:02-challenge` and `aidd-dev:01-plan` through `@../../../references/aidd-delegation.md`. A missing package or skill stops the run under that contract's failure rules; without `aidd-pm`, only the run without a number remains.

## Prompt

Execute the following workflow verbatim. A proof is a `file:line`, or a command and its output.

1. **Source.** `#N`: read it with `/aidd-pm:01-ticket-info`; its body is the reference for every later step. The plan is the one feature folder under `aidd_docs/tasks/` whose `plan.md` `Source:` names `#N` or its issue URL. Unreadable: stop and report it. No plan: stop and propose `ground #N`. Several: ask which.
2. **Implement.** The plan is not `implemented`: run `/aidd-dev:02-implement` on it. `replan needed`: stop and propose `ground #N`. Any other stop or question: stop and report it.
3. **Review.** Run `/aidd-dev:05-review` on the feature branch (the one `02-implement` names, else the current one; on the default branch, ask which) against its default branch, every axis, the plan and the issue's Done-when as criteria, its report in the plan's folder. No work to review: stop and report.
4. **Challenge.** Run `/aidd-refine:02-challenge` with that branch as the work, run when it can run, the issue body as what it was asked to do, its report in the plan's folder, techniques:
   - Falsify the claims, against each Done-when;
   - Failure paths;
   - Assumptions check: what the diff takes from its callers, inputs and data is read where it is produced, the command and its output kept as the proof.
5. **Route** each finding of the round on the first row that matches; a defect named by both counts once:

   | Finding | Do |
   | --- | --- |
   | Shows, with its proof, that the issue itself cannot hold against the code | Stop; propose `delve #N` |
   | Matches, by its proof `file:line` or its criterion, a finding an earlier correction carried, with its proof | Stop: the correction does not converge |
   | Review finding or unmet criterion that keeps the verdict from `approve`, with its proof | Into the round's correction |
   | Challenge deal-breaker against the issue, with its proof | Into the round's correction |
   | Either of the two above without proof | Note: dropped for lack of evidence |
   | To decide, with a recommendation | Joins the round's correction, reported as *settled* with the recommendation and its reason; without a correction to join, Note: settled, not applied |
   | To decide, without a recommendation | Question for the user, in the report |
   | Other review finding, or suggestion within the issue's scope | Joins the round's correction; without one, Note |
   | Suggestion outside the scope | Note |

6. **Correct.** A correction is one round's single `/aidd-dev:01-plan` call, whatever the number of findings it carries. The round has one and fewer than 3 corrections were made: record the content of `plan.md` and every `phase-<n>.md` of the plan's folder and the output of `git status --porcelain --untracked-files=all`, then run `/aidd-dev:01-plan` with the round's findings as the source, in that folder, under this constraint: *"Write only `phase-<last+1>.md` onward, add their rows to the existing Phases table of `plan.md` and set its `status: pending`; no other line of `plan.md` and no `done` phase changes; validation findings on existing phases are reported, not fixed."* Then compare with the record. Allowed: the new `phase-<last+1>.md` onward and, in `plan.md`, their rows and `status: pending`. Every other change is a ✗ line: a recorded file changed beyond what is allowed, a path in the status and not in its recorded output. Undo the ✗ lines, and only them: a recorded file gets back its recorded content, `plan.md` keeping its allowed lines; any other tracked file, `git restore --source=HEAD --staged --worktree`; any other untracked file is deleted, then each directory those deletions left empty; never touch another path of the recorded output. When the call asked the user anything beyond its closing approval question, list the undo and wait for consent before doing it; a refused undo is never done later: stop, the refused paths being the ✗ line. Approve when the added phases and that comparison show no ✗ line, else ask it to correct once under the same constraint, compare and undo again, then stop if one remains. Go back to step 2.
7. **Stop** and report at a stop of steps 1 to 6; at the first round that routes no correction, `clean` when the review approves and no proven deal-breaker remains, else `unresolved`; or at a round that needs a correction after 3 corrections.

## Report

| Field | Value |
| --- | --- |
| Plan | path, with the phases each correction added; on a plan-check stop, the ✗ line |
| Review | path of `review.md`, final verdict |
| Challenge | path of `challenge.md` |
| Rounds | per round: corrections, findings joined, To decide settled by a recommendation, To decide open |
| Notes | out-of-scope suggestions, findings dropped for lack of evidence, findings and in-scope suggestions left without a correction to join |
| Open To decide | count; the questions close the message (transversal rules) |
| Stop | clean, unresolved, issue unreadable, implement stop (its reason), replan needed, no work, plan check, issue to revise, no convergence, or correction cap |
| Receipts | one delegation receipt per invocation |

Next, when the stop is clean and no To decide is open: `endtask`.

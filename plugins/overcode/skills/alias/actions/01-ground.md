# Ground

Fires the pre-crafted prompt that **plans an issue, then challenges the plan against the issue and the current code** until a round finds no deal-breaker.

The issue is the reference and never moves: the plan changes, what it must achieve does not. `ground` never reopens the intent and never implements.

## Context required

- An issue `#N` ready to plan, ideally written by `delve`. Without a number, the task in context, with this warning in the report: *"No contract: the stop is less reliable."* If neither, ask before firing: *"Which issue should I plan?"*
- Resolve `aidd-pm:01-ticket-info`, `aidd-dev:01-plan` and `aidd-refine:02-challenge` through `@../../../references/aidd-delegation.md`. A missing package or skill stops the run under that contract's failure rules; without `aidd-pm`, only the run without a number remains.

## Prompt

Execute the following workflow verbatim.

1. **Source.** `#N`: read it with `/aidd-pm:01-ticket-info`; its body is the reference for every later step.
2. **Ready to plan.** The issue has a Target, a Done-when and no `- TBD:`. Otherwise stop, name what is missing and propose `delve #N`.
3. **Plan.** Run `/aidd-dev:01-plan` with the issue as its source, into `aidd_docs/tasks/<yyyy_mm>/<yyyy_mm_dd>_<N>-<slug>/`. Then run `ls <plan_path>`; if absent, write it again and rerun `ls` until it is found.
4. **Challenge.** Run `/aidd-refine:02-challenge` with the plan as the work and the issue body as what it was asked to do, techniques:
   - Assumptions check: every file, symbol, schema or behavior the plan takes as existing is read in the code, the command and its output kept as evidence;
   - Failure paths;
   - Falsify the claims, against each Done-when.

   The plan's form is checked by the `aidd-dev` hook; the challenge judges its substance only.
5. **Route** each finding of the round:

   | Finding | Do |
   | --- | --- |
   | Deal-breaker against the issue or the code, with its command and output or its lines | Fix the plan; it opens a new round |
   | Deal-breaker about the code with no evidence | Dropped from the loop, listed in the report |
   | Deal-breaker showing the issue itself cannot hold against the current code | Stop; report it and propose `delve #N` |
   | Suggestion within the issue's scope | Apply it in this round; it never opens a round on its own |
   | Suggestion outside the scope | Note |
   | To decide, with a recommendation | Apply the recommendation in this round with the plan's other fixes; it never opens a round on its own. Reported as *settled*, with the recommendation and its reason |
   | To decide, without a recommendation | Question for the user, in the report |
   | Already handled in an earlier round | Reported, never handled again |

6. **Stop** at the first round without a deal-breaker, at a deal-breaker against the issue, or after 5 rounds: pause and report.

## Report

| Field | Value |
| --- | --- |
| Plan | path |
| Challenge | path of `challenge.md` |
| Rounds | per round: deal-breakers, suggestions applied, To decide settled by a recommendation, To decide open |
| Notes | out-of-scope suggestions, findings dropped for lack of evidence |
| Open To decide | count; the questions close the message (transversal rules) |
| Stop | no deal-breaker, issue to revise, or round cap |

Next, once the open To decide are settled: `forge #N`.

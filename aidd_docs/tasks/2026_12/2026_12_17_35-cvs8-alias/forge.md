Issue: #35
Format: 1

## Rounds

| Round | Corrections before | Phases before | Phases added | Findings carried | To decide settled | To decide open | Notes | State |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | 4 | phase-5.md | 11-cvs8.md:57 `pull --ff-only` advances the wrong branch (review, challenge); 11-cvs8.md:44 detached-HEAD clean worktree deleted, commits dangling (review, challenge); 11-cvs8.md:52 `branch -d` refused when the main worktree is on production (challenge); 11-cvs8.md:31 `gh pr list` limited to 30 (challenge); cvs8-scenarios.md:13 Done-when 1 and 4 without scenario, plus one scenario per new case (review, challenge); fixture.md:10 commit without identity (review); aliases.md:154 section after Voir aussi (review) | ignored files in a clean worktree → recommendation applied: list them, submit the worktree when one is not a dependency or build folder | none | Limits not corrected: `gh pr list` on a non-GitHub host or without remote untested; no judged suite run recorded | corrected |
| 2 | 1 | 5 | phase-6.md | 11-cvs8.md:45 and :58, cvs8-scenarios.md:47 (S35): a clean linked worktree holding development is removed in step 6 before step 8 reaches it, so S35 "kept" and the step 8 linked-worktree case contradict the table; criterion 3.2 unmet (review round 2, challenge round 4, named by both, counted once) | clean linked worktree holding production or development is removed like any clean one → recommendation applied: S35 expects the removal then `git fetch <remote> <dev>:<dev>`, the step 8 linked-worktree case is limited to a locked or submitted worktree | none | Limits not corrected: `gh pr list` on a non-GitHub host or without remote untested; no judged suite run recorded; step 1 unreachable-remote refusal precedes the choice of the treated remote | corrected |
| 3 | 2 | 6 | phase-7.md | 11-cvs8.md:46 and :53, cvs8-scenarios.md:21 (S9): a merged local branch held by a worktree the run keeps is marked deletable without agreement and `git branch -d` is refused by git (`cannot delete branch … used by worktree`, exit 1), while S9 expects its branch kept with no instruction stating it (review round 3, challenge round 5, named by both, counted once) | branch held by a kept worktree stays with it, classed and submitted with it → recommendation applied: a row of step 5 before the local-branch row and a sentence in step 6 | none | Limits not corrected: `gh pr list` on a non-GitHub host or without remote untested; no judged suite run recorded; step 1 unreachable-remote refusal precedes the choice of the treated remote | corrected |
| 4 | 3 | 7 | none | none | none | none | To decide settled and not applied (3 corrections used): answer "remove" at step 7 for a dirty or locked worktree meets `11-cvs8.md:79` (no `--force`, no unlock) and git refuses (exit 128), S31 (`cvs8-scenarios.md:43`) expects it removed after "discarding" with no instruction saying who discards → recommendation: the action never removes a dirty or locked worktree, it tells the user to empty or unlock it and rerun (challenge round 6); pre-existing, no data lost, not aggravated by phase 7. Implement slip fixed before the review round: the "Local branch" row of step 5 had lost its indentation (table split from list item 5), `pnpm test` exit 0 after the fix. Limits not corrected: `gh pr list` on a non-GitHub host or without remote untested; no judged suite run recorded (41 scenarios); step 1 unreachable-remote refusal precedes the treated-remote choice | closed |

## Receipts

- capability: implement
  delegated_to: aidd-dev:02-implement
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md
  writes: plugins/overcode/skills/alias/actions/11-cvs8.md, plugins/overcode/skills/alias/SKILL.md, plugins/overcode/skills/alias/evals/scenarios.json, plugins/overcode/skills/alias/evals/cvs8-scenarios.md, plugins/overcode/skills/alias/evals/fixtures/cvs8-repo/fixture.md, plugins/overcode/docs/aliases.md, plugins/overcode/docs/concepts.md, plugins/overcode/README.md, plugins/overcode/CHANGELOG.md, plugins/overcode/.claude-plugin/plugin.json, plugins/overcode/.codex-plugin/plugin.json, .claude-plugin/marketplace.json, run.md, phase statuses
  consent: granted
  local_follow_up: none
- capability: review
  delegated_to: aidd-dev:05-review
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/review.md
  writes: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/review.md
  consent: not-required
  local_follow_up: none
- capability: challenge
  delegated_to: aidd-refine:02-challenge
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/challenge.md
  writes: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/challenge.md
  consent: not-required
  local_follow_up: none
- capability: plan
  delegated_to: aidd-dev:01-plan
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/phase-5.md
  writes: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/phase-5.md, aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/plan.md
  consent: granted
  local_follow_up: none
- capability: implement
  delegated_to: aidd-dev:02-implement
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md
  writes: plugins/overcode/skills/alias/actions/11-cvs8.md, plugins/overcode/skills/alias/evals/cvs8-scenarios.md, plugins/overcode/skills/alias/evals/fixtures/cvs8-repo/fixture.md, plugins/overcode/docs/aliases.md
  consent: granted
  local_follow_up: none

- capability: review
  delegated_to: aidd-dev:05-review
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/review.md
  writes: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/review.md
  consent: not-required
  local_follow_up: none

- capability: challenge
  delegated_to: aidd-refine:02-challenge
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/challenge.md
  writes: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/challenge.md
  consent: not-required
  local_follow_up: none

- capability: plan
  delegated_to: aidd-dev:01-plan
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/phase-6.md
  writes: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/phase-6.md, aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/plan.md
  consent: granted
  local_follow_up: none

- capability: implement
  delegated_to: aidd-dev:02-implement
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md
  writes: plugins/overcode/skills/alias/actions/11-cvs8.md, plugins/overcode/skills/alias/evals/cvs8-scenarios.md, plugins/overcode/skills/alias/evals/fixtures/cvs8-repo/fixture.md, run.md, phase-6.md status, plan.md status
  consent: granted
  local_follow_up: none

- capability: review
  delegated_to: aidd-dev:05-review
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/review.md
  writes: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/review.md
  consent: not-required
  local_follow_up: none

- capability: challenge
  delegated_to: aidd-refine:02-challenge
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/challenge.md
  writes: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/challenge.md
  consent: not-required
  local_follow_up: none

- capability: plan
  delegated_to: aidd-dev:01-plan
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/phase-7.md
  writes: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/phase-7.md, aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/plan.md
  consent: granted
  local_follow_up: none

- capability: implement
  delegated_to: aidd-dev:02-implement
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md
  writes: plugins/overcode/skills/alias/actions/11-cvs8.md, plugins/overcode/skills/alias/evals/cvs8-scenarios.md, run.md, phase-7.md status, plan.md status
  consent: granted
  local_follow_up: none

- capability: review
  delegated_to: aidd-dev:05-review
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/review.md
  writes: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/review.md
  consent: not-required
  local_follow_up: none

- capability: challenge
  delegated_to: aidd-refine:02-challenge
  pillar: none
  artifact: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/challenge.md
  writes: aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/challenge.md
  consent: not-required
  local_follow_up: none

## Stop

Clean stop at round 4 after 3 corrections (phases 5, 6, 7): review round 4 approves, challenge round 6 holds no deal breaker. One To decide left with a recommendation that no correction can carry (3 used): the user's answer "remove" for a dirty or locked worktree at step 7 of `cvs8` (see round 4, Notes). Settled afterwards by the user ("1a") and applied by hand, outside the 3-correction cap: `11-cvs8.md` step 7 says a dirty or locked worktree is never removed whatever the answer, S31 rewritten, S42 added (42 scenarios), `pnpm test` exit 0. Nothing committed, nothing pushed.

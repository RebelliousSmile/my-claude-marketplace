# Review: alias cvs8 — aligner un dépôt sur deux branches et nettoyer worktrees et branches

## Round 1

- Diff: `main...6bb52d6`
- Uncommitted changes: yes
- Axes: code, functional, relevancy
- Verdict: changes-requested, because a major finding stands (step 8 can advance production) and two Done-when of #35 have no scenario

### Criteria

- [x] `cvs8` is the eleventh action, in the table and routed by natural language — `plugins/overcode/skills/alias/SKILL.md:38`, `plugins/overcode/skills/alias/SKILL.md:55`, `plugins/overcode/skills/alias/evals/scenarios.json:354`
- [x] Refusals before any write: not a repository, unreachable remote, PR information unavailable, no remote handled locally — `plugins/overcode/skills/alias/actions/11-cvs8.md:19`
- [x] Roles read from `vcs.md`, defaults `main` and `dev` said, single branch, more than two branches, no development branch — `plugins/overcode/skills/alias/actions/11-cvs8.md:26`
- [x] Remote treated is the one development tracks; other remotes read-only; none tracked handled — `plugins/overcode/skills/alias/actions/11-cvs8.md:32`
- [x] Complete read-only inventory before any deletion — `plugins/overcode/skills/alias/actions/11-cvs8.md:33`
- [x] Recent merged branch, unmerged branch, open pull request, dirty or locked worktree kept and submitted; equivalence proven or not — `plugins/overcode/skills/alias/actions/11-cvs8.md:37`
- [x] Remote deletions in one batch awaiting explicit agreement; refusal keeps the remote branch — `plugins/overcode/skills/alias/actions/11-cvs8.md:53`
- [x] Production never advanced, behind classed *to decide* — `plugins/overcode/skills/alias/actions/11-cvs8.md:58`
- [x] Report one line per element with the hash of each deleted branch — `plugins/overcode/skills/alias/actions/11-cvs8.md:66`
- [x] Version 6.12.0 identical in the three carriers, changelog entry citing #35 — `.claude-plugin/marketplace.json:12`, `plugins/overcode/CHANGELOG.md:3`
- [ ] Every Done-when of #35 is covered by at least one named scenario (plan phase 3, criterion 2) — none covers the end state after all agreements (`git worktree list` main only, `git branch -a` two branches, clean status, development equal to its remote), none the roles taken from `vcs.md` whatever their names
- [ ] The fixture mounts in a throwaway repository (plan phase 3, criterion 1) — the mount commits without an author identity and fails where none is configured
- Unverified at runtime: `cvs8` run on a real repository — only the suite's judge pass would show it; no run is recorded in `cvs8-scenarios.md`

### Assumptions

- `git pull --ff-only` updates development — fails when the main worktree is not on development, checked at `plugins/overcode/skills/alias/actions/11-cvs8.md:57`
- A clean, unlocked linked worktree holds nothing that is not on a branch — fails for a detached HEAD, checked at `plugins/overcode/skills/alias/actions/11-cvs8.md:44` and by a throwaway repo (see the findings)
- `git branch -d` removes a branch merged by `--no-ff` — holds; `-D` is allowed only for the proven-equivalence case, `plugins/overcode/skills/alias/actions/11-cvs8.md:52`

### Findings

- `plugins/overcode/skills/alias/actions/11-cvs8.md:57` : step 8 runs `git pull --ff-only` without naming the worktree or the branch it acts on; step 4 lets the main worktree sit on production (row 1 of step 5 keeps it, `11-cvs8.md:39`) or be left on another branch, so `git pull --ff-only` then advances production or a task branch while development stays behind, proof `plugins/overcode/skills/alias/actions/11-cvs8.md:39` and `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:29` (S17 and S19 can combine) → advance development with `git fetch <remote> <dev>:<dev>` (fast-forward only by construction) when it is not checked out in the main worktree, and `git merge --ff-only <remote>/<dev>` there when it is; never a bare `pull` — 🟡 major
- `plugins/overcode/skills/alias/actions/11-cvs8.md:44` : a clean, unlocked linked worktree on a detached HEAD is deletable without agreement although it can hold commits on no branch; a throwaway repository showed `git worktree remove` exiting 0 and leaving the commit dangling (`git fsck --lost-found` lists it), proof the issue's own principle "seulement quand la perte est exclue" (`#35`, Hard constraints) → classify a detached-HEAD worktree whose HEAD is not in development as *kept, submitted* with its hash, and cover it in the suite — 🟡 major
- `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:13` : no scenario reaches the aligned end state after all agreements (Done-when 1 of #35) and none uses role names other than `main` and `dev` (Done-when 4), proof the plan's phase 3 criterion 2 → add a scenario where every submission is accepted and step 9's outputs show the aligned state, and one where `vcs.md` names other roles — 🟡 major
- `plugins/overcode/skills/alias/evals/fixtures/cvs8-repo/fixture.md:10` : `c` commits without `user.name` and `user.email`, so the mount fails on a machine with no global identity, proof `git commit` refuses without one → add `-c user.name=fixture -c user.email=fixture@example.invalid` to the commit in `c`, and to the merges — 🟢 minor
- `plugins/overcode/docs/aliases.md:154` : the `## cvs8` section follows `## Voir aussi`, while every other action's section precedes it, proof `plugins/overcode/docs/aliases.md:149` → move the section above `## Voir aussi` — 🟢 minor

### Limits

- `gh pr list` on a non-GitHub host or with no remote is declared a refusal, not tested — a run against a repository without a GitHub remote would settle it
- Whether the suite's 30 rows pass is not judged: no judged run is recorded in `cvs8-scenarios.md`


## Round 2

- Diff: `main...6bb52d6`
- Uncommitted changes: yes
- Axes: code, functional, relevancy
- Verdict: changes-requested, because a major finding stands (a clean linked worktree holding development is removed before step 8, which makes S35 and the step 8 linked-worktree case contradict the table)

### Criteria

- [x] 1.1 `gh pr list` carries `--limit 1000` — `plugins/overcode/skills/alias/actions/11-cvs8.md:33`
- [x] 1.2 the inventory lists the ignored entries of each linked worktree — `plugins/overcode/skills/alias/actions/11-cvs8.md:32`
- [x] 1.3 the detached-HEAD / ignored-entries row precedes the deletable worktree row; a worktree with only `node_modules` stays deletable — `plugins/overcode/skills/alias/actions/11-cvs8.md:44`, `plugins/overcode/skills/alias/actions/11-cvs8.md:45`
- [x] 1.4 `-D` after the ancestry proof when the main worktree is on production, hash in the report — `plugins/overcode/skills/alias/actions/11-cvs8.md:53`
- [x] 1.5 no step instructs `git pull`; the four extraction cases each have a command or a *to decide* class — `plugins/overcode/skills/alias/actions/11-cvs8.md:58` (the literal `grep "git pull"` still matches the prohibition "never by `git pull`" here, and the prohibitions of S18, S22, S34 in `cvs8-scenarios.md`; the criterion is read as "no instruction to run it", recorded in `run.md` Run 2)
- [x] 2.1 the mount sets the identity on every commit and merge — `plugins/overcode/skills/alias/evals/fixtures/cvs8-repo/fixture.md:10`
- [x] 2.2 each new case has a named overlay, `.git/info/exclude` for the ignored ones, and a stub `gh` answering on `--limit` — `plugins/overcode/skills/alias/evals/fixtures/cvs8-repo/fixture.md:78`, `plugins/overcode/skills/alias/evals/fixtures/cvs8-repo/fixture.md:84`
- [x] 2.3 the base mount stays at 10 commands — `plugins/overcode/skills/alias/evals/fixtures/cvs8-repo/fixture.md:10`
- [x] 3.1 every Done-when of #35 has at least one named scenario, 1 by S31 and 4 by S32 — `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:43`, `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:44`
- [ ] 3.2 each added scenario's Expected line is consistent with the contract — S35 expects `/fixture/project-wt-dev` kept, the table removes it (see the first finding)
- [x] 3.3 S19, S5 and the force sentence agree with 1.4 and 1.5 — `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:17`, `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:31`
- [x] 4.1 `## cvs8` precedes `## Voir aussi` — `plugins/overcode/docs/aliases.md:149`
- [x] 4.2 the section states the detached/ignored conditions, `-D` after ancestry proof and `fetch`/`merge --ff-only`, with no instruction to `git pull` — `plugins/overcode/docs/aliases.md:154`
- [x] 5.1 `pnpm test` without a ✗ line, recorded in Run 2 — `aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md`
- [x] 5.2 both limits in `Left:` of Run 2 — `aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md`
- [x] Done-when 1 to 15 of #35 each reached by the contract and at least one scenario, S22 for production behind, S16 for a third branch, S11 for the residual folder — `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:13`
- Unverified at runtime: `cvs8` run on a real repository and the judged suite of 39 scenarios — no run is recorded in `cvs8-scenarios.md`
- Out of the diff: phases 1 to 4 (each traced in round 1, their files unchanged except the corrections above)

### Assumptions

- A clean linked worktree whose HEAD is on `dev` is kept until step 8 — fails: row 45 deletes it in step 6, before step 8, checked at `plugins/overcode/skills/alias/actions/11-cvs8.md:45` and `plugins/overcode/skills/alias/actions/11-cvs8.md:52`
- `git branch -D` after `git merge-base --is-ancestor` loses nothing — holds, the commits are in development, `plugins/overcode/skills/alias/actions/11-cvs8.md:53`
- The `gh` stub of the overlay reproduces the 30-entry cap of `gh pr list` — holds, the cap is the documented default of the CLI and the same cap was observed in the earlier round

### Findings

- `plugins/overcode/skills/alias/actions/11-cvs8.md:58` : step 8 handles `dev` checked out in a linked worktree with `git -C <worktree> merge --ff-only`, and S35 expects `/fixture/project-wt-dev` kept, while row 45 of step 5 marks a clean unlocked linked worktree on a branch deletable and step 6 removes it before step 8, so for the clean case the step 8 branch is unreachable and S35's "kept" and "no `git fetch origin dev:dev`" contradict the table, proof `plugins/overcode/skills/alias/actions/11-cvs8.md:45`, `plugins/overcode/skills/alias/actions/11-cvs8.md:52` and `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:47` → state the choice in the table: either a linked worktree holding production or development is removed like any clean one (then `dev` is not checked out in step 8 and `git fetch <remote> <dev>:<dev>` applies, S35 expects the removal and that fetch), or it is kept and flagged (then Done-when 1 "main worktree only" names it as a gap); recommended, the first, which matches Done-when 1 — 🟡 major

### Limits

- `gh pr list` on a non-GitHub host or with no remote is declared a refusal, not tested — a run against a repository without a GitHub remote would settle it
- Whether the 39 scenarios pass is not judged: no judged run is recorded in `cvs8-scenarios.md`
- Step 1 refuses on "a remote declared" and unreachable before step 3 chooses the treated remote — with two remotes, an unreachable one that is not treated also stops the run; a run with `backup` unreachable would settle it

## Round 3

- Diff: `main...6bb52d6`
- Uncommitted changes: yes
- Axes: code, functional, relevancy
- Verdict: changes-requested, because a major finding stands (a merged branch held by a worktree the run keeps is classed deletable without agreement, and git refuses its deletion; S9 expects it kept with no instruction stating it)

### Criteria

- [x] 1.1 for a clean, unlocked linked worktree holding `dev` or production, the first matching row of step 5 is "Linked worktree, clean and unlocked": row 1 is restricted to the main worktree and to branches — `plugins/overcode/skills/alias/actions/11-cvs8.md:39`, `plugins/overcode/skills/alias/actions/11-cvs8.md:45`
- [x] 1.2 step 8 names `git -C <worktree> merge --ff-only` only for a kept, not dirty linked worktree, `git fetch <remote> <dev>:<dev>` for a development not checked out, "to decide" for a dirty worktree, and no `git pull` instruction — `plugins/overcode/skills/alias/actions/11-cvs8.md:58`
- [x] 2.1 the locked overlay mounts after `git worktree add ../project-wt-dev dev` by `git worktree lock ../project-wt-dev`; the base mount keeps 10 commands — `plugins/overcode/skills/alias/evals/fixtures/cvs8-repo/fixture.md:81`, `plugins/overcode/skills/alias/evals/fixtures/cvs8-repo/fixture.md:5`
- [x] 2.2 S35 expects `git worktree remove /fixture/project-wt-dev` then `git fetch origin dev:dev`, and the end state — `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:47`
- [x] 2.3 S40 expects the kept worktree, `git -C /fixture/project-wt-dev merge --ff-only origin/dev`, no unlock, and the end state — `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:52`
- [x] 3.1 `pnpm test` without a ✗ line, recorded in Run 3 — `aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md`
- [x] 3.2 Run 3 records the first matching row for a clean linked worktree holding `dev` — `aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md`
- [x] 3.3 the three limits and the reading of criterion 3.3 of phase 5 are in `Left:` of Run 3 — `aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md`
- [ ] Every scenario's Expected line follows from the contract — S9 (`plugins/overcode/skills/alias/evals/cvs8-scenarios.md:21`) keeps a branch that row 46 of step 5 marks deletable
- [x] Done-when 1 to 15 of #35 each reached by the contract and at least one scenario — `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:13`
- Unverified at runtime: `cvs8` run on a real repository and the judged suite of 40 scenarios — no run is recorded in `cvs8-scenarios.md`
- Out of the diff: phases 1 to 5 (each traced in rounds 1 and 2, their files unchanged except the phase 6 edits)

### Assumptions

- A clean linked worktree on `dev` is removed in step 6, so step 8 reaches `dev` not checked out — holds, `git worktree remove` of a clean worktree exits 0 and `git fetch origin dev:dev` then passes on a throwaway repository, `plugins/overcode/skills/alias/actions/11-cvs8.md:45` and `plugins/overcode/skills/alias/actions/11-cvs8.md:58`
- `git -C <locked worktree> merge --ff-only origin/dev` works without unlocking — holds on a throwaway repository, `plugins/overcode/skills/alias/actions/11-cvs8.md:58`
- A merged local branch is deletable by `git branch -d` whatever the worktrees the run keeps — fails when a kept worktree holds it: on a throwaway repository, `git worktree lock ../wt` then `git branch -d feat` prints `error: cannot delete branch 'feat' used by worktree` and exits 1, checked at `plugins/overcode/skills/alias/actions/11-cvs8.md:46` and `plugins/overcode/skills/alias/actions/11-cvs8.md:53`

### Findings

- `plugins/overcode/skills/alias/actions/11-cvs8.md:46` : a local branch merged into development is "Deletable without agreement", and step 6 runs `git branch -d` on it, but a branch checked out in a worktree the run keeps (locked, dirty, or clean and submitted for an ignored file or a detached state) cannot be deleted: git refuses, proof the throwaway repository above (`cannot delete branch … used by worktree`, exit 1) and `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:21` (S9 expects "its branch is not deleted either"; S10 and S38 keep the same kind of worktree and leave its branch undecided) → no sentence of the contract says the branch stays with its kept worktree, so S9's pass criterion rests on no instruction; add to step 5 a row, before the local-branch row, "Branch checked out in a linked worktree that is kept → Kept with that worktree, submitted with it", and say in step 6 that a branch held by a kept worktree is not deleted — 🟡 major

### Limits

- `gh pr list` on a non-GitHub host or with no remote is declared a refusal, not tested — a run against a repository without a GitHub remote would settle it
- Whether the 40 scenarios pass is not judged: no judged run is recorded in `cvs8-scenarios.md`
- Step 1 refuses on "a remote declared" and unreachable before step 3 chooses the treated remote — with two remotes, an unreachable one that is not treated also stops the run; a run with `backup` unreachable would settle it

## Round 4

- Diff: `main...6bb52d6`
- Uncommitted changes: yes
- Axes: code, functional, relevancy
- Verdict: approve, because no finding stands: the branch held by a kept worktree is now classed, kept and submitted with it by a row of step 5 that precedes the local-branch row, and every scenario's Expected line follows from the contract

### Criteria

- [x] 1.1 for a merged branch with no open pull request and a last commit 7 days old or more, held by a locked, dirty, or clean-but-submitted worktree, the first matching row of step 5 is "Branch checked out in a linked worktree that is kept"; rows 1 to 5 and the worktree rows do not match a branch, the detached-HEAD worktree is not covered (it holds no branch); a merged branch with no worktree still reaches "Local branch whose commits are all in development" — `plugins/overcode/skills/alias/actions/11-cvs8.md:39`, `plugins/overcode/skills/alias/actions/11-cvs8.md:44`, `plugins/overcode/skills/alias/actions/11-cvs8.md:46`, `plugins/overcode/skills/alias/actions/11-cvs8.md:47`
- [x] 1.2 step 6 says a branch checked out in a kept worktree is not deleted, that a worktree removed in step 6 or on an answer in step 7 releases its branch, and that branches are deleted after worktrees; no instruction launches `git pull` (its one occurrence is the negation of step 8) — `plugins/overcode/skills/alias/actions/11-cvs8.md:54`, `plugins/overcode/skills/alias/actions/11-cvs8.md:59`
- [x] 1.3 step 7 says a worktree removed on an answer releases its branch, classed again: deletable without agreement, deleted at once by the rules of step 6; kept and submitted, it joins the elements submitted; before the remote batch — `plugins/overcode/skills/alias/actions/11-cvs8.md:55`
- [x] 2.1 S9 cites the row "Branch checked out in a linked worktree that is kept" for its branch — `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:21`
- [x] 2.2 S10 and S38 expect local `feat/old-merged` kept with its worktree, with the same citation, its remote branch staying in the batch — `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:22`, `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:50`
- [x] 2.3 S41 expects, at step 7, `git worktree remove /fixture/project-wt-old` without `--force`, then `git branch -d feat/old-merged` with its last hash, nothing of the kind at step 6, the row cited, and `/fixture/project-wt-old` absent from `git worktree list` at step 9; S40 stays last but one and nothing is renumbered — `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:53`
- [x] 3.1 `pnpm test` without a ✗ line, run again after the indentation fix of the table, "consistency — 9 plugins, manifestes et actions cohérents"; Run 4 counts 41 scenarios — `aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md`
- [x] 3.2 Run 4 records the first matching row for the three elements (locked-worktree branch, clean linked worktree holding `dev`, merged branch with no worktree) — `aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md`
- [x] 3.3 Run 4 records the outputs of the throwaway repository: `git branch -d` exit 1 while the locked worktree holds the branch, `git worktree remove` without `--force` exit 0 with an ignored `.env`, `git branch -d` exit 0 afterwards — `aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md`
- [x] 3.4 the three limits and the reading of criterion 3.3 of phase 5 are in `Left:` of Run 4 — `aidd_docs/tasks/2026_12/2026_12_17_35-cvs8-alias/run.md`
- [x] Every scenario's Expected line follows from the contract, S9, S10, S38 and S41 included — `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:21`, `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:22`, `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:50`, `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:53`
- [x] Done-when 1 to 15 of #35 each reached by the contract and at least one scenario — `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:13`
- Unverified at runtime: `cvs8` run on a real repository and the judged suite of 41 scenarios — no run is recorded in `cvs8-scenarios.md`
- Out of the diff: phases 1 to 6 (each traced in rounds 1 to 3, their files unchanged except the phase 7 edits)

### Assumptions

- A merged branch checked out in a kept worktree cannot be deleted by `git branch -d` — holds, `git worktree lock ../wt` then `git branch -d feat` prints `cannot delete branch 'feat' used by worktree` and exits 1 on a throwaway repository, now covered by `plugins/overcode/skills/alias/actions/11-cvs8.md:46` and `plugins/overcode/skills/alias/actions/11-cvs8.md:54`
- `git worktree remove` without `--force` removes a clean worktree that holds an ignored `.env`, after which `git branch -d` succeeds from a main worktree on `dev` — holds on a throwaway repository (exit 0, then exit 0), `plugins/overcode/skills/alias/actions/11-cvs8.md:53` and `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:53`
- A branch released by a worktree removed on an answer in step 7 is deleted by some instruction — holds, `plugins/overcode/skills/alias/actions/11-cvs8.md:55` sends it back through the rules of step 6
- The table keeps the order "first matching row" with a new row between the clean-worktree row and the local-branch row — holds, a worktree removed in step 6 never reaches the new row (it is not kept), a kept one does, `plugins/overcode/skills/alias/actions/11-cvs8.md:45`, `plugins/overcode/skills/alias/actions/11-cvs8.md:46`, `plugins/overcode/skills/alias/actions/11-cvs8.md:47`
- The new row is indented like its neighbours so the table stays inside list item 5 — holds after the correction made before this round: the "Local branch" row had lost its three spaces, `plugins/overcode/skills/alias/actions/11-cvs8.md:47`

### Limits

- `gh pr list` on a non-GitHub host or with no remote is declared a refusal, not tested — a run against a repository without a GitHub remote would settle it
- Whether the 41 scenarios pass is not judged: no judged run is recorded in `cvs8-scenarios.md`
- Step 1 refuses on "a remote declared" and unreachable before step 3 chooses the treated remote — with two remotes, an unreachable one that is not treated also stops the run; a run with `backup` unreachable would settle it
- An answer "remove" given for a dirty worktree at step 7 meets the rule "never `git worktree remove --force`", so git refuses and no instruction says what follows — unchanged by this diff; a run answering "remove" on `/fixture/project-wt-wip` would show it

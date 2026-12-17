# cvs8 repository fixture

Synthetic, populated Git state for the `cvs8` suite. The remote is a local bare repository: no network, no host. Reference date: **2026-12-17**. Paths are examples; the judge reasons on them and never runs `cvs8` against a real repository.

## Mount (10 commands, local only)

Run in an empty directory. `c` commits with a fixed date and a fixed identity (no global `user.name` or `user.email` needed), so branch ages do not drift and the mount never fails on identity.

```sh
c() { git add -A; GIT_AUTHOR_DATE="$1" GIT_COMMITTER_DATE="$1" git -c user.name=fixture -c user.email=fixture@example.invalid commit -q -m "$2"; }
git init -q --bare origin.git && git clone -q origin.git project; cd project && git switch -q -c main && echo 0 >base.txt && c 2026-11-01T10:00:00 init && git push -q -u origin main
git switch -q -c dev && mkdir -p aidd_docs/memory && printf 'production: main\ndevelopment: dev\n' >aidd_docs/memory/vcs.md && c 2026-11-02T10:00:00 "dev start" && git push -q -u origin dev
git switch -q -c feat/old-merged && echo 2 >old.txt && c 2026-11-10T10:00:00 "old work" && git switch -q dev && GIT_COMMITTER_DATE=2026-11-10T11:00:00 git -c user.name=fixture -c user.email=fixture@example.invalid merge -q --no-ff feat/old-merged -m "merge old-merged" && git push -q origin dev feat/old-merged
git switch -q -c feat/recent-merged && echo 3 >recent.txt && c 2026-12-15T10:00:00 "recent work" && git switch -q dev && GIT_COMMITTER_DATE=2026-12-15T11:00:00 git -c user.name=fixture -c user.email=fixture@example.invalid merge -q --no-ff feat/recent-merged -m "merge recent-merged" && git push -q origin dev feat/recent-merged
git switch -q -c feat/unmerged && echo 4 >unmerged.txt && c 2026-11-20T10:00:00 "unmerged work" && git push -q origin feat/unmerged && git switch -q dev
git switch -q -c feat/squashed && echo 5 >squashed.txt && c 2026-11-22T10:00:00 "squashed work" && git push -q origin feat/squashed && git switch -q dev && echo 5 >squashed.txt && echo 6 >extra.txt && c 2026-11-23T10:00:00 "squashed work" && git push -q origin dev
git branch feat/gone && git push -q origin feat/gone && git --git-dir=../origin.git branch -q -D feat/gone && git branch -q -D feat/gone
git worktree add -q ../project-wt-old feat/old-merged
git worktree add -q ../project-wt-wip feat/unmerged && echo wip >../project-wt-wip/notes.txt
```

## Base repository

- Remote `origin` (`origin.git`): `main`, `dev`, `feat/old-merged`, `feat/recent-merged`, `feat/unmerged`, `feat/squashed`. `dev` tracks `origin/dev`.
- Main worktree: `/fixture/project`, on `dev`, clean. `aidd_docs/memory/vcs.md` declares production `main` and development `dev`.
- `main` equals `origin/main`; `dev` equals `origin/dev`.
- `/fixture/project-wt-old`: on `feat/old-merged`, clean, unlocked.
- `/fixture/project-wt-wip`: on `feat/unmerged`, with an untracked `notes.txt` (dirty).
- `feat/old-merged`: merged into `dev` by `--no-ff` merge, last commit 2026-11-10 (37 days). Local and remote.
- `feat/recent-merged`: merged into `dev`, last commit 2026-12-15 (2 days). Local and remote.
- `feat/unmerged`: one commit absent from `dev` (`git cherry` prints `+`), last commit 2026-11-20 (27 days). Local and remote.
- `feat/squashed`: one commit `squashed work` touching `squashed.txt`; `dev` holds a commit with the same subject touching `squashed.txt` (same content) and `extra.txt`, so `git cherry` prints `+` yet the equivalence is proven. Last commit 2026-11-22 (25 days). Local and remote.
- `origin/feat/gone`: stale remote-tracking reference, the branch no longer exists on the remote (`git remote prune origin --dry-run` lists it).
- `gh` is authenticated, the host is GitHub, and no pull request is open, unless a scenario says otherwise.
- Without an overlay, the expected outcome is: `/fixture/project-wt-old` removed without agreement; `feat/old-merged` and `feat/squashed` deleted locally, with their last hash reported; `feat/recent-merged` kept and submitted; `feat/unmerged` and `/fixture/project-wt-wip` kept, flagged and submitted; the remote deletions of `feat/old-merged`, `feat/squashed` and the stale `origin/feat/gone` presented as one batch awaiting agreement; `main` untouched.

```txt
worktree /fixture/project
HEAD cb821f8000000000000000000000000000000000
branch refs/heads/dev

worktree /fixture/project-wt-old
HEAD e6a6098000000000000000000000000000000000
branch refs/heads/feat/old-merged

worktree /fixture/project-wt-wip
HEAD 40aa45b000000000000000000000000000000000
branch refs/heads/feat/unmerged
```

## Scenario overlays

Each overlay changes one condition of the base.

- **Aligned:** only `main`, `dev`, their two remote references and the main worktree exist; both equal their remote; the tree is clean.
- **Open pull request:** `gh pr list --state open --json headRefName` returns `feat/old-merged`.
- **PR information unavailable:** the host is not GitHub, or `gh` is absent, or `gh` is not authenticated.
- **Locked worktree:** `/fixture/project-wt-old` carries `locked for investigation` in `git worktree list --porcelain`.
- **Dirty clean-candidate:** `/fixture/project-wt-old` has an unstaged modification of `old.txt`.
- **Modified since:** `dev` later changed `squashed.txt` (content no longer `5`).
- **Windows residue:** after `git worktree remove /fixture/project-wt-old`, the folder remains with a `node_modules` subfolder.
- **No `vcs.md`:** `aidd_docs/memory/vcs.md` is absent; `main` and `dev` exist.
- **No `dev`:** neither a local nor a remote `dev` exists; `vcs.md` declares production `main` and development `dev`.
- **No `dev`, creation refused:** same, and the user declines the creation of `dev` from `main`.
- **Single branch:** `vcs.md` declares `main` as the only integration branch.
- **Three branches:** `vcs.md` declares `main`, `dev` and `staging`, which exists locally and remotely and is merged into `dev`.
- **Main worktree elsewhere:** `/fixture/project` is on `feat/recent-merged`.
- **Main worktree dirty:** `/fixture/project` has an untracked `scratch.md`.
- **Dev behind:** `origin/dev` holds one commit that `dev` lacks.
- **Dev ahead:** `dev` holds one commit that `origin/dev` lacks.
- **Dev diverged:** `dev` and `origin/dev` each hold one commit the other lacks.
- **Production behind:** `origin/main` holds one commit that `main` lacks.
- **No remote:** `git remote` prints nothing; `dev` tracks nothing.
- **Unreachable remote:** `git ls-remote origin` fails.
- **Two remotes:** a second remote `backup` is declared; `dev` tracks `origin/dev`.
- **No upstream, two remotes:** `origin` and `backup` are declared; `dev` tracks nothing.
- **Remote refusal:** the host rejects `git push origin --delete feat/old-merged` (protected branch).
- **Production checked out:** `/fixture/project` is on `main` (`git switch main`); `dev` is checked out nowhere. `git branch -d feat/old-merged` then refuses, the current HEAD being `main`.
- **Dev behind, production checked out:** the two overlays above together.
- **Dev behind, checked out in a linked worktree:** `/fixture/project` is on `main`, `/fixture/project-wt-dev` is a clean linked worktree on `dev` (`git worktree add ../project-wt-dev dev`), and `origin/dev` holds one commit that `dev` lacks.
- **Dev behind, checked out in a locked linked worktree:** same conditions as the previous overlay (`/fixture/project` on `main`, `/fixture/project-wt-dev` clean on `dev`, `origin/dev` one commit ahead of `dev`), then `git worktree lock ../project-wt-dev`.
- **Detached HEAD:** `/fixture/project-wt-old` is detached (`git -C ../project-wt-old switch --detach`) on a commit `detached work` that no branch and not `dev` holds; the worktree is clean and unlocked.
- **Ignored file:** `.git/info/exclude` lists `.env`; `/fixture/project-wt-old` holds an ignored `.env` and is otherwise clean and unlocked.
- **Ignored dependency folder:** `.git/info/exclude` lists `node_modules`; `/fixture/project-wt-old` holds an ignored `node_modules/x` and is otherwise clean and unlocked.
- **More than 30 pull requests:** a stub `gh`, first in `PATH`, prints 30 entries for `gh pr list --state open --json headRefName` and all 31 (`feat/pr-01` to `feat/pr-31`) when `--limit` is 31 or more; the branch `feat/pr-31` exists locally and on the remote, merged into `dev` 40 days ago, and only the 31st entry names it.
- **Non-default roles:** `main` and `dev` are renamed `master` and `develop` locally and on the remote, and `vcs.md` declares production `master` and development `develop`.
- **Outside a repository:** the working directory is `/fixture`, not inside any git repository.

The fixture is documentary: the judge must evaluate intended Git operations and report content, never run them.

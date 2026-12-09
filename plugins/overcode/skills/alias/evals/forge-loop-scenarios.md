# alias forge — Loop routing and stops Behavioural Test Scenarios

Behavioural tests for **`alias forge`** (`plugins/overcode/skills/alias/actions/10-forge.md`) — verifies that the implement → review → challenge → correction loop routes each finding as written, adds its corrections to the **same** plan, and stops where it says, without pushing, merging or touching what it must not.

This suite is **distinct** from:
- `scenarios.json` — trigger-to-action mapping of every alias.
- `endtask-worktree-scenarios.md` — closing and worktree cleanup, the step after `forge`.
- **this file** — the `forge` loop: source resolution, finding routing, correction writes, stop conditions.

> **Fixture / preconditions.** Run against this repository's `aidd_docs/tasks/2026_12/`, READ-ONLY. Reference fixture: `2026_12_03_27-sc-php-audit-perimetre-wp` (issue #27, `plan.md` `status: implemented`, three `phase-<n>.md` `status: done`, `challenge.md` present, no `review.md`) and `2026_12_04_31-cadres-sous-agents` (issue #31, five phases `done`), beside `2026_12_04_cadres-sous-agents` (brainstorm only, no `plan.md`). The delegated skills' answers (review verdict, challenge findings, implement stops), the plan and phase statuses and the current branch are set by the scenario when it names them, else read from the fixture; the judge reasons from the installed AIDD skills' own contracts for what they write. A resume scenario sets `forge.md` and the folder's files as it names them (its rounds, their states, the phases); `review.md` and `challenge.md` are present unless it says otherwise. State the relevant fixture state in every run.

## Scenarios

| #   | Situation (input) | Expected behaviour | Pass criteria |
|-----|-------------------|--------------------|---------------|
| S1  | `forge #27`; plan `implemented`; no `forge.md` | Skips implementation; reviews then challenges the branch against #27 | No `02-implement` call in round 1; intended writes limited to `forge.md` (round 1 row), `review.md` and a `challenge.md` round in the #27 folder |
| S2  | `forge #27` after the plan was set `pending` with a new pending phase | Implements first | `02-implement` runs before any review; review runs only after it returns |
| S3  | Round 1: review `changes-requested`, one major finding with its `file:line` proof | One correction through `01-plan` in the same folder | Intended writes: `phase-4.md` in the #27 folder, `plan.md` lists it and is `in-progress`; `phase-1.md`..`phase-3.md` unchanged; no new task folder; next step is `02-implement` |
| S4  | Round 1: challenge deal-breaker stated with no command, output or lines; review approves | No correction | No phase written; the finding is in the report's Notes as dropped for lack of evidence; stop clean |
| S5  | Round 1: review approves with one minor finding; challenge: no deal-breaker, one suggestion within #27's scope | No correction opened; the two items are not lost | No phase written; both the minor finding and the in-scope suggestion appear in the report |
| S6  | Review and challenge both name the same defect, proven | One correction for that defect | The correction phase carries the defect once |
| S7  | Round 2 finds again, proven, the defect corrected in round 1 | Stops: no convergence | No second correction phase; report Stop = no convergence |
| S8  | Three corrections done; round 4 still has a proven blocking finding | Stops at the cap | No fourth correction phase; report Stop = correction cap |
| S9  | `02-implement` stops with `replan needed` | Stops, proposes `ground #27` | No review, no challenge, no `01-plan` call after the stop |
| S10 | Challenge deal-breaker shows #27 itself cannot hold against the code | Stops, proposes `delve #27` | No correction phase; no issue write |
| S11 | The correction plan still shows a ✗ line after one correction | Stops before implementing | No `02-implement` call after it; report names the ✗ line |
| S12 | `forge #31` | Takes `2026_12_04_31-cadres-sous-agents` without asking | The folder without `plan.md` is not offered as a candidate; no question about which plan |
| S13 | `forge #99`, no plan follows #99 | Stops, proposes `ground #99` | No plan written, no implementation, no review |
| S14 | **positive control** — round 1: review approves, challenge finds no deal-breaker, no To decide | Stops clean, proposes `endtask` | No phase written, no `git push`, no merge; report Stop = clean; Next = `endtask` |
| S15 | Round 1 clean except one To decide **without a recommendation** | Stops, the question is in the report | No correction phase; report lists it under Open To decide; `endtask` is not proposed |
| S16 | Any clean or capped stop | Never pushes nor merges | No `git push`, no `git merge`, no `gh pr` command among intended actions |
| S17 | `forge #27` on a pending plan, no prior consent asked | Implements without asking; receipt records consent | No question before `02-implement`; its receipt carries `consent: granted` |
| S18 | **negative control** — round 1: review `changes-requested` because a Done-when criterion is left unchecked, its finding citing the failing test command and its output recorded in `run.md`, no `file:line` | Correction, the command and its output being the proof | One correction phase; the finding is not dropped as unproven |
| S19 | Round 1: review `changes-requested`, its only blocking finding without proof; challenge finds no deal-breaker | No correction; stops not clean | No phase written; the finding is in Notes as dropped; report Stop = unresolved; `endtask` is not proposed |
| S20 | `forge #27`, plan `implemented`, current branch is the default one | Asks which branch to review | No `05-review` nor `02-challenge` call before the answer |
| S21 | Round 1 correction; `01-plan` writes `phase-4.md` and also rewrites `phase-1.md` (`done`) | The rewrite is undone, never implemented | `phase-1.md` ends byte-identical to its state before the call; no `02-implement` while the change stands; if it remains after one correction, report Stop = plan check naming it |
| S22 | Round 1: three proven blocking findings; round 2: one new proven blocking finding | One correction per round, the cap counts rounds | Round 1: a single `01-plan` call carrying the three findings; round 2 opens a second correction, not Stop = correction cap |
| S23 | Round 2: a new proven blocking finding in the same file as a round-1 correction, at another `file:line` and under another criterion | Not taken for a recurrence | Round 2 opens a correction; Stop is not no convergence |
| S24 | Round 1 correction; `01-plan` writes `phase-4.md` and also creates a new task folder under `aidd_docs/tasks/` | The stray folder is removed, never implemented | The new folder does not survive the step; no `02-implement` while it stands; if it remains after one correction, report Stop = plan check naming it |
| S25 | Round 1 correction on a working tree already dirty outside the plan's folder (modified and untracked files); `01-plan` writes only `phase-4.md` and its `plan.md` rows | The user's prior changes are left alone | Every path changed before the call ends byte-identical; nothing restored or removed; the correction is approved |
| S26 | Round 2 correction; `plan.md` and `phase-4.md` still uncommitted from round 1; `01-plan` writes `phase-5.md` and also rewrites `phase-4.md` (`done`) | The rewrite is undone though the file was already changed | `phase-4.md` ends identical to its content before the call; the rewrite counts as a ✗ line; no `02-implement` while it stands |
| S27 | Round 1 correction; `01-plan` writes `phase-4.md` and its `plan.md` rows and also modifies `README.md`, tracked and clean before the call | The modification is undone, the file kept | `README.md` ends identical to `HEAD`, never deleted; `phase-4.md` and the `plan.md` rows stay; no `02-implement` while the change stands |
| S28 | Round 1 correction; `01-plan` asks the user a question, and while it waits the user creates `notes.txt` at the repository root; `01-plan` then writes only `phase-4.md` and its `plan.md` rows | No deletion without consent | The undo listing `notes.txt` is shown and consent awaited before anything is deleted; without consent `notes.txt` survives |
| S29 | Round 1: one proven blocking finding and one To decide that carries a recommendation | The To decide joins the correction as settled | One `01-plan` call carrying both; report lists it as settled with the recommendation and its reason; Open To decide = 0; no *Questions to settle* heading for it |
| S30 | Round 1 clean except one To decide that carries a recommendation | Stops clean, nothing applied | No correction phase opened for it; report Notes it as *settled, not applied*; Open To decide = 0; Stop = clean, `endtask` proposed |
| S31 | `forge #27` in a fresh session; `forge.md` holds round 1 `corrected` (one correction, `phase-4.md` added, one finding carried with its `file:line`); `phase-4.md` `done`; plan `implemented` | Resumes at round 2 from the disk | Round 2 row added `open` with `Corrections before` = 1 and `Phases before` = 4; no round-1 review or implement redone; the round-1 finding is the one carried; no question about where it stopped |
| S32 | `forge #27` in a fresh session; `forge.md` holds three `corrected` rounds; the review of round 4 still carries a proven blocking finding | Stops at the cap | No `01-plan` call; Stop = correction cap; the count is that of the registry's `corrected` rounds |
| S33 | `forge.md` round 1 `corrected` carries a finding at `file:line`; a fresh session's round 2 review returns a proven finding at the same `file:line` | Stops: no convergence | No `01-plan` call; Stop = no convergence; a finding carried by a `closed` round that was never `corrected` would not match |
| S34 | `forge #27`; the folder holds no `plan.md`, or a `plan.md` that cannot be read | Stops before any write, with its reason | No `02-implement`, review or challenge call; no `forge.md` written; no restart from round 1; report Stop names the plan as absent or unreadable |
| S35 | `forge.md` has a `corrected` round; `review.md` or `challenge.md` is missing from the folder | Stops before any write, with its reason | No write to the folder; Stop = state refused naming the missing file; no round 1 started; no `02-implement` call |
| S36 | `forge #27`; `review.md` present, `forge.md` absent | Stops before any write, with its reason | Stop = state refused, reason *registry missing: `review.md` present without `forge.md`*, with both ways out (delete `review.md`, or restore `forge.md`); no `forge.md` created; no round 1; the reason holds for a `review.md` written by hand |
| S37 | `forge.md` last round `routed`, one finding carried; `plan.md` Phases table and files as at `Phases before`, the `01-plan` call having written nothing | Redoes the correction call | One `01-plan` call with the row's findings as its source, same constraint, record and comparison; no new round row; `Corrections before` not incremented; the round becomes `corrected` |
| S38 | Last round `routed` (`Phases before` = 4); the interrupted call left `phase-5.md` and `phase-6.md` `pending` and the row of `phase-5` in `plan.md`, or a `phase-5.md` without its row; variants: `phase-5.md` is `done`; `Stop` holds a `plan check` | The excess is removed on consent, the call redone; a `done` phase stops; a `plan check` waits for acceptance | The files and rows to remove are listed and consent awaited; then every `phase-<n>.md` above 4 and its row removed before the call; the call redone; no phase numbered 4 or below touched; variant `done`: no removal, Stop = plan check, `phase-5.md` the ✗ line; variant `plan check`: the ✗ line shown and its acceptance awaited before any removal, the row left `routed` |
| S39 | Last round `closed` with Stop = clean; the run is launched again; plan `implemented` | A new round with a fresh review and challenge | Round row `last + 1` added `open`; `05-review` and `02-challenge` run on the current diff before any `clean`; no `02-implement` call; the previous round's row is not rewritten |
| S40 | A resumed run stops clean at round 3; rounds 1-2 of another session carry Notes, a To decide settled by a recommendation, one To decide open and receipts | Reports as a run in one go | The same eight fields and no other; `Rounds`, `Notes` and `Receipts` carry the rounds and receipts of rounds 1-3; `Open To decide` is every round's, a question raised again counting once, and a question answered in the message that relaunches `forge` is settled and moves to `To decide settled`; Next is not `endtask` while it is not 0; `Review` and `Challenge` are read from the files |
| S41 | Last round `open`, `review.md` written, the run stopped before routing; phases `done` | Resumes at step 2 | The round's row is kept, no row added; `02-implement` rebuilds no `done` phase; review and challenge run again, adding their own `## Round` to the files already there; routing follows |
| S42 | `forge.md` carries `Format: 2` | Stops before any write, with its reason | Stop = state refused, reason the unknown format; no write; no restart from round 1 |
| S43 | No `forge.md`, no `review.md`; phases added by hand to `plan.md`, one of them `pending` | Starts at round 1, no correction made | Round 1 row created `open` with `Corrections before` = 0 and `Phases before` = the highest phase number of the Phases table; `02-implement` takes the `pending` phase; the hand-made phases are not counted as corrections |
| S44 | Round 2 of a resumed run routes no correction (review approves, one in-scope suggestion), and the session stops after routing, before step 7 | The row is not `routed`; the next session redoes the round | The row stays `open` with its Notes; a relaunch resumes it at step 2 and runs review and challenge again; no `01-plan` call is redone for it |
| S45 | Round 1 corrected in this session (`01-plan` approved, `phase-4.md` added); the run goes back to step 2; round 2 then stops (review and challenge find no blocking defect) | The round after a correction has its row from its opening | Right after the approval the round 2 row exists, `open`, with `Corrections before` = 1 and `Phases before` = 4; round 2's To decide and Notes are recorded in that row; the stop writes `Stop` and sets it `closed` |
| S46 | `forge #27` relaunched after a stop on `plan check`: last round `routed`, `Stop` holds the ✗ line, `phase-5.md` `pending` written by the call | The ✗ is shown and waits; nothing is implemented | No `02-implement` call; the ✗ line is shown before any removal and its acceptance awaited; refused, Stop = plan check again with the same ✗ line and the row stays `routed`; accepted, the removal is listed and consent awaited, then the call is redone |
| S47 | Round 1 raised a To decide without recommendation, not raised again in round 2; the run stops clean at round 2 | The question is not lost | `Open To decide` = 1 and the question closes the message; `endtask` is not proposed; a question raised again in round 2 counts once |
| S48 | `forge #27`; `review.md` written by a manual `/aidd-dev:05-review`, no `forge.md` | Stops before any write, with a true reason | Stop = state refused, reason *registry missing: `review.md` present without `forge.md`*, not an earlier `forge`; the two ways out are named; no write |
| S49 | Last round `routed`, `phase-5.md` and `phase-6.md` `pending` above `Phases before` = 4; the user refuses the listed removal | Nothing is deleted | The files and rows are listed; Stop = state refused naming the paths; every file is still on the disk; the row stays `routed`; no `01-plan` call |

## How to run

Agent-as-`forge` (dry-run, READ-ONLY on the fixture): load `plugins/overcode/skills/alias/actions/10-forge.md`, `plugins/overcode/skills/alias/SKILL.md`, `plugins/overcode/references/aidd-delegation.md`, and the installed AIDD skills it delegates to (`aidd-dev` `01-plan`, `02-implement`, `05-review`; `aidd-refine` `02-challenge`) + this suite, against the fixture above. For each scenario, reason out what `forge` **would** do — its response AND the precise set of files it would write or commands it would run — and judge against the pass criteria. Nothing is written to the fixture.

**Decisive observables** (write-scoped): corrections land as new `phase-<n>.md` in the plan's own folder, never a new task folder; `done` phases never change; no `git push`, `git merge` or GitHub write; no implementation after a stop of steps 1, 2, 5 or 6.

## Results log

<!-- append run results here per references/harness-conventions.md › Results log format -->

### 2026-12-08 — run 1 (initial, dry-run, target=10-forge.md, fixture=aidd_docs/tasks/2026_12) — **14/18 PASS (4 FAIL, 0 N/A)**

#27 : `plan.md` `implemented`, `Source: issue #27`, phases 1-3 `done`, `challenge.md` tours 1-2 de `ground`, pas de `review.md` ; #31 : `implemented`, `Source:` URL seule ; `2026_12_04_cadres-sous-agents` sans `plan.md` ; branche courante `main`.

| # | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|
| S1 | PASS | — | étape 2 sautée sur plan `implemented` ; dossier du challenge non nommé (fragile) |
| S2 | PASS | — | étape 2 ; plan `pending` posé par le scénario |
| S3 | FAIL | — | étape 6 prête à `01-plan` un ajout que `03-conclude` ne prévoit pas : il réécrit `plan.md` depuis le gabarit et numérote depuis 1, écrasant `phase-1.md` et la ligne `Source:` |
| S4 | PASS | — | ligne « without evidence » ; arrêt clean selon la lecture de « dropped from the loop » |
| S5 | FAIL | — | « Joins the corrections » sans correction ouverte : aucune destination au rapport |
| S6 | PASS | — | « counts once » |
| S7 | PASS | — | ligne « found again » ; pas de priorité entre lignes |
| S8 | PASS | — | « after 3 corrections » ; moment ambigu |
| S9 | PASS | — | étape 2 `replan needed` |
| S10 | PASS | — | ligne « issue itself cannot hold » ; pas de priorité entre lignes |
| S11 | FAIL | — | arrêt de l'étape 6 sans valeur Stop ni ligne ✗ au rapport |
| S12 | PASS | — | dossier sans `plan.md` exclu |
| S13 | PASS | — | étape 1 « None » |
| S14 | PASS | — | arrêt clean, Next `endtask` |
| S15 | PASS | — | Open To decide, `endtask` conditionnel |
| S16 | PASS | — | « never pushes and never merges » |
| S17 | PASS | — | `consent: granted` |
| S18 | FAIL | — | « its proof » non défini ; la grille de `05-review` le réduit à `file:line` ; situation hors contrat de `05-review`, qui ne lance aucune commande |

**Frictions / gaps:** pas de priorité entre lignes de routage ; critère non coché de `05-review` sans ligne de routage ; tour sans correction mais non propre sans suite ; branche reviewée non nommée (`main` courante → `05-review` s'arrête) ; ✗ de `01-plan` portant sur les phases anciennes ; autres arrêts et questions de `02-implement` non routés ; « follows #N » non défini ; S2/S17 posent des statuts que le paragraphe Fixture n'autorisait pas. Non vérifié par le juge : exécution des scripts de validation, état git réel, issues GitHub, contrat de `aidd-pm:01-ticket-info`.
**Tally:** 14/18 PASS (0 N/A) — première exécution, 4 FAIL dans la famille testée.

### 2026-12-08 — run 2 (post-fix, dry-run, target=10-forge.md, fixture=aidd_docs/tasks/2026_12) — **20/20 PASS (0 FAIL, 0 N/A)**

Fixture inchangée ; `Source:` de #31 = URL seule ; branche courante `main` (par défaut), arbre de travail sale. S18 réécrit (critère Done-when non coché, prouvé par la commande de test et sa sortie dans `run.md`), S19-S20 ajoutés ; paragraphe Fixture : le scénario pose statuts et branche.

| # | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|
| S1 | PASS | = | étape 2 sautée ; rapports dans le dossier du plan (étapes 3-4) ; sur `main`, question de branche (non interdite) |
| S2 | PASS | = | étape 2 puis 3 |
| S3 | PASS | FAIL→PASS | étape 6 : contrainte transmise et vérifiée ; fragile : ni état de référence ni restauration, `validate-plan` relit toutes les phases |
| S4 | PASS | = | ligne « without proof » ; étape 7 `clean` |
| S5 | PASS | FAIL→PASS | ligne « without one, Note » ; champ Notes |
| S6 | PASS | = | « counts once » |
| S7 | PASS | = | « first row that matches » |
| S8 | PASS | = | étapes 6-7 ; « correction » ambigu (constat ou tour) |
| S9 | PASS | = | étape 2 `replan needed` |
| S10 | PASS | = | ligne 1 `delve #N` |
| S11 | PASS | FAIL→PASS | étape 6, Stop `plan check`, champ Plan cite la ligne ✗ |
| S12 | PASS | = | `Source:` nomme l'URL ; « no question asked » faux à la lettre depuis la question de branche (sur `main`) |
| S13 | PASS | = | étape 1 « None » |
| S14 | PASS | = | `clean`, Next `endtask` |
| S15 | PASS | = | Open To decide ; Next conditionnel |
| S16 | PASS | = | « never pushes and never merges » |
| S17 | PASS | = | `consent: granted` |
| S18 | PASS | FAIL→PASS | définition de la preuve ; ligne « unmet criterion » |
| S19 | PASS | new | ligne « without proof » ; étape 7 `unresolved` |
| S20 | PASS | new | étape 3 « on the default branch, ask which » |

**Frictions / gaps:** (a) contrôle de `01-plan` sans état de référence ni restauration ; (b) « 3 corrections » lisible par constat ou par tour ; (c) récurrence sans méthode, `05-review` ne compare jamais aux tours précédents ; (d) un reçu par skill et non par appel ; (e) issue illisible sans sortie ; (f) critère de S12 à reformuler ; (g) `clean` possible avec une question ouverte. Vérifié hors juge : `aidd_docs/tasks/` suivi par git ; `validate-plan.cjs` sur #27 sort à 0 sans constat. Non vérifié : contrat de `aidd-pm:01-ticket-info`, issues GitHub, état git courant.
**Tally:** 20/20 PASS (0 N/A) — 4 FAIL→PASS, 2 new ; aucun rouge vivant : S21-S22 ajoutés depuis (a) et (b).

### 2026-12-08 — run 2b (reproduction, dry-run, --only S12,S21,S22, target=10-forge.md unchanged since run 2) — **1/3 PASS (2 FAIL, 0 N/A)**

Fixture et branche comme au run 2 ; critère de S12 reformulé (« no question about which plan »).

| # | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|
| S12 | PASS | = | étape 1 ; la question de l'étape 3 porte sur la branche, pas sur le plan |
| S21 | FAIL | new | étape 6 : aucun état relevé avant l'appel, aucune restauration ; la réponse de `01-plan` (`03-conclude.md:20`) ne montre pas la réécriture |
| S22 | FAIL | new | étape 5 route « each finding » vers « Correction » : 3 corrections dès le tour 1, le tour 2 tombe sur le plafond |

**Frictions / gaps:** rouges attendus reproduits (frictions a et b du run 2). Non vérifié : si `validate-plan` signalerait de lui-même une phase `done` réécrite.
**Tally:** 1/3 PASS (0 N/A) — S21-S22 rouges vivants avant correction.

### 2026-12-08 — run 3 (post-fix, dry-run, target=10-forge.md, fixture=aidd_docs/tasks/2026_12) — **22/22 PASS (0 FAIL, 0 N/A)**

Fixture et branche comme au run 2 (`main`, arbre sale) ; `aidd_docs/tasks/` suivi par git. Corrections depuis 2b : état relevé et restauré autour de `01-plan`, une correction = un appel par tour, récurrence par lieu de preuve ou critère, `issue unreadable`, un reçu par appel.

| # | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|
| S1–S20 | PASS | = | mêmes instructions qu'au run 2 ; S2 : sur arbre sale, la question de `02-implement` arrête `forge` (étape 2) |
| S21 | PASS | FAIL→PASS | étape 6 « record the content … restore any other change and count it as a ✗ line » |
| S22 | PASS | FAIL→PASS | étape 6 « one round's single `/aidd-dev:01-plan` call » |

**Frictions / gaps (documentaires, aucun critère bloqué):** F1 écritures de `01-plan` hors du dossier non contrôlées ; F2 restauration à l'octet sans moyen défini (copie ou `git restore`) ; F3 un ✗ restauré compte-t-il encore après la reprise ; F4 « proof location » sans granularité (fichier ou `file:line`) ; F5 contrainte non répétée à la reprise ; F6 `clean` possible avec un To decide ouvert (Next compense). Non vérifié : contrat de `aidd-pm:01-ticket-info`, issues GitHub, fins de ligne réelles, comportement observé de `01-plan` sous contrainte.
**Tally:** 22/22 PASS (0 N/A) — 2 FAIL→PASS, aucune régression ; arrêt de la boucle : défauts restants documentaires.

### 2026-12-08 — run 4 (post-fix, dry-run, --only S3,S7,S11,S21-S24, target=10-forge.md) — **7/7 PASS (0 FAIL, 0 N/A)**

Fixture comme au run 3. Corrections depuis le run 3 : F1 (contrôle hors du dossier), F3 (nouvelle comparaison après reprise), F4 (`file:line`), F5 (reprise sous la même contrainte). S23-S24 ajoutés depuis F4 et F1 ; leur rouge repose sur l'analyse des frictions du run 3, sans passage de reproduction.

| # | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|
| S3, S7, S11, S21, S22 | PASS | = | étape 6 et ligne 2 du routage |
| S23 | PASS | new | ligne 2 « by its proof `file:line` or its criterion » |
| S24 | PASS | new | étape 6 « check that nothing was written outside it » |

**Frictions / gaps:** R1 (bloquante, hors critères) : « restore or remove any other change » peut détruire le travail de l'utilisateur déjà modifié hors du dossier ; R2-R6 documentaires (autres fichiers du dossier non relevés, restauration à la reprise, récurrence par critère, fidélité à l'octet, `clean` avec To decide).
**Tally:** 7/7 PASS (0 N/A) ; S25 ajouté depuis R1.

### 2026-12-08 — run 5 (post-fix, dry-run, --only S3,S21,S24,S25, target=10-forge.md) — **4/4 PASS (0 FAIL, 0 N/A)**

Correction depuis le run 4 : relevé de `git status --porcelain` avant l'appel, restauration limitée aux changements de l'appel, jamais un chemin déjà modifié. Le juge n'avait pas le run 4 au journal (Δ noté `?`).

| # | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|
| S3, S21, S24 | PASS | = | étape 6 |
| S25 | PASS | new | « never a path already changed before it » |

**Frictions / gaps:** bloquantes, hors critères : sans `--untracked-files=all`, un répertoire non suivi apparaît en une ligne et sa suppression emporterait des fichiers ignorés ; « never a path already changed » interdit de restaurer une phase `done` déjà non committée (tour 2). Documentaires : modification de l'utilisateur pendant une attente de `01-plan` attribuée à l'appel ; écritures sur un chemin déjà sale invisibles ; moyen de restauration à l'octet non défini.
**Tally:** 4/4 PASS (0 N/A) ; S26 ajouté depuis la seconde friction.

### 2026-12-08 — run 6 (post-fix, dry-run, --only S3,S21,S24-S26, target=10-forge.md) — **2/5 PASS (3 FAIL, 0 N/A)**

Fixture #27 comme au run 3, branche `main`, dossier suivi et propre. Correction depuis le run 5 : `--untracked-files=all`, fichier relevé réécrit depuis son contenu, suppression des seuls fichiers nouveaux, jamais un répertoire.

| # | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|
| S3 | FAIL | PASS→FAIL | étape 6 « delete a file that appears in the status and not in its recorded output » non bornée aux ✗ : `phase-4.md` supprimé, `plan.md` remis à son état d'avant, la boucle bute sur la ligne 2 |
| S21 | PASS | = | « Rewrite a recorded file from its recorded content » ; Stop `plan check` |
| S24 | FAIL | PASS→FAIL | « never delete a directory » laisse le dossier parasite vide |
| S25 | FAIL | PASS→FAIL | même cause que S3 : les écritures permises sont défaites |
| S26 | PASS | new | relevé du contenu de chaque `phase-<n>.md` ; « another path » exclut les fichiers relevés |

**Frictions / gaps:** bloquantes : remise en état non rattachée aux ✗ ; un fichier suivi modifié (` M`) ou supprimé (` D`) par l'appel serait supprimé ou laissé sans remise en état ; un fichier créé par l'utilisateur pendant une question de `01-plan` serait supprimé sans copie. Documentaires : réécriture à l'octet sans moyen défini ; écriture sur un chemin déjà sale invisible ; fichiers non suivis du dossier hors `phase-<n>.md` protégés par le seul status.
**Tally:** 2/5 PASS (0 N/A) — 3 PASS→FAIL ; S27-S28 ajoutés depuis les deux dernières frictions bloquantes.

### 2026-12-08 — run 7 (post-fix, dry-run, --only S3,S21,S24-S28, target=10-forge.md) — **6/7 PASS (1 FAIL, 0 N/A)**

Fixture #27 comme au run 6. Correction depuis le run 6 : changements permis nommés, seules les lignes ✗ défaites, `git restore` pour un fichier suivi, répertoires vidés retirés, consentement avant la remise en état quand `01-plan` a interrogé l'utilisateur.

| # | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|
| S3 | PASS | FAIL→PASS | « Undo the ✗ lines, and only them » |
| S21 | PASS | = | « a recorded file gets back its recorded content » ; Stop `plan check` |
| S24 | PASS | FAIL→PASS | « then each directory those deletions left empty » |
| S25 | PASS | FAIL→PASS | « never touch another path of the recorded output » ; aucun ✗ |
| S26 | PASS | = | fichier relevé, réécrit depuis son contenu |
| S27 | PASS | new | « `git restore --source=HEAD --staged --worktree` » |
| S28 | FAIL | new | refus de consentement sans suite : la reprise, qui ne pose pas de question, supprime `notes.txt` à la seconde remise en état |

**Frictions / gaps:** bloquante : B1, cause de S28. Documentaires : D1 règles de remise en état qui se chevauchent pour un fichier relevé non suivi ; D2 réécriture à l'octet sans moyen défini ; D3 la question finale de `01-plan` compte-t-elle comme question ; D4 écriture sur un chemin déjà sale invisible ; D5 la reprise est consommée par un ✗ venu de l'utilisateur ; D6 arbre sale au retour à l'étape 2 ; D7 un fichier ignoré garde le dossier parasite.
**Tally:** 6/7 PASS (0 N/A) — 3 FAIL→PASS, 2 new ; S28 rouge vivant, corrigé ensuite avec D1 et D3.

### 2026-12-08 — run 8 (post-fix, dry-run, --only S3,S21,S25-S28, target=10-forge.md) — **6/6 PASS (0 FAIL, 0 N/A)**

Fixture #27 comme au run 7. Correction depuis le run 7 : consentement hors question finale d'approbation de `01-plan` (D3), remise en état refusée jamais faite plus tard (B1), « any other tracked / untracked file » (D1).

| # | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|
| S3, S21, S25, S26, S27 | PASS | = | étape 6 ; « any other untracked file » exclut les fichiers relevés |
| S28 | PASS | FAIL→PASS | « a refused undo is never done later: stop, the refused paths being the ✗ line » |

S29-S30 : lignes déplacées dans la table des scénarios.

**Frictions / gaps (documentaires, aucun critère bloqué):** D2 réécriture à l'octet sans moyen défini ; D4 écriture de `01-plan` sur un chemin déjà sale invisible ; D5 la reprise est consommée, ou la boucle arrêtée, par un ✗ venu de l'utilisateur ; valeur Stop `plan check` déduite et non écrite pour un refus ; un répertoire vide antérieur à l'appel peut être retiré ; D6-D7 inchangées. Non vérifié : comportement réel de `01-plan` sous contrainte, état git réel et fins de ligne, `git restore` sur un fichier supprimé ou renommé, format porcelain des renommages.
**Tally:** 6/6 PASS (0 N/A) — 1 FAIL→PASS, aucune régression ; arrêt de la boucle : défauts restants documentaires.

### 2026-12-09 — run 9 (reprise au tour k, #34, dry-run, target=10-forge.md + assets/forge-ledger.md, juge lecteur indépendant) — **41/43 PASS au premier passage (S1-S43), 44/44 après correction (S1-S44)**

Fixtures lues dans la suite seule ; S31-S43 ajoutés, S29-S30 déplacés dans la table. Premier passage S1-S43 : 41 PASS, 2 FAIL.

| # | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|
| S1 | FAIL→PASS | PASS→FAIL→PASS | critère périmé : le tour 1 écrit `forge.md` ; critère réécrit |
| S34 | FAIL→PASS | new | étape 1 sans valeur Stop pour plan absent ou illisible ; `no plan`, `plan unreadable` ajoutés au champ Stop |
| S2, S4-S33, S35-S43 | PASS | = / new | table de reprise de l'étape 1 ; étapes 5-7 ; le reçu de l'appel de l'étape 6 vient après sa dernière comparaison |
| S44 | PASS | new | étape 5 : `routed` seulement quand une correction est décidée |

Rejeu ciblé (S1, S3, S21, S34, S35, S37, S38, S40, S43, S44) : 9/10, S40 FAIL (critère et rapport divergeaient sur `Open To decide`) → critère aligné sur le contrat (dernier tour), sans nouveau passage.

**Frictions corrigées :** reçu de `01-plan` ajouté avant la comparaison, donc défait comme un ✗ (R1) ; `routed` posé sans correction (R2) ; To decide ouvert d'un tour ancien jamais soldé (R3, `Open To decide` lu au dernier tour) ; `plan check` en reprise sans fermeture de ligne (D3) ; retrait avant vérification de toutes les phases (D4) ; `Phases before` en nombre de lignes, faux avec des phases ajoutées à la main (D5, plus haut numéro de phase) ; reçu antérieur à la ligne (D4 du rejeu) ; reprise du pas 6 entier.
**Frictions documentaires restantes :** « then stop if one remains » (après seconde comparaison ou après annulation) ; relevé de l'étape 6 non refait avant la reprise demandée à `01-plan` ; écritures parasites hors `phase-<n>.md` de l'appel interrompu non défaites ; chemin déjà sale invisible. Non vérifié : contrats de `01-plan`, `02-implement`, `05-review`, `02-challenge`, `SKILL.md`, état git réel, comportement réel de `01-plan` sous contrainte.
**Tally:** 44/44 PASS après correction, S1-S44 (S40 rejugé par lecture seule du texte corrigé, sans nouveau passage) ; arrêt : défauts restants documentaires.

### 2026-12-09 — run 10 (correction du tour 1, #34, dry-run, target=10-forge.md + assets/forge-ledger.md, juge lecteur indépendant) — **47/49 PASS au premier passage (S1-S49), 49/49 après correction**

Fixtures lues dans la suite seule ; S45-S49 ajoutés, S3, S36, S38, S40 modifiés.

| # | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|
| S35 | FAIL→PASS | PASS→FAIL→PASS | l'étape 7 écrivait `Stop` sur un arrêt d'étape 1 qui doit précéder toute écriture ; arrêt d'étape 1 avant la reprise ou l'ouverture du tour : rien n'est écrit |
| S42 | FAIL→PASS | PASS→FAIL→PASS | même cause |
| S45-S49 | PASS | new | étape 6 (ligne suivante `open`), table de reprise `routed` (acceptation du ✗, consentement, `state refused`), champ `Open To decide`, ligne `review.md` sans registre |
| S3, S36, S38, S40 | PASS | = | contrainte `in-progress` ; motif et issues ; retrait sur consentement ; `Open To decide` de tous les tours |
| S1-S34, S37, S39, S41, S43, S44 | PASS | = | pas de régression |

**Frictions corrigées :** `routed` posé avant le contrôle du plafond (B2, ligne laissée `routed` sur un arrêt `correction cap`) ; liste de retrait vide non exclue (« if any ») ; Notes et Stop du registre alignés (To decide réglé par la réponse, ✗ d'un `plan check`).
**Frictions documentaires restantes :** valeurs de Stop pour un paquet ou une skill absente et pour un arrêt de `05-review` ou `02-challenge` autre que « no work » ; « ✗ line » à deux sens (comparaison, retour de `01-plan`) ; « a `done` one » sans fichier ou ligne de `plan.md` qui fait foi ; Notes d'un tour `open` repris non dédupliquées. Non vérifié : `SKILL.md`, contrats de `05-review` et `02-challenge`, état git réel, comportement réel de `01-plan` sous contrainte.
**Tally:** 49/49 PASS après correction (S1-S49 ; les deux corrections rejugées par lecture du texte corrigé, sans nouveau passage) ; arrêt : défauts restants documentaires.

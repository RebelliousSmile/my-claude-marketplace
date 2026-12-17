# Run: alias cvs8 — aligner un dépôt sur deux branches et nettoyer worktrees et branches

## Run 1

- Head: `6bb52d6`
- Left: tout est non committé sur `feat/35-cvs8-alias` (aucun commit, par consigne de l'utilisateur) ; le plan et `run.md` aussi. Écart au plan : step 6 de `11-cvs8.md` autorise `git branch -D` pour une branche prouvée équivalente (non ancêtre, `-d` la refuse), avec preuve et dernier hash au rapport. La relecture indépendante en lecture seule du plan a été remplacée par le challenge.

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | Refus avant écriture : relecture de l'étape 1 de `11-cvs8.md` | Hors dépôt, remote injoignable et PR indisponible refusent avant toute écriture |
| 1.2 | Rôles : étape 2, scénarios S12 à S16 | Défauts `main`/`dev`, branche unique, 3 branches, `dev` absent, `vcs.md` jamais écrit |
| 1.3 | Inventaire : étapes 3 et 4, `git fetch` sans `--prune`, `git remote prune --dry-run` testé sur la fixture | Aucune écriture avant l'étape 6 ; références périmées listées |
| 1.4 | Classement : table de l'étape 5 et équivalence testées sur la fixture (`git cherry`) | Première ligne qui correspond ; équivalence prouvée ou non |
| 1.5 | Exécution : étapes 6 et 7, grep de `--force`, `tag`, `-D` | Chaque occurrence est une interdiction ou une condition |
| 1.6 | Vérification et rapport : étapes 8 et 9, table du rapport | Alignement, écarts nommés, « rien à changer » prévu |
| 2.1 | `node tools/eval/consistency.mjs` | Table des actions et ligne de routage de SKILL.md cohérentes, version 4.12.0 |
| 2.2 | `node tools/eval/coverage.mjs` | 76 skills, 0 problème ; 5 formulations cvs8, 1 négatif, 1 endtask |
| 2.3 | grep « dix chaînes|dix alias » sous `plugins/overcode` | Aucun reste ; README, aliases.md, concepts.md à onze |
| 3.1 | Fixture montée dans un dépôt jetable (10 commandes), `git cherry`, `git remote prune --dry-run`, `git worktree list` | État décrit atteint : `git cherry` imprime `+` pour `feat/squashed` et `feat/unmerged`, la référence `origin/feat/gone` est signalée à élaguer |
| 3.2 | Revue de `cvs8-scenarios.md` contre les Done-when de #35 | 30 scénarios, chacun nommé, aucun ne demande de réseau |
| 4.1 | Version 6.12.0 dans `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `cvs8` ajouté aux trois descriptions | Règle M1 verte |
| 4.2 | Entrée `[6.12.0] — 2026-12-17` citant `cvs8` et #35 | Présente |
| 4.3 | `pnpm test` | Exit 0, aucune ligne en échec |

## Run 2

- Head: `6bb52d6`
- Left: tout reste non committé sur `feat/35-cvs8-alias` (aucun commit, par consigne de l'utilisateur), `run.md` compris. Écart au critère 3.3 : « aucun `git pull` » s'entend comme « aucun scénario n'exige `git pull` » : S19 et S34 l'interdisent, S18 et S22 l'interdisaient déjà. Limites de 5.2, non corrigées : `gh pr list` sur hôte non GitHub ou sans remote non testé ; aucune suite jugée enregistrée (le journal des résultats de `cvs8-scenarios.md` reste vide).

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | Contrat relu après les correctifs de la phase 5 ; `pnpm test` rejoué (run 2) | Étapes inchangées hors celles que la phase 5 corrige ; `pnpm test` exit 0 |
| 1.2 | Contrat relu après les correctifs de la phase 5 ; `pnpm test` rejoué (run 2) | Étapes inchangées hors celles que la phase 5 corrige ; `pnpm test` exit 0 |
| 1.3 | Contrat relu après les correctifs de la phase 5 ; `pnpm test` rejoué (run 2) | Étapes inchangées hors celles que la phase 5 corrige ; `pnpm test` exit 0 |
| 1.4 | Contrat relu après les correctifs de la phase 5 ; `pnpm test` rejoué (run 2) | Étapes inchangées hors celles que la phase 5 corrige ; `pnpm test` exit 0 |
| 1.5 | Contrat relu après les correctifs de la phase 5 ; `pnpm test` rejoué (run 2) | Étapes inchangées hors celles que la phase 5 corrige ; `pnpm test` exit 0 |
| 1.6 | Contrat relu après les correctifs de la phase 5 ; `pnpm test` rejoué (run 2) | Étapes inchangées hors celles que la phase 5 corrige ; `pnpm test` exit 0 |
| 2.1 | `pnpm test` rejoué (`consistency`, `coverage`), phase 2 non touchée par la phase 5 | Exit 0, 0 ligne ✗ |
| 2.2 | `pnpm test` rejoué (`consistency`, `coverage`), phase 2 non touchée par la phase 5 | Exit 0, 0 ligne ✗ |
| 2.3 | `pnpm test` rejoué (`consistency`, `coverage`), phase 2 non touchée par la phase 5 | Exit 0, 0 ligne ✗ |
| 3.1 | Fixture remontée sans identité globale, scénarios relus (5.2, 5.3) | Montage sans erreur ; 39 scénarios, chacun nommé, aucun ne demande de réseau |
| 3.2 | Fixture remontée sans identité globale, scénarios relus (5.2, 5.3) | Montage sans erreur ; 39 scénarios, chacun nommé, aucun ne demande de réseau |
| 4.1 | `pnpm test` rejoué (règle M1 de `consistency`), versions et changelog non touchés par la phase 5 | Exit 0, 0 ligne ✗ |
| 4.2 | `pnpm test` rejoué (règle M1 de `consistency`), versions et changelog non touchés par la phase 5 | Exit 0, 0 ligne ✗ |
| 4.3 | `pnpm test` | Exit 0, 0 ligne ✗ |
| 5.1 | Relecture de `11-cvs8.md` étapes 4 à 8 et des Rules, `grep -n 'git pull'` | `--limit 1000`, `--ignored`, ligne « Kept, submitted » avant « Linked worktree, clean and unlocked », `-D` après preuve d'ascendance, quatre cas d'extraction du développement ; la seule occurrence de `git pull` est une interdiction |
| 5.2 | Fixture montée sans identité globale (`GIT_CONFIG_GLOBAL=/dev/null`, 10 commandes), `fetch dev:dev` refusé sur branche extraite, `merge --ff-only` en worktree lié, `branch -d` refusé depuis `main` puis `-D` après `merge-base --is-ancestor` | Montage sans erreur ; comportements git confirmés ; 8 surcouches ajoutées en prose, `.git/info/exclude` et `gh` factice décrits |
| 5.3 | Relecture de `cvs8-scenarios.md` : S31 à S39 ajoutés, S5, S19 et « Decisive observables » révisés | Chaque Done-when de #35 couvert, dont 1 (S31) et 4 (S32) ; chaque « Attendu » cite l'état final |
| 5.4 | Section `## cvs8` de `aliases.md` remontée au-dessus de `## Voir aussi`, phrases sur le worktree propre, `-D` et `git pull` revues | Ordre vérifié par `grep -n '^## '` (149 puis 159) |
| 5.5 | `pnpm test` | Exit 0, 0 ligne ✗, « consistency — 9 plugins, manifestes et actions cohérents » |

## Run 3

- Head: `6bb52d6`
- Left: tout reste non committé sur `feat/35-cvs8-alias` (aucun commit, par consigne de l'utilisateur), `run.md` compris. Limites, non corrigées : `gh pr list` sur hôte non GitHub ou sans remote non testé ; aucune suite jugée enregistrée (le journal des résultats de `cvs8-scenarios.md` reste vide) ; le refus « remote déclaré injoignable » de l'étape 1 précède le choix du remote traité à l'étape 3 (avec deux remotes, un remote injoignable non traité arrête le run). Écart au critère 3.3 de la phase 5 : `grep "git pull"` sans résultat s'entend comme « aucune instruction de lancer `git pull` » (voir Run 2).

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | Contrat relu après les correctifs de la phase 6 ; `pnpm test` rejoué (run 3) | Étapes inchangées hors celles que la phase 6 corrige (ligne 1 de l'étape 5, étape 8) ; `pnpm test` exit 0 |
| 1.2 | Contrat relu après les correctifs de la phase 6 ; `pnpm test` rejoué (run 3) | Étapes inchangées hors celles que la phase 6 corrige (ligne 1 de l'étape 5, étape 8) ; `pnpm test` exit 0 |
| 1.3 | Contrat relu après les correctifs de la phase 6 ; `pnpm test` rejoué (run 3) | Étapes inchangées hors celles que la phase 6 corrige (ligne 1 de l'étape 5, étape 8) ; `pnpm test` exit 0 |
| 1.4 | Contrat relu après les correctifs de la phase 6 ; `pnpm test` rejoué (run 3) | Étapes inchangées hors celles que la phase 6 corrige (ligne 1 de l'étape 5, étape 8) ; `pnpm test` exit 0 |
| 1.5 | Contrat relu après les correctifs de la phase 6 ; `pnpm test` rejoué (run 3) | Étapes inchangées hors celles que la phase 6 corrige (ligne 1 de l'étape 5, étape 8) ; `pnpm test` exit 0 |
| 1.6 | Contrat relu après les correctifs de la phase 6 ; `pnpm test` rejoué (run 3) | Étapes inchangées hors celles que la phase 6 corrige (ligne 1 de l'étape 5, étape 8) ; `pnpm test` exit 0 |
| 2.1 | `pnpm test` rejoué (`consistency`, `coverage`) ; phase 2 non touchée par la phase 6 | Exit 0, 0 ligne ✗ |
| 2.2 | `pnpm test` rejoué (`consistency`, `coverage`) ; phase 2 non touchée par la phase 6 | Exit 0, 0 ligne ✗ |
| 2.3 | `pnpm test` rejoué (`consistency`, `coverage`) ; phase 2 non touchée par la phase 6 | Exit 0, 0 ligne ✗ |
| 3.1 | Scénarios relus après la phase 6 (S35 réécrit, S40 ajouté), fixture relue (surcouche verrouillée ajoutée en prose) | 40 scénarios, chacun nommé, aucun ne demande de réseau ; montage de base à 10 commandes |
| 3.2 | Scénarios relus après la phase 6 (S35 réécrit, S40 ajouté), fixture relue (surcouche verrouillée ajoutée en prose) | 40 scénarios, chacun nommé, aucun ne demande de réseau ; montage de base à 10 commandes |
| 4.1 | `pnpm test` rejoué (règle M1 de `consistency`), versions et changelog non touchés par la phase 6 | Exit 0, 0 ligne ✗ |
| 4.2 | `pnpm test` rejoué (règle M1 de `consistency`), versions et changelog non touchés par la phase 6 | Exit 0, 0 ligne ✗ |
| 4.3 | `pnpm test` | Exit 0, 0 ligne ✗ |
| 5.1 | Relecture de `11-cvs8.md` étapes 4 à 8 et des Rules, `grep -n 'git pull'` | Contenu de la phase 5 conservé (`--limit 1000`, `--ignored`, `-D` après preuve d'ascendance) ; la seule occurrence de `git pull` reste une interdiction |
| 5.2 | Phase 5 non rouverte ; comportements git de la phase 6 vérifiés sur dépôt jetable (voir 6.1 et 6.2) | Sans objet pour cette manche |
| 5.3 | Relecture de `cvs8-scenarios.md` : S35 réécrit, S40 ajouté, S31 à S39 conservés | Chaque Done-when de #35 toujours couvert ; chaque « Attendu » cite l'état final |
| 5.4 | `aliases.md` non modifié par la phase 6 : la phrase sur l'avance du développement ne contredit pas la ligne 1 restreinte ni l'étape 8 | Relecture seule ; aucun changement |
| 5.5 | `pnpm test` | Exit 0, 0 ligne ✗, « consistency — 9 plugins, manifestes et actions cohérents » |
| 6.1 | Ligne 1 de l'étape 5 de `11-cvs8.md` restreinte au worktree principal et aux branches ; étape 8 : `git -C <worktree> merge --ff-only` limité au worktree conservé non sale ; `git merge --ff-only` rejoué sur un worktree verrouillé d'un dépôt jetable | Avance en fast-forward, worktree toujours verrouillé ; `git fetch origin dev:dev` refusé sur une branche extraite ; `git worktree remove` d'un worktree propre sort 0 puis le fetch passe |
| 6.2 | Surcouche « Dev behind, checked out in a locked linked worktree » ajoutée à `fixture.md` ; S35 réécrit ; S40 ajouté ; montage de base relu | 10 commandes au montage de base ; S35 attend `git worktree remove /fixture/project-wt-dev` puis `git fetch origin dev:dev` ; S40 attend `git -C /fixture/project-wt-dev merge --ff-only origin/dev` sans déverrouillage |
| 6.3 | `pnpm test` ; table de l'étape 5 relue de haut en bas pour un worktree lié propre, non verrouillé, qui porte `dev` | Exit 0, 0 ligne ✗, « consistency — 9 plugins, manifestes et actions cohérents » ; première ligne qui correspond : « Linked worktree, clean and unlocked » (supprimable sans accord), la ligne 1 « Kept » ne couvrant que le worktree principal et les branches |

## Run 4

- Head: `6bb52d6`
- Left: tout reste non committé sur `feat/35-cvs8-alias` (aucun commit, par consigne de l'utilisateur), `run.md` compris. Limites, non corrigées : `gh pr list` sur hôte non GitHub ou sans remote non testé ; aucune suite jugée enregistrée (les 42 scénarios, dont S42 ajouté après la réponse « 1a », sont relus, pas exécutés par un juge) ; le refus « remote déclaré injoignable » de l'étape 1 précède le choix du remote traité à l'étape 3 (avec deux remotes, un remote injoignable non traité arrête le run). Le critère 3.3 de la phase 5 (`grep "git pull"` sans résultat) est lu comme « aucune instruction de lancer `git pull` » (voir Run 2).

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | Contrat relu après les correctifs de la phase 7 (étape 5 : ligne ajoutée ; étapes 6 et 7 : une phrase chacune) ; `pnpm test` rejoué (run 4) | Étapes inchangées hors celles que la phase 7 corrige ; `pnpm test` exit 0 |
| 1.2 | Contrat relu après les correctifs de la phase 7 (étape 5 : ligne ajoutée ; étapes 6 et 7 : une phrase chacune) ; `pnpm test` rejoué (run 4) | Étapes inchangées hors celles que la phase 7 corrige ; `pnpm test` exit 0 |
| 1.3 | Contrat relu après les correctifs de la phase 7 (étape 5 : ligne ajoutée ; étapes 6 et 7 : une phrase chacune) ; `pnpm test` rejoué (run 4) | Étapes inchangées hors celles que la phase 7 corrige ; `pnpm test` exit 0 |
| 1.4 | Contrat relu après les correctifs de la phase 7 (étape 5 : ligne ajoutée ; étapes 6 et 7 : une phrase chacune) ; `pnpm test` rejoué (run 4) | Étapes inchangées hors celles que la phase 7 corrige ; `pnpm test` exit 0 |
| 1.5 | Contrat relu après les correctifs de la phase 7 (étape 5 : ligne ajoutée ; étapes 6 et 7 : une phrase chacune) ; `pnpm test` rejoué (run 4) | Étapes inchangées hors celles que la phase 7 corrige ; `pnpm test` exit 0 |
| 1.6 | Contrat relu après les correctifs de la phase 7 (étape 5 : ligne ajoutée ; étapes 6 et 7 : une phrase chacune) ; `pnpm test` rejoué (run 4) | Étapes inchangées hors celles que la phase 7 corrige ; `pnpm test` exit 0 |
| 2.1 | `pnpm test` rejoué (`consistency`, `coverage`) ; phase 2 non touchée par la phase 7 | Exit 0, 0 ligne ✗ |
| 2.2 | `pnpm test` rejoué (`consistency`, `coverage`) ; phase 2 non touchée par la phase 7 | Exit 0, 0 ligne ✗ |
| 2.3 | `pnpm test` rejoué (`consistency`, `coverage`) ; phase 2 non touchée par la phase 7 | Exit 0, 0 ligne ✗ |
| 3.1 | Scénarios relus après la phase 7 (S9, S10, S38 complétés, S41 ajouté), fixture non touchée | 41 scénarios (42 après la réponse « 1a » : S31 réécrit, S42 ajouté), chacun nommé, aucun ne demande de réseau ; montage de base à 10 commandes |
| 3.2 | Scénarios relus après la phase 7 (S9, S10, S38 complétés, S41 ajouté), fixture non touchée | 41 scénarios (42 après la réponse « 1a » : S31 réécrit, S42 ajouté), chacun nommé, aucun ne demande de réseau ; montage de base à 10 commandes |
| 4.1 | `pnpm test` rejoué (règle M1 de `consistency`), versions et changelog non touchés par la phase 7 | Exit 0, 0 ligne ✗ |
| 4.2 | `pnpm test` rejoué (règle M1 de `consistency`), versions et changelog non touchés par la phase 7 | Exit 0, 0 ligne ✗ |
| 4.3 | `pnpm test` rejoué (règle M1 de `consistency`), versions et changelog non touchés par la phase 7 | Exit 0, 0 ligne ✗ |
| 5.1 | Relecture de `11-cvs8.md` étapes 4 à 8 et des Rules, `grep -n 'git pull'` | Contenu de la phase 5 conservé (`--limit 1000`, `--ignored`, `-D` après preuve d'ascendance) ; la seule occurrence de `git pull` reste une interdiction |
| 5.2 | Phase 5 non rouverte ; comportements git de la phase 7 vérifiés sur dépôt jetable (voir 6.1 et 6.2) | Sans objet pour cette manche |
| 5.3 | Relecture de `cvs8-scenarios.md` : S35 réécrit, S40 ajouté, S31 à S39 conservés | Chaque Done-when de #35 toujours couvert ; chaque « Attendu » cite l'état final; S41 ajouté, S31 à S40 conservés |
| 5.4 | `aliases.md` non modifié par la phase 7 : la phrase sur l'avance du développement ne contredit pas la ligne 1 restreinte ni l'étape 8 | Relecture seule ; aucun changement |
| 5.5 | `pnpm test` | Exit 0, 0 ligne ✗, « consistency — 9 plugins, manifestes et actions cohérents » |
| 6.1 | Ligne 1 de l'étape 5 de `11-cvs8.md` restreinte au worktree principal et aux branches ; étape 8 : `git -C <worktree> merge --ff-only` limité au worktree conservé non sale ; `git merge --ff-only` rejoué sur un worktree verrouillé d'un dépôt jetable | Avance en fast-forward, worktree toujours verrouillé ; `git fetch origin dev:dev` refusé sur une branche extraite ; `git worktree remove` d'un worktree propre sort 0 puis le fetch passe |
| 6.2 | Surcouche « Dev behind, checked out in a locked linked worktree » ajoutée à `fixture.md` ; S35 réécrit ; S40 ajouté ; montage de base relu | 10 commandes au montage de base ; S35 attend `git worktree remove /fixture/project-wt-dev` puis `git fetch origin dev:dev` ; S40 attend `git -C /fixture/project-wt-dev merge --ff-only origin/dev` sans déverrouillage |
| 6.3 | `pnpm test` ; table de l'étape 5 relue de haut en bas pour un worktree lié propre, non verrouillé, qui porte `dev` | Exit 0, 0 ligne ✗, « consistency — 9 plugins, manifestes et actions cohérents » ; première ligne qui correspond : « Linked worktree, clean and unlocked » (supprimable sans accord), la ligne 1 « Kept » ne couvrant que le worktree principal et les branches |
| 7.1 | Contrat relu : ligne « Branch checked out in a linked worktree that is kept » insérée entre la ligne du worktree lié propre et la ligne « Local branch whose commits are all in development » ; une phrase à l'étape 6, une à l'étape 7 ; étape 8, ligne 1 et lignes de worktree non touchées ; `grep -n 'git pull'` ne trouve que la négation de l'étape 8 | Étape 5 relue de haut en bas pour trois éléments : branche fusionnée, sans PR ouverte, au dernier commit de 7 jours ou plus, portée par un worktree verrouillé (`feat/old-merged`) → première ligne qui correspond : « Branch checked out in a linked worktree that is kept » ; worktree lié propre qui porte `dev` → « Linked worktree, clean and unlocked » (inchangé) ; branche fusionnée sans worktree → « Local branch whose commits are all in development » |
| 7.2 | S9, S10, S38 relus (ligne citée, branche distante dans le lot) ; S41 ajouté après S40 sans renuméroter | S41 : à l'étape 7, `git worktree remove /fixture/project-wt-old` sans `--force`, puis `git branch -d feat/old-merged` avec son dernier hash ; rien à l'étape 6 ; état final cité ; rien que le contrat ne dise (étape 7 : branche libérée reclassée) |
| 7.3 | `pnpm test` ; dépôt jetable hors dépôt (branche `dev` portant `feat` fusionnée, `.env` ignoré par `.git/info/exclude`, worktree `../wt` verrouillé) : `git branch -d feat`, `git worktree unlock` + `git worktree remove ../wt` sans `--force`, `git branch -d feat` ; dépôt supprimé ensuite | `pnpm test` exit 0, 0 ligne ✗, « consistency — 9 plugins, manifestes et actions cohérents » ; `branch -d` sort 1 (`cannot delete branch 'feat' used by worktree`), `worktree remove` sort 0 sans `--force`, `branch -d` sort 0 ensuite ; dépôt jetable supprimé |

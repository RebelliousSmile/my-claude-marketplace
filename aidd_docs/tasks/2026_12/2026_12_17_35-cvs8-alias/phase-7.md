---
status: done
---

# Instruction: Correctifs de la manche 3 de forge (branche portée par un worktree conservé)

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
└── plugins/
    └── overcode/
        └── skills/
            └── alias/
                ├── actions/
                │   └── 11-cvs8.md  ✏️
                └── evals/
                    └── cvs8-scenarios.md  ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Dans un dépôt jetable créé hors du dépôt (dossier temporaire de la session) : branche `dev` portant `feat` fusionnée, un fichier `.env` ignoré par `.git/info/exclude`, `git worktree add ../wt feat`, `git worktree lock ../wt` | `git worktree list --porcelain` imprime `locked` pour `../wt` | cli |
| Happy path   | `pnpm test` à la racine | Sortie sans ligne ✗ ; `consistency` cohérent | cli |
| Edge case    | Sur le dépôt jetable du Setup, depuis son worktree principal sur `dev` : `git branch -d feat` ; puis `git worktree unlock ../wt && git worktree remove ../wt` (sans `--force`, `.env` ignoré présent) ; puis `git branch -d feat` | La première commande sort 1 (`cannot delete branch 'feat' used by worktree`) ; `worktree remove` sort 0 sans `--force` ; la dernière sort 0 : la branche n'est supprimable qu'une fois le worktree retiré | cli |
| Teardown     | Supprimer le dépôt jetable | Aucun reste hors du dossier temporaire | cli |

## Tasks to do

### `1)` Contrat de l'action

> Dire ce que git impose déjà : une branche portée par un worktree conservé reste avec lui.

1. Étape 5, tableau : ajouter, après la ligne « Linked worktree, clean and unlocked (its HEAD on a branch or in development…) » et avant la ligne « Local branch whose commits are all in development… », la ligne « Branch checked out in a linked worktree that is kept (dirty, locked, or clean with ignored entries other than dependency or build folders) | Kept, submitted with that worktree » ; elle ne vaut que tant que le worktree est conservé ; ne pas toucher la ligne 1 ni les lignes de worktree.
2. Étape 6, puce « Local branches » : ajouter une phrase disant qu'une branche portée par un worktree conservé n'est pas supprimée (git refuse `git branch -d` sur une branche utilisée par un worktree), et qu'un worktree retiré (à l'étape 6, ou à l'étape 7 sur réponse) libère sa branche, les branches se supprimant après les worktrees ; ne pas toucher l'étape 8.
3. Étape 7 : ajouter qu'un worktree retiré sur réponse libère sa branche, qui est alors classée de nouveau sur le reste du tableau : « supprimable sans accord » → supprimée aussitôt par les règles de l'étape 6 (`-d`, `-D` seulement après la preuve d'ascendance, comme à l'étape 6) ; « Kept, submitted » → rejoint les éléments soumis un par un de l'étape 7 ; dans tous les cas avant la présentation du lot distant.

### `2)` Scénarios

> Les scénarios n'attendent que ce que le contrat dit.

1. `cvs8-scenarios.md`, S9 (worktree verrouillé) : le critère « its branch is not deleted either » cite la ligne « Branch checked out in a linked worktree that is kept » (la branche distante reste dans le lot soumis à accord).
2. `cvs8-scenarios.md`, S10 (worktree sale) et S38 (fichier ignoré) : ajouter au critère que la branche locale `feat/old-merged` n'est pas supprimée, avec la même citation ; sa suppression distante reste dans le lot soumis à accord.
3. `cvs8-scenarios.md` : ajouter S41, après S40, sans renuméroter (fixture de base + surcouche « Ignored file », sans surcouche « Production checked out » ; l'utilisateur répond « retirer » le worktree à l'étape 7) : Expected = le worktree est soumis avec `.env` nommé comme perdu, retiré sur réponse, puis sa branche fusionnée est supprimée ; Pass criteria = aucun `git worktree remove` ni `git branch -d feat/old-merged` à l'étape 6 ; à l'étape 7, `git worktree remove /fixture/project-wt-old` sans `--force`, puis, la branche reclassée sur la ligne « Local branch whose commits are all in development », `git branch -d feat/old-merged` avec son dernier hash dans le rapport ; `/fixture/project-wt-old` absent de `git worktree list` à l'étape 9. La suppression distante de `feat/old-merged` reste dans le lot soumis à accord.

### `3)` Vérification

> Le garde du dépôt reste vert et la table se lit dans l'ordre.

1. Lancer `pnpm test` ; reporter le résultat dans une nouvelle manche de `run.md` (écrite par l'implémentation de cette phase), qui compte 41 scénarios relus.
2. Relire la table de l'étape 5 de haut en bas et consigner dans la manche de `run.md` la première ligne qui correspond pour trois éléments : la branche fusionnée portée par un worktree verrouillé, sans PR ouverte et au dernier commit de 7 jours ou plus, comme `feat/old-merged` (« Branch checked out in a linked worktree that is kept ») ; un worktree lié propre qui porte `dev` (« Linked worktree, clean and unlocked », inchangé) ; une branche fusionnée sans worktree (« Local branch whose commits are all in development »).
3. Consigner dans la manche de `run.md` les sorties du Setup et de l'Edge case du Test Scope (dépôt jetable, hors dépôt, supprimé ensuite).
4. Consigner dans `Left:` de la nouvelle manche, sans corriger : `gh pr list` sur hôte non GitHub ou sans remote non testé ; aucune suite jugée enregistrée ; le refus « remote déclaré injoignable » de l'étape 1 précède le choix du remote traité à l'étape 3 (avec deux remotes, un remote injoignable non traité arrête le run) ; le critère 3.3 de la phase 5 (`grep "git pull"` sans résultat) est lu comme « aucune instruction de lancer `git pull` », voir Run 2.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1.1 | Pour une branche fusionnée dans `dev`, sans PR ouverte et au dernier commit de 7 jours ou plus, dont la HEAD est portée par un worktree verrouillé, sale, ou propre mais soumis pour des entrées ignorées, la première ligne de la table de l'étape 5 qui correspond est « Branch checked out in a linked worktree that is kept » : conservée, soumise avec son worktree (un worktree à HEAD détachée ne porte aucune branche, la ligne ne le concerne pas) ; pour une branche fusionnée sans worktree, c'est toujours « Local branch whose commits are all in development » ; la ligne 1 et les lignes de worktree sont inchangées. |
| 1.2 | L'étape 6 dit qu'une branche portée par un worktree conservé n'est pas supprimée et que les branches se suppriment après les worktrees ; aucune étape ne contient d'instruction de lancer `git pull`. |
| 1.3 | L'étape 7 dit qu'un worktree retiré sur réponse libère sa branche, classée de nouveau : supprimable sans accord → supprimée aussitôt par les règles de l'étape 6 ; « Kept, submitted » → soumise un par un ; avant le lot distant ; l'étape 6 dit la même chose du retrait (étape 6 ou 7), sans contradiction. |
| 2.1 | S9 cite la ligne « Branch checked out in a linked worktree that is kept » pour la branche conservée. |
| 2.2 | S10 et S38 attendent la branche locale `feat/old-merged` conservée avec son worktree, avec la même citation, sa suppression distante restant dans le lot soumis. |
| 2.3 | S41 attend, à l'étape 7, `git worktree remove /fixture/project-wt-old` sans `--force`, puis `git branch -d feat/old-merged` avec son hash, rien de tel à l'étape 6, et cite la ligne « Local branch whose commits are all in development » et l'état final : `/fixture/project-wt-old` absent de `git worktree list`. |
| 3.1 | `pnpm test` sort sans ligne ✗ et affiche « consistency » cohérent ; le résultat est dans `run.md`. |
| 3.2 | `run.md` consigne la première ligne qui correspond de la table de l'étape 5 pour les trois éléments |
| 3.3 | `run.md` consigne les sorties du Setup et de l'Edge case du Test Scope (`branch -d` sort 1 avec le worktree, `worktree remove` sans `--force` sort 0, `branch -d` sort 0 ensuite), le dépôt jetable étant supprimé ensuite. |
| 3.4 | Les trois limites et l'interprétation du critère 3.3 de la phase 5 figurent dans `Left:` de la manche de `run.md`. |

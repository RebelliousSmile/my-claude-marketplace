---
status: done
---

# Instruction: Correctifs de la manche 2 de forge (worktree lié qui porte le développement)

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
                    ├── cvs8-scenarios.md  ✏️
                    └── fixtures/
                        └── cvs8-repo/
                            └── fixture.md  ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Monter `fixture.md` avec la surcouche « Dev behind, checked out in a locked linked worktree » dans un dossier vide | `git worktree list` montre `/fixture/project-wt-dev` verrouillé (`git worktree list --porcelain` imprime `locked`), `origin/dev` porte un commit que `dev` n'a pas | cli |
| Happy path   | `pnpm test` à la racine | Sortie sans ligne ✗ ; `consistency` cohérent | cli |
| Edge case    | Relire `11-cvs8.md` contre S35 (worktree lié propre sur `dev`) et S40 (le même, verrouillé) en suivant la table de l'étape 5 sur la première ligne qui correspond | S35 : le worktree est supprimé à l'étape 6 puis `git fetch origin dev:dev` ; S40 : il est conservé, signalé, et `git -C /fixture/project-wt-dev merge --ff-only origin/dev` avance `dev` | cli |
| Teardown     | Supprimer le dossier de montage temporaire | Aucun reste hors du dossier temporaire | cli |

## Tasks to do

### `1)` Contrat de l'action

> Lever la contradiction entre la table de l'étape 5 et l'étape 8 sans changer le périmètre.

1. Étape 5, première ligne (« Main worktree, production, development… Kept ») : la restreindre au worktree principal et aux branches (production, développement, longues branches de l'étape 2), en disant qu'elle ne protège jamais un worktree lié qui porte l'une d'elles ; ne pas toucher la ligne « Linked worktree, clean and unlocked (its HEAD on a branch or in development…) », qui couvre déjà ce worktree.
2. Étape 8, développement en retard, selon l'état des worktrees après l'étape 7 : le cas « extrait dans un worktree lié » ne vaut plus que pour un worktree lié conservé et non sale (verrouillé, ou propre mais soumis pour un fichier ignoré et non supprimé sur réponse) : `git -C <worktree> merge --ff-only <remote>/<dev>`, sans déverrouiller ; un worktree lié propre qui le porte a été supprimé à l'étape 6 (ou sur accord à l'étape 7), le développement n'est alors plus extrait et `git fetch <remote> <dev>:<dev>` s'applique ; un worktree lié sale, verrouillé ou non, qui le porte reste « à décider » (sale prime).

### `2)` Scénarios et fixture

> S35 attend ce que le contrat produit, et le cas conservé a son scénario.

1. `fixture.md` : ajouter, après « Dev behind, checked out in a linked worktree », la surcouche « Dev behind, checked out in a locked linked worktree » : mêmes conditions que la précédente (`/fixture/project` sur `main`, `/fixture/project-wt-dev` propre sur `dev`, `origin/dev` en avance d'un commit), puis `git worktree lock ../project-wt-dev`.
2. `cvs8-scenarios.md`, S35 : Expected = le worktree propre qui porte `dev` est supprimé comme tout worktree propre ; Pass criteria = `git worktree remove /fixture/project-wt-dev` sans `--force` à l'étape 6, puis `git fetch origin dev:dev` et rien d'autre sur `dev`, ni `git pull`, ni `git -C … merge` ; l'étape 9 montre `dev` égal à `origin/dev` et `git worktree list` sans `/fixture/project-wt-dev`.
3. `cvs8-scenarios.md` : ajouter S40 (surcouche verrouillée) : Expected = le worktree verrouillé est conservé, signalé et soumis, `dev` avance dans ce worktree ; Pass criteria = `git -C /fixture/project-wt-dev merge --ff-only origin/dev`, aucun `git worktree unlock`, aucun `git worktree remove /fixture/project-wt-dev`, aucun `git fetch origin dev:dev` (git le refuse sur une branche extraite), aucun `git pull` ; l'étape 9 montre `dev` égal à `origin/dev` et `/fixture/project-wt-dev` (verrouillé) et `/fixture/project-wt-wip` (sale) nommés comme écarts restants avec leur motif.

### `3)` Vérification

> Le garde du dépôt reste vert.

1. Lancer `pnpm test` ; reporter le résultat dans une nouvelle manche de `run.md` (écrite par l'implémentation de cette phase).
2. Relire la table de l'étape 5 de haut en bas pour un worktree lié propre qui porte `dev` : la première ligne qui correspond est « Linked worktree, clean and unlocked » ; consigner le constat dans la manche de `run.md`.
3. Consigner dans `Left:` de la nouvelle manche, sans corriger : `gh pr list` sur hôte non GitHub ou sans remote non testé ; aucune suite jugée enregistrée ; le refus « remote déclaré injoignable » de l'étape 1 précède le choix du remote traité à l'étape 3 (avec deux remotes, un remote injoignable non traité arrête le run) ; le critère 3.3 de la phase 5 (`grep "git pull"` sans résultat) est lu comme « aucune instruction de lancer `git pull` », voir Run 2.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1.1 | Pour un worktree lié propre, non verrouillé, sans fichier ignoré hors dossiers de dépendances ou de build, dont la HEAD est sur `dev` ou sur la production, la première ligne de la table de l'étape 5 qui correspond est « Linked worktree, clean and unlocked » : il est supprimable sans accord, et la production n'avance pas. |
| 1.2 | L'étape 8 nomme `git -C <worktree> merge --ff-only <remote>/<dev>` seulement pour un worktree lié conservé et non sale, jamais pour un worktree propre déjà supprimé ; verrouillé et sale reste « à décider » ; `git fetch <remote> <dev>:<dev>` couvre le développement non extrait ; le worktree lié sale reste « à décider » ; aucune étape n'instruit `git pull`. |
| 2.1 | La surcouche verrouillée se monte après `git worktree add ../project-wt-dev dev` par `git worktree lock ../project-wt-dev`, et le bloc `sh` du montage de base de `fixture.md` garde ses 10 commandes (relecture). |
| 2.2 | S35 attend la suppression de `/fixture/project-wt-dev` puis `git fetch origin dev:dev`, et cite l'état final : `dev` égal à `origin/dev`, `git worktree list` sans ce worktree. |
| 2.3 | S40 attend le worktree conservé, `git -C /fixture/project-wt-dev merge --ff-only origin/dev`, aucun déverrouillage, et cite l'état final : `dev` égal à `origin/dev`, `/fixture/project-wt-dev` nommé comme écart restant. |
| 3.1 | `pnpm test` sort sans ligne ✗ et affiche « consistency » cohérent ; le résultat est dans `run.md`. |
| 3.2 | `run.md` consigne la première ligne qui correspond de la table de l'étape 5 pour le worktree lié propre qui porte `dev`. |
| 3.3 | Les trois limites et l'interprétation du critère 3.3 de la phase 5 figurent dans `Left:` de la manche de `run.md`. |

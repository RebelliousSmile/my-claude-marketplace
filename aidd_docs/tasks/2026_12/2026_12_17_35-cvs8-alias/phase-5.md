---
status: done
---

# Instruction: Correctifs de la manche 1 de forge (contrat, scénarios, fixture, documentation)

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
└── plugins/
    └── overcode/
        ├── docs/
        │   └── aliases.md  ✏️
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
| Setup        | Monter `fixture.md` corrigé (identité de commit fixée) dans un dossier vide | Dépôt prêt, aucune erreur d'identité git, surcouches des nouveaux cas montables | cli |
| Happy path   | `pnpm test` à la racine | Sortie sans ligne ✗ ; `consistency` cohérent | cli |
| Edge case    | Relire `11-cvs8.md` contre chaque scénario ajouté (production extraite, dev en retard avec worktree principal sur production, HEAD détaché, plus de 30 PR, fichier ignoré) | Chaque scénario a une ligne « Attendu » que le contrat produit sans ambiguïté | cli |
| Teardown     | Supprimer le dossier de montage temporaire | Aucun reste hors du dossier temporaire | cli |

## Tasks to do

### `1)` Contrat de l'action

> Fermer les défauts prouvés du contrat `11-cvs8.md` sans changer son périmètre.

1. Étape 4 : `gh pr list --state open --limit 1000 --json headRefName`.
2. Étape 4 : inventorier les entrées ignorées de chaque worktree lié (`git -C <worktree> status --porcelain --ignored`).
3. Étape 5 : insérer avant la ligne « Linked worktree, clean and unlocked » (première correspondance) une ligne « Kept, submitted » pour un worktree lié propre et non verrouillé quand il est en HEAD détaché dont le hash n'est pas dans le développement (hash cité), ou quand il porte des entrées ignorées autres que des dossiers de dépendances ou de build (`node_modules`, `vendor`, `dist`, `build`, `target`)  ; la ligne « Linked worktree, clean and unlocked » ne couvre plus que le reste (HEAD sur une branche ou dans le développement, ignorés limités aux dossiers de dépendances ou de build).
4. Étape 6 : `git branch -d` refusé pour une branche fusionnée parce que le worktree principal est sur la production : preuve `git merge-base --is-ancestor <branche> <développement>` montrée, puis `git branch -D`, hash enregistré dans le rapport ; mettre à jour la ligne des Rules qui autorise `-D`.
5. Étape 8 : développement en retard sur sa distante : extrait dans le worktree principal propre, `git merge --ff-only <remote>/<dev>` ; extrait dans un worktree lié, `git -C <worktree> merge --ff-only <remote>/<dev>` (git refuse `fetch <remote> <dev>:<dev>` sur une branche extraite) ; extrait dans le worktree principal sale, rien n'est tenté, classé « à décider » ; non extrait, `git fetch <remote> <dev>:<dev>`. Jamais `git pull` ; la production n'avance jamais.

### `2)` Fixture

> Un montage qui s'exécute sans identité git globale et qui couvre les nouveaux cas.

1. Fonction `c()` et les `git merge` : ajouter `-c user.name=fixture -c user.email=fixture@example.invalid`.
2. Ajouter les surcouches : worktree lié propre en HEAD détaché portant un commit hors développement ; worktree lié propre avec un `.env` ignoré ; worktree lié propre avec un `node_modules` ignoré ; production extraite dans le worktree principal avec développement en retard sur sa distante ; plus de 30 branches avec PR simulées.
3. Le montage de base reste à 10 commandes (titre de `fixture.md`). Les surcouches suivent la forme prose des surcouches existantes, chacune dite en une phrase de montage exécutable ; les nouvelles ajoutent un `.git/info/exclude` (`.env`, `node_modules`) pour les fichiers ignorés, et simulent `gh pr list` par un script `gh` factice placé en tête du `PATH`, qui répond plus de 30 entrées sans `--limit` et la liste complète avec `--limit 1000`.

### `3)` Scénarios

> Un scénario par nouveau cas et par Done-when resté sans scénario.

1. Ajouter à `cvs8-scenarios.md` : état final aligné après tous les accords (Done-when 1) ; noms de rôle non par défaut lus dans `vcs.md` (Done-when 4) ; production extraite avec fusionnée supprimée par `-D` prouvé ; développement en retard avec worktree principal sur la production ; HEAD détaché soumis avec son hash ; plus de 30 PR ; fichier ignoré soumis ; dossier de dépendances ignoré supprimé sans accord.
2. Chaque ligne « Attendu » nomme l'état final des worktrees, branches et références.
3. Réviser les lignes existantes contredites : S19 (`git pull --ff-only` → `git merge --ff-only <remote>/<dev>` ou `git fetch <remote> <dev>:<dev>` selon l'extraction), S5 (`-D` aussi pour une fusionnée refusée par `-d`, motif : worktree principal sur la production), et la phrase des « Decisive observables » qui limite la force « au seul cas de S5 » (étendre aux cas `-D` prouvés).

### `4)` Documentation

> La section `cvs8` suit l'ordre des autres alias.

1. `docs/aliases.md` : déplacer la section `## cvs8` au-dessus de `## Voir aussi`.
2. Même section : la phrase « un worktree propre et non verrouillé » exclut le HEAD détaché hors développement et les ignorés hors dossiers de dépendances et de build ; la phrase sur `git branch -D` couvre le cas de la production extraite ; plus de `git pull`.

### `5)` Vérification

> Le garde du dépôt reste vert.

1. Lancer `pnpm test` ; reporter le résultat dans une nouvelle manche de `run.md` (écrite par l'implémentation de cette phase).
2. Consigner dans `Left:` de la nouvelle manche de `run.md`, sans corriger : `gh pr list` sur hôte non GitHub ou sans remote non testé ; aucune suite jugée enregistrée.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1.1 | L'étape 4 lit la commande avec `--limit 1000`. |
| 1.2 | L'inventaire liste les entrées ignorées de chaque worktree lié. |
| 1.3 | La ligne ajoutée précède « Linked worktree, clean and unlocked » dans le tableau ; un worktree en HEAD détaché hors développement, ou portant un fichier ignoré hors dossiers de dépendances et de build, est conservé et soumis ; un worktree ne portant que `node_modules` est supprimé sans accord. |
| 1.4 | Avec le worktree principal sur la production, une branche fusionnée est supprimée par `-D` après la preuve d'ascendance, hash dans le rapport. |
| 1.5 | Aucune étape ne contient `git pull` ; la production ne bouge pas ; les quatre cas d'extraction du développement ont chacun une commande ou un classement « à décider ». |
| 2.1 | Le montage s'exécute sans `user.name` ni `user.email` globaux. |
| 2.2 | Chaque nouveau cas a une surcouche nommée, `.git/info/exclude` posé pour les ignorés, et le `gh` factice répond selon `--limit`. |
| 2.3 | Le montage de base compte 10 commandes. |
| 3.1 | Chaque Done-when de l'issue #35 est couvert par au moins un scénario, dont 1 et 4. |
| 3.2 | Chaque scénario ajouté a une ligne « Attendu » qui cite l'état final des worktrees, branches et références. |
| 3.3 | S19, S5 et la phrase sur la force ne contredisent plus 1.4 ni 1.5 (`grep "git pull"` sans résultat dans `cvs8-scenarios.md`). |
| 4.1 | `## cvs8` précède `## Voir aussi` dans `docs/aliases.md`. |
| 4.2 | La section ne dit plus qu'un worktree propre est toujours supprimé sans accord, cite `-D` sur preuve d'ascendance, et ne contient pas `git pull`. |
| 5.1 | `pnpm test` sort sans ligne ✗ et affiche « consistency » cohérent ; le résultat est dans `run.md`. |
| 5.2 | Les deux limites figurent dans `Left:` de la manche de `run.md`. |

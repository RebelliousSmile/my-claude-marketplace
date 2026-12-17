---
status: done
---

# Instruction: Contrat de l'action `11-cvs8.md`

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
└── plugins/
    └── overcode/
        └── skills/
            └── alias/
                └── actions/
                    └── 11-cvs8.md  ✅
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Lire `02-endtask.md` étape 9 et `09-delve.md` pour reprendre leur forme (Context required, Prompt numéroté, Report, Rules) | Forme de référence connue | cli |
| Happy path   | `node tools/eval/consistency.mjs` | Exit 0 : `11-cvs8.md` sans numéro dans le titre, numéro 11 unique | cli |
| Edge case    | Chercher dans `11-cvs8.md` les mots `--force`, `push --force`, `tag`, `-D` | Chaque occurrence est une interdiction ou une condition d'accord, jamais une commande exécutable sans condition | cli |
| Teardown     | Aucun | Sans objet : aucun état modifié | system |

## Tasks to do

### `1)` Cadre et refus avant écriture

> Poser les prérequis qui font refuser avant toute suppression, avec le motif.

1. Créer `plugins/overcode/skills/alias/actions/11-cvs8.md`, titre H1 sans numéro (`# cvs8`), sections Context required → Prompt → Report → Rules comme `09-delve.md`.
2. Context required : un dépôt git (sinon refus avec motif) ; le dépôt courant seul, jamais un autre.
3. Prompt étape 1 : refuser avant toute écriture si (a) hors dépôt git, (b) un remote est déclaré mais injoignable (`git ls-remote` échoue), (c) les informations de pull request ouverte sont indisponibles (hôte non GitHub, `gh` absent ou non authentifié). Sans remote déclaré : traitement local seul, le rapport le dit.
4. Remote traité : celui que suit la branche de développement (`git rev-parse --abbrev-ref <dev>@{upstream}`) ; si elle n'en suit aucun, le remote unique s'il n'y en a qu'un, sinon refus avant écriture ; les autres remotes sont listés en lecture seule dans le rapport.

### `2)` Rôles des branches

> Déterminer production et développement sans les supposer.

1. Lire `aidd_docs/memory/vcs.md` du dépôt traité ; absent : défauts `main` (production) et `dev` (développement), le rapport dit que les défauts ont servi.
2. Branche de développement absente (locale et distante) : proposer de la créer depuis la production et attendre l'accord ; sans accord, aucune suppression, ni locale ni distante.
3. Plus de deux branches de longue durée déclarées : la troisième est conservée et soumise à l'utilisateur, jamais supprimée.
4. `vcs.md` ne déclare qu'une seule branche d'intégration : rien n'est supprimé côté distant, une question numérotée est posée, `vcs.md` n'est jamais modifié.
5. Worktree principal sur une autre branche que développement ou production au lancement : laissé tel quel, cette branche est conservée et classée « à trancher » ; un worktree principal sale n'est jamais nettoyé, le rapport le signale « à trancher ».

### `3)` Inventaire en lecture seule

> Tout lire avant de toucher à quoi que ce soit.

1. `git fetch <remote traité>` sans `--prune` (le prune supprime des références : il appartient à l'exécution, après accord) ; les références distantes périmées se listent par `git remote prune <remote> --dry-run`.
2. Worktrees : `git worktree list --porcelain` ; pour chacun propre/sale (`git -C <wt> status --porcelain`), verrouillé ou non.
3. Branches locales et distantes du remote traité : en avance / en retard sur développement (`git rev-list --left-right --count <dev>...<branche>`), date du dernier commit, pull request ouverte (`gh pr list --state open --json headRefName`).
4. Aucune commande d'écriture avant la fin de l'inventaire.

### `4)` Classement

> Séparer ce qui se supprime sans accord de ce qui se soumet.

1. Supprimable sans accord, seulement si la perte est exclue : worktree non principal propre et non verrouillé ; branche locale dont tous les commits sont dans développement (`git merge-base --is-ancestor`, ou `git cherry` sans `+`), sans pull request ouverte et dont le dernier commit date de 7 jours ou plus.
2. Équivalence après réécriture d'historique : `git cherry` signale des commits absents, mais même sujet, mêmes fichiers touchés ET même contenu final de ces fichiers existent dans développement → équivalente, non porteuse. Un fichier modifié depuis dans développement : équivalence non prouvée, branche conservée et soumise.
3. Toujours soumis un par un : branche avec des commits absents de développement ; worktree sale ou verrouillé (conservé et signalé) ; branche avec pull request ouverte ; branche dont le dernier commit date de moins de 7 jours, même fusionnée.
4. Suppressions distantes : jamais sans accord explicite, présentées en un lot.

### `5)` Exécution

> Appliquer ce qui est classé, rien d'autre.

1. Worktrees : `git worktree remove <wt>` sans `--force`, jamais de déverrouillage, jamais de `prune` global ; le worktree principal n'est jamais retiré. Un dossier résiduel après retrait (par exemple `node_modules` sous Windows) est supprimé, son absence vérifiée.
2. Branches locales : `git branch -d` ; `-D` seulement après accord de l'utilisateur sur une branche non fusionnée.
3. Chaque question une par une, avec recommandation ; puis le lot des suppressions distantes (`git push <remote> --delete <branche>`) après accord explicite. Suppression distante refusée par l'hôte : la branche locale peut être supprimée, la distante est gardée, le rapport le dit.
4. Production : jamais avancée, pas même en avance rapide de la copie locale ; la condition « égale à sa distante » ne s'y applique pas ; en retard sur sa distante : non modifiée, « à trancher ». Développement : en retard sur sa distante, amenée égale par `git pull --ff-only` ; en avance ou divergente, non modifiée, jamais poussée, « à trancher » (la condition d'égalité de l'issue ne se tient alors pas). Références distantes périmées : `git remote prune <remote>` après accord.
5. Jamais de `push --force`, jamais de création, déplacement ou suppression de tag ni de GitHub Release, jamais de commit sur la production.

### `6)` Vérification et rapport

> Prouver l'état final, une ligne par élément.

1. Vérifier : `git worktree list` ne montre que le principal, `git branch -a` seulement les deux branches et leurs distantes, `git status` propre, développement égal à sa distante.
2. Report : une ligne par worktree et par branche avec le motif ; pour chaque branche supprimée, le hash de son dernier commit ; branches non fusionnées gardées avec leurs commits propres et leur âge ; remotes lus seuls ; défauts utilisés ; questions numérotées avec recommandation.
3. Dépôt déjà aligné : ne rien changer et le dire.
4. Rules : reprendre les interdits (force, tags, historique, `vcs.md`, stashes/submodules hors champ, autre dépôt) en liste courte.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | Hors dépôt, sans `gh` authentifié, ou remote injoignable : le texte exige un refus avant toute écriture, motif inclus. |
| 2 | Défauts annoncés dans le rapport ; aucune suppression sans branche de développement ; troisième branche longue conservée ; `vcs.md` jamais écrit. |
| 3 | Aucune commande d'écriture (`--prune` compris) n'apparaît avant la fin de l'inventaire. |
| 4 | Chaque règle de classement de l'issue (fusionnée ≥ 7 jours, récente, équivalence, PR ouverte, sale/verrouillé) a exactement une destination : supprimé sans accord ou soumis. |
| 5 | Aucun `--force`, aucun tag, aucun avancement de la production n'est exécutable sans condition. |
| 6 | Le rapport nomme le hash de chaque branche supprimée et dit « rien à changer » sur un dépôt aligné. |

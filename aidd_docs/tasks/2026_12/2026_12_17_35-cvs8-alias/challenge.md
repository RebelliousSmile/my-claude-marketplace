# Challenge: plan de l'alias cvs8 (issue #35)

## Round 1

Aim: `cvs8` aligne un dépôt sur deux branches et son seul worktree principal sans rien perdre, et reste routable, documenté et versionné.

### Deal breakers

- L'inventaire « en lecture seule » appelle `git fetch --prune`, qui supprime des références distantes avant tout accord, evidence issue #35 (Hard constraints : inventaire en lecture seule avant toute suppression) et `phase-1.md` tâche 3 → fetch sans prune, périmées listées par `git remote prune --dry-run`, prune à l'exécution après accord (appliqué).
- Une branche de développement en avance ou divergente de sa distante n'est pas traitée, `pull --ff-only` ne couvre que le retard, evidence issue #35 (Done-when : développement égale à sa distante) et règle P4 (jamais de push sans demande) → non modifiée, jamais poussée, « à trancher » (appliqué en tâche 5.4).

### To decide

- None

### Suggestions

- Un worktree principal sale rend `git status` propre impossible → ne jamais le nettoyer, le signaler « à trancher » (appliqué en tâche 2.5).

### Holds

- Numéro `11` en collision avec une action existante : `ls plugins/overcode/skills/alias/actions` montre 01 à 10 seulement.
- Le garde de numérotation ne reconnaît pas la ligne 11 : `TABLE_ROW` de `tools/eval/consistency.mjs` lit `| 11 | \`cvs8\``.
- Le garde de délégation impose un reçu à `cvs8` : `tools/eval/aidd-delegation.mjs` ne liste que `01-ground`, `09-delve` et `10-forge` pour `alias`.
- Compteurs « dix » oubliés : `README.md:21,29` et `docs/concepts.md:95` sont dans la phase 2, la liste de chaînes est à `README.md:56`, la description Codex porte `Alias chains: …`.
- `git cherry` ne distingue pas un commit absent : sur dépôt jetable il imprime `+ <hash>` pour la branche `feat` absente de `dev`.
- `dev@{upstream}` ne renvoie pas le remote suivi : sur dépôt jetable `git rev-parse --abbrev-ref dev@{upstream}` imprime `origin/dev`.

## Round 2

Aim: `cvs8` aligne un dépôt sur deux branches et son seul worktree principal sans rien perdre, et reste routable, documenté et versionné.

### Deal breakers

- None

### To decide

- None

### Suggestions

- None

### Holds

- Un Done-when de l'issue sans destination dans le plan : chacun se retrouve dans `phase-1.md` (comportement) ou `phase-3.md` (scénario nommé).
- Worktree en HEAD détaché : non couvert par l'issue, classé comme tout worktree (propre et non verrouillé supprimable, sinon soumis).

## Round 3

Aim: `cvs8` aligne un dépôt sur deux branches et son seul worktree principal sans rien perdre, et les suppressions sans accord n'ont lieu que quand la perte est exclue.

### Deal breakers

- Le worktree principal sur la production (autorisé, ligne 1 de l'étape 5) fait refuser `git branch -d` pour toute branche pourtant fusionnée dans le développement, et l'alignement n'est jamais atteint, evidence sur dépôt jetable : `git switch main; git branch -d feat/old-merged` imprime `error: the branch 'feat/old-merged' is not fully merged`, `plugins/overcode/skills/alias/actions/11-cvs8.md:52` → prouver l'ascendance avec `git merge-base --is-ancestor <branche> <dev>` puis supprimer avec `-D`, hash au rapport, comme pour l'équivalence prouvée.
- `git pull --ff-only` (étape 8) s'applique à la branche courante du worktree où il tourne : avec le worktree principal sur la production il la fait avancer, sur une autre branche il tire celle-là et laisse le développement en retard, evidence `plugins/overcode/skills/alias/actions/11-cvs8.md:57` et `plugins/overcode/skills/alias/actions/11-cvs8.md:39` (le worktree principal sur la production est conservé tel quel) → avancer le développement par `git fetch <remote> <dev>:<dev>` quand il n'est pas extrait dans le worktree principal, par `git merge --ff-only <remote>/<dev>` dans celui qui l'extrait.
- Un worktree propre en HEAD détaché est supprimé sans accord alors qu'il peut porter des commits sur aucune branche, evidence sur dépôt jetable : `git worktree add --detach ../wt`, un commit dedans, `git worktree remove ../wt` sort 0 et `git fsck --lost-found` liste `dangling commit b40125e…`, `plugins/overcode/skills/alias/actions/11-cvs8.md:44` → classer un worktree détaché dont le HEAD n'est pas dans le développement « conservé, soumis », avec son hash.
- `gh pr list --state open --json headRefName` ne rend que 30 pull requests par défaut, evidence `gh pr list --help` : `-L, --limit int  Maximum number of items to fetch (default 30)`, `plugins/overcode/skills/alias/actions/11-cvs8.md:31` → ajouter `--limit 1000` ; au-delà de 30 pull requests ouvertes, une branche à pull request ouverte serait classée supprimable.

### To decide

- Un worktree « propre » peut porter des fichiers ignorés qui ne se régénèrent pas : sur dépôt jetable, un `.env` ignoré dans un worktree lié, `git status --porcelain` sort 0 ligne, `git worktree remove` sort 0 et le dossier disparaît avec son `.env`, alors que l'issue n'autorise la suppression sans accord que « quand la perte est exclue » (`plugins/overcode/skills/alias/actions/11-cvs8.md:44`) → lister les entrées ignorées de chaque worktree dans l'inventaire (`git status --porcelain --ignored`) et soumettre le worktree qui en porte hors dossiers de dépendances ou de construction (`node_modules`, `vendor`, `dist`, `build`, `target`) : recommandé, parce que ces dossiers se régénèrent et que le cas Windows de l'issue exige de les supprimer ; sinon, tout worktree à fichier ignoré est soumis et le résidu `node_modules` du cas Windows l'est aussi ?

### Suggestions

- Les 30 scénarios n'en couvrent aucun pour ces cinq cas (production extraite, développement en retard avec le worktree principal sur la production, HEAD détaché, plus de 30 pull requests, fichier ignoré) → ajouter un scénario par cas.

### Holds

- Un `git worktree remove` sans `--force` supprime un worktree sale ou verrouillé : sur dépôt jetable, `git worktree remove ../project-wt-wip` imprime `contains modified or untracked files, use --force` et sur un worktree verrouillé `cannot remove a locked working tree`, le garde de l'étape 6 tient.
- `git branch -d` supprime à tort une branche équivalente mais non ancêtre : sur dépôt jetable `git branch -d feat/squashed` imprime `not fully merged`, la seule porte vers `-D` est la preuve d'équivalence de l'étape 5.
- La fixture ne se monte pas : le montage des 10 commandes a produit `git worktree list` avec trois worktrees, `git cherry dev feat/unmerged` avec `+`, et `git remote prune origin --dry-run` avec `[would prune] origin/feat/gone`.
- Un refus avant écriture laisse des traces : les étapes 1 à 4 n'écrivent que par `git fetch <remote>` sans `--prune`, et l'inventaire reste en lecture seule.

## Round 4

Aim: `cvs8` aligne un dépôt sur deux branches et son seul worktree principal sans rien perdre, et les suppressions sans accord n'ont lieu que quand la perte est exclue.

### Deal breakers

- None

### To decide

- Un worktree lié propre qui porte le développement est supprimé à l'étape 6 avant que l'étape 8 ne l'atteigne : la ligne 45 de l'étape 5 le classe « supprimable sans accord » (sa HEAD est sur une branche), la ligne 39 ne protège que le worktree principal et les branches, et S35 attend pourtant `/fixture/project-wt-dev` « conservé » avec `git -C … merge --ff-only`, evidence sur dépôt jetable (worktree lié propre sur `dev`, `origin/dev` en avance) : `git fetch origin dev:dev` imprime `fatal: refusing to fetch into branch 'refs/heads/dev' checked out at '…/wt-dev'`, `git worktree remove ../wt-dev` sort 0, puis `git fetch origin dev:dev` passe (`1a9f140..b97a28a  dev -> dev`) et `git worktree list` ne montre plus que le worktree principal, `plugins/overcode/skills/alias/actions/11-cvs8.md:45`, `plugins/overcode/skills/alias/actions/11-cvs8.md:58`, `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:47` → la suppression d'un worktree propre qui tient le développement ou la production est-elle voulue (recommandé : oui, c'est l'état « worktree principal seul » du Done-when 1 ; alors S35 attend la suppression puis `git fetch origin dev:dev`, et la branche « worktree lié » de l'étape 8 ne vaut plus que pour un worktree verrouillé ou soumis) ?

### Suggestions

- None

### Holds

- La production n'avance par aucune commande de l'étape 8 : `git fetch <remote> <dev>:<dev>` et `git merge --ff-only <remote>/<dev>` ne nomment que le développement, et la branche extraite dans le worktree principal n'est touchée que s'il tient le développement.
- `git branch -D` après `git merge-base --is-ancestor` ne perd rien : la preuve établit que tous les commits sont dans le développement, et le hash du dernier commit est consigné.
- Le plafond de `gh pr list` ne coupe plus l'inventaire : l'étape 4 porte `--limit 1000` et S37 monte 31 pull requests avec un `gh` factice qui répond selon `--limit`.
- Le montage de la fixture sans identité globale : les `c()` et les deux `merge` portent `-c user.name=fixture -c user.email=fixture@example.invalid`, le montage de base reste à 10 commandes.
- Un worktree portant un `.env` ignoré est supprimé sans accord : la ligne 44 le range « conservé, signalé, soumis » avant la ligne 45, et S38 le couvre.

## Round 5

Aim: `cvs8` aligne un dépôt sur deux branches et son seul worktree principal sans rien perdre, et les suppressions sans accord n'ont lieu que quand la perte est exclue.

### Deal breakers

- None

### To decide

- Une branche locale fusionnée dont un worktree conservé (verrouillé, sale, ou propre mais soumis) porte la HEAD est rangée « supprimable sans accord » par la ligne 46 de l'étape 5 et passée à `git branch -d` à l'étape 6, que git refuse, alors que S9 attend « its branch is not deleted either » sans qu'aucune phrase du contrat ne le dise, evidence `plugins/overcode/skills/alias/actions/11-cvs8.md:46`, `plugins/overcode/skills/alias/actions/11-cvs8.md:53`, `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:21` et sur dépôt jetable (`git worktree lock ../wt` sur une branche `feat` fusionnée, puis `git branch -d feat`) : `error: cannot delete branch 'feat' used by worktree at '…/wt'`, sortie 1, la même commande réussit une fois le worktree retiré → la branche reste-t-elle avec son worktree conservé, rangée avec lui et soumise avec lui (recommandé : oui, une ligne de l'étape 5 avant la ligne 46 et une phrase à l'étape 6, car le comportement de git est déjà celui-là et le contrat doit le dire pour que S9 en découle), ou l'alias tente-t-il la suppression et rapporte-t-il le refus de git ?

### Suggestions

- None

### Holds

- Le développement extrait dans un worktree lié propre n'est plus atteint par l'étape 8 : l'étape 6 retire le worktree (`git worktree remove` sans `--force`, sortie 0 sur dépôt jetable) et `git fetch origin dev:dev` passe ensuite, `plugins/overcode/skills/alias/actions/11-cvs8.md:45` et `plugins/overcode/skills/alias/actions/11-cvs8.md:58`.
- `git -C <worktree verrouillé> merge --ff-only origin/dev` avance le développement sans déverrouiller : sur dépôt jetable le fast-forward réussit et le verrou reste ; le verrou de git protège de la suppression, du déplacement et du `prune`, pas des écritures, et un conflit ou un état sale arrête la commande sans rien perdre.
- La production n'avance par aucune commande de l'étape 8, même quand elle est extraite dans un worktree lié propre retiré à l'étape 6 : seule la branche de développement est nommée par `git fetch` et `git merge --ff-only`.
- Un worktree lié sale qui porte le développement ne reçoit aucune commande : l'étape 8 le classe « à décider », et le sale prime sur le verrouillé.
- La table de l'étape 5 reste ordonnée : la ligne 39 ne protège plus que le worktree principal et les branches, le worktree lié propre qui porte `dev` tombe sur la ligne 45 et non sur « Kept ».

## Round 6

Aim: `cvs8` aligne un dépôt sur deux branches et son seul worktree principal sans rien perdre, et les suppressions sans accord n'ont lieu que quand la perte est exclue.

### Deal breakers

- None

### To decide

- Réponse « retirer » ou « jeter » donnée à l'étape 7 pour un worktree sale ou verrouillé : l'étape 7 dit « apply the answer » et la règle `plugins/overcode/skills/alias/actions/11-cvs8.md:79` interdit `git worktree remove --force` et tout déverrouillage, alors que git refuse sans eux (dépôt jetable : `git worktree remove ../wt` sur un worktree sale → `contains modified or untracked files, use --force`, sortie 128 ; sur un worktree verrouillé → `cannot remove a locked working tree`, sortie 128 ; `git branch -D feat` sur la branche de ce worktree → `cannot delete branch … used by worktree`, sortie 1), et S31 (`plugins/overcode/skills/alias/evals/cvs8-scenarios.md:43`) attend `feat/unmerged` supprimée « with its worktree after discarding it » jusqu'à un état aligné, sans qu'aucune instruction ne dise qui jette les modifications ni comment (S10 interdit stash, reset et nettoyage des fichiers pour le cas conservé). Aucune perte : git refuse, le worktree et sa branche restent, le rapport nomme l'écart. Le défaut existait avant la phase 7 et la phase 7 ne l'aggrave pas ; le Done-when 1 de l'issue ne vise qu'un worktree de tâche fusionné, donc propre → recommandation : l'action ne retire jamais un worktree sale ou verrouillé, quelle que soit la réponse ; elle dit à l'utilisateur de le vider ou de le déverrouiller lui-même, puis de relancer `cvs8` ; S31 devient « the user discards the worktree himself, then reruns » (ou l'élément reste un écart nommé) ; la règle de l'étape 7 le dit en une phrase. Si l'utilisateur préfère que `cvs8` jette lui-même les modifications (`git -C <worktree> restore`/`clean`), il faut une exception explicite à la règle `plugins/overcode/skills/alias/actions/11-cvs8.md:79` et à S10 → quelle issue pour une réponse « retirer » sur un worktree sale ou verrouillé : l'action refuse et laisse l'utilisateur agir (recommandé : aucune perte possible, aucune règle rouverte), ou elle exécute elle-même le nettoyage sur accord ?

### Suggestions

- None

### Holds

- La ligne ajoutée à l'étape 5 ne capte pas une branche dont le worktree sera retiré : un worktree lié propre, non verrouillé, sans entrée ignorée hors dépendances n'est pas « kept », la branche tombe sur la ligne « Local branch whose commits are all in development » et l'étape 6 retire le worktree avant la branche ; sur dépôt jetable `git worktree remove ../wt` sortie 0 puis `git branch -d feat` sortie 0, `plugins/overcode/skills/alias/actions/11-cvs8.md:45`, `plugins/overcode/skills/alias/actions/11-cvs8.md:46`, `plugins/overcode/skills/alias/actions/11-cvs8.md:47`, `plugins/overcode/skills/alias/actions/11-cvs8.md:54`.
- Une branche libérée par un worktree retiré sur réponse à l'étape 7 est supprimée par une instruction : l'étape 7 la renvoie aux règles de l'étape 6 (`-d`, `-D` après preuve d'ascendance, hash consigné), et sur dépôt jetable (worktree principal sur `dev`, `.env` ignoré présent) `git worktree remove` sans `--force` sort 0 puis `git branch -d` sort 0, `plugins/overcode/skills/alias/actions/11-cvs8.md:55`, `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:53`.
- Une branche libérée qui porte un commit absent du développement ne devient pas supprimable sans accord : la ligne 5 de l'étape 5 la classe avant la ligne ajoutée et avant la ligne de la branche locale, donc « Kept, submitted » et `-D` seulement sur accord explicite, `plugins/overcode/skills/alias/actions/11-cvs8.md:42`, `plugins/overcode/skills/alias/actions/11-cvs8.md:54`.
- Un worktree à HEAD détachée conservé ne porte aucune branche : la ligne ajoutée ne le vise pas et aucune branche n'est gardée à tort à son sujet, `plugins/overcode/skills/alias/actions/11-cvs8.md:44`, `plugins/overcode/skills/alias/actions/11-cvs8.md:47`.
- Le tableau reste un tableau : la ligne « Local branch whose commits are all in development » a retrouvé ses trois espaces d'indentation, les lignes 40 à 50 portent toutes le même retrait dans l'élément 5, `pnpm test` sort 0 sans ligne ✗, `plugins/overcode/skills/alias/actions/11-cvs8.md:46`, `plugins/overcode/skills/alias/actions/11-cvs8.md:47`.
- Les scénarios S9, S10, S38 et S41 ne demandent rien que le contrat ne dise : chaque « Attendu » cite la ligne « Branch checked out in a linked worktree that is kept » ou la ligne de la branche locale, la branche distante reste dans le lot soumis à accord, la numérotation ne bouge pas (S40 puis S41), `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:21`, `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:22`, `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:50`, `plugins/overcode/skills/alias/evals/cvs8-scenarios.md:53`.
- Le Run 4 couvre tout le plan : 25 lignes, 1.1 à 7.3, `validate-implement.cjs` sort 0 après le passage de la phase 7 à `done` et du plan à `implemented`.

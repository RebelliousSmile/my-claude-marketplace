---
status: done
---

# Instruction: Correction du tour 1 de `forge` (ligne du tour suivant, arrêt `plan check`, `Open To decide`, garde)

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
├── aidd_docs/
│   └── tasks/
│       └── 2026_12/
│           └── 2026_12_09_34-forge-reprise-au-tour-k/
│               └── run.md                                  ✏️
├── plugins/
│   └── overcode/
│       └── skills/
│           └── alias/
│               ├── actions/10-forge.md                     ✏️
│               ├── assets/forge-ledger.md                  ✏️
│               └── evals/forge-loop-scenarios.md           ✏️
└── tools/
    └── eval/aidd-delegation.mjs                            ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Phases 1 à 3 `done` ; `10-forge.md` et S1 à S44 en l'état | Contrat de reprise de la phase 1 en place | system |
| Happy path   | Juger S45 à S49 et les scénarios modifiés (S36, S38, S40) par lecture du contrat corrigé, lecteur indépendant en lecture seule | Chaque critère tenu, aucune régression sur S1 à S44 | system |
| Edge case    | `node tools/eval/aidd-delegation.mjs` avec le jeton `registry missing` retiré de `10-forge.md` | Échec `missing route token registry missing`, puis sortie 0 une fois le jeton restauré | cli |
| Teardown     | `rtk pnpm test`, JSON des manifestes parsés | Sortie 0 ; aucun fichier temporaire créé | cli |

## Tasks to do

### `1)` Ligne du tour suivant une correction

> Qu'un tour issu d'une correction ait sa ligne dès son ouverture, comme un tour ouvert à l'étape 1.

1. `10-forge.md` étape 6, fin : après « set the round's row to `corrected`, with the phases added », ajouter la ligne du tour suivant, `open`, avec ses `Corrections before` et `Phases before` ; puis « Go back to step 2 ».
2. Paragraphe de l'étape 1 : la ligne d'un tour s'ajoute à son ouverture, à l'étape 1 ou à la fin de l'étape 6.

### `2)` Arrêt `plan check`

> Qu'une correction arrêtée sur `plan check` ne soit ni implémentée ni perdue à la relance.

1. `10-forge.md` étape 7 : un arrêt `plan check` laisse la ligne `routed` et écrit `Stop` avec le ✗ ; tout autre arrêt avec une ligne à fermer la passe à `closed`.
2. Table de reprise, ligne `routed` : quand `Stop` est un `plan check`, le ✗ est montré et attend l'acceptation de l'utilisateur avant le retrait ; refusé, nouvel arrêt `plan check` avec le même ✗.
3. `assets/forge-ledger.md` : l'état `routed` couvre aussi l'arrêt `plan check`.

### `3)` Retrait au tour `routed`

> Ne jamais supprimer sans consentement des phases que l'utilisateur a pu écrire.

1. `10-forge.md`, ligne `routed` : lister les fichiers et lignes à retirer, attendre le consentement avant de les retirer ; refusé : arrêt `state refused` nommant ces chemins.

### `4)` `Open To decide`

> Qu'une question sans réponse ne disparaisse pas d'un tour à l'autre.

1. `10-forge.md`, phrase de rapport d'une reprise : `Open To decide` reprend les questions ouvertes de tous les tours, une question reposée comptant une fois.
2. Champ `Open To decide` du tableau du rapport : même lecture, un run d'une traite et une reprise disent la même chose.
3. Clôture d'une question : une question ouverte d'un tour antérieur est soldée, et passe à `To decide settled` de la ligne du tour repris, quand le message qui relance `forge` y répond ; sinon elle reste comptée et `endtask` n'est pas proposé.

### `5)` Motif du `review.md` sans registre

> Que le motif soit vrai pour une revue manuelle et nomme une issue.

1. `10-forge.md` ligne « Absent, `review.md` present » : motif *registry missing: `review.md` present without `forge.md`*, issue : supprimer `review.md` pour repartir du tour 1, ou rétablir `forge.md`.
2. Le motif garde la chaîne `registry missing`, que la tâche 8 verrouille. `docs/aliases.md` n'est pas touché : sa phrase dit « un registre absent d'un plan déjà revu ».

### `6)` Scénarios et journal

> Couvrir les corrections par des scénarios et corriger le tally.

1. `forge-loop-scenarios.md` : S45 (tour 2 ouvert dans la même session après une correction : ligne `open` présente, `Stop` écrit au tour 2), S46 (arrêt `plan check` puis relance : ligne `routed`, ✗ montré, aucun `02-implement`, phases retirées sur consentement), S47 (`Open To decide` : question du tour 1 non reposée au tour 2, comptée au rapport, pas de `endtask`), S48 (`review.md` manuel sans registre : motif et issue), S49 (retrait au tour `routed` sans consentement : `state refused`, aucun fichier supprimé).
2. S36 : le motif devient celui de la tâche 5 ; S38 : le retrait attend le consentement, et la variante `Stop = plan check` laisse la ligne `routed` ; S40 : `Open To decide` de tous les tours, une question répondue dans le message de relance soldée.
3. Journal : run 10 (lecteur indépendant, S1 à S49), tally du run 9 corrigé à « 41/43 PASS au premier passage (S1-S43), 44/44 après correction (S1-S44) » aux deux lignes du titre et du tally.
4. `run.md` ligne 2.2 : même correction du tally.

### `7)` Statut du plan après une correction

> Que la contrainte de l'appel `01-plan` produise un statut que `validate-implement.cjs` accepte.

1. `10-forge.md` étape 6 : la contrainte et la liste des écritures permises disent `status: in-progress` et non `status: pending` (`IMPLEMENT-03` refuse `pending` quand une phase est `done`, `02-implement/scripts/custom/progress.cjs:13`).
2. Scénarios de l'étape 6 (S21 à S28, S37) : relire les mentions de `status: pending` et les aligner.

### `8)` Garde

> Que la garde verrouille la table de reprise et non le seul nom du fichier.

1. `tools/eval/aidd-delegation.mjs`, ligne de `10-forge.md` : ajouter le jeton `registry missing`.
2. Retirer le jeton du contrat, lancer `node tools/eval/aidd-delegation.mjs`, noter l'échec, restaurer.
3. Lancer `rtk pnpm test` ; ne pas committer.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | Après une correction approuvée, la ligne du tour suivant existe `open` avant l'étape 2 ; un arrêt au tour 2 écrit `Stop` dans sa ligne. |
| 2 | Un `plan check` laisse la ligne `routed` ; la relance ne lance pas `02-implement` et montre le ✗ avant tout retrait. |
| 3 | Aucun fichier de phase n'est supprimé sans consentement ; un refus donne `state refused` et les chemins. |
| 4 | Une question ouverte au tour 1 figure au rapport après un tour 2 qui ne la reprend pas ; `endtask` n'est pas proposé tant qu'elle est ouverte ; une réponse donnée dans le message de relance la solde. |
| 5 | Le motif ne dit plus « earlier `forge` » et nomme les deux issues. |
| 6 | S45 à S49 jugés PASS par un lecteur indépendant ; S1 à S44 sans régression ; le tally du run 9 dit 44 scénarios, celui du run 10 en dit 49. |
| 7 | La contrainte et les écritures permises disent `in-progress` ; `validate-implement.cjs` sort à 0 sur un plan à phases `done` et `pending` après une correction. |
| 8 | Retirer `registry missing` du contrat fait échouer la garde ; `pnpm test` sort à 0. |

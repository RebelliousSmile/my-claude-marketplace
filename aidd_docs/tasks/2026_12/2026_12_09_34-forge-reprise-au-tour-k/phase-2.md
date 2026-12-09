---
status: done
---

# Instruction: Scénarios de reprise

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
└── plugins/
    └── overcode/
        └── skills/
            └── alias/
                └── evals/
                    └── forge-loop-scenarios.md  ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Lire la table des scénarios S1 à S30 et la section `How to run` | Le format des lignes et le mode lecture seule sont repris tels quels | cli |
| Happy path   | Ajouter les scénarios S31 et suivants, un par ligne de Done-when | Chaque Done-when de #34 est couvert par au moins une ligne | system |
| Edge case    | Exécuter les scénarios de reprise agent-as-`forge` en lecture seule contre le contrat de la phase 1 | Chaque ligne a un verdict PASS ou FAIL cité, FAIL corrigé dans le contrat | system |
| Teardown     | Aucune écriture hors du fichier d'éval | `git status --porcelain` ne liste que les fichiers du plan | cli |

## Tasks to do

### `1)` Scénarios de reprise

> Couvrir chaque Done-when de #34 par une ligne de la table.

1. Ajouter S31 : plan à 1 correction faite, registre à jour, session neuve : reprise au tour 2 avec le compte et les constats du registre.
2. Ajouter S32 : registre à 3 tours `corrected` et un tour qui exige une 4e correction : arrêt `correction cap`, aucun appel `01-plan`.
3. Ajouter S33 : constat d'un tour d'une autre session retrouvé par sa preuve : arrêt `no convergence`.
4. Ajouter S34 : plan absent ou illisible : arrêt avant écriture, motif, aucun `02-implement`, aucune écriture du registre.
5. Ajouter S35 : phases de correction au registre sans `review.md` ou sans `challenge.md` : arrêt avant écriture avec motif, pas de départ au tour 1.
6. Ajouter S36 : `review.md` présent, `forge.md` absent : arrêt avant écriture avec son motif.
7. Ajouter S37 : tour `routed` dont l'appel `01-plan` n'a rien écrit : appel refait avec les constats du registre, plafond non recompté.
8. Ajouter S38 : tour `routed` dont l'appel a écrit toutes les phases, ou une partie seulement, ou un `phase-<n>.md` sans sa ligne : tout ce qui dépasse `phases avant` est retiré, l'appel est refait ; une phase au-delà `done` : arrêt `plan check`.
9. Ajouter S39 : dernier tour `closed` `clean`, relancé : revue et challenge refaits sur le diff actuel avant `clean`.
10. Ajouter S40 : rapport d'une reprise : mêmes champs qu'un run d'une traite, tours des sessions précédentes dans `Rounds`, `Notes`, `Open To decide` et `Receipts`.
11. Ajouter S41 : dernier tour `open` (interrompu après `review.md`, avant le routage) : tour repris à l'étape 2, phases `done` non refaites, `review.md` et `challenge.md` en double lus par le dernier tour.
12. Ajouter S42 : `Format` autre que 1 : arrêt avant écriture avec son motif.
13. Ajouter S43 : plan sans registre, sans `review.md`, avec des phases ajoutées à la main : départ au tour 1, compte 0.

### `2)` Passe d'exécution

> Dérouler les scénarios contre le contrat et consigner le résultat.

1. Dérouler S31 à S43 et la base S1 à S30 en agent-as-`forge`, lecture seule.
2. Ajouter une entrée au journal de runs : verdict par ligne, instruction citée pour chaque FAIL.
3. Corriger le contrat de la phase 1 pour chaque FAIL et redérouler la ligne.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | Chacune des 6 conditions de Done-when de #34 et chaque état du registre (`open`, `routed`, `corrected`, `closed`) sont cités par au moins un scénario ; chaque ligne a une situation, un comportement attendu et un critère vérifiable. |
| 2 | Le journal de runs liste S1 à S43 avec un verdict ; aucun FAIL ne reste sans correction du contrat ou note motivée. |

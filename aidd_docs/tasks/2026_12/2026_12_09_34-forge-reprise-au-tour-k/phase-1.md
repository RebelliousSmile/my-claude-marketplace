---
status: done
---

# Instruction: Registre `forge.md` et contrat de reprise

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
└── plugins/
    └── overcode/
        └── skills/
            └── alias/
                ├── actions/
                │   └── 10-forge.md        ✏️
                └── assets/
                    └── forge-ledger.md    ✅
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Copier le dossier de plan de référence #27 dans le répertoire temporaire de la session, y poser un `forge.md` d'un tour clos et un `review.md` | Fixture de reprise prête, dépôt intact | cli |
| Happy path   | Relire le contrat modifié contre la fixture : un `forge.md` à 1 correction, tour `corrected`, phase 4 `done` | Le contrat désigne le tour 2, un compte de 1 correction, les constats du tour 1 portés | system |
| Edge case    | Fixture avec `review.md` et sans `forge.md` | Le contrat commande l'arrêt avant toute écriture, avec son motif | system |
| Teardown     | Supprimer la copie temporaire | Dépôt inchangé (`git status --porcelain` vide) | cli |

## Tasks to do

### `1)` Modèle du registre

> Fixer le format du registre dans `assets/forge-ledger.md`, sur le modèle de `assets/issue-contract.md`.

1. Créer `assets/forge-ledger.md` : un bloc markdown du registre, avec `Issue`, `Format: 1`, la table `Rounds` (colonnes : round, corrections avant, phases avant, phases ajoutées, constats portés avec leur preuve, To decide réglés par une recommandation, To decide ouverts, Notes, état), la liste `Receipts`, et la ligne `Stop` du dernier arrêt.
2. Définir les états d'un tour : `open` (tour commencé, rien de routé), `routed` (constats routés, correction décidée, `01-plan` pas encore revenu), `corrected` (phases ajoutées écrites), `closed` (arrêt rendu à ce tour).
3. Dire que seul `forge` écrit ce fichier, qu'il est ajouté sans jamais réécrire un tour clos, et qu'il vit dans le dossier du plan.

### `2)` Lecture et reprise dans le contrat

> Faire que `forge #N` retrouve son tour à partir de `forge.md`, `plan.md` et des phases, sans rien écrire avant de savoir.

1. Étape 1 : après la résolution du plan, lire `forge.md`. Absent et pas de `review.md` : départ du tour 1, compte à 0. Absent avec un `review.md` : arrêt avant écriture, motif « registre absent, plan déjà revu par un `forge` antérieur ». `Format` autre que 1 : arrêt avant écriture, motif.
2. Plan absent ou illisible, ou `forge.md` illisible, ou phases de correction (lignes du registre) sans `review.md` ou `challenge.md` dont elles sortent : arrêt avant écriture avec le motif, sans repartir du début.
3. Dernier tour `corrected` ou `closed` : le tour suivant est `dernier + 1`, le compte des corrections est le nombre de tours `corrected`, les constats portés sont ceux de toutes les lignes du registre.
4. Dernier tour `open` : reprendre ce tour à l'étape 2 (plan `implemented` : pas de ré-implémentation ; revue et challenge refaits).
5. Dernier tour `routed` : retirer ce que l'appel interrompu a écrit au-delà de `phases avant` (fichiers `phase-<n>.md` de numéro supérieur et lignes du tableau de `plan.md`), seulement si chacun est `pending` ; un `done` : arrêt `plan check`, ce fichier en ✗. Refaire alors l'appel `01-plan` du tour avec les constats du registre pour source, sans le recompter.
6. Étape 2 inchangée sur le fond : un plan `implemented` n'est pas ré-implémenté, `02-implement` ne refait pas les phases `done`.
7. Un tour `closed` suivi d'un relancement : nouveau tour complet, revue et challenge refaits sur le diff actuel avant de rendre `clean`.

### `3)` Écriture du registre et plafond

> Écrire l'état aux deux endroits où il change, et lire le plafond et la non-convergence dans le registre.

1. Fin de l'étape 1, plan résolu et état lu sans arrêt : ajouter la ligne du tour (état `open`, corrections avant, `phases avant`) ; un premier tour crée `forge.md` à ce moment.
2. Étape 5 : à la fin du routage, passer la ligne à `routed` avec les constats portés (preuve) et les To decide ouverts, puis seulement alors passer à l'étape 6.
3. Étape 6 : après la comparaison et l'annulation, passer la ligne à `corrected` avec les phases ajoutées.
4. Étape 6 : l'enregistrement qui précède l'appel `01-plan` inclut aussi le contenu de `forge.md`, comparé et restauré comme `plan.md`.
5. Étape 7 : à tout arrêt, passer la ligne du tour à `closed` et écrire `Stop`.
6. Ajouter chaque reçu de délégation à `Receipts`, au retour de l'appel.
7. Le test « ne converge pas » compare aux constats portés par les tours `corrected` du registre, y compris ceux d'une autre session ; le plafond de 3 compte les tours `corrected`, toutes sessions comprises ; `correction cap` seulement si le tour exige une 4e correction.
8. Le rapport : `Plan`, `Rounds`, `Notes`, `Open To decide` et `Receipts` se reconstituent depuis toutes les lignes du registre, `Review` et `Challenge` depuis les fichiers ; mêmes champs qu'un run d'une traite. Un arrêt à l'étape 1 écrit le rapport sans écrire de registre.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `assets/forge-ledger.md` existe, un lecteur y trouve `Format`, chaque colonne et chaque état nommés dans `10-forge.md`, sans terme non défini. |
| 2 | Pour chacun des cas d'arrêt de Done-when (plan absent ou illisible, phases de correction sans `review.md` ou `challenge.md`) et pour `Format` inconnu, le contrat nomme l'arrêt avant écriture, son motif, et interdit de repartir du tour 1. |
| 2 | Pour un registre à tour `open`, le contrat reprend à l'étape 2 sans ré-implémenter ; pour un tour `routed`, il retire les écritures au-delà de `phases avant` (ou s'arrête `plan check` sur une phase `done`) puis refait l'appel avec les constats du registre. |
| 3 | Une première exécution écrit la ligne `open` avant toute implémentation ou revue. |
| 3 | Un registre à 3 tours `corrected` et un tour qui exige une 4e correction donnent `correction cap` sans appel `01-plan`. |
| 3 | Un constat du tour 1 (registre), retrouvé par sa preuve `file:line` au tour suivant d'une autre session, donne `no convergence`. |
| 3 | La liste des champs du rapport reste celle de la section `Report` actuelle, sans champ en plus ni en moins. |
| 3 | `Rounds`, `Notes` et `Open To decide` d'un rapport de reprise contiennent ce que les tours d'une autre session ont consigné au registre. |
| 3 | Un appel `01-plan` qui modifie `forge.md` est détecté et annulé comme une modification de `plan.md`. |

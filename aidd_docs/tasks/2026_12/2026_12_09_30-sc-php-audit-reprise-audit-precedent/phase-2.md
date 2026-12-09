---
status: pending
---

# Instruction: `audit` — lecture de l'audit précédent, confirmation du second passage, délégation, reçu

## Architecture projection

```txt
.
└── plugins/
    └── sc-php/
        └── skills/
            └── audit/
                ├── SKILL.md ✏️
                └── actions/
                    └── 01-audit.md ✏️
```

Avec `tools/eval/sc-php-fse-behave.mjs` ✏️ à la racine du dépôt.

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Copier les états A à E de la phase 1 hors de tout dépôt, depuis la source | copies prêtes | cli |
| Happy path   | Rejouer la suite `reprise` sur l'action modifiée, un juge neuf par état | S1 à S8 PASS | cli |
| Edge case    | Rejouer `wp-scope-scenarios.md` et `fse-lint-scenarios.md` | aucun scénario ne passe de PASS à FAIL : sans audit précédent le comportement est celui d'avant | cli |
| Teardown     | Supprimer les copies | aucun fichier hors du dépôt n'est gardé | cli |

## Tasks to do

### `1)` Lecture de l'audit précédent

> Après le périmètre, avant la délégation.

1. `01-audit.md`, nouveau `Step 3c — Previous audit` entre 3b et Step 4 : chercher sous `aidd_docs/tasks/*/` les dossiers `<yyyy_mm_dd>_audit/` qui portent un `code-quality.md` ; retenir le plus récent par nom, le dossier du jour compris.
2. Le déclarer inutilisable, et le traiter comme absent avec le motif au reçu, quand son `code-quality.md` n'a pas de section `## Findings` portant un tableau à colonne `Location` ; aucun dossier : `Previous audit: none — no previous audit`.
3. Garder les lignes dont le fichier de la `Location` (accents graves retirés, coupé au premier `:`) est égal à un chemin de Step 3 ou placé sous lui ; aucune : rien n'est repris ni compté corrigé, aucune instruction de reprise n'est transmise, aucune ligne de décompte n'est attendue, et le reçu porte `Previous audit: <chemin> — no finding in scope`.

### `2)` Second passage du jour

> L'écriture ne se défait pas après la délégation.

1. Quand le dossier du jour porte déjà un `code-quality.md` : lire son rapport comme audit précédent (task 1), résoudre `aidd-dev:04-audit` et son pilier `code-quality` (leur absence arrête comme Step 4, sans question), puis signaler dans le reçu que le dossier sera écrasé et demander la confirmation de l'utilisateur.
2. Refus ou absence de réponse : s'arrêter avant Step 4, sans délégation ni écriture, dire que le dossier du premier passage est intact.

### `3)` Délégation et reçu

> Une instruction, un jugement délégué, un décompte copié.

1. Step 4, ajouter aux instructions, quand des constats sont gardés : le chemin du rapport précédent et, pour chaque constat gardé (task 1), sa `Location` et son `Issue` ; l'ordre de reprendre par renvoi un constat dont le même défaut est toujours dans le même fichier, quelle que soit la ligne ou la sévérité, en écrivant dans la cellule `Issue` le chemin du rapport précédent et la `Location` précédente, sans recopier le texte ; de juger « corrigé » par relecture du code, de ne pas le lister parmi les ouverts et de le consigner en ligne de liste sous `Coverage` ; de porter sous `Coverage` le décompte repris / corrigés / nouveaux, un constat sans équivalent parmi les précédents étant nouveau. Ni colonne, ni titre ajoutés : le validateur les rejette. Le schéma et le chemin du rapport restent ceux d'`aidd-dev:04-audit`.
2. Step 5 et `Output format` : ligne `Previous audit: <chemin> | none — <motif>` et ligne de reprise `<n> repris, <m> corrigés, <k> nouveaux`, recopiée du rapport, ou `décompte non fourni` ; ligne d'écrasement du jour quand elle s'applique.
3. `SKILL.md` : le modèle conceptuel et les règles disent que l'audit lit un audit précédent et ne l'écrit jamais, et qu'il ne délègue pas sans confirmation sur un second passage du jour.

### `4)` Garde

> `pnpm test` doit voir le texte de l'action.

1. `tools/eval/sc-php-fse-behave.mjs`, carte `required` : ajouter `plugins/sc-php/skills/audit/actions/01-audit.md` avec les jetons `Previous audit`, `Location`, `no previous audit`, `no finding in scope`, `décompte non fourni`.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | S1, S3, S4 et S5 PASS : dossier retenu, motif au reçu, filtre de périmètre |
| 2 | S6 et S7 PASS : écrasement signalé et audit exécuté après confirmation, rien d'écrit sans elle |
| 3 | S1, S2 et S8 PASS : instruction de renvoi et de décompte transmise, décompte copié ou « décompte non fourni », rien écrit hors du rapport |
| 4 | `pnpm test` sort en 1 quand un jeton est retiré de `01-audit.md`, en 0 sinon |

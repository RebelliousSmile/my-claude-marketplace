---
status: done
---

# Instruction: refus de permission à règle de refus classé en environnement

## Architecture projection

```txt
.
├── plugins/
│   └── overcode/
│       └── skills/
│           └── alias/
│               └── actions/
│                   └── 07-debrief.md ✏️
└── tools/
    └── eval/
        └── debrief-contract.mjs ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | `node tools/eval/debrief-contract.mjs` | `✓ debrief-contract`, code 0 (phases 1 à 3 faites) | cli |
| Happy path   | Un épisode dont l'unique erreur d'outil porte `cat reads 'SKILL.md' after a cd whose target cannot be resolved, and a deny rule (**/secrets/**) names that file under a directory it may run in` | `errors=0 \| env=1` | cli |
| Edge case    | Même épisode avec en plus une erreur ordinaire (`boom`) | `errors=1 \| env=1` : le motif ne classe pas en environnement une erreur sans ce texte | cli |
| Edge case    | Sept épisodes sans correction : le premier n'a que ce refus, les six autres une erreur ordinaire chacun | le premier est absent des six épisodes imprimés | cli |
| Edge case    | Garde lancée avec `deny rule` retiré de `ENV_TEXT` (mutation) | la garde échoue sur la fixture du refus | cli |
| Teardown     | Le répertoire temporaire de la garde est supprimé par la garde ; la mutation est annulée | `07-debrief.md` identique à celui d'avant la mutation | cli |

## Tasks to do

### `1)` Reconnaître le refus à règle de refus

> Un refus de permission qui nomme une règle de refus est une erreur d'environnement, comme le refus de l'auto mode.

1. Ajouter `deny rule` à `ENV_TEXT` (`plugins/overcode/skills/alias/actions/07-debrief.md:60`), insensible à la casse comme les autres motifs ; la prose qui liste « délai, permission, validateur » reste telle quelle, sans version. Ce refus est un refus de permission de commande, pas un refus de hook de garde (`PreToolUse:… hook error … : refusé`), qui reste dans `errors` comme le dit la décision de `plan.md`.

### `2)` Couvrir le refus par la garde

> La garde échoue sans le motif et passe avec.

1. Dans `tools/eval/debrief-contract.mjs`, ajouter une fixture à côté de `environment errors` (sans la modifier) : un épisode dont l'erreur d'outil porte le texte du refus, attendu `errors=0 | env=1`, puis le même avec une erreur ordinaire, attendu `errors=1 | env=1`.
2. Ajouter au classement à sept épisodes une variante où le premier n'a que ce refus, absent des six imprimés.
3. Valider par mutation : retirer `deny rule` de `ENV_TEXT`, constater l'échec de la garde, rétablir.

### `3)` Reproduire sur les transcriptions réelles

> L'épisode `aidd-dev:01-plan` de 16:47, observé avec `errors=2 | env=0`, ne compte plus le refus.

1. Extraire le bloc Python de `07-debrief.md` dans le scratchpad, le lancer sur ce dépôt (30 jours, 8 sessions, `project`) : l'épisode `aidd-dev:01-plan` de 16:47 passe de `errors=2 | env=0` à `errors=1 | env=1` (l'autre erreur de la session est une sortie `Exit code` ordinaire, qui reste comptée) ; ajouter la ligne au `run.md` du dossier du plan, sans corps de résultat d'outil.

### `4)` Contrôle du contributeur

> Les contrôles exigés avant une pull request passent.

1. Lancer `pnpm test` (source : `CONTRIBUTING.md`, section des tests, et `package.json`) ; il doit sortir en 0.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `ENV_TEXT` reconnaît `deny rule` ; aucun autre motif ni phrase de l'action ne change |
| 2 | la garde sort en 0 avec le motif et échoue sans lui |
| 3 | l'épisode `aidd-dev:01-plan` de 16:47 affiche `errors=1 \| env=1` ; `run.md` le consigne |
| 4 | `pnpm test` sort en 0 |

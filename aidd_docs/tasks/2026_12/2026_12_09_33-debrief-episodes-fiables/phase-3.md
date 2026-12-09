---
status: done
---

# Instruction: documentation et reproduction sur les transcriptions réelles

## Architecture projection

```txt
.
└── plugins/
    └── overcode/
        └── docs/
            └── aliases.md ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Phases 1 et 2 faites ; extraire le bloc Python de `07-debrief.md` dans le scratchpad | script exécutable | cli |
| Happy path   | Lancer le script sur ce dépôt (`C:\Users\fxgui\Documents\LLM\Marketplace`, 30 jours, 8 sessions, `project`) | au moins un épisode d'une skill lue affiche `reads` différent de `none` | cli |
| Edge case    | Même digest | aucune ligne de session à `prompts: 0` ; `errors=` d'`aidd-dev:01-plan` ne compte plus les refus de permission ni les échecs du validateur | cli |
| Teardown     | Supprimer le script du scratchpad | rien n'est gardé hors du dépôt | cli |

## Tasks to do

### `1)` Décrire le comportement dans `aliases.md`

> La section `debrief` dit ce que contiennent les épisodes.

1. Corriger la ligne `:123` de `plugins/overcode/docs/aliases.md` (profondeur : « les N sessions les plus récentes avec un prompt »), puis ajouter à la section `debrief` une phrase par règle : lectures en chemin Windows et par shell, correction exclue pour une réponse à une liste ou à une question, erreurs d'environnement comptées à part, session sans prompt écartée ; sans version ni historique.

### `2)` Reproduire sur les transcriptions réelles

> Les quatre lignes du « Terminé quand » de #33 sont constatées, pas supposées.

1. Extraire le bloc Python de `07-debrief.md` dans le scratchpad et le lancer avec `python3` (`python` si seul celui-là existe) sur ce dépôt ; relever `reads`, le nombre de sessions à `prompts: 0` et les compteurs `errors`/`env` des épisodes d'`aidd-dev:01-plan`.
2. Consigner la sortie dans `run.md` du dossier du plan, sans corps de résultat d'outil.

### `3)` Contrôle du contributeur

> Les contrôles exigés avant une pull request passent.

1. Lancer `pnpm test` (source : `CONTRIBUTING.md`, section des tests, et `package.json`) ; il doit sortir en 0.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | la section décrit les quatre règles, sans numéro de version |
| 2 | `reads` n'est plus `none` pour un épisode dont une skill a été lue ; aucune session à `prompts: 0` ; les erreurs de permission et de validateur sont dans `env` |
| 3 | `pnpm test` sort en 0 |

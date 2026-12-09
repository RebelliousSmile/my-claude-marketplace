---
status: done
---

# Instruction: documentation et reproduction sur les transcriptions réelles

## Architecture projection

```txt
.
├── aidd_docs/
│   └── tasks/
│       └── 2026_12/
│           └── 2026_12_09_32-debrief-refus-hooks-utf8/
│               └── run.md ✅
└── plugins/
    └── overcode/
        └── docs/
            └── aliases.md ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Phases 1 et 2 faites ; extraire le bloc Python de `07-debrief.md` dans le scratchpad | script exécutable | cli |
| Happy path   | Lancer le script sur ce dépôt (`C:\Users\fxgui\Documents\LLM\Marketplace`, 30 jours, 40 sessions pour retenir les sessions à refus, `project`), sans `PYTHONUTF8` | code 0, au moins une ligne `# Agent x…` avec son motif entier | cli |
| Edge case    | Même digest | aucune ligne de refus ne reste dans `tool errors` ni dans `env` ; aucun appel refusé dans `skills:` ni `agents:` | cli |
| Edge case    | Même digest | aucune erreur non classée au libellé contenant `PreToolUse` | cli |
| Teardown     | Supprimer le script du scratchpad | rien n'est gardé hors du dépôt | cli |

## Tasks to do

### `1)` Décrire le comportement dans `aliases.md`

> La section `debrief` dit ce que montre la rubrique des refus et comment la lecture est faite.

1. Dans la section `debrief` de `plugins/overcode/docs/aliases.md`, compléter l'axe « Blocages » : les refus de hook ont leur rubrique (outil, skill en cours, motif entier), jamais écartés ni classés en environnement, un lancement refusé n'est pas compté comme démarré ; ajouter que les transcriptions se lisent en UTF-8 quel que soit l'encodage local. Sans version ni historique.

### `2)` Reproduire sur les transcriptions réelles

> Les lignes du « Terminé quand » de #32 sont constatées, pas supposées.

1. Chercher dans les transcriptions de ce dépôt les sessions qui portent un refus (`PreToolUse` et `hook error`) et noter leur nombre : le rejeu doit en retenir au moins une, sinon relever la profondeur. Extraire le bloc Python de `07-debrief.md` dans le scratchpad et le lancer avec `python3` sur ce dépôt (profondeur 40) ; relever le nombre de groupes de refus, le total d'agrégat, l'absence de refus dans `tool errors` et `env`, et le code de sortie sous cp1252.
2. Consigner la sortie dans `run.md` du dossier du plan, sans corps de résultat d'outil.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `aliases.md` énonce la rubrique, l'exclusion du classement en environnement et la lecture UTF-8 ; relu une fois en fin de phase contre les trois règles (aucune needle ne le garde) |
| 2 | `run.md` consigne le total de refus, le code de sortie et l'absence de refus non classés |

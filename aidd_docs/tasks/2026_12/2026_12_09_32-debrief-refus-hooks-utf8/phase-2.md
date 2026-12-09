---
status: done
---

# Instruction: action et gabarit, rubrique des refus de hook

## Architecture projection

```txt
.
├── plugins/
│   └── overcode/
│       └── skills/
│           └── alias/
│               ├── actions/
│               │   └── 07-debrief.md ✏️
│               └── assets/
│                   └── debrief.md ✏️
└── tools/
    └── eval/
        └── debrief-contract.mjs ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Phase 1 faite ; `node tools/eval/debrief-contract.mjs` | `✓ debrief-contract`, code 0 | cli |
| Happy path   | Lire le gabarit | une rubrique `Hook refusals` sous Frictions, colonnes outil, skill, nombre, motif | cli |
| Happy path   | Lire l'étape 6 | sous `--focus frictions` la rubrique figure ; sous un autre focus, `Coverage` porte le nombre de refus | cli |
| Edge case    | Lire l'étape 5 | la règle d'exclusion des refus de sandbox ne s'applique pas à un refus de hook, même au motif qui ressemble à un délai | cli |
| Edge case    | Lire l'étape 6 | l'interdiction de citer un corps de résultat d'outil exempte le motif de refus de hook | cli |
| Edge case    | Lire l'étape 5 | le rapport montre le refus, ne conclut pas à un défaut de la skill | cli |

## Tasks to do

### `1)` Décrire la rubrique dans l'action

> La prose dit comment un refus de hook est lu et rendu.

1. Étape 2 (description du digest, `:286`) : ajouter les refus de hook groupés (outil, nombre, skill en cours ou `aucune`, motif entier, six lignes au plus plus `+ n autres refus`), le total en agrégat, et que `tool errors` et les épisodes ne les comptent pas ; un appel refusé n'entre ni dans `skills` ni dans `agents` ni dans un épisode.
2. Étape 5, Frictions (`:326`) : un refus de hook est une rubrique propre, jamais écartée du rapport par la règle de la sandbox ni classée en environnement ; il se montre, sans conclure à un défaut de la skill.
3. Étape 6 (`:344`, `:350`) : la rubrique reste sous `--focus frictions` ; sous un autre focus, `Coverage` porte le nombre de refus ; le motif d'un refus est exempté de « never a tool result body ».

### `2)` Ajouter la rubrique au gabarit

> Le gabarit rend les refus de hook et leur nombre.

1. Sous `## Frictions` de `assets/debrief.md`, ajouter une rubrique `### Hook refusals` : tableau `| Tool | Skill | Count | Motif |`, une ligne par groupe, le motif entier ; une ligne `+ <n> autres refus` si le digest la porte ; pas de colonne de conseil.
2. Dans la ligne `Coverage`, ajouter `<n> hook refusals`.

### `3)` Étendre la garde

> La garde exige les phrases des tâches 1 et 2.

1. Dans `tools/eval/debrief-contract.mjs`, ajouter aux listes `action` et `template` les needles de la rubrique, de l'exemption, de la ligne de couverture et de la règle d'exclusion.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `07-debrief.md` énonce les trois règles, aux étapes 2, 5 et 6 ; la garde le vérifie par les needles de la tâche 3 |
| 2 | le gabarit porte la rubrique et le compte de `Coverage` ; aucun placeholder orphelin |
| 3 | `node tools/eval/debrief-contract.mjs` sort en 1 sans ces phrases, en 0 avec |

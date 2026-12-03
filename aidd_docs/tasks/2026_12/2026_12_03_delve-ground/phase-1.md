---
status: done
---

# Instruction: contrat de délégation, entrée de `aidd-pm`

## Architecture projection

```txt
.
├── plugins/
│   └── overcode/
│       └── references/
│           └── aidd-delegation.md ✏️
└── tools/
    └── eval/
        ├── aidd-delegation.mjs ✏️
        └── fixtures-aidd-delegation/
            └── current-compatible.json ✏️
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| -------- | ------ | ------------------ | ----- |
| Setup | Relever les versions installées de `aidd-pm` et `aidd-refine` dans le catalogue | versions connues | cli |
| Happy path | `node tools/eval/aidd-delegation.mjs` | passe, avec les trois routes `aidd-pm` reconnues | cli |
| Edge case | Une action cite `aidd-pm:99-retired` | la garde la signale comme route inconnue | cli |
| Edge case | Fixture `aidd-pm` en version inférieure au minimum | la garde échoue en nommant le paquet | cli |

## Tasks to do

### `1)` Table de compatibilité

> `aidd-pm` devient un paquet délégué connu.

1. Ajouter les lignes `aidd-pm:01-ticket-info` (ticket lu, sans écriture), `aidd-pm:04-spec` (spec brouillon et affinage), `aidd-pm:09-defect` (défaut capturé et écrit sous accord), minimum à relever dans la version installée.
2. Ajouter `aidd-refine:01-brainstorm` (brief rendu en conversation, sans fichier exigé), minimum à relever dans la version installée.
3. Relever le minimum de `aidd-refine:02-challenge` à la première version qui écrit `challenge.md` et expose `references/techniques.md`.

### `2)` Garde et fixture

> La garde lit et vérifie les lignes `aidd-pm`.

1. Élargir la regex `^aidd-(dev|refine)$` à `pm` et compléter la liste des routes connues.
2. Ajouter `aidd-pm` 2.8.0 à la fixture, `aidd-refine` à 3.4.0.

## Test acceptance criteria

| Task | Acceptance criteria |
| ---- | ------------------- |
| 1 | La table nomme les trois capacités `aidd-pm` avec un minimum au format `x.y.z`. |
| 2 | `aidd-delegation.mjs` passe sur le dépôt et échoue sur les deux cas limites. |

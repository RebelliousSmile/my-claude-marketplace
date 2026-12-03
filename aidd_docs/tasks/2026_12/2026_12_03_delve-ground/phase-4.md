---
status: pending
---

# Instruction: documentation et version 6.4.0

## Architecture projection

```txt
.
├── .claude-plugin/
│   └── marketplace.json ✏️
└── plugins/
    └── overcode/
        ├── .claude-plugin/
        │   └── plugin.json ✏️
        ├── .codex-plugin/
        │   └── plugin.json ✏️
        ├── CHANGELOG.md ✏️
        ├── README.md ✏️
        └── docs/
            └── aliases.md ✏️
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| -------- | ------ | ------------------ | ----- |
| Happy path | `node tools/eval/consistency.mjs` | passe : alias listés partout identiques | cli |
| Edge case | `grep -rn "0 suggestions" plugins/overcode` | aucune occurrence hors CHANGELOG | cli |
| Edge case | `grep -rn rechallenge plugins/overcode .claude-plugin` | seulement le déclencheur de transition et le CHANGELOG | cli |

## Tasks to do

### `1)` Documentation

> Décrire l'existant, sans historique dans le README.

1. `docs/aliases.md` : section `delve`, section `ground` à la place de `rechallenge`, lignes de table, mention du déclencheur de transition.
2. README : `delve` et `ground` dans la liste des chaînes d'alias, `rechallenge` retiré.

### `2)` Version

> overcode 6.4.0.

1. Description des deux manifestes et du catalogue : `rechallenge` remplacé par `delve` et `ground`.
2. CHANGELOG 6.4.0 : `delve`, `rechallenge` renommé `ground` avec retrait du déclencheur annoncé pour 7.0.0, fin du critère 0/0, `aidd-pm` requis pour `delve` et `ground #N`.
3. Bump via `bump-plugin` après le commit de feature accordé.

## Test acceptance criteria

| Task | Acceptance criteria |
| ---- | ------------------- |
| 1 | README sans mention de version ni d'historique. |
| 2 | Version 6.4.0 identique dans les deux manifestes et le catalogue. |

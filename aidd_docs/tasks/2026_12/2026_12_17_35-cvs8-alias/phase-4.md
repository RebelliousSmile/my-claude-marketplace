---
status: done
---

# Instruction: Version, catalogues, changelog et `pnpm test`

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
├── .claude-plugin/
│   └── marketplace.json  ✏️
└── plugins/
    └── overcode/
        ├── CHANGELOG.md  ✏️
        ├── .claude-plugin/
        │   └── plugin.json  ✏️
        └── .codex-plugin/
            └── plugin.json  ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Phases 1 à 3 faites | Fichiers présents | system |
| Happy path   | `pnpm test` | Exit 0, règle M1 (parité version et description) verte | cli |
| Edge case    | `git show HEAD:plugins/overcode/.claude-plugin/plugin.json` après commit (si demandé) | Version identique à celle de `marketplace.json` dans le commit | cli |
| Teardown     | Aucun | Sans objet | system |

## Tasks to do

### `1)` Manifests et catalogue

> Une seule version dans les trois porteurs.

1. `plugins/overcode/.claude-plugin/plugin.json` : version 6.12.0, description avec `cvs8` ajouté à la liste d'alias.
2. `plugins/overcode/.codex-plugin/plugin.json` : 6.12.0 avec suffixe `+codex.<horodatage>` ; description alignée.
3. `.claude-plugin/marketplace.json` : entrée `overcode` à 6.12.0, description identique à `plugin.json` ; `.agents/plugins/marketplace.json` ne duplique pas la version : ne rien changer.

### `2)` Changelog

> Consigner l'ajout.

1. `plugins/overcode/CHANGELOG.md` : entrée `[6.12.0] — 2026-12-17`, rubrique Added : l'alias `cvs8`, ses garanties en une phrase, renvoi à #35.

### `3)` Validation

> Prouver que rien d'autre n'a bougé.

1. Lancer `rtk pnpm test` et reporter sa sortie ; ne pas committer sans demande.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `plugin.json`, manifest Codex et catalogue Claude portent la même version sémantique et la même description. |
| 2 | Le changelog daté du jour cite `cvs8` et #35. |
| 3 | `pnpm test` sort 0 ; sinon la sortie en échec est rapportée telle quelle. |

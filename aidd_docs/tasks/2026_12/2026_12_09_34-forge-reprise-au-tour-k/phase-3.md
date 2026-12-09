---
status: done
---

# Instruction: Documentation, garde et version 6.10.0

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
├── .claude-plugin/
│   └── marketplace.json                            ✏️
├── plugins/
│   └── overcode/
│       ├── .claude-plugin/plugin.json              ✏️
│       ├── .codex-plugin/plugin.json               ✏️
│       ├── CHANGELOG.md                            ✏️
│       ├── docs/aliases.md                         ✏️
│       └── skills/alias/actions/02-endtask.md      ✏️
└── tools/
    └── eval/aidd-delegation.mjs                    ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Phases 1 et 2 `done` | Contrat et scénarios en place | system |
| Happy path   | `pnpm test` à la racine | Sortie 0, garde des jetons de `10-forge.md` passée | cli |
| Edge case    | Valider chaque JSON modifié (`plugin.json` ×2, `marketplace.json`) | Chaque fichier parse ; les trois versions concordent (le Codex en `6.10.0+codex.<horodatage>`) | cli |
| Teardown     | Aucun | Aucun fichier temporaire créé | system |

## Tasks to do

### `1)` Documentation

> Décrire la reprise là où `forge` est décrit.

1. `docs/aliases.md` (section `forge`) : une phrase sur la reprise depuis le disque et le registre `forge.md`.
2. `02-endtask.md` étape 3 : ajouter `forge.md`, quand il existe, à la liste des fichiers du dossier de plan suivis par Git.

### `2)` Garde

> Faire verrouiller le contrat par la garde existante.

1. `tools/eval/aidd-delegation.mjs` : ajouter à la ligne de `10-forge.md` le jeton `forge.md`.

### `3)` Version et consignation

> Publier le changement selon CONTRIBUTING.

1. Passer `plugin.json` Claude à 6.10.0, le Codex à `6.10.0+codex.<horodatage>`, `marketplace.json` à 6.10.0.
2. `CHANGELOG.md` : entrée `[6.10.0] — 2026-12-09`, rubrique Added : reprise de `forge` au tour k depuis le disque, registre `forge.md`.
3. Lancer `pnpm test`, valider les JSON, ne pas committer.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `docs/aliases.md` mentionne la reprise sans numéro de version ni historique ; `02-endtask.md` nomme `forge.md`. |
| 2 | Retirer `forge.md` du contrat de `10-forge.md` fait échouer la garde (`missing route token forge.md`). |
| 3 | `pnpm test` sort à 0 ; les trois manifestes disent 6.10.0 ; `CHANGELOG.md` a l'entrée du jour. |

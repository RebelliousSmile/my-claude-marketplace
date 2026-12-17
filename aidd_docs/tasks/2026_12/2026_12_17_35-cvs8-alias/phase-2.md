---
status: done
---

# Instruction: Routage et documentation

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
├── plugins/
│   └── overcode/
│       ├── README.md  ✏️
│       ├── docs/
│       │   ├── aliases.md  ✏️
│       │   └── concepts.md  ✏️
│       └── skills/
│           └── alias/
│               ├── SKILL.md  ✏️
│               └── evals/
│                   └── scenarios.json  ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Phase 1 faite | `11-cvs8.md` présent | system |
| Happy path   | `node tools/eval/consistency.mjs` puis `node tools/eval/coverage.mjs` | Exit 0 : ligne 11 reconnue, `cvs8` couvert par un scénario | cli |
| Edge case    | Phrases sans lien (« supprime cette branche », « nettoie le worktree de la tâche ») | Les cas `expect_action: null` ou `endtask` restent corrects, aucun ne mène à `cvs8` | cli |
| Teardown     | Aucun | Sans objet | system |

## Tasks to do

### `1)` SKILL.md

> Ajouter la ligne 11 et le déclencheur.

1. Table « Available actions » : ligne `| 11 | \`cvs8\` | … | optionnel : rien |` (une phrase de rôle, entrée : dépôt courant).
2. « Default flow » : `- "cvs8", "alias cvs8", "aligne le dépôt sur deux branches", "nettoie les branches et les worktrees du dépôt", "ne garde que dev et prod", "clean up the repo branches and worktrees" → \`cvs8\``.
3. Incrémenter la version du frontmatter (4.11.0 → 4.12.0).

### `2)` Scénarios de routage

> Couvrir `cvs8` et ses voisins.

1. Dans `evals/scenarios.json`, ajouter ≥ 2 cas `{prompt, expect_action: "cvs8"}` en langage naturel.
2. Ajouter des cas voisins : « termine la tâche » → `endtask`, « supprime cette branche de test » → `null` (une branche ne vaut pas un dépôt).

### `3)` Documentation

> Table et section, compteurs de chaînes.

1. `docs/aliases.md` : ligne dans la table (avec ancre) et section `## cvs8` (rôle, entrées, garanties, ce qui n'est pas fait).
2. `README.md` du plugin : « dix » → « onze » (lignes 21 et 29), `cvs8` dans la liste des chaînes (ligne 56).
3. `docs/concepts.md:95` : « dix chaînes » → « onze chaînes ».
4. Ne pas mettre de numéro de version ni d'historique dans les README (mémoire « README = existant only »).

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `cvs8` figure dans la table des alias et le routage contient au moins une formulation en langage naturel qui y mène. |
| 2 | `coverage.mjs` sort 0 ; aucun voisin ne bascule vers `cvs8`. |
| 3 | `grep -rn "dix chaînes\|dix alias" plugins/overcode` ne trouve plus rien hors `CHANGELOG.md` ; la section `## cvs8` existe. |

---
status: done
---

# Instruction: Contrat de délégation et garde, `aidd-dev:07-refactor` devient une route connue

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
├── plugins/
│   └── overcode/
│       └── references/
│           └── aidd-delegation.md            ✏️ ligne 07-refactor dans la table, matrices session et --apply
└── tools/
    └── eval/
        ├── aidd-delegation.mjs               ✏️ REQUIRED_SKILLS + 07-refactor
        └── fixtures-aidd-delegation/
            └── current-compatible.json       ✏️ aidd-dev 2.5.0 → 2.10.0, skill 07-refactor
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| -------- | ------ | ------------------ | ----- |
| Setup | Contrat sans `07-refactor`, `03-assess-sobriety.md` qui le cite provisoirement, `pnpm test` | Route inconnue signalée | cli |
| Happy path | Contrat, garde et fixture à jour, `pnpm test` | Vert | cli |
| Edge case | Copie de fixture avec `aidd-dev` 2.5.0 et minimum 2.6.0, garde lancée dessus | Version trop basse signalée | cli |
| Edge case | Copie de fixture sans `07-refactor`, garde lancée dessus | `contract missing canonical skill aidd-dev:07-refactor` | cli |
| Teardown | Ajout provisoire retiré, copies de fixture supprimées du scratchpad | `rtk git status` ne montre que les trois fichiers de la phase et le dossier du plan | cli |

## Tasks to do

### `1)` Partir d'un arbre propre

> Ne modifier que sur un arbre où seul le dossier du plan est non suivi.

1. Lire `rtk git status --short`. Autre chose que `aidd_docs/tasks/2026_12/` : s'arrêter et demander.
2. Relire `plugins/overcode/references/aidd-delegation.md` en entier et `tools/eval/aidd-delegation.mjs` autour de `REQUIRED_SKILLS`, `unknownRoutes`, `versionAtLeast` et `validateRoutes`.

### `2)` Prouver le rouge

> La garde refuse aujourd'hui une route `07-refactor`.

1. Ajouter provisoirement `aidd-dev:07-refactor` dans une ligne de `03-assess-sobriety.md`, lancer `rtk pnpm test`, noter le message, retirer l'ajout.

### `3)` Table de compatibilité

> `07-refactor` est une capacité déclarée, avec un minimum vérifié.

1. Ajouter la ligne : package `aidd-dev`, minimum `2.6.0`, capacité `cleanup` (application qui préserve le comportement), skill `aidd-dev:07-refactor`, sortie « changements appliqués et vérification sans régression ».
2. Relire `07-refactor` dans le cache 2.6.0 avant d'écrire le minimum ; ne pas annoncer plus bas sans l'avoir lu.

### `4)` Matrices de routage

> Chaque famille de fichiers et chaque suite a sa route écrite.

1. `taste assess-sobriety`, cible `session` : code et tests → `aidd-dev:04-audit` `code-quality` sur les dossiers touchés ; CSS → `sc-css:audit` (complément, hors table AIDD) ; JS/PHP → `sc-js:improve` / `sc-php:improve` `analyze` (complément).
2. `--apply` : `Merge` et `Simplify` sans perte de comportement sur code et tests → `aidd-dev:07-refactor` `cleanup` en findings collés, `consent: required` jusqu'à un accord qui le nomme ; CSS → `sc-css:improve` `consolidate`, même règle ; `Remove` d'une capacité → jamais appliqué, `aidd-dev:01-plan` avec `--plan`.
3. Renvoyer à la règle l. 106 (pas d'accord hérité) sans la recopier.

### `5)` Garde et fixture

> La garde exige `07-refactor` et la fixture reflète la version installée.

1. `REQUIRED_SKILLS` : ajouter `aidd-dev:07-refactor`.
2. Fixture : `aidd-dev` passe à `2.10.0` et reçoit `07-refactor`.
3. Ne pas toucher `validateRoutes` : les jetons de `03-assess-sobriety.md` changent en phase 3.

### `6)` Vérifier et clore

> Garde verte, cas limites rouges, commit demandé.

1. `rtk pnpm test` vert.
2. Rejouer les deux cas limites sur des copies de la fixture dans le scratchpad, jamais sur la fixture suivie.
3. Demander à l'utilisateur le commit de fin de phase.

## Test acceptance criteria

| Task | Acceptance criteria |
| ---- | ------------------- |
| 1 | L'arbre ne porte que le dossier du plan comme non suivi. |
| 2 | Le message de route inconnue est relevé. |
| 3 | La table porte `aidd-dev:07-refactor` avec un minimum 2.6.0 relu dans le cache. |
| 4 | Les matrices nomment une route par famille pour `session`, et pour `--apply` la route d'application, le `consent: required` et le sort des `Remove`. |
| 5 | La garde exige `07-refactor` et la fixture déclare `aidd-dev` 2.10.0. |
| 6 | `pnpm test` vert ; les deux cas limites rouges avec le message attendu ; commit demandé. |

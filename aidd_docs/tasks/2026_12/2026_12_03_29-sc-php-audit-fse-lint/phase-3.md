---
status: pending
---

# Instruction: `audit` — appel du linter, rapport, reçu, pivot, documentation, preuve réelle

## Architecture projection

```txt
.
└── plugins/
    └── sc-php/
        ├── README.md ✏️
        └── skills/
            ├── audit/
            │   ├── SKILL.md ✏️
            │   ├── actions/
            │   │   └── 01-audit.md ✏️
            │   └── evals/
            │       └── fse-lint-scenarios.md ✏️  (Results log)
            └── sniff/
                └── references/
                    └── capabilities/
                        └── wordpress/
                            └── fse-patterns.md ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Vérifier que `01-scan.md` rend le bloc `WordPress scope` (#27), sinon arrêter ; copier les deux fixtures hors de tout dépôt, `git init`, `git add -A`, `git commit` dans chacune | copies propres sous git | cli |
| Happy path   | Dérouler deux fois l'audit modifié sur la copie, depuis la source | après chaque passage, `git status --porcelain` ne montre que le rapport ; le premier est sorti de la copie avant le second, qui s'écrirait sur le même chemin le même jour ; les lignes du linter sont identiques dans les deux et égales à ses `row` | cli |
| Edge case    | `node` absent, ou script en échec (jugé sur la suite, non observé : `node` ne se retire pas du poste de preuve) | l'audit continue, le reçu nomme chaque pattern non vérifié | cli |
| Edge case    | Aucun pattern chez les thèmes retenus | `FSE lint: not run — no pattern in scope` | cli |
| Edge case    | Périmètre vide (jugé en relisant l'action) | le message d'arrêt porte `FSE lint: not run — scope empty` | cli |
| Edge case    | Projet sans `wp-content/` | le reçu dit que le linter n'a pas tourné faute de périmètre | cli |
| Teardown     | Supprimer la copie du scratchpad | aucun fichier hors du dépôt n'est gardé | cli |

## Tasks to do

### `1)` Appel

> Après le périmètre, avant la délégation.

1. `01-audit.md`, nouveau pas entre Step 3 et Step 4 : projet WordPress seulement ; lister `patterns/**/*.php` des thèmes retenus du bloc `WordPress scope` ; aucun : ne pas lancer le script. Périmètre vide : ajouter `FSE lint: not run — scope empty` au message d'arrêt de Step 3 (#27).
2. Lancer `node "${SC_PHP_PLUGIN_ROOT}/skills/audit/tools/fse-lint.mjs" --project <projet> themes/<slug> …`, sans fichier intermédiaire.
3. `node` absent ou code non nul : continuer, noter chaque pattern comme non vérifié avec la cause.

### `2)` Rapport et reçu

> Les constats vivent dans le rapport de l'audit.

1. Step 4 : passer les `row` à `code-quality`, à recopier telles quelles dans `Findings` et à compter dans l'en-tête ; sur les parties vérifiées, la lentille du pivot ne reprend pas les contrôles du linter ; elle revoit les parties `unverified` et ses autres règles.
2. Step 5 et format de sortie : `FSE lint: <n> erreur(s), <m> remarque(s) mineure(s) sur <f> pattern(s)` puis une ligne `non vérifié: <fichier>:<ligne> — <raison>` par entrée, ou `FSE lint: not run — <raison>`.
3. Délégation indisponible : aucun rapport n'est écrit, les constats du linter sont rendus dans la réponse.

### `3)` Textes

> Dire ce que l'audit fait maintenant.

1. `audit/SKILL.md`, « Conceptual model » et « Transversal rules » : l'audit exécute un contrôle en lecture seule des patterns, depuis le plugin, sans rien écrire.
2. `fse-patterns.md`, paragraphe « Deterministic counterpart » : l'audit exécute son propre contrôle ; le hook de projet reste le parcours `design-bridge`.
3. `plugins/sc-php/README.md`, ligne `audit` : le linter FSE, ses contrôles, Node requis.

### `4)` Preuve

> Réelle pour l'écriture et la stabilité, jugée pour le reste.

1. Dérouler le Happy path et les Edge cases ci-dessus.
2. `/overcode:behave run` de `fse-lint` ; consigner le run.
3. `pnpm test` ; comparer au code noté en phase 1.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | S2 à S6 PASS |
| 2 | S1 PASS ; `validate-audit.cjs` sort en 0 sur le rapport |
| 3 | `SKILL.md`, pivot et README décrivent le même contrôle |
| 4 | Results log : runs datés, S1 à S6 PASS ; `pnpm test` sort en 0 |

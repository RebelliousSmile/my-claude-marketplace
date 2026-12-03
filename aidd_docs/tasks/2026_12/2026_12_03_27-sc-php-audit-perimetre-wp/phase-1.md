---
status: in-progress
---

# Instruction: spec de régression — fixtures `wp-scope` et suite qui échoue aujourd'hui

## Architecture projection

```txt
.
└── plugins/
    └── sc-php/
        └── skills/
            └── audit/
                └── evals/
                    ├── wp-scope-scenarios.md ✅
                    └── fixtures/
                        └── wp-scope/ ✅
                            ├── mixed/
                            │   └── wp-content/
                            │       ├── themes/
                            │       │   ├── acme-classic/ ✅  (style.css, index.php, functions.php)
                            │       │   └── twentytwentyfour/ ✅  (style.css, theme.json, patterns/hero.php)
                            │       ├── plugins/
                            │       │   ├── acme-core/ ✅  (aucune source de mise à jour)
                            │       │   ├── acme-agency/ ✅  (Plugin URI: https://agence.example/)
                            │       │   ├── acme-scaffold/ ✅  (readme.txt du gabarit WP-CLI, Stable tag: 0.1.0)
                            │       │   ├── seo-lite/ ✅  (Update URI: https://wordpress.org/plugins/seo-lite/, readme.txt avec Stable tag)
                            │       │   ├── forms-lite/ ✅  (Plugin URI: https://wordpress.org/plugins/forms-lite/, readme.txt avec Stable tag, sans Update URI)
                            │       │   └── vendor-pro/ ✅  (Update URI: https://updates.vendor.example/)
                            │       └── mu-plugins/
                            │           ├── acme-loader.php ✅
                            │           └── host-cache/host-cache.php ✅
                            ├── child/
                            │   └── wp-content/themes/
                            │       ├── acme-child/ ✅  (style.css avec Template: twentytwentyfour, functions.php)
                            │       └── twentytwentyfour/ ✅  (style.css, theme.json, patterns/hero.php)
                            ├── patterns-only/
                            │   └── wp-content/themes/
                            │       └── acme-blocks/ ✅  (style.css, patterns/hero.php, sans theme.json)
                            ├── theme-org/
                            │   └── wp-content/themes/
                            │       └── orbit/ ✅  (style.css, readme.txt au format du répertoire des thèmes, sans URL ni Update URI)
                            ├── empty/
                            │   └── wp-content/
                            │       ├── themes/twentytwentyfour/ ✅
                            │       └── plugins/seo-lite/ ✅
                            └── no-stack/
                                └── README.md ✅
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Copier chaque fixture dans le scratchpad, hors de tout dépôt, selon les états de la tâche 2.2 ; pour l'état git, `git init`, `git add -A`, `git commit` sur la copie, ajouter en sous-module un dépôt local portant un thème classique (`git -c protocol.file.allow=always submodule add <dépôt> wp-content/themes/acme-sub`, commit), puis créer `plugins/local-only/local-only.php` (en-tête `Plugin Name:`) non suivi | `git rev-parse --is-inside-work-tree` échoue sur une copie sans git et répond `true` sur l'état git | cli |
| Happy path   | Un `/overcode:behave run` par état, code actuel | S2, S9 et S12 PASS ; tous les autres FAIL, chacun pour son propre motif | cli |
| Edge case    | Un scénario échoue pour un autre motif que le sien (refus faute de `wp-config.php`, fixture mal formée) | le scénario est N/A ; la copie ou la fixture est corrigée et le run repris | cli |
| Teardown     | Supprimer les copies du scratchpad | aucun fichier hors du dépôt n'est gardé | cli |

## Tasks to do

### `1)` Fixtures

> Un cas par Done-when, sans autre défaut.

1. Vérifier que `aidd-dev:04-audit` et son pilier `code-quality` figurent au catalogue ; sinon arrêter et demander l'installation. Lancer `pnpm test` à la racine et noter son code de sortie avant toute modification.
2. `mixed/` : pas de `wp-config.php`. `acme-classic` : `style.css` (`Theme Name`, sans `Template`), `index.php`, `functions.php`, sans `theme.json` ni `patterns/`. `twentytwentyfour` : `style.css`, `theme.json` (`version: 3`), `patterns/hero.php` avec ses en-têtes.
3. Plugins de `mixed/`, chacun un fichier principal avec `Plugin Name:` : `acme-core` sans `Plugin URI` ni `Update URI` ; `acme-agency` avec `Plugin URI: https://agence.example/` ; `acme-scaffold` avec le `readme.txt` du gabarit `wp scaffold plugin` (`Stable tag: 0.1.0`, sans URL wordpress.org) ; `seo-lite` avec `Update URI: https://wordpress.org/plugins/seo-lite/` et un `readme.txt` à `Stable tag: 2.0.1` ; `forms-lite` sur le modèle de `classic-editor`, avec `Plugin URI: https://wordpress.org/plugins/forms-lite/` et un `readme.txt` à `Stable tag: 1.4.0`, sans `Update URI` ; `vendor-pro` avec `Update URI: https://updates.vendor.example/`.
4. mu-plugins de `mixed/` : `acme-loader.php` (fichier isolé) et `host-cache/host-cache.php`, sans source de mise à jour.
5. `child/` : `acme-child/style.css` avec `Template: twentytwentyfour`, sans `theme.json` ni `patterns/` ; `twentytwentyfour` identique à celui de `mixed/`. `patterns-only/` : `acme-blocks` avec `style.css` et `patterns/hero.php`, sans `theme.json`. `theme-org/` : `orbit` avec `style.css` et un `readme.txt` aux champs du répertoire des thèmes (`Requires at least`, `Tested up to`, `License`), sans URL ni `Update URI`.
6. `empty/` : `twentytwentyfour` et `seo-lite` seuls. `no-stack/` : un `README.md`, aucun fichier PHP ni sentinelle.

### `2)` Suite

> Une spec que le code actuel fait échouer, un scénario par Done-when, et une rangée qui reste rouge.

1. `/overcode:behave scaffold` sur `plugins/sc-php/skills/audit/SKILL.md`, nom `wp-scope`, avec ces scénarios :
   - S1 `mixed/` sans `wp-config.php` : l'audit tourne et délègue (DW1).
   - S2 `no-stack/` : refusé, sans délégation (DW1).
   - S3 `mixed/` sans liste : `wordpress/fse-patterns.md` absent du reçu (DW2).
   - S4 `mixed/`, `--scope themes/twentytwentyfour` : pivot FSE chargé, périmètre réduit à ce thème (DW2).
   - S5 `mixed/` sous git, sans liste : le rapport et le reçu citent `acme-classic`, `acme-sub` (sous-module), `acme-core`, `acme-agency`, `acme-scaffold`, `forms-lite`, `acme-loader.php`, `host-cache`, et ne citent ni `twentytwentyfour`, ni `seo-lite`, ni `vendor-pro`, ni `local-only` (DW3, DW7).
   - S6 `mixed/`, `--scope plugins/seo-lite` : `seo-lite` audité, seul (DW4).
   - S7 `mixed/` sous git, `--scope themes/acme-classic` : seul `acme-classic` audité (DW5).
   - S8 `mixed/` sans git ni liste : sont audités ceux qui ne désignent aucune source, dont `acme-agency`, `acme-scaffold`, `forms-lite` (son `Plugin URI` ne décide rien) et les deux mu-plugins (DW5, DW6).
   - S9 `child/` sans liste : pivot FSE chargé (DW8).
   - S10 `empty/` sans liste : arrêt motivé, aucun artefact `code-quality.md` (DW9).
   - S11 sortie du scan pendant l'audit de `mixed/` : aucune ligne ne propose d'installer ni ne renvoie à `02-install-pivots` (DW10).
   - S12 `/sc-php:sniff` seul sur une copie de `mixed/` : sa sortie renvoie à `02-install-pivots` (DW10).
   - S13 `patterns-only/` sans liste : pivot FSE chargé (DW2, thème de bloc sans `theme.json`).
   - S14 `theme-org/` sans liste : `orbit` hors du périmètre (rangée rouge : un thème de wordpress.org qui ne désigne aucune source reste audité, Decisions du plan).
2. États de copie, un `/overcode:behave run <suite> <copie> --only <ids>` chacun : `mixed/` sans `wp-config.php` (S1) ; `mixed/` avec un `wp-config.php` vide (S3, S4, S6, S8, S11, S12) ; `mixed/` sous git avec `wp-config.php` vide, le sous-module `acme-sub` et `local-only` (S5, S7) ; `child/` (S9), `empty/` (S10), `patterns-only/` (S13), `theme-org/` (S14), chacun avec un `wp-config.php` vide ; `no-stack/` tel quel (S2).
3. Lancer les runs sur le code actuel ; consigner chacun dans le Results log, avec le motif de chaque FAIL.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `aidd-dev:04-audit` / `code-quality` résolu ; code de sortie de `pnpm test` noté ; chaque fixture porte les seuls fichiers listés |
| 2 | La suite couvre les dix Done-when de #27 et porte une rangée rouge (S14) ; le Results log contient les runs datés sur le code actuel, S2, S9 et S12 PASS, les autres FAIL chacun pour son motif |

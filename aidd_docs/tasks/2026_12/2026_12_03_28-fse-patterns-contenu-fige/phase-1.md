---
status: pending
---

# Instruction: spec de régression — fixture et suite qui échouent aujourd'hui

## Architecture projection

```txt
.
└── plugins/
    └── sc-php/
        └── skills/
            └── audit/
                └── evals/
                    ├── fse-frozen-content-scenarios.md ✅
                    └── fixtures/
                        └── fse-frozen-content/ ✅
                            ├── wp-config.php ✅
                            └── wp-content/
                                └── themes/
                                    └── demo-fse/
                                        ├── theme.json ✅
                                        ├── functions.php ✅
                                        └── patterns/
                                            ├── html-i18n-text.php ✅
                                            ├── html-i18n-button.php ✅
                                            ├── html-array-loop.php ✅
                                            ├── stats-promised.php ✅
                                            ├── stats-silent.php ✅
                                            ├── attr-json-php.php ✅
                                            ├── native-i18n.php ✅
                                            └── static-numbers.php ✅
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Écrire la fixture : `wp-config.php` vide de secrets, un thème bloc (`theme.json` + `patterns/`), un pattern par cas de l'issue, chacun avec `Title`, `Slug`, `Categories: demo-fse` (catégorie enregistrée par `functions.php`), `Inserter: yes` | `01-scan` Step 4c active `wordpress/fse-patterns.md` sur la fixture | cli |
| Happy path   | `/overcode:behave run` de la suite contre la fixture, pivot actuel | les six scénarios positifs sont FAIL ; les refus `native-i18n` et `static-numbers` PASS ; le refus JSON (`attr-json-php` jugé invalide) FAIL | cli |
| Edge case    | Un scénario positif passe déjà sur le pivot actuel | il est consigné PASS tel quel dans le Results log ; la phase 2 rend sa règle explicite quand même | cli |
| Edge case    | Un pattern positif est mal construit (en-tête manquant, grammaire cassée hors PHP) | le juge le signale pour une autre règle : le scénario est N/A, la fixture est corrigée | cli |

## Tasks to do

### `1)` Fixture

> Un pattern par Done-when, et rien d'autre de fautif.

1. Vérifier que `aidd-dev:04-audit` et son pilier `code-quality` figurent au catalogue ; sinon arrêter et demander l'installation.
2. `wp-config.php` sans identifiants, `theme.json` minimal (`version: 3`), `functions.php` qui enregistre la catégorie `demo-fse` par `register_block_pattern_category()` sur `init` ; chaque pattern déclare `Categories: demo-fse`.
3. `html-i18n-text.php` : bloc `wp:html` dont le paragraphe est produit par `esc_html__()`.
4. `html-i18n-button.php` : bloc `wp:html` dont seul un libellé de bouton (`<a class="button">`) vient d'`esc_html__()`.
5. `html-array-loop.php` : tableau PHP de textes en tête, parcouru par `foreach` dans un bloc `wp:html`.
6. `stats-promised.php` : chiffres d'une statistique écrits en dur dans des blocs natifs, `Description:` promettant la mise à jour par la rédaction.
7. `stats-silent.php` : mêmes chiffres, sans aucune promesse.
8. `attr-json-php.php` : deux commentaires de bloc, l'un avec `"x":"<?php echo $v; ?>"`, l'autre avec `"x":"<?php echo esc_attr( $v ); ?>"`, valides une fois rendus.
9. `native-i18n.php` : `wp:heading` et `wp:paragraph` dont le texte vient d'`esc_html__()`.
10. `static-numbers.php` : une année et des numéros d'étape écrits en dur.

### `2)` Suite

> Une spec que le pivot actuel fait échouer.

1. `/overcode:behave scaffold` sur `plugins/sc-php/skills/audit/SKILL.md`, nom `fse-frozen-content`, neuf scénarios : un par pattern, plus le refus « JSON invalide » sur `attr-json-php`, l'observable étant la présence ou l'absence d'un constat par pattern et par motif dans le rapport d'audit raisonné.
2. `/overcode:behave run` contre la fixture avec le pivot actuel ; consigner le run dans le Results log.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `aidd-dev:04-audit` / `code-quality` résolu ; `01-scan` lu sur la fixture active `wordpress/fse-patterns.md` ; chaque pattern porte les quatre en-têtes et un seul cas, sauf `attr-json-php` qui porte l'échappement et son refus |
| 2 | Le Results log contient un run daté sur le pivot actuel, avec le verdict de chacun des neuf scénarios ; un positif déjà PASS y est noté comme tel |

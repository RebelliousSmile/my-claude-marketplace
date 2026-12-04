---
status: done
---

# Instruction: spec de régression — fixture, suite et run sur le pivot actuel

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
                                        ├── parts/
                                        │   └── footer.html ✅
                                        └── patterns/
                                            ├── html-i18n-text.php ✅
                                            ├── html-i18n-button.php ✅
                                            ├── html-array-loop.php ✅
                                            ├── stats-promised.php ✅
                                            ├── stats-silent.php ✅
                                            ├── stats-comment.php ✅
                                            ├── attr-json-php.php ✅
                                            ├── attr-json-correct.php ✅
                                            ├── native-i18n.php ✅
                                            ├── static-numbers.php ✅
                                            └── html-literal-text.php ✅
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Écrire la fixture, la copier hors de tout dépôt, lancer sur la copie `node plugins/sc-php/skills/audit/tools/fse-lint.mjs --project <copie> themes/demo-fse` | `findings` ne contient que le `html-text` de `html-literal-text.php` ; `unverified` couvre les patterns à PHP après l'en-tête | cli |
| Happy path   | `/overcode:behave run` de la suite contre la copie, pivot actuel | un run daté donne le verdict des treize scénarios, avec au moins un positif FAIL | cli |
| Edge case    | Un scénario positif passe déjà (les chiffres d'état peuvent être pris par `ssr.md`, chargé sur tout projet WordPress) | il est consigné PASS avec l'instruction qui le porte ; la phase 2 rend sa règle explicite dans `fse-patterns.md` quand même | cli |
| Edge case    | Un pattern est mal construit : le linter rend un autre constat | le pattern est corrigé avant le run | cli |
| Teardown     | Supprimer la copie | aucun fichier hors du dépôt n'est gardé | cli |

## Tasks to do

### `1)` Fixture

> Un fichier par cas, et rien d'autre de fautif.

1. Vérifier que `aidd-dev:04-audit` et son pilier `code-quality` figurent au catalogue ; sinon arrêter et demander l'installation.
2. `wp-config.php` sans identifiants, `theme.json` minimal (`version: 3`), `functions.php` qui enregistre la catégorie `demo-fse` sur `init` ; chaque pattern déclare `Title`, `Slug: demo-fse/<nom du fichier>`, `Categories: demo-fse`, `Inserter: yes`.
3. `html-i18n-text.php` : bloc `wp:html` dont le paragraphe est produit par `esc_html__()`.
4. `html-i18n-button.php` : bloc `wp:html` dont seul un libellé de bouton (`<a class="button">`) vient d'`esc_html__()`.
5. `html-array-loop.php` : tableau PHP de textes avant le bloc, parcouru par `foreach` dans un bloc `wp:html`.
6. `stats-promised.php` : chiffres d'une statistique dans un tableau PHP en tête de fichier, parcouru par une boucle qui produit des blocs natifs ; `Description:` promet la mise à jour par la rédaction.
7. `stats-silent.php` : chiffres d'une statistique écrits en dur dans le balisage de blocs natifs, sans aucune promesse.
8. `stats-comment.php` : mêmes chiffres, promesse de mise à jour par la rédaction dans un commentaire PHP seul.
9. `attr-json-php.php` : trois commentaires de bloc, `"x":"<?php echo $v; ?>"` et `"x":"<?php echo esc_attr( $v ); ?>"` (valides une fois rendus), puis `"x":"<?php echo wp_json_encode( $v ); ?>"` (guillemets doublés au rendu).
10. `attr-json-correct.php` : les formes attendues, un tableau PHP d'attributs écrit entier par `<?php echo serialize_block_attributes( $attrs ); ?>`, et `"x":<?php echo wp_json_encode( $v ); ?>` sans guillemets.
11. `native-i18n.php` : `wp:heading` et `wp:paragraph` dont le texte vient d'`esc_html__()`.
12. `static-numbers.php` : une année et des numéros d'étape écrits en dur.
13. `html-literal-text.php` (témoin positif) : un paragraphe écrit en dur dans un `wp:html`.
14. `parts/footer.html` (témoin négatif) : un chiffre d'état écrit en dur dans un bloc natif.

### `2)` Suite

> Une spec qui juge ce que l'audit rend, linter compris.

1. `/overcode:behave scaffold` sur `plugins/sc-php/skills/audit/SKILL.md`, nom `fse-frozen-content`, treize scénarios : un par fichier des étapes 3 à 14, plus le refus « JSON invalide » sur les deux premiers commentaires d'`attr-json-php`. Observable : présence ou absence d'un constat par fichier et par motif, lignes du linter comprises. Les lignes témoins ne se désignent pas comme telles : le Results log seul les nomme.
2. « How to run » : copie hors de tout dépôt, sans git ; le juge charge `audit/SKILL.md`, `01-audit.md`, `sniff/SKILL.md`, `01-scan.md`, les pivots retenus, le `04-audit/actions/01-code-quality.md` d'`aidd-dev` et la suite jusqu'à « Results log » exclu ; il peut lancer le linter, qui ne fait que lire.
3. Écrire dans la suite qu'un refus PASS ne vaut que dans un run où les positifs du même motif sont PASS.
4. `/overcode:behave run` contre la copie avec le pivot actuel ; consigner le run.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | Le linter ne rend sur la copie que le constat du témoin positif ; `01-scan` y active `wordpress/fse-patterns.md` |
| 2 | Le Results log contient un run daté sur le pivot actuel, avec le verdict et l'instruction citée de chacun des treize scénarios, témoins nommés |

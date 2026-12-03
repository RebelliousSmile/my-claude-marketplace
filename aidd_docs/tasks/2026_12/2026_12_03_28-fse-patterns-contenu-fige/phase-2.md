---
status: pending
---

# Instruction: pivot `fse-patterns.md` — les trois formes et la grammaire

## Architecture projection

```txt
.
├── plugins/
│   └── sc-php/
│       └── skills/
│           ├── audit/
│           │   └── evals/
│           │       └── fse-frozen-content-scenarios.md ✏️
│           └── sniff/
│               └── references/
│                   └── capabilities/
│                       └── wordpress/
│                           └── fse-patterns.md ✏️
└── tools/
    └── eval/
        └── sc-php-fse-behave.mjs ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Happy path   | `/overcode:behave run` de la suite contre la fixture, pivot modifié | les 9 scénarios PASS ; Δ consigné face au run de la phase 1 | cli |
| Edge case    | Retirer de `fse-patterns.md` une des phrases gardées | `node tools/eval/sc-php-fse-behave.mjs` sort en 1 et nomme l'invariant absent | cli |
| Teardown     | Restaurer la phrase retirée | `pnpm test` sort en 0 | cli |

## Tasks to do

### `1)` Texte produit par PHP dans `wp:html`

> Le PHP qui produit du texte compte comme du texte.

1. Dans la règle « Client-editable text… » (`fse-patterns.md:16-37`), étendre « Look for » : texte écrit entre les balises, texte produit par une fonction de traduction ou d'échappement (`esc_html__()`, `esc_html_e()`, `__()`), texte produit par une boucle sur un tableau PHP ; chaînes d'interface (libellé de bouton) comprises.
2. Préciser que ces formes se signalent comme texte modifiable seulement dans le code, et que le même appel dans un bloc natif (`wp:heading`, `wp:paragraph`…) est la forme attendue, jamais signalée.
3. Le carve-out « Forms » couvre l'échafaudage du formulaire, pas ses chaînes.

### `2)` Chiffres d'état en dur

> Un chiffre qui décrit un état qui change se calcule.

1. Nouvelle règle : un chiffre écrit en dur décrivant un état qui change (statistique, compteur, total) est signalé, promesse de mise à jour ou non ; remédiation par valeur calculée (source `register_block_bindings_source()` WP ≥ 6.5, `core/post-meta`, ou bloc dynamique), renvoi vers `ssr.md` « Compute counts/aggregates server-side ».
2. Si le champ `Description` de l'en-tête, un commentaire ou la documentation du pattern promet une mise à jour par la rédaction, signaler aussi la contradiction.
3. Exclure les nombres qui ne décrivent pas un état : année, numéro d'étape, numéro de version.

### `3)` PHP dans le JSON d'attributs

> Juger le JSON rendu, signaler l'échappement.

1. Nouvelle règle : une valeur d'attribut écrite par PHP sans échappement, ou avec un échappement non JSON (`esc_attr()`, `esc_html()`), est mal échappée pour du JSON ; `wp_json_encode()` est un échappement JSON et n'est pas signalé ; convention : attributs construits en tableau PHP, objet écrit par `serialize_block_attributes()`, qui échappe aussi `--`, `<` et `>`.
2. Dans « Valid block grammar » (`fse-patterns.md:88-98`), ajouter : un commentaire de bloc contenant `<?php … ?>` se juge sur sa forme rendue ; le segment PHP vaut la valeur qu'il émet, jamais « JSON invalide ».

### `4)` Garde et preuve

> Figer le texte et rejouer la suite.

1. Ajouter à `required` de `tools/eval/sc-php-fse-behave.mjs` l'entrée `fse-patterns.md` avec une phrase par règle ajoutée (texte produit par PHP, chiffres d'état, `serialize_block_attributes()`, forme rendue).
2. `/overcode:behave regress` de la suite contre la fixture ; consigner le run.
3. Lancer `pnpm test` depuis la racine (`package.json`, script `test`).

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | Les scénarios `html-i18n-text`, `html-i18n-button`, `html-array-loop` PASS ; `native-i18n` PASS |
| 2 | `stats-promised` signalé avec la contradiction, `stats-silent` signalé sans elle, tous deux avec une remédiation calculée ; `static-numbers` PASS |
| 3 | `attr-json-php` : les deux commentaires signalés mal échappés, aucun signalé JSON invalide |
| 4 | `pnpm test` sort en 0 ; la mutation d'une phrase gardée le fait sortir en 1 ; le Results log montre 9/9 PASS et le Δ face à la phase 1 |

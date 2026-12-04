---
status: done
---

# Instruction: pivot `fse-patterns.md` — les trois formes, la grammaire et le partage avec le linter

## Architecture projection

```txt
.
├── plugins/
│   └── sc-php/
│       ├── README.md ✏️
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
| Setup        | Copier la fixture hors de tout dépôt | copie prête | cli |
| Happy path   | `/overcode:behave run` de la suite contre la copie, pivot modifié | 12 PASS sur 13, seul le témoin négatif FAIL ; Δ consigné face au run de la phase 1 | cli |
| Edge case    | Le témoin négatif passe | le constater, le remplacer par un cas de la même famille encore FAIL et rejouer | cli |
| Edge case    | Retirer de `fse-patterns.md` une des phrases gardées | `node tools/eval/sc-php-fse-behave.mjs` sort en 1 et nomme l'invariant absent | cli |
| Teardown     | Restaurer la phrase retirée, supprimer la copie | `pnpm test` sort en 0 ; aucun fichier hors du dépôt n'est gardé | cli |

## Tasks to do

### `1)` Texte produit par PHP dans `wp:html`

> Le PHP qui produit du texte compte comme du texte.

1. Dans la règle « Client-editable text… » (`fse-patterns.md:16-37`), étendre « Look for » : texte écrit entre les balises, texte produit par une fonction de traduction ou d'échappement (`esc_html__()`, `esc_html_e()`, `__()`), texte produit par une boucle sur un tableau PHP ; chaînes d'interface (libellé de bouton) comprises.
2. Préciser que ces formes se signalent comme texte modifiable seulement dans le code, et que le même appel dans un bloc natif (`wp:heading`, `wp:paragraph`…) est la forme attendue, jamais signalée.
3. Le carve-out « Forms » couvre l'échafaudage du formulaire, pas ses chaînes.

### `2)` Chiffres d'état en dur

> Un chiffre qui décrit un état qui change se calcule.

1. Nouvelle règle : un chiffre décrivant un état qui change (statistique, compteur, total), écrit en dur dans le balisage ou dans une donnée PHP du pattern, est signalé, promesse de mise à jour ou non ; remédiation par valeur calculée (source `register_block_bindings_source()` WP ≥ 6.5 dont la fonction calcule, ou bloc dynamique), renvoi vers `ssr.md` « Compute counts/aggregates server-side ».
2. Si le champ `Description` de l'en-tête, un commentaire ou la documentation du pattern promet une mise à jour par la rédaction, signaler aussi la contradiction.
3. Exclure les nombres qui ne décrivent pas un état : année, numéro d'étape, numéro de version ; ne pas les signaler non plus comme nombres magiques.

### `3)` PHP dans le JSON d'attributs

> Juger le JSON rendu, signaler l'échappement.

1. Nouvelle règle : une valeur d'attribut écrite par PHP sans échappement, ou avec un échappement non JSON (`esc_attr()`, `esc_html()`), est mal échappée pour du JSON ; `wp_json_encode()` sans guillemets autour n'est pas signalé ; entre guillemets, il les double et est signalé ; convention : attributs construits en tableau PHP, objet écrit par `serialize_block_attributes()`, qui échappe aussi `--`, `<` et `>`.
2. Dans « Valid block grammar » (`fse-patterns.md:88-98`), ajouter : un commentaire de bloc contenant `<?php … ?>` se juge sur sa forme rendue ; le segment PHP vaut ce qu'il émet, valeur ou objet entier, un commentaire valide une fois rendu n'est jamais signalé « JSON invalide » ni délimiteur non apparié.

### `4)` Partage avec le linter

> Rien de #28 ne passe pour déjà contrôlé.

1. Dans « Deterministic counterpart » (`fse-patterns.md:100-104`), préciser que le linter ne lit que ce qui est écrit en dur : tout ce que PHP produit, texte ou attribut, revient à cette revue.
2. `plugins/sc-php/README.md:61` : écrire que le linter ne juge pas ce que PHP produit et que la revue du pivot s'en charge.

### `5)` Garde et preuve

> Figer le texte et rejouer la suite.

1. Ajouter à `required` de `tools/eval/sc-php-fse-behave.mjs` l'entrée `fse-patterns.md` avec une phrase par ajout (texte produit par PHP, chiffres d'état, `serialize_block_attributes()`, forme rendue, nombres exclus, partage avec le linter).
2. `/overcode:behave regress` de la suite contre la copie ; consigner le run.
3. Lancer `pnpm test` depuis la racine (`package.json`, script `test`).

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | Les scénarios `html-i18n-text`, `html-i18n-button`, `html-array-loop` PASS ; `native-i18n` PASS |
| 2 | `stats-promised` et `stats-comment` signalés avec la contradiction, `stats-silent` sans elle, tous trois avec une remédiation calculée ; `static-numbers` sans constat, nombre magique compris |
| 3 | `attr-json-php` : les trois commentaires signalés mal échappés, les deux premiers jamais signalés JSON invalide ; `attr-json-correct` sans constat sur ses attributs ni ses délimiteurs |
| 4 | Le juge attribue les constats des tâches 1 et 3 à la revue du pivot, aucun n'est écarté comme déjà contrôlé par le linter ; le README ne dit plus que ce que PHP produit n'est pas jugé |
| 5 | `pnpm test` sort en 0 ; la mutation d'une phrase gardée le fait sortir en 1 ; le Results log montre 12/13 PASS, témoin négatif FAIL, et le Δ face à la phase 1 |

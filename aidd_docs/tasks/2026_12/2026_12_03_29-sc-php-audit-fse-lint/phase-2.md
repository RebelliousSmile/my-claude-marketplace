---
status: pending
---

# Instruction: script `fse-lint.mjs` et sa garde dans `pnpm test`

## Architecture projection

```txt
.
├── package.json ✏️
└── plugins/
    └── sc-php/
        └── skills/
            └── audit/
                └── tools/
                    └── fse-lint.mjs ✅
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Happy path   | `node tools/eval/sc-php-fse-lint.mjs` | sort en 0 | cli |
| Edge case    | Fichier illisible | listé dans `unverified` avec la raison, les autres vérifiés, code 0 | cli |
| Edge case    | Thème sans `patterns/` | `files` vide, aucun constat, code 0 | cli |
| Edge case    | Argument absent ou thème introuvable | message sur stderr, code 2, rien sur stdout | cli |
| Teardown     | `git status` après les runs | aucun fichier créé ni modifié par le script | cli |

## Tasks to do

### `1)` Interface

> Une entrée, une sortie, aucune écriture.

1. `node fse-lint.mjs --project <projet> themes/<slug> …` ; export `lint(projet, themes, { readFile })` pour le test.
2. Fichiers : `patterns/**/*.php` de chaque thème, selon les exclusions de WordPress, triés.
3. Stdout JSON : `files`, `findings` (`file` relatif au projet en `/`, `line`, `check`, `level`, `message`, `row` dont la cellule `Issue` est `<check> : <message>`), `unverified` (`file`, `line`, `reason`), triés par fichier, ligne, contrôle ; sans date ni chemin absolu. `message` est écrit par le script, jamais repris du moteur, sur une ligne ; `|` est échappé dans `row` ; un en-tête absent porte la ligne 1.

### `2)` PHP

> Séparer ce qui est écrit de ce qui est produit.

1. Découper le fichier en segments PHP et HTML : `?>` ignoré dans les chaînes, heredocs et commentaires de bloc ; il ferme un commentaire de ligne.
2. Appliquer la règle « produit par PHP » des Decisions.

### `3)` Contrôles

> Les dix de l'issue, avec leur niveau.

1. En-têtes, selon `get_file_data()` : `header-title`, `header-slug` (erreurs), `header-categories`, `header-inserter` (mineures).
2. `slug-filename` (dernier segment du slug différent du nom du fichier) et `slug-duplicate`, erreurs.
3. Délimiteurs, selon la grammaire des External sources : `delimiter` (commentaire `wp:` mal formé, non fermé ou mal imbriqué) et `attr-json`, erreurs.
4. `html-text`, erreur ; `bare-list` (`li` d'un `wp:list` hors d'un `wp:list-item`), mineure.

### `4)` Garde

> Le test fait partie du contrôle du dépôt.

1. Ajouter `node tools/eval/sc-php-fse-lint.mjs` au script `test` de `package.json`.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | Deux runs en ligne de commande rendent un stdout identique octet pour octet |
| 2 | `php-texte`, `php-json`, `php-branches` et `php-entete` : aucun constat sur la partie produite, chacune dans `unverified` ; `non-ferme-else` : constat `delimiter` |
| 3 | La liste obtenue égale la liste attendue ; `conforme`, `html-decoratif`, `liste-conforme`, `sous-dossier/imbrique` et le pattern de l'enfant : aucun constat |
| 4 | `pnpm test` sort en 0 ; retirer un contrôle du script le fait sortir en 1 |

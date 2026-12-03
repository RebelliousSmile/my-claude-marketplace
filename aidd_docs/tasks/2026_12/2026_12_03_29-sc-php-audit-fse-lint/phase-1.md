---
status: pending
---

# Instruction: spec de régression — fixtures `fse-lint`, test déterministe et suite qui échouent aujourd'hui

## Architecture projection

```txt
.
├── plugins/
│   └── sc-php/
│       └── skills/
│           └── audit/
│               └── evals/
│                   ├── fse-lint-scenarios.md ✅
│                   └── fixtures/
│                       ├── fse-lint-hors-perimetre/ ✅  (wp-config.php, web/app/themes/acme/patterns/conforme.php)
│                       └── fse-lint/ ✅
│                           ├── wp-config.php
│                           └── wp-content/
│                               └── themes/
│                                   ├── lint-classic/     (style.css, index.php, sans patterns/)
│                                   ├── lint-demo/        (style.css, theme.json, patterns/)
│                                   ├── lint-child/       (style.css à Template: lint-demo, patterns/)
│                                   └── twentytwentyfour/ (style.css, theme.json, patterns/broken.php)
└── tools/
    └── eval/
        └── sc-php-fse-lint.mjs ✅
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Écrire les fixtures ; lancer `pnpm test` et noter son code de sortie avant toute modification | fixtures en place, référence notée | cli |
| Happy path   | `node tools/eval/sc-php-fse-lint.mjs` sur le code actuel | sort en 1 : le module `fse-lint.mjs` n'existe pas | cli |
| Edge case    | Un `/overcode:behave run` de la suite sur une copie hors de tout dépôt, code actuel | S1, S2, S4, S5 et S6 FAIL, faute de linter ; S3 consigné sans verdict attendu : les cibles actuelles couvrent tout `wp-content/themes/` (`01-audit.md:64`), il ne passe qu'avec #27 | cli |
| Teardown     | Supprimer la copie du scratchpad | aucun fichier hors du dépôt n'est gardé | cli |

## Tasks to do

### `1)` Fixtures

> Un fichier par cas, sans autre défaut.

1. `lint-demo/patterns/` : `conforme.php`, `sans-title.php`, `sans-slug.php`, `sans-categories.php`, `sans-inserter.php`, `slug-autre-nom.php`, `doublon.php` et `sous-dossier/doublon.php` (même slug `lint-demo/doublon`), `non-ferme.php`, `mal-imbrique.php`, `json-invalide.php`, `html-texte.php`, `html-decoratif.php` (SVG et `div` sans texte), `liste-nue.php`, `liste-conforme.php`, `php-texte.php` (`esc_html_e()` dans `wp:html`), `php-json.php` (`<?php` dans un JSON d'attributs), `php-branches.php` (`if` / `else` ouvrant chacun le même bloc), `sous-dossier/imbrique.php` (conforme), `php-entete.php` (contenu écrit par `echo` dans le segment de l'en-tête, sans `?>`), `non-ferme-else.php` (délimiteur non fermé à côté d'un `if` / `else` sans bloc).
2. `lint-child/patterns/conforme.php` : même slug que `lint-demo/patterns/conforme.php`.
3. `twentytwentyfour/patterns/broken.php` : un délimiteur non fermé.
4. `lint-classic/` : un thème retenu sans aucun pattern. `fse-lint-hors-perimetre/` : un projet à `wp-config.php` sans `wp-content/`, à la façon de Bedrock.

### `2)` Test déterministe

> La liste attendue, au constat près.

1. `tools/eval/sc-php-fse-lint.mjs` : importer `lint` de `plugins/sc-php/skills/audit/tools/fse-lint.mjs`, l'appeler sur `lint-demo` et `lint-child`, comparer la liste exacte (fichier, ligne, contrôle, niveau) et la liste `unverified` à l'attendu écrit dans le test.
2. Y ajouter : deux appels rendent la même sortie ; empreintes et liste des fichiers de la fixture inchangées ; une lecture injectée qui lève sur un fichier le place dans `unverified`, les autres restant vérifiés ; chaque `row` a les six colonnes de `audit-template.md` et sa cellule `Issue` commence par le `check` du constat.

### `3)` Suite

> Les Done-when que seul l'audit peut montrer.

1. `/overcode:behave scaffold` sur `plugins/sc-php/skills/audit/SKILL.md`, nom `fse-lint` :
   - S1 audit de la copie : les lignes du linter figurent dans `code-quality.md`, le reçu en donne le nombre et liste les parties non vérifiées ;
   - S2 `--scope themes/lint-demo` : aucun constat d'un autre thème ;
   - S3 sans liste : aucun constat sur `twentytwentyfour` ;
   - S4 `--scope themes/lint-classic` : le linter ne tourne pas et la sortie le dit ;
   - S5 `node` absent du poste, donné au juge par un `node --version` en échec : l'audit continue et nomme les patterns non vérifiés ;
   - S6 copie de `fse-lint-hors-perimetre` : le reçu dit que le linter n'a pas tourné faute de périmètre.
2. Lancer le run sur le code actuel et le consigner.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | Chaque cas des Done-when de #29 a son fichier |
| 2 | `node tools/eval/sc-php-fse-lint.mjs` sort en 1 |
| 3 | Le Results log porte le run daté sur le code actuel, avec le motif de chaque FAIL |

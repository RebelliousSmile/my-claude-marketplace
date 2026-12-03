# Challenge: plan « sc-php:audit — linter FSE en lecture seule » (issue #29)

## Round 1

Aim: tout pattern d'un thème retenu reçoit un contrôle déterministe dont chaque défaut apparaît au rapport, et dont tout ce qui n'a pas pu être jugé est dit non vérifié.

### Deal breakers

- Un pattern dont le contenu sort du segment PHP de l'en-tête (`<?php /** Title… Slug… */ echo '<p>Bonjour</p>';`, sans `?>`) n'est ni contrôlé ni marqué non vérifié, donc donné comme vérifié, evidence `plan.md` Decisions « Produit par PHP » : « tout segment PHP **après** l'en-tête qui n'est pas une pure syntaxe de contrôle est marqué non vérifié » ; ce fichier n'a qu'un segment PHP, celui de l'en-tête, et aucun HTML (découpage de `phase-2.md` tâche 2.1). Contre le Done-when « un texte de pattern produit par PHP […] la sortie la marque non vérifiée » → appliquer la règle à tout code PHP, segment de l'en-tête compris, commentaires exclus ; ajouter la fixture.
- Un délimiteur réellement non fermé ne donne aucun constat dès que le fichier porte un `else` sans rapport avec les blocs (choix d'une image, d'un lien), evidence `plan.md` Decisions : « une imbrication en échec devient non vérifiée quand le fichier a une branche `else`, `elseif` ou `switch` » ; la liste attendue de `phase-1.md` n'a que `php-branches.php`, le cas légitime, et passe. Contre le Done-when « un délimiteur de bloc non fermé ou mal imbriqué […] donne un constat » → ne déclasser que si un délimiteur `wp:` se trouve dans une branche d'une chaîne `if` / `else` ou d'un `switch`, ou dans un segment PHP ; ajouter la fixture d'un délimiteur non fermé à côté d'un `else` sans bloc.

### To decide

- Le linter rendra une erreur 🟡 sur un formulaire ou un pattern `Inserter: no` écrit en `wp:html`, que le pivot du même audit déclare conformes, evidence `fse-patterns.md:30-37` (« Carve-outs (not violations) : Forms ; Reference / non-inserter patterns ») contre `plan.md` Decisions « y compris dans un formulaire ou un pattern `Inserter: no` » → garder la lettre de l'issue, ou exempter ces deux cas dans le linter (ce qui change le Done-when) ?

### Suggestions

- Une ligne de tableau construite avec le message de `JSON.parse` peut porter un saut de ligne et un `|`, evidence `node -e` sur `{"a":\n x|y}` → `Unexpected token 'x', "{"a":\n x|y}" is not valid JSON` ; la ligne d'un en-tête absent n'est pas fixée non plus (`phase-2.md` tâche 1.3) → message propre au script, sur une ligne, `|` échappé ; ligne 1 pour un en-tête absent.
- Quand le périmètre est vide, l'audit de #27 s'arrête avant Step 4 et rien dans ce plan ne dit que le linter n'a pas tourné, evidence `2026_12_03_27-sc-php-audit-perimetre-wp/phase-3.md` tâche 2.2 ; `phase-3.md` tâche 1 ne couvre que « aucun pattern » → ajouter `FSE lint: not run — scope empty` à ce message d'arrêt.

### Holds

- Slug du parent repris par l'enfant : comparaison dans un seul thème, fixture `lint-child`.
- Thème exclu : seuls les thèmes retenus sont passés au script (`phase-3.md` tâches 1.1 et 1.2).
- `node` absent, trop ancien ou script en échec : code non nul, chaque pattern listé avant l'appel est noté non vérifié (`phase-3.md` tâches 1.1 et 1.3).
- `git status` : le script n'écrit que sur sa sortie standard, empreintes comparées par le test.
- Nouveaux dossiers `audit/tools/` et `audit/evals/fixtures/` : `coverage.mjs`, `consistency.mjs` et `harness.mjs` sortent en 0 aujourd'hui, et `consistency.mjs` saute `evals/`.

## Round 2

Aim: tout pattern d'un thème retenu reçoit un contrôle déterministe dont chaque défaut apparaît au rapport, et dont tout ce qui n'a pas pu être jugé est dit non vérifié.

### Deal breakers

- None

### To decide

- None

### Suggestions

- L'edge case « Projet sans `wp-content/` » de la preuve réelle n'a pas sa copie, evidence `phase-3.md` Setup « copier la fixture » (singulier) alors que ce cas est porté par `fse-lint-hors-perimetre` (`phase-1.md` tâche 1.4) → le Setup copie les deux fixtures.

### Holds

- Fixtures ignorées par git : `git check-ignore -v` sur `wp-config.php` et les patterns des deux fixtures sort en 1, rien n'est ignoré.
- Fins de ligne : `.gitattributes` impose `eol=lf`, les numéros de ligne attendus ne varient pas avec le poste.
- `php-branches.php` sous la règle resserrée : ses délimiteurs sont dans les branches de la chaîne à `else`, il reste non vérifié sans constat.
- `non-ferme-else.php` : son délimiteur est hors de toute branche, le constat sort.
- Contenu produit dans le segment de l'en-tête : marqué non vérifié, fixture `php-entete.php`.

---
objective: "Sur un projet WordPress, /sc-php:audit vérifie par un script en lecture seule les fichiers de patterns des thèmes retenus par son périmètre, porte les constats dans son rapport, leur nombre dans son reçu, et dit ce qu'il n'a pas vérifié (issue #29)."
status: implemented
---

# Plan: sc-php:audit — linter FSE en lecture seule

Source: issue #29 (https://github.com/RebelliousSmile/my-claude-marketplace/issues/29)

## Phases

| #   | Phase        | File                         | Depends on |
| --- | ------------ | ---------------------------- | ---------- |
| 1   | Spec de régression : fixtures `fse-lint`, test déterministe et suite qui échouent aujourd'hui | [`phase-1.md`](./phase-1.md) | none |
| 2   | Script `fse-lint.mjs` et sa garde dans `pnpm test` | [`phase-2.md`](./phase-2.md) | 1 |
| 3   | `audit` : appel du linter, rapport, reçu, pivot, documentation, preuve réelle | [`phase-3.md`](./phase-3.md) | 2 |

## External sources

| URL   | What it settled   |
| ----- | ----------------- |
| https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/class-wp-theme.php | `get_block_patterns()` parcourt `patterns/` à toute profondeur (`scandir( …, 'php', -1 )`), saute les entrées en `.`, `CVS`, `node_modules`, `vendor`, `bower_components` ; un fichier sans `Slug` ou sans `Title` n'est pas enregistré |
| https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/functions.php | `get_file_data()` lit les en-têtes dans les 8 premiers Ko, après `\r` → `\n`, par `^(?:[ \t]*<\?(?:php)?)?[ \t\/*#@]*<Nom>:(.*)$` insensible à la casse |
| https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/block-patterns.php | l. 428-447 : les patterns du thème actif sont enregistrés avant ceux du parent, un slug déjà pris est sauté |
| https://github.com/WordPress/gutenberg/blob/trunk/packages/block-serialization-default-parser/src/index.ts | un délimiteur est un commentaire HTML : ouverture, blanc, `/` facultatif, `wp:`, espace de noms facultatif, nom, blanc, objet JSON facultatif, `/` facultatif, fermeture |

## Impact

| Category                                           | Verdict and evidence | Handled in         |
| -------------------------------------------------- | -------------------- | ------------------ |
| runtime | Node nécessaire sur le poste qui audite : observé `v26.13.0` ici, non garanti ailleurs ; l'absence a son chemin (phase 3). `aidd-dev:04-audit` / `code-quality` écrit `code-quality.md` selon `audit-template.md` et le valide par `validate-audit.cjs` (lu, `aidd-dev` 2.10.0) | 3 |
| regression | Moyen. Aucune garde ne fige le comportement de l'audit ni le texte du pivot, mais trois lisent les fichiers modifiés : `sc-php-fse-behave.mjs:82-87` (tout `.md`, `.ps1`, `.json` de `plugins/sc-php/skills`), `consistency.mjs` (fichiers d'action, `.md` actifs hors `evals/`) et `aidd-delegation.mjs` ; les trois sortent en 0 aujourd'hui. Le linter est un fichier neuf, couvert par le test de la phase 1 | 1, 2 |
| architecture | L'audit ne faisait que détecter, charger et déléguer (`audit/SKILL.md:35`) : il exécute désormais un contrôle à lui, avant la délégation, et fait porter ses lignes au rapport délégué. Les thèmes vérifiés viennent du bloc `WordPress scope` de #27, pas encore implémenté : la phase 3 ne démarre qu'après. Le plan #28 modifie aussi `fse-patterns.md` (règles de contenu et de grammaire, pas le paragraphe « Deterministic counterpart ») ; c'est lui qui fait signaler par le pivot le texte et le JSON produits par PHP, que le linter lui laisse | 3 |
| documentation | `plugins/sc-php/README.md:12` décrit l'audit sans contrôle propre ; `fse-patterns.md:100-103` ne connaît que le linter de `design-bridge`. L'entrée `CHANGELOG.md` s'écrit à la release (alias `endtask`) | 3 |

## Rules

| Rule   | Why it applies |
| ------ | -------------- |
| Rédaction des skills : exhaustif, agnostique, le moins de mots possible ; le terrain est du matériau, pas du contenu | Ni l'action ni le script ne citent le projet d'origine ; ses cas deviennent les fixtures |
| Travailler dans la source `plugins/<name>/`, jamais dans le cache installé | Script, action, pivot et suite sont ceux de `plugins/sc-php/` |
| L'audit n'installe rien (`audit/SKILL.md:41-43`) | Contrainte dure de l'issue : le script s'exécute depuis le plugin et n'écrit que sur sa sortie standard |
| `pnpm` au lieu de `npm` | Contrôle `pnpm test` |

## Decisions

| Decision   | Why   |
| ---------- | ----- |
| Le contrôle est un script Node sans dépendance, `plugins/sc-php/skills/audit/tools/fse-lint.mjs`, appelé par `${SC_PHP_PLUGIN_ROOT}` | Déterminisme exigé par l'issue ; rien à installer dans le projet ; PHP n'est pas supposé présent sur le poste |
| La préparation des constats est dans le script : chaque constat porte sa ligne de tableau au format `audit-template.md`, dont la cellule `Issue` commence par le nom du contrôle, que la délégation recopie telle quelle ; la lentille du pivot ne reprend pas les contrôles du linter sur les parties vérifiées | Un seul rédacteur du rapport, validé par `aidd-dev` ; la liste des constats ne varie pas d'un passage à l'autre |
| Niveaux : erreur → 🟡 major, remarque mineure → 🟢 minor, effort `S` | L'issue distingue deux niveaux ; 🔴 reste réservé par le gabarit à la faille, à la perte de données et au fonctionnement cassé |
| En-têtes, parcours du dossier et délimiteurs reprennent les règles de WordPress (External sources) ; `patterns/**/*.php` est lu à toute profondeur | Un contrôle plus strict ou plus lâche que WordPress donne des faux constats ; l'issue écrit `patterns/*.php`, les sous-dossiers sont un surensemble que WordPress enregistre |
| Slug en double : un constat par fichier après le premier en ordre trié, qui nomme le premier ; comparaison dans un seul thème | Done-when de l'issue ; la reprise du slug du parent par l'enfant est voulue par WordPress |
| Produit par PHP : tout code PHP, commentaires et pure syntaxe de contrôle exclus, est marqué non vérifié, y compris celui du segment qui porte l'en-tête ; un JSON d'attributs qui en contient n'est pas jugé ; une imbrication en échec devient non vérifiée seulement quand un délimiteur `wp:` se trouve dans une branche d'une chaîne à `else`, `elseif` ou `switch`, ou dans un segment PHP | Du contenu peut sortir du segment de l'en-tête sans HTML ; seuls les délimiteurs écrits en branche ou produits par PHP font échouer l'imbrication d'un pattern valide, ailleurs l'erreur reste un constat (challenge, tour 1) |
| `wp:html` : constat dès qu'une lettre ou un chiffre subsiste hors balises, commentaires, entités, `svg`, `style`, `script` et PHP, y compris dans un formulaire ou un pattern `Inserter: no` | Lettre du Done-when de l'issue, confirmée par l'utilisateur (ground, To decide du tour 1) ; les exemptions de `fse-patterns.md:30-37` restent à la revue du pivot et ne filtrent pas le script |
| Sans bloc `WordPress scope` (projet sans `wp-content/`), le linter ne tourne pas et le reçu le dit | L'issue limite le contrôle aux thèmes retenus par #27, qui ne calcule rien dans ce cas |

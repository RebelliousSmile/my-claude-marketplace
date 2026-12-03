# Challenge: plan de l'issue #28 — fse-patterns, trois formes de contenu figé

## Round 1

Aim: qu'un audit sc-php d'un thème FSE signale les trois formes de contenu figé de #28 sans signaler les trois cas refusés, en ne changeant que le pivot.

### Deal breakers

- None

### To decide

- None

### Suggestions

- La fixture déclare `Categories: text` sans `functions.php`, or `fse-patterns.md:76-77` demande de signaler « a category string in a header with no matching `register_block_pattern_category()` call » : un juge littéral ajoute un constat de catégorie à chaque pattern, contraire à « rien d'autre de fautif » (phase-1, tâche 1) → ajouter `wp-content/themes/demo-fse/functions.php` qui enregistre une catégorie `demo-fse` sur `init`, et la déclarer dans chaque pattern.
- Chemin d'échec de la phase 1 : le plan affirme que les six scénarios positifs échouent sur le pivot actuel sans le prouver ; si l'un passe déjà, le critère de la phase 1 ne peut pas être tenu et rien ne dit quoi faire → un scénario positif qui passe déjà est consigné tel quel dans le Results log, et la phase 2 rend sa règle explicite quand même.
- La convention `serialize_block_attributes()` peut être lue comme une interdiction de `wp_json_encode()` par valeur, alors que #28 ne signale que l'absence d'échappement ou un échappement non JSON → la règle de la phase 2 (tâche 3) dit que `wp_json_encode()` est un échappement JSON et n'est pas signalé comme mal échappé ; `serialize_block_attributes()` reste la convention, parce qu'il échappe aussi `--`, `<` et `>`.

### Holds

- Fixture ignorée par git : `git check-ignore -v` sur `wp-config.php`, `theme.json`, `patterns/x.php`, `functions.php` de la fixture → exit 1, aucun fichier ignoré.
- Fichiers ajoutés sous `skills/audit/evals/` : `coverage.mjs:215-221` compte les `*-scenarios.md` comme suites behave, `consistency.mjs:311` saute `evals/` ; `audit/evals/scenarios.json` existe, la couverture de routage ne change pas.
- Détection du pivot sur la fixture : `sniff/actions/01-scan.md` étape 1 (`wp-config.php` → WordPress) et étape 4c (`theme.json` + `patterns/*.php`) sont satisfaites par l'arborescence de la phase 1.
- Garde statique : `sc-php-fse-behave.mjs:13-31` échoue sur toute aiguille absente de `required` et sort en 1 (l. 89-91) ; la mutation de la phase 2 est donc observable.
- Contrainte de lecture seule : aucune tâche ne touche `audit/actions/01-audit.md`, `audit/SKILL.md` ni `sniff/actions/02-install-pivots` ; seul le texte du pivot change.
- Non-goals : aucune tâche ne touche le linter (`design-bridge/01-realize-lint`, #29), la détection ou le périmètre (`01-scan.md`, `01-audit.md` étape 3, #27), ni un projet audité.
- Refus « JSON invalide » : la phase 2 (tâche 3.2) modifie précisément la règle qui le produit aujourd'hui, « attribute JSON that doesn't parse » (`fse-patterns.md:92`).
- Refus `esc_html__()` en bloc natif et refus des nombres sans état : chacun a son pattern (`native-i18n`, `static-numbers`) et sa règle d'exclusion (phase 2, tâches 1.2 et 2.3).

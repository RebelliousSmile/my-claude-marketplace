---
objective: "Sur un projet WordPress sans wp-config.php, avec thèmes du cœur et plugins tiers, /sc-php:audit reconnaît WordPress, n'audite que le code du projet, écrit ce périmètre dans son reçu et ne charge le pivot FSE que si un thème retenu est un thème de bloc (issue #27)."
status: implemented
---

# Plan: sc-php:audit — périmètre et détection WordPress

Source: issue #27 (https://github.com/RebelliousSmile/my-claude-marketplace/issues/27)

## Phases

| #   | Phase        | File                         | Depends on |
| --- | ------------ | ---------------------------- | ---------- |
| 1   | Spec de régression : fixtures `wp-scope` et suite qui échoue aujourd'hui | [`phase-1.md`](./phase-1.md) | none |
| 2   | `sniff/01-scan` : périmètre WordPress, signal FSE sur les thèmes retenus, mode appelant | [`phase-2.md`](./phase-2.md) | 1 |
| 3   | `audit` : arrêt relayé, argument `--scope`, cibles et reçu, documentation, contrôles | [`phase-3.md`](./phase-3.md) | 2 |

## External sources

| URL   | What it settled   |
| ----- | ----------------- |
| https://developer.wordpress.org/plugins/plugin-basics/header-requirements/ | les noms des champs d'en-tête sont fixés ; `Plugin URI` est la page d'accueil du plugin, « You cannot use a WordPress.org URL here » ; `Update URI` est le seul champ qui désigne une source de mise à jour |
| https://developer.wordpress.org/themes/core-concepts/main-stylesheet/ | l'en-tête `Template` de `style.css` nomme le dossier du thème parent |
| https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/update.php | l. 510-514 et 791-795 : un plugin ou thème sans `UpdateURI` est sauté ; sinon l'hôte lu par `wp_parse_url( sanitize_url( … ), PHP_URL_HOST )` part au filtre `update_plugins_{$hostname}` / `update_themes_{$hostname}` |
| https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/class-wp-theme.php | l. 62 et 79 : en-tête `Update URI` lu pour les thèmes depuis WP 6.1.0 |
| https://developer.wordpress.org/plugins/wordpress-org/how-your-readme-txt-works/ | le répertoire des plugins de wordpress.org se pilote par la ligne `Stable tag:` du `readme.txt` |
| https://github.com/wp-cli/scaffold-command/blob/main/templates/plugin-readme.mustache | `wp scaffold plugin` écrit `Stable tag: 0.1.0` dans le `readme.txt` d'un plugin maison : cette ligne seule ne désigne pas wordpress.org |

## Impact

| Category                                           | Verdict and evidence | Handled in         |
| -------------------------------------------------- | -------------------- | ------------------ |
| regression | Élevé. Aucune garde ne couvre la détection ni le périmètre : `audit/evals/scenarios.json` et `sniff/evals/scenarios.json` ne testent que le routage ; `tools/eval/sc-php-fse-behave.mjs` lit `design-bridge` (l. 13-31) et ne cherche dans les autres `.md` de `plugins/sc-php/skills` que `wp-env run cli` (l. 82-87), absent des modifications. `pnpm test` est noté avant toute modification (phase 1). La phase 1 fixe le comportement attendu avant toute modification. | 1, 3 |
| architecture | Le contrat entre l'audit et le scan change : `01-scan` reçoit un appelant et une liste facultatifs et rend un bloc `WordPress scope` ; `01-audit.md` Step 1 et Step 3 le consomment. Autres lecteurs du scan : `02-install-pivots` (ne lit que les pivots perf et data, inchangés) et `cd/actions/01-local.md:15` (réutilise les signaux des Steps 1-2, inchangés) ; `improve/actions/01-analyze.md:32-38` re-détecte depuis `composer.json` seul, sans FSE, non touché. Projets Sage ou Bedrock sans `wp-content/` : Step 2b ne s'applique pas, cibles inchangées. Plan #28 : sa fixture `fse-frozen-content` (thème `demo-fse` sans `style.css`) est recensée comme dossier de thème ; hors dépôt et sans liste, elle est retenue ; sous le dépôt marketplace, elle l'est parce que suivie | 2, 3 |
| documentation | `plugins/sc-php/README.md:12` décrit l'audit sans périmètre ni argument ; aucune section WordPress. L'entrée `CHANGELOG.md` de sc-php s'écrit à la release (alias `endtask`) | 3 |
| runtime | Lecture seule conservée : le scan ne lance que `git rev-parse` et `git ls-files`, sans écriture. L'audit délègue toujours à `aidd-dev:04-audit` / `code-quality` (`01-audit.md:71-85`) | 2, 3 |

## Rules

| Rule   | Why it applies |
| ------ | -------------- |
| Rédaction des skills : exhaustif, agnostique, le moins de mots possible ; le terrain est du matériau, pas du contenu | Les règles ne citent pas le projet wp-env d'origine ; ses cas deviennent les fixtures |
| Travailler dans la source `plugins/<name>/`, jamais dans le cache installé | Les fichiers modifiés et la suite sont ceux de `plugins/sc-php/` ; la suite se rejoue après réinstallation |
| L'audit reste en lecture seule (`audit/SKILL.md:41-43`, `01-audit.md:7-8`) | Contrainte dure de l'issue : rien de ce qu'il déclenche n'invite à installer |
| Sortie du scan en texte brut, sans table markdown (`01-scan.md:138-142`) | Le bloc `WordPress scope` ajouté suit ce format |
| `pnpm` au lieu de `npm` | Contrôle final `pnpm test` |

## Decisions

| Decision   | Why   |
| ---------- | ----- |
| Le périmètre WordPress se calcule dans `01-scan` (Step 2b), et l'audit le reprend | Le signal FSE (Step 4c) doit être évalué sur les seuls thèmes retenus ; un seul calcul sert le pivot et les cibles |
| Argument de l'audit : `--scope <élément>[,<élément>…]`, chaque élément relatif à `wp-content/` (`themes/<slug>`, `plugins/<slug>`, `plugins/<fichier>.php`, `mu-plugins/<entrée>`) | Forme lisible par un utilisateur et par un orchestrateur ; les trois racines de l'issue, sans ambiguïté de type |
| Tiers : en-tête `Update URI` dont la valeur porte un hôte, lu sous ce nom de champ dans le fichier principal du plugin ou le `style.css` du thème ; `Plugin URI`, `Theme URI`, `Author URI`, le `readme.txt` et `Update URI: false` ne décident rien | Décision de l'utilisateur (ground, To decide du tour 1) : suivre la convention d'écriture de WordPress, dont les noms de champs sont fixés. Seul `Update URI` y désigne une source de mise à jour ; `Plugin URI` ne peut pas, par convention, être une URL wordpress.org ; le `readme.txt` n'a aucun champ d'URL, et son `Stable tag` figure aussi dans le gabarit `wp scaffold plugin`. Un plugin qui enfreint la convention (`classic-editor`, `hello.php`) est audité et listé, l'appelant le corrige par sa liste |
| Step 2b ne s'applique qu'en présence d'un dossier `wp-content/` ; un dossier de thème se recense avec ou sans `style.css` | Sage et Bedrock n'ont pas de `wp-content/` à la racine et gardent leurs cibles ; un thème de bloc minimal (fixture de #28) n'a pas toujours de `style.css` |
| Un thème de wordpress.org sans `Update URI` reste audité et listé au reçu | Le répertoire des thèmes ne demande pas ce champ ; l'issue fait corriger ce cas par la liste de l'appelant |
| Avec git, un élément est versionné quand une entrée de `git ls-files` est son chemin ou se trouve sous lui | Un plugin du projet peut ignorer ses fichiers générés : une entrée suffit ; un thème en sous-module n'est listé qu'à son propre chemin (challenge, tour 1) |
| Le reçu et la sortie du scan nomment les éléments retenus et les éléments listés absents, et ne donnent des exclus que des comptes par motif | Le Done-when interdit de citer un tiers ou un `twenty*` sans liste ; les comptes gardent le périmètre vérifiable |
| Thème de bloc : `theme.json` ou au moins un `patterns/*.php`, dans le thème ou dans son parent (`Template:`), le parent lu sur disque même hors périmètre ; parent absent : signalé, sans héritage | Définition de l'issue ; elle remplace la conjonction actuelle de `01-scan.md:68-70` |
| Appelé par l'audit, le scan rend `APPLICABLE` au lieu de `PRÊT (will be installed…)` et finit par `→ Manifeste rendu à /sc-php:audit.` ; lancé seul, sa sortie ne change pas | Contrainte de l'issue : seul sniff lancé seul invite à installer |
| Fixtures rejouées sur une copie hors de tout dépôt ; la variante git fait `git init` sur la copie | Le dépôt marketplace est lui-même suivi par git : sur place, la fixture passerait toujours par la règle git |

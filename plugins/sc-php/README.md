# sc-php

*Knowledge provider pour les stacks PHP (Laravel, Symfony, WordPress, PrestaShop, HTMX) : détection de stack, audit, modernisation et enseignement par pivots.*

Détecte la stack du projet et charge à la demande les pivots de capacité applicables. Les pivots perf/data alimentent `web-optimize` / `data-optimize` (plugin `overcode`).

## Skills

| Skill | Déclencheur | Description |
|---|---|---|
| `setup` | `/sc-php:setup` | Crée de zéro un projet WordPress (thème FSE et plugin), Laravel ou Symfony avec des conteneurs locaux gardés ; s'arrête sur un projet déjà configuré, et la livraison facultative passe par `cd` |
| `sniff` | `/sc-php:sniff` | Détecte la stack depuis `composer.json` et des sentinelles, installe/met à jour uniquement les règles pertinentes |
| `audit` | `/sc-php:audit [--scope <éléments>]` | Détecte la stack via sniff puis invoque `aidd-dev:04-audit` (`code-quality`) avec les pivots applicables, sur le [périmètre retenu](#wordpress) pour WordPress, après un [linter de patterns FSE](#wordpress) en lecture seule (Node requis) ; le rapport AIDD reste autoritatif ; reprend le dernier `code-quality.md` comme [audit précédent](#reprise-dun-audit-précédent) |
| `improve` | `/sc-php:improve` | Analyse le code PHP — opportunités de design patterns, idiomes du langage, plan d'amélioration |
| `legacy` | `/sc-php:legacy` | Scanne le code pour patterns dépréciés / spécifiques à une version, propose une migration |
| `log-analysis` | `/sc-php:log-analysis` | Analyse les logs PHP/Apache/Nginx (local, Docker, prod SSH) — tail, parse-errors, search, summarize |
| `teach` | `/sc-php:teach` | Enseigne PHP, patterns OOP et idiomes de framework |
| `bruno` | `/sc-php:bruno` | Tests API Bruno en CLI — itère jusqu'au vert (scripts, environnements, assertions) |
| `design-bridge` | `/sc-php:design-bridge` | Réceptacle du pivot design pour PHP/WP — linter natif PHP/WP + export de block patterns WordPress + lint du contenu stocké en base (règles `stored-content`), rendu au gate par un rapport de pivot ; possède le workflow de plateforme block theme / FSE |
| `builder-coverage` | `/sc-php:builder-coverage` | Gate de couverture WYSIWYG pour un thème bloc WordPress FSE — prouve par parcours exhaustif que chaque composant a une block pattern éditable, et que les patterns sont rangées par rôle de section |
| `cd` | `/sc-php:cd local\|server\|automata` | wp-env/Docker (dont l'image officielle PrestaShop) en local, façade de déploiement native du projet en production et enveloppe via `overcode:deploy`. WordPress sépare code, base, contenus et médias et adapte le transport aux capacités vérifiées de chaque cible. |

> `bruno`, `design-bridge` et `builder-coverage` sont spécifiques à PHP/WordPress et ne sont pas propagés aux autres plugins `sc-*`.

## Garanties FSE du design bridge

Trois preuves distinctes évitent un faux vert lorsqu'une classe DS est simplement posée sur un bloc core :

1. Le gate de **vocabulaire** vérifie que les classes et tokens du markup appartiennent au contrat. Il ne lit pas le rendu.
2. Le gate **stylesheet** vérifie statiquement que les feuilles composants et `fse-bindings.css` sont chargées et conformes. Il ne sait pas laquelle gagne.
3. Le gate de **propriété rendue** ouvre Chromium sur le front et dans le canvas éditeur, à chaque breakpoint. Pour chaque propriété déclarée, il exige que la règle gagnante provienne d'une feuille attendue et d'un sélecteur portant la classe DS.

Une valeur calculée identique ne compense donc pas un preset core, un style inline, un `!important`, une layer hôte ou un ordre de chargement gagnant. Sans session éditeur fournie par `WP_EDITOR_STORAGE_STATE` ou `WP_EDITOR_AUTH_HOOK`, cette surface reste `unrealized` et le verdict de fidélité reste `OPEN`. Les identifiants ne sont jamais écrits dans le config.

Le scaffold charge une entrée `assets/css/design/index.css` commune via `wp_enqueue_style()`,
`add_editor_style()` et `enqueue_block_assets` (chargement effectif dans le canvas iframe). Les patterns
auto-enregistrées sont des fichiers `patterns/*.php`, et toutes les commandes WP-CLI passent par
`pnpm wp` afin de conserver le garde-fou `COMPOSE_PROJECT_NAME`.

## CD multi-cibles

`sc-php:cd` garde une façade racine unique pour WordPress, Laravel ou Symfony. En staging, WordPress peut refléter base, contenu et uploads depuis le local après aperçu différentiel, sauvegarde et confirmation. En production, seuls code et migrations déclaratives sûres sont livrés ; base éditoriale, contenu et uploads restent autoritatifs sur chaque instance.

## WordPress

Dans un projet qui porte `wp-content/`, `audit` n'examine que le périmètre retenu et l'écrit au reçu ; `sniff` affiche le même. Un périmètre vide arrête l'audit, tout comme `--scope` dans un projet sans `wp-content/` (Sage, Bedrock).

1. **Liste** : `/sc-php:audit --scope themes/<slug>,plugins/<slug>` désigne seule le périmètre. Éléments relatifs à `wp-content/` : `themes/<slug>`, `plugins/<slug>`, `plugins/<fichier>.php`, `mu-plugins/<entrée>`.
2. Sans liste, avec **git** : les éléments suivis, hors thèmes `twenty*` et tiers.
3. Sans liste ni git : tous les éléments, hors thèmes `twenty*` et tiers.

Est tiers un élément dont l'en-tête `Update URI` porte un hôte. `Plugin URI`, `Theme URI`, `Author URI` et `readme.txt` ne décident rien : un thème ou un plugin de wordpress.org sans `Update URI` reste dans le périmètre, et seule la liste l'écarte.

Le pivot `wordpress/fse-patterns.md` est chargé quand un thème retenu, ou son parent, porte un `theme.json` ou un `patterns/*.php`.

`audit` vérifie aussi les `patterns/**/*.php` des thèmes retenus par un linter déterministe, exécuté depuis le plugin avec Node, qui n'écrit rien dans le projet :

| Erreur | Remarque mineure |
|---|---|
| `Title` ou `Slug` absent ; slug différent du nom du fichier ; slug en double dans un thème ; délimiteur de bloc mal formé, non fermé ou mal imbriqué ; JSON d'attributs invalide ; texte dans un `wp:html` (formulaires et `Inserter: no` compris) | `Categories` ou `Inserter` absent ; `li` d'un `wp:list` hors d'un `wp:list-item` |

Les constats vont dans le rapport d'audit, leur nombre au reçu. Le linter ne juge pas ce que PHP produit : le reçu le liste comme non vérifié, et la revue du pivot FSE s'en charge. Sans Node, sans pattern ou sans `wp-content/`, l'audit continue et dit que le linter n'a pas tourné.

## Reprise d'un audit précédent

`audit` lit en lecture seule le `code-quality.md` le plus récent sous `aidd_docs/tasks/<aaaa_mm>/<aaaa_mm_jj>_audit/` et ne le modifie jamais. Il ne retient que les constats dont la `Location` est dans le périmètre audité ; le reçu écrit `Previous audit:` avec le chemin retenu, ou `none`, ou la raison pour laquelle le rapport est inutilisable ou sans constat dans le périmètre.

Quand des constats sont retenus, `aidd-dev:04-audit` reçoit le chemin du rapport précédent et ces constats. Le même défaut resté dans le même fichier garde un renvoi dans la cellule `Issue` ; un défaut disparu n'est plus listé ouvert et figure en ligne sous `Coverage`, avec le décompte `<n> repris, <m> corrigés, <k> nouveaux`, que le reçu recopie sans le calculer.

Au second passage du jour, le dossier du jour est écrasé : le reçu le signale et `audit` demande confirmation avant de déléguer. Sans confirmation, rien n'est écrit et le dossier du premier passage reste intact.

## PrestaShop

`sniff` détecte PrestaShop et `audit` charge le pivot `prestashop/platform.md`, qui couvre le code propre au projet (modules, overrides, thème enfant). `cd local` monte l'image officielle `prestashop/prestashop` alignée sur le PHP de production. `cd server` ne livre que le code versionné, par delta rsync, puis vide le cache avec le binaire PHP et le php.ini du site. Le core est installé une seule fois à la main sur la cible, et l'installeur n'est jamais relancé.

## Licence

MIT — voir [LICENSE](../../LICENSE).

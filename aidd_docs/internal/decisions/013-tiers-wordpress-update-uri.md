# Tiers WordPress désigné par le seul en-tête Update URI

- Date: 2026-12-04
- Status: Accepted

## Context

Sans liste de l'appelant, l'audit d'un projet WordPress doit écarter le code tiers (#27). Des plugins courants de wordpress.org (`classic-editor`) portent un `Plugin URI` wordpress.org et un `Stable tag`, sans `Update URI` ; `hello.php`, livré avec WordPress, n'a lui aussi que ce `Plugin URI`.

## Decision

Décision de l'utilisateur : suivre la convention d'écriture de WordPress, dont les noms de champs sont fixés. Un thème ou un plugin est tiers seulement quand son en-tête `Update URI`, seul champ qui désigne une source de mise à jour, porte un hôte. `Plugin URI`, `Theme URI`, `Author URI`, `readme.txt` et `Update URI: false` ne décident rien. L'exclusion des thèmes `twenty*` est une règle distincte.

## Alternatives

- Décider sur un `Plugin URI` wordpress.org : par convention il ne peut pas en être un.
- Décider sur le `readme.txt` : aucun champ d'URL, et son `Stable tag` figure aussi dans le gabarit `wp scaffold plugin`.
- Exclure sans liste les plugins livrés par le cœur, comme les thèmes `twenty*`.

## Consequences

Sans liste, `classic-editor`, `hello.php` et un thème de wordpress.org sans `Update URI` restent audités et listés au reçu quand le périmètre les retient (sous git : s'ils sont versionnés). L'appelant les écarte par sa liste. La rangée S14 de `plugins/sc-php/skills/audit/evals/wp-scope-scenarios.md` reste en FAIL attendu.

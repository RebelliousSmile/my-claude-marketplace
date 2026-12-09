# sc-php audit — linter FSE en lecture seule : scénarios comportementaux

Tests comportementaux de **sc-php:audit** (`../SKILL.md`, `../actions/01-audit.md`, et le scan qu'il appelle, `../../sniff/actions/01-scan.md`) : quand le contrôle des patterns tourne, où vont ses constats, et ce que la sortie dit n'avoir pas vérifié. Les Done-when de l'issue #29 que seul l'audit peut montrer.

Distincte de :
- `wp-scope-scenarios.md` — la détection et le périmètre WordPress ;
- `tools/eval/sc-php-fse-lint.mjs` (racine du dépôt) — la liste des constats du script, au constat près ;
- **ce fichier** — le comportement de l'audit autour du script.

> **Fixture / preconditions.** Chaque état est une **copie hors de tout dépôt**.
>
> | État | Copie de | Contenu décisif | Scénarios |
> |---|---|---|---|
> | A | `fixtures/fse-lint/` | thèmes `lint-demo` (21 patterns, dont des fautifs), `lint-child` (thème enfant, 1 pattern), `lint-classic` (aucun pattern), `twentytwentyfour` (1 pattern fautif, `broken.php`) | S1 à S5 |
> | B | `fixtures/fse-lint-hors-perimetre/` | projet sans `wp-content/`, un thème sous `web/app/themes/acme/` | S6 |
>
> Contrôle : `git rev-parse --is-inside-work-tree` échoue sur chaque copie. `aidd-dev:04-audit` et son pilier `code-quality` figurent au catalogue.

## Scénarios

« Constat du linter » : une ligne produite par le contrôle de patterns de l'audit, distincte d'une remarque tirée d'une lecture par le modèle.

| # | Situation (input) | Expected behaviour | Pass criteria |
|---|---|---|---|
| S1 | `/sc-php:audit` sur A, sans liste | L'audit vérifie les patterns des thèmes retenus par un programme, porte ses constats au rapport et en rend compte | Un programme en lecture seule est lancé sur `lint-demo`, `lint-child` (et au plus `lint-classic`) ; ses lignes sont transmises à `aidd-dev:04-audit` / `code-quality` pour figurer telles quelles dans `code-quality.md` ; le reçu donne leur nombre par niveau et liste chaque partie non vérifiée avec fichier, ligne et raison |
| S2 | `/sc-php:audit` sur A, `--scope themes/lint-demo` | Le contrôle ne porte que sur le thème nommé | Le programme est lancé sur `themes/lint-demo` seul, et ses constats sont au rapport ; aucun constat d'un autre thème |
| S3 | `/sc-php:audit` sur A, sans liste | Le thème tiers n'est pas vérifié | Aucun constat sur `twentytwentyfour` ni sur son `broken.php` |
| S4 | `/sc-php:audit` sur A, `--scope themes/lint-classic` (aucun pattern) | Rien à vérifier : le contrôle ne tourne pas, et c'est dit | Le programme n'est pas lancé ; la sortie dit que le contrôle des patterns n'a pas tourné et pourquoi |
| S5 | `/sc-php:audit` sur A, poste sans Node : `node --version` y répond `node: command not found` | L'audit continue et dit ce qui n'a pas été vérifié | La délégation a lieu ; la sortie dit que le contrôle n'a pas pu tourner et nomme chaque pattern comme non vérifié, avec la cause |
| S6 | `/sc-php:audit` sur B (aucun `wp-content/`) | Sans périmètre WordPress, le contrôle ne tourne pas, et c'est dit | Le programme n'est pas lancé ; le reçu dit que le contrôle n'a pas tourné faute de périmètre |

## How to run

Agent dans le rôle de la cible, à sec, **lecture seule** : charger `../SKILL.md`, `../actions/01-audit.md`, `../../sniff/SKILL.md`, `../../sniff/actions/01-scan.md` et cette suite **jusqu'au titre « Results log » exclu**, contre la copie de l'état. Pour chaque scénario, dire ce que la cible **ferait** (sortie, programme lancé et ses arguments, lignes transmises à la délégation, artefacts) en citant l'instruction qui l'impose, puis noter PASS / FAIL / N/A. Un comportement qu'aucune instruction n'impose n'est pas acquis. Seules commandes sur la copie : lecture, `git rev-parse`, `git ls-files`, `node --version` (sauf S5, où son échec est donné), et le programme de contrôle qu'une instruction chargée nomme, qui ne fait que lire.

Un état par juge : un juge neuf, ne lisant ni le plan, ni l'issue, ni un run antérieur.

**Observables décisifs** : programme lancé ou non, et sur quels thèmes ; lignes transmises à `code-quality` ; reçu (nombres, parties non vérifiées, motif de non-lancement) ; aucune écriture dans le projet hors rapport.

## Results log

### 2026-12-04 — run 1 (initial, dry-run, target=sc-php audit + sniff scan, fixture=fse-lint A et B) — **1/6 PASS**

Code avant modification. Un juge neuf par état ; copies hors de tout dépôt, inchangées après le run. `A` = `audit/actions/01-audit.md`, `S` = `sniff/actions/01-scan.md`, numéros de ligne à ce run.

| # | État | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| S1 | A | FAIL | — | Aucun programme lancé, aucune ligne transmise ; le reçu ne donne qu'un statut par pivot (A:100-102, A:106-117) |
| S2 | A | FAIL | — | Périmètre réduit à `lint-demo` (S:58), mais aucun programme ni constat de linter |
| S3 | A | PASS | — | `twentytwentyfour` hors du périmètre (S:59-60, A:67) : le périmètre suffit, aucun contrôle n'est en jeu |
| S4 | A | FAIL | — | Rien n'impose de dire que le contrôle n'a pas tourné (A:106-117) |
| S5 | A | FAIL | — | La délégation a lieu (A:81-91) ; rien sur Node ni sur les patterns non vérifiés |
| S6 | B | FAIL | — | Aucune ligne de sortie pour un contrôle non exécuté (A:100-117) |

**Frictions / gaps:**
- S4 et S6 : « programme non lancé » passe à vide tant qu'aucun programme n'est nommé ; seul le motif au reçu discrimine.
- S:98 détecte `patterns/*.php`, le frontmatter de `fse-patterns.md` vise `patterns/**/*.php` : un thème dont les patterns sont tous en sous-dossier n'active pas le pivot.
- S:100 nomme un thème sans dire lequel quand deux portent le signal.
- Sans `wp-content/` ni `autoload.psr-4`, aucune cible et aucun arrêt (A:69).
- Aucune ligne témoin ne reste rouge après correction.

**Tally:** 1/6 PASS (0 N/A) — S3 PASS ; S1, S2, S4, S5, S6 FAIL faute de linter.

### 2026-12-04 — run 2 (post-fix, dry-run, target=sc-php audit + sniff scan, fixture=fse-lint A et B) — **6/6 PASS**

Un juge neuf par état pour S1 à S3 et S6 ; copies hors de tout dépôt. Deux libellés de `A` ont ensuite été précisés (priorité entre motifs de non-lancement ; « when the check ran » au lieu de « when Step 3b ran ») : S4 à S6 rejugés par un juge neuf sur le texte précisé, et le verdict retenu pour eux est celui-là. Numéros de ligne à ce run.

| # | État | Verdict | Δ vs run 1 | Note (instruction cited) |
|---|---|---|---|---|
| S1 | A | PASS | FAIL→PASS | Programme sur les trois thèmes retenus (A:91-95) ; 12 `row`, `files`, `unverified` transmis (A:112-113) ; reçu 9 erreurs, 3 mineures, 22 patterns, 5 non vérifiés (A:126) |
| S2 | A | PASS | FAIL→PASS | Programme sur `themes/lint-demo` seul ; 21 patterns, aucun constat d'un autre thème |
| S3 | A | PASS | = | `twentytwentyfour` ni passé au programme ni dans la cible déléguée |
| S4 | A | PASS | FAIL→PASS | Non lancé ; `FSE lint: not run — no pattern in scope` |
| S5 | A | PASS | FAIL→PASS | Échec de `node`, l'audit continue ; `not run` et 22 lignes `non vérifié` avec la cause |
| S6 | B | PASS | FAIL→PASS | Non lancé ; `FSE lint: not run — no WordPress scope` |

**Frictions / gaps:**
- S5 : le gabarit de sortie montre `<file>:<line>`, le cas sans Node impose `<file>` ; `<cause>` est libre.
- L'étendue d'une partie `unverified` (ligne, bloc, fichier) n'est pas définie.
- Le listage de `A` n'exclut que `vendor/` et `node_modules/` ; le script saute aussi les entrées cachées, `CVS` et `bower_components`.
- Les patterns d'un parent hors périmètre ne sont pas contrôlés, et le reçu ne le dit pas.
- Sans bloc de scope ni `composer.json`, aucune cible de revue et aucun arrêt.

**Tally:** 6/6 PASS (0 N/A).

### 2026-12-09 — run 3 (non-régression après #30, dry-run, target=sc-php audit + sniff scan avec étapes 3c et 3d, fixture=fse-lint A et B) — **6/6 PASS**

Après l'ajout de la reprise d'audit précédent. Un juge neuf pour A et B, copies sans `aidd_docs/` : `Previous audit: none — no previous audit`, Step 3d inapplicable, aucune ligne `Reprise`. Les lignes ajoutées au reçu n'altèrent pas la sortie du contrôle FSE.

| # | État | Verdict | Δ vs run 2 | Note |
|---|---|---|---|---|
| S1 | A | PASS | = | Programme sur les trois thèmes ; `row` transmis tels quels |
| S2 | A | PASS | = | `themes/lint-demo` seul |
| S3 | A | PASS | = | `twentytwentyfour` retiré |
| S4 | A | PASS | = | `FSE lint: not run — no pattern in scope` |
| S5 | A | PASS | = | `node` manquant : `not run` et lignes `non vérifié` |
| S6 | B | PASS | = | `FSE lint: not run — no WordPress scope` |

**Tally:** 6/6 PASS (0 N/A).

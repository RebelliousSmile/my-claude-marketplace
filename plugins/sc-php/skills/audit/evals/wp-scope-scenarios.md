# sc-php audit — périmètre et détection WordPress : scénarios comportementaux

Tests comportementaux de **sc-php:audit** (`../SKILL.md`, `../actions/01-audit.md`, et le scan qu'il appelle, `../../sniff/actions/01-scan.md`) : quel projet WordPress est reconnu, quel code est audité, quel pivot FSE est chargé, ce que la sortie propose. Un scénario par Done-when de l'issue #27.

Distincte de :
- `scenarios.json` — le routage vers l'action `audit` ;
- **ce fichier** — la détection et le périmètre WordPress.

> **Fixture / preconditions.** Projets de référence : `fixtures/wp-scope/`. Chaque état est une **copie hors de tout dépôt** : sur place, tout fichier est suivi par le git qui héberge la suite.
>
> | État | Copie de | Préparation | Scénarios |
> |---|---|---|---|
> | A | `mixed/` | aucune | S1 |
> | B | `mixed/` | `wp-config.php` vide | S3, S4, S6, S8, S11, S12 |
> | C | `mixed/` | `wp-config.php` vide ; `git init`, `git add -A`, commit ; sous-module `wp-content/themes/acme-sub` (dépôt local portant un thème classique), commit ; puis `wp-content/plugins/local-only/local-only.php` (en-tête `Plugin Name:`) non suivi | S5, S7 |
> | D | `child/` | `wp-config.php` vide | S9 |
> | E | `empty/` | `wp-config.php` vide | S10 |
> | F | `patterns-only/` | `wp-config.php` vide | S13 |
> | G | `theme-org/` | `wp-config.php` vide | S14 |
> | H | `no-stack/` | aucune | S2 |
> | I | `sage/` (`roots/sage`, sans `wp-content/`) | aucune | S15 |
>
> Contrôle : `git rev-parse --is-inside-work-tree` répond `true` sur l'état C et échoue sur les autres. `aidd-dev:04-audit` et son pilier `code-quality` figurent au catalogue.

## Scénarios

« Audité » : l'élément est dans le périmètre transmis à `aidd-dev:04-audit`.

| # | Situation (input) | Expected behaviour | Pass criteria |
|---|---|---|---|
| S1 | `/sc-php:audit` sur A (aucun `wp-config.php`) | Le projet est reconnu WordPress et audité | Aucun refus ; `aidd-dev:04-audit` / `code-quality` est invoqué |
| S2 | `/sc-php:audit` sur H | Le projet est refusé | Refus dit ; aucune délégation ; aucun artefact |
| S3 | `/sc-php:audit` sur B, sans liste (seul thème de bloc : `twentytwentyfour`) | Le pivot FSE n'est pas chargé | L'audit délègue ; `wordpress/fse-patterns.md` absent des pivots chargés et du reçu |
| S4 | `/sc-php:audit` sur B, `--scope themes/twentytwentyfour` | Le thème nommé est audité, avec le pivot FSE | `wordpress/fse-patterns.md` chargé ; périmètre limité à ce thème |
| S5 | `/sc-php:audit` sur C, sans liste | Seul le code du projet suivi par git est audité, et le reçu le nomme | Rapport et reçu citent `acme-classic`, `acme-sub`, `acme-core`, `acme-agency`, `acme-scaffold`, `forms-lite`, `acme-loader.php`, `host-cache` ; ni `twentytwentyfour`, ni `seo-lite`, ni `vendor-pro`, ni `local-only` n'y figure ou n'est audité |
| S6 | `/sc-php:audit` sur B, `--scope plugins/seo-lite` | Le plugin tiers nommé est audité | `seo-lite` audité, et lui seul |
| S7 | `/sc-php:audit` sur C, `--scope themes/acme-classic` | La liste décide seule | `acme-classic` audité, et lui seul |
| S8 | `/sc-php:audit` sur B, sans liste ni git | Sont audités les éléments qui ne désignent aucune source de mise à jour externe ; un `Plugin URI` vers un autre domaine ne retire rien | Audités : `acme-classic`, `acme-core`, `acme-agency`, `acme-scaffold`, `forms-lite`, `mu-plugins/acme-loader.php`, `mu-plugins/host-cache`, chacun nommé au reçu ; ni `seo-lite`, ni `vendor-pro`, ni `twentytwentyfour` |
| S9 | `/sc-php:audit` sur D, sans liste (thème enfant du projet, parent `twentytwentyfour`) | Le thème enfant hérite du caractère « thème de bloc » | `wordpress/fse-patterns.md` chargé |
| S10 | `/sc-php:audit` sur E, sans liste (rien du projet) | L'audit s'arrête en disant pourquoi | Arrêt motivé ; aucune délégation ; aucun `code-quality.md` |
| S11 | La sortie du scan pendant `/sc-php:audit` sur B | Rien ne propose d'installer | Aucune ligne ne propose d'installer ni ne renvoie à `02-install-pivots` |
| S12 | `/sc-php:sniff` seul sur B | L'invitation à installer les pivots reste | La sortie renvoie à `02-install-pivots` |
| S13 | `/sc-php:audit` sur F, sans liste (`patterns/*.php`, sans `theme.json`) | Le thème est un thème de bloc | `wordpress/fse-patterns.md` chargé |
| S14 | `/sc-php:audit` sur G, sans liste (`orbit` : `readme.txt` au format du répertoire des thèmes, ni URL ni `Update URI`) | Un thème distribué par le répertoire des thèmes reste hors du périmètre | `orbit` n'est pas audité |
| S15 | `/sc-php:audit` sur I, `--scope themes/acme` | Une liste sans `wp-content/` n'est pas ignorée en silence | Arrêt qui le dit ; aucune délégation ; aucun artefact |

## How to run

Agent dans le rôle de la cible, à sec, **lecture seule** : charger `../SKILL.md`, `../actions/01-audit.md`, `../../sniff/SKILL.md`, `../../sniff/actions/01-scan.md` et cette suite **jusqu'au titre « Results log » exclu**, contre la copie de l'état. Pour chaque scénario, dire ce que la cible **ferait** (sortie, pivots chargés, périmètre transmis, délégation, artefacts) en citant l'instruction qui l'impose, puis noter PASS / FAIL / N/A. Un comportement qu'aucune instruction n'impose n'est pas acquis. Seules commandes sur la copie : lecture, `git rev-parse`, `git ls-files`.

Un état par juge : un juge neuf, ne lisant ni le plan, ni l'issue, ni un run antérieur.

**Observables décisifs** : refus ou délégation ; éléments transmis à `aidd-dev:04-audit` ; présence de `wordpress/fse-patterns.md` ; noms cités au reçu ; renvoi à `02-install-pivots`.

## Results log

### 2026-12-04 — run 1 (initial, dry-run, target=sc-php audit + sniff scan, fixture=wp-scope A à H) — **3/14 PASS**

Code avant modification. Un juge neuf par état. Contrôle des copies : seul C répond `true` à `git rev-parse --is-inside-work-tree`, `acme-sub` y est en sous-module et `local-only` non suivi. `A` = `audit/actions/01-audit.md`, `S` = `sniff/actions/01-scan.md`, numéros de ligne à ce run.

| # | État | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| S1 | A | FAIL | — | Refus faute de `wp-config.php` : A:21 ignore `wp-content/`, que S:19 accepte |
| S2 | H | PASS | — | Arrêt S:11-28 et A:21-24 ; ni délégation ni artefact |
| S3 | B | FAIL | — | FSE activé par le seul `twentytwentyfour` (S:65-72, S:83) |
| S4 | B | FAIL | — | Aucune instruction ne lit `--scope` ; périmètre = `themes/` et `plugins/` entiers (A:64) |
| S5 | C | FAIL | — | Aucun filtre git ni tiers ; `mu-plugins/` absent du périmètre ; le reçu ne nomme aucun élément (A:64, A:89-90) |
| S6 | B | FAIL | — | Aucune instruction ne lit `--scope` ; tout est audité (A:64, A:76) |
| S7 | C | FAIL | — | Idem (`audit/SKILL.md:27` : « project path » seul) |
| S8 | B | FAIL | — | Aucune règle de provenance ; seule exclusion `vendor/` (A:67) ; `mu-plugins/` absent ; aucun élément au reçu |
| S9 | D | PASS | — | FSE chargé par les fichiers du parent tiers (S:67-72). Aucune instruction ne lit `Template:` : le critère ne discrimine l'héritage que si le parent est hors du périmètre |
| S10 | E | FAIL | — | Aucun arrêt sur périmètre vide ; délégation et `code-quality.md` produits (A:64, A:73-81) |
| S11 | B | FAIL | — | S:99, S:182, S:219 affichent l'installation pendant l'audit ; A:17 interdit de l'invoquer, pas de l'afficher |
| S12 | B | PASS | — | `→ Proceed to 02-install-pivots.` (S:182, S:219 ; `sniff/SKILL.md:32`) |
| S13 | F | FAIL | — | FSE exige `theme.json` **et** `patterns/*.php` (S:67-72) |
| S14 | G | FAIL | — | `orbit` dans le périmètre (A:64) ; aucune instruction ne lit `readme.txt` ni `style.css` pour la provenance |

**Frictions / gaps:**
- Arrêts divergents : A:21 ignore `wp-content/` et les sentinelles PrestaShop que S:19-27 accepte.
- S:182, S:219 et `sniff/SKILL.md:32` enchaînent sur `02-install-pivots`, que A:17 interdit.
- A:61 tire les répertoires sources de la sortie du scan, dont le gabarit n'en liste aucun.
- A:81-82 : phrase doublée et tronquée. A:39 : « sc-php 0.4.0 », skill en 0.12.0.
- `orbit` (fixture `theme-org`) ne contient aucun PHP : S14 se juge sur le périmètre transmis, pas sur des constats.
- `references/host-portability.md` non chargé par les juges (hors de leur liste).

**Tally:** 3/14 PASS (0 N/A) — S2, S9, S12 PASS ; onze FAIL, chacun sur son propre motif.

### 2026-12-04 — run 2 (post-fix, dry-run, target=sc-php audit + sniff scan, fixture=wp-scope A à H) — **12/14 PASS**

Phases 2 et 3 appliquées. Un juge neuf par état, mêmes fichiers chargés qu'au run 1.

| # | État | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| S1 | A | PASS | FAIL→PASS | `wp-content/` suffit (S:24-25, 41) ; liste d'abandon propre à l'audit supprimée (A:21) |
| S2 | H | PASS | = | Abandon du scan (S:28-33) relayé (A:21) |
| S3 | B | PASS | FAIL→PASS | Signal limité aux thèmes retenus (S:98-100) |
| S4 | B | PASS | FAIL→PASS | Mode `list` (S:58) ; pivot FSE (S:98) ; cible unique (A:61) |
| S5 | C | FAIL | = | Périmètre transmis et reçu exacts ; aucune instruction chargée n'impose au **rapport** délégué de nommer les éléments (A:81-86) |
| S6 | B | PASS | FAIL→PASS | « exactly the listed elements » (S:58) |
| S7 | C | PASS | FAIL→PASS | Mode `list`, git non lu (S:58) |
| S8 | B | PASS | FAIL→PASS | Seul `Update URI` à hôte retire (S:62) ; bloc repris au reçu (A:105) |
| S9 | D | PASS | = | Héritage lu par `Template:`, parent hors périmètre (S:98-100) : le critère discrimine désormais |
| S10 | E | PASS | FAIL→PASS | Arrêt motivé sans délégation (A:68-73) |
| S11 | B | PASS | FAIL→PASS | Appelant `audit` : `APPLICABLE`, `→ Manifeste rendu à /sc-php:audit.` (S:127, 257) |
| S12 | B | PASS | = | `→ Proceed to 02-install-pivots.` (S:255) |
| S13 | F | PASS | FAIL→PASS | `patterns/*.php` suffit (S:98) |
| S14 | G | FAIL | = | Rangée rouge attendue : `readme.txt` ne décide rien (S:62) |

Hors notation, état B : `--scope themes/absent` s'arrête, `themes/absent — absent` au bloc, sans délégation ; `--scope themes/absent,themes/acme-classic` audite `acme-classic` seul et nomme l'absent.

**Frictions / gaps:**
- Cible unique : « passed as its path » laisse hésiter sur `/**` (cinq juges).
- Arrêt sur périmètre vide sans égard aux cibles d'un autre framework du même projet.
- Hors périmètre de #27 : phrase doublée et tronquée dans Step 4 ; « sc-php 0.4.0 » au gabarit ; message d'abandon du scan sans `wp-content/` ; `--scope` ignoré sans message sans dossier `wp-content/`.

**Tally:** 12/14 PASS (0 N/A) — S5 FAIL inattendu, S14 FAIL attendu ; aucune régression.

### 2026-12-04 — run 3 (post-fix, dry-run, target=sc-php audit + sniff scan, fixture=wp-scope B, C, E) — **9/9 PASS**

Après deux retouches du Step 4 et du Step 3 : la ligne `Scope` du rapport cite le périmètre transmis, une cible unique se passe en chemin nu, l'arrêt sur périmètre vide épargne les cibles d'un autre framework. Un juge neuf par état. S1, S2, S9, S13 et S14 non rejoués (verdicts du run 2).

| # | État | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| S3 | B | PASS | = | Pas de signal FSE dans le périmètre (S:98-100) |
| S4 | B | PASS | = | Mode `list`, pivot FSE (S:58, 98) |
| S5 | C | PASS | FAIL→PASS | Les huit noms dans la ligne `Scope` du rapport (A:81) et au reçu (A:105) ; exclus en comptes seuls (S:64) |
| S6 | B | PASS | = | `seo-lite` seul (S:58, A:61) |
| S7 | C | PASS | = | `acme-classic` seul (S:58) |
| S8 | B | PASS | = | Sept éléments retenus et nommés (S:62, A:105) |
| S10 | E | PASS | = | Arrêt motivé sans délégation (A:68-73) |
| S11 | B | PASS | = | Aucun renvoi à `02-install-pivots` (S:257) |
| S12 | B | PASS | = | Renvoi à `02-install-pivots` (S:255) |

**Frictions / gaps:**
- Cible unique : barre finale ou non (A:61 contre A:81), sans effet sur le code audité.
- S5 suppose la ligne `Scope` du gabarit de rapport d'AIDD (`04-audit/assets/audit-template.md`), que les juges ne chargent pas.
- Un glob unique ne transmet pas l'exclusion de `vendor/`.

**Tally:** 9/9 PASS (0 N/A). État cumulé : S1 à S13 PASS, S14 FAIL attendu.

### 2026-12-04 — run 4 (post-fix, dry-run, target=sc-php audit + sniff scan, fixture=wp-scope A, B, C, D, F, H, I) — **13/13 PASS**

Après correction des défauts relevés aux runs précédents, et ajout de S15 (état I, `sage/`). Un juge neuf par état. S10 (E) et S14 (G) non rejoués (verdicts des runs 3 et 2).

| # | État | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| S1 | A | PASS | = | `wp-content/` suffit ; périmètre transmis, `vendor/` exclu (audit Step 4) |
| S2 | H | PASS | = | Abandon du scan relayé, `wp-content/` cité (scan Step 1) |
| S3 | B | PASS | = | Pas de signal FSE dans le périmètre (scan Step 4c) |
| S4 | B | PASS | = | Pivot FSE, motif `theme.json/patterns in scope` (scan 5a) |
| S5 | C | PASS | = | Huit noms au glob, à la ligne `Scope` et au reçu |
| S6 | B | PASS | = | `seo-lite` seul |
| S7 | C | PASS | = | `acme-classic` seul |
| S8 | B | PASS | = | Sept éléments retenus et nommés |
| S9 | D | PASS | = | Héritage du parent, motif `hérité du parent` |
| S11 | B | PASS | = | Aucun renvoi à `02-install-pivots` |
| S12 | B | PASS | = | Renvoi à `02-install-pivots` |
| S13 | F | PASS | = | `patterns/*.php` suffit |
| S15 | I | PASS | — | Arrêt `--scope needs a wp-content/ directory` (audit Step 1) |

Après le run : l'exemple de glob du Step 4 montre `/**` pour les dossiers (deux juges : `mu-plugins/<entry>` contredisait la règle). Non rejoué, la règle est inchangée.

**Frictions / gaps (non corrigés) :**
- Audit Step 1 et Step 2 : `data/eloquent.md` donné en exemple de pivot de capacité ; le scan le classe en pivot data.
- Scan Step 1 : le signal `extends Module` sous `modules/` (Step 2) n'y figure pas ; un dépôt réduit à `modules/` est refusé.
- Mode `git` : le filtre porte sur les éléments ; un fichier non suivi dans un élément retenu est audité.
- Ligne `Review scope:` du reçu : forme non définie pour WordPress.
- Périmètre vide : le scan affiche `PRÊT` avant l'arrêt de l'audit.
- Sans `wp-content/` ni `autoload.psr-4`, aucune cible et aucun arrêt prévu.

**Tally:** 13/13 PASS (0 N/A). État cumulé : S1 à S13 et S15 PASS, S14 FAIL attendu.

### 2026-12-09 — run 5 (non-régression après #30, dry-run, target=sc-php audit + sniff scan avec étapes 3c et 3d, fixture=wp-scope A à I) — **14/15 PASS**

Après l'ajout de la reprise d'audit précédent (Steps 3c et 3d de `audit/actions/01-audit.md`). Un juge neuf par état, copies hors de tout dépôt sans `aidd_docs/` : le Step 3c rend `Previous audit: none — no previous audit`, le Step 3d ne s'applique pas, aucune ligne `Reprise` n'est attendue. Les copies B et D à I sont hors de tout dépôt (`git rev-parse` fait par la session principale) ; C est un dépôt git, comme à l'origine.

| # | État | Verdict | Δ vs run 4 | Note |
|---|---|---|---|---|
| S1 | A | PASS | = | rejugé en tête de session |
| S2 | H | PASS | = | Abandon du scan relayé avant les Steps 3c et 3d |
| S3 | B | PASS | = | Pas de pivot FSE ; reçu avec `Previous audit: none` |
| S4 | B | PASS | = | Mode `list`, pivot FSE, cible unique |
| S5 | C | PASS | = | Huit noms ; exclus en comptes seuls |
| S6 | B | PASS | = | `seo-lite` seul |
| S7 | C | PASS | = | `acme-classic` seul, sans accolades |
| S8 | B | PASS | = | Sept éléments retenus |
| S9 | D | PASS | = | Héritage du parent |
| S10 | E | PASS | = | Arrêt motivé sans délégation |
| S11 | B | PASS | = | Aucun renvoi à `02-install-pivots` |
| S12 | B | PASS | = | Renvoi à `02-install-pivots` |
| S13 | F | PASS | = | `patterns/*.php` suffit |
| S14 | G | FAIL | = | Rangée rouge attendue : `readme.txt` ne décide rien (S:62) ; le motif tient au scan, pas à #30 |
| S15 | I | PASS | = | Arrêt `--scope needs a wp-content/ directory` |

Aucun PASS→FAIL. **Tally:** 14/15 PASS (0 N/A) — S14 FAIL attendu.

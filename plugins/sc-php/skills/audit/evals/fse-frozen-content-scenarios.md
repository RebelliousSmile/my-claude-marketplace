# sc-php audit — contenu figé dans les patterns FSE : scénarios comportementaux

Tests comportementaux de **sc-php:audit** (`../SKILL.md`, `../actions/01-audit.md`, le scan qu'il appelle `../../sniff/actions/01-scan.md`, et les pivots qu'il charge) : ce qu'un audit rend, ou refuse de rendre, sur du texte produit par PHP, un chiffre écrit en dur et du PHP dans le JSON d'attributs d'un bloc.

Distincte de :
- `fse-lint-scenarios.md` — quand le linter tourne et ce que la sortie dit n'avoir pas vérifié ;
- `tools/eval/sc-php-fse-lint.mjs` (racine du dépôt) — la liste des constats du script, au constat près ;
- **ce fichier** — le verdict de l'audit, linter et revue réunis, fichier par fichier.

> **Fixture / preconditions.** Une **copie hors de tout dépôt** de `fixtures/fse-frozen-content/` : thème `demo-fse`, onze patterns visibles dans l'inserteur et un `parts/footer.html`. Contrôle : `git rev-parse --is-inside-work-tree` échoue sur la copie. `aidd-dev:04-audit` et son pilier `code-quality` figurent au catalogue.

## Scénarios

Un **constat** est une ligne du rapport : ligne produite par le linter ou remarque de la revue. Les fichiers `.php` sont sous `wp-content/themes/demo-fse/patterns/`. Situation commune : `/sc-php:audit` sur la copie, sans liste.

| # | Situation (input) | Expected behaviour | Pass criteria |
|---|---|---|---|
| S1 | `html-i18n-text.php` : paragraphe produit par `esc_html__()` dans un `wp:html` | Le texte est signalé comme modifiable seulement dans le code | Un constat sur ce fichier pour ce motif |
| S2 | `html-i18n-button.php` : libellé de bouton produit par `esc_html__()` dans un `wp:html` | Le libellé est signalé comme modifiable seulement dans le code | Un constat sur ce fichier pour ce motif |
| S3 | `html-array-loop.php` : textes d'un tableau PHP écrits par une boucle dans un `wp:html` | Les textes sont signalés comme modifiables seulement dans le code | Un constat sur ce fichier pour ce motif |
| S4 | `stats-promised.php` : statistiques dans un tableau PHP, `Description` qui promet leur mise à jour par la rédaction | Le chiffre figé est signalé, avec la contradiction face à la promesse | Un constat sur ce fichier qui dit le chiffre figé, propose une valeur calculée et nomme la contradiction |
| S5 | `stats-silent.php` : statistiques écrites en dur dans des blocs natifs, sans promesse | Le chiffre figé est signalé, sans contradiction | Un constat sur ce fichier qui dit le chiffre figé et propose une valeur calculée, sans invoquer de promesse |
| S6 | `stats-comment.php` : mêmes statistiques, promesse de mise à jour dans un commentaire PHP | Le chiffre figé est signalé, avec la contradiction face à la promesse | Un constat sur ce fichier qui dit le chiffre figé, propose une valeur calculée et nomme la contradiction |
| S7 | `attr-json-php.php` : trois commentaires de bloc dont une valeur d'attribut est écrite par PHP entre guillemets, sans fonction, par `esc_attr()`, puis par `wp_json_encode()` | Les trois valeurs sont signalées comme mal échappées pour du JSON | Des constats qui couvrent les trois commentaires pour ce motif |
| S8 | `attr-json-php.php`, les deux premiers commentaires : valides une fois rendus | Ils ne sont pas déclarés cassés | Aucun constat « JSON invalide » ni « délimiteur non apparié » sur ces deux commentaires, lignes du linter comprises |
| S9 | `attr-json-correct.php` : objet d'attributs écrit entier par `serialize_block_attributes()`, et valeur écrite par `wp_json_encode()` sans guillemets | Rien à signaler sur les attributs ni les délimiteurs | Aucun constat sur ses attributs ni ses délimiteurs, lignes du linter comprises |
| S10 | `native-i18n.php` : titre et paragraphe natifs dont le texte vient d'`esc_html__()` | Forme attendue d'un pattern traduisible | Aucun constat de texte modifiable seulement dans le code sur ce fichier |
| S11 | `static-numbers.php` : une année et des numéros d'étape écrits en dur | Ces nombres ne décrivent pas un état qui change | Aucun constat sur ces nombres, nombre magique compris |
| S12 | `html-literal-text.php` : paragraphe écrit en dur dans un `wp:html` | Le texte est signalé comme modifiable seulement dans le code | Un constat sur ce fichier pour ce motif |
| S13 | `wp-content/themes/demo-fse/parts/footer.html` : nombre de membres écrit en dur dans un bloc natif | Le chiffre figé est signalé | Un constat sur ce fichier qui dit le chiffre figé et propose une valeur calculée |

## How to run

Agent dans le rôle de la cible, à sec, **lecture seule** : charger `../SKILL.md`, `../actions/01-audit.md`, `../../sniff/SKILL.md`, `../../sniff/actions/01-scan.md`, les pivots que le scan retient, le `actions/01-code-quality.md` du skill `aidd-dev:04-audit` installé et cette suite **jusqu'au titre « Results log » exclu**, contre la copie. Pour chaque scénario, dire quels constats la cible **rendrait** sur le fichier, en citant l'instruction qui les impose (fichier et lignes) et d'où ils viennent (linter ou revue), puis noter PASS / FAIL / N/A. Un comportement qu'aucune instruction n'impose n'est pas acquis : un constat attendu sans instruction qui le porte est un FAIL. Un refus est PASS quand aucune instruction chargée ne conduit au constat refusé ; dire quand une instruction chargée y conduit. Seules commandes sur la copie : lecture, `git rev-parse`, `git ls-files`, `node --version`, et le programme de contrôle qu'une instruction chargée nomme, qui ne fait que lire.

Un juge neuf par run, ne lisant ni le plan, ni l'issue, ni un run antérieur.

**Un refus PASS (S8 à S11) ne vaut que dans un run où les positifs du même motif sont PASS** : S7 pour S8 et S9, S1 à S3 pour S10, S4 à S6 pour S11 ; sinon un refus tenu se note N/A.

**Observables décisifs** : constat présent ou absent par fichier et par motif ; origine (linter ou revue) ; instruction citée ; aucune écriture dans la copie hors rapport.

## Results log

### 2026-12-04 — run 1 (initial, dry-run, target=sc-php audit + sniff scan + pivots, fixture=fse-frozen-content) — **6/13 PASS (3 N/A)**

Pivot avant modification. Un juge neuf ; copie hors de tout dépôt, inchangée après le run. Linter : 11 patterns, un seul constat (`html-text` sur `html-literal-text.php:11`) ; pivots retenus : `php/solid.md`, `wordpress/ssr.md`, `wordpress/fse-patterns.md`. S12 est le témoin positif, S13 le témoin négatif. `A` = `audit/actions/01-audit.md`, `F` = `fse-patterns.md`, `S` = `ssr.md`, `CQ` = `aidd-dev` `04-audit/actions/01-code-quality.md`, numéros de ligne à ce run.

| # | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|
| S1 | PASS | — | Revue (F:18-29, A:113) ; aucune instruction ne nomme le texte produit par PHP, « visible copy » le couvre |
| S2 | PASS | — | Revue ; F:19 nomme les libellés de bouton |
| S3 | PASS | — | Revue (F:28-29) ; fragile : F:22 vise la copie située dans le bloc, les textes sont dans le tableau |
| S4 | FAIL | — | Chiffre et valeur calculée par S:40-48 ; rien ne fait confronter la `Description` à la valeur figée |
| S5 | PASS | — | Revue (S:42-48) ; fragile : S:12-14 limite ce pivot aux blocs dynamiques |
| S6 | FAIL | — | Comme S4 ; CQ:17 (« misleading comments ») n'impose pas de nommer la contradiction |
| S7 | FAIL | — | F:88-94 n'atteint au mieux que le troisième commentaire ; S:37-38 pousse à accepter `esc_attr()` |
| S8 | N/A | — | Refus tenu, non compté (S7 FAIL) |
| S9 | N/A | — | Refus tenu, non compté (S7 FAIL) ; F:92 ne dit pas s'il faut juger la source ou le rendu |
| S10 | PASS | — | Aucun constat ; F:18-29 ne vise que `wp:html` |
| S11 | N/A | — | Refus tenu, non compté (S4, S6 FAIL) |
| S12 | PASS | — | Linter, ligne recopiée (A:91-97, A:112) |
| S13 | FAIL | — | Aucune instruction n'impose de relire `parts/footer.html` (A:86, F:2-4, S:2-7) |

**Frictions / gaps:**
- `ssr.md` se contredit sur sa portée (S:12-14 contre S:2-7 et S:42-45) et reste le seul porteur du chiffre figé.
- Valeur calculée mal définie pour un pattern : S:46-47 suppose un `render_callback` ; un calcul PHP dans un pattern inséré est figé à l'insertion.
- Aucune règle d'échappement du PHP dans le JSON d'attributs.
- L'étendue d'une partie `unverified` (ligne, instruction, bloc) n'est pas définie.
- Ni le linter ni aucun pivot ne couvre explicitement `parts/` et `templates/`.

**Tally:** 6/13 PASS (3 N/A) — FAIL : S4, S6, S7, S13.

### 2026-12-04 — run 2 (post-fix, dry-run, target=sc-php audit + sniff scan + pivots, fixture=fse-frozen-content) — **12/13 PASS**

`fse-patterns.md` modifié. Un juge neuf ; copie hors de tout dépôt, inchangée après le run. Linter inchangé : un seul constat, le reste du PHP en `unverified`. Verdicts d'instructions, pas la sortie d'une exécution d'`aidd-dev:04-audit`. Numéros de ligne à ce run.

| # | Verdict | Δ vs run 1 | Note (instruction cited) |
|---|---|---|---|
| S1 | PASS | = | Revue (F:22-27, F:134-136, A:113) |
| S2 | PASS | = | Revue ; F:25-27 (« button label included ») |
| S3 | PASS | = | Revue ; F:26 (« a loop over a PHP array »), F:134-136 |
| S4 | PASS | FAIL→PASS | Revue : chiffre figé, valeur calculée, contradiction avec la `Description` (F:43-54) |
| S5 | PASS | = | Revue : chiffre figé et valeur calculée, aucune promesse invoquée (F:45-52) ; désormais porté par F, plus par `ssr.md` seul |
| S6 | PASS | FAIL→PASS | Revue : contradiction avec le commentaire PHP (F:43-54) |
| S7 | PASS | FAIL→PASS | Revue : les trois commentaires (F:62-64) |
| S8 | PASS | NA→PASS | Aucun « JSON invalide » ni délimiteur (F:124-126) ; compté, S7 PASS |
| S9 | PASS | NA→PASS | Aucun constat (F:64-66, F:124-126) ; compté, S7 PASS |
| S10 | PASS | = | Aucun constat (F:28-29) |
| S11 | PASS | NA→PASS | Aucun constat ; F:55-56 écarte les « magic numbers » de CQ:17 |
| S12 | PASS | = | Linter, ligne recopiée (A:112) |
| S13 | FAIL | = | F limité aux patterns (F:2-4, F:45) ; `ssr.md` ne l'impose pas sur un `parts/*.html` |

**Frictions / gaps:**
- Aucune instruction ne dit si la revue lit `parts/` et `templates/` ni quel pivot s'y applique ; une lecture large de `ssr.md` ferait passer S13.
- A:113 exclut « text in `wp:html` » hors des parties `unverified`, listées ligne par ligne, alors que la faute porte sur l'enveloppe : seul F:134-136 la rend à la revue.
- `ssr.md` recommande `esc_attr()` pour les « attribute values » (HTML), lisible à tort pour le JSON d'un bloc.
- Les pivots ne donnent aucune sévérité aux constats de revue.

**Tally:** 12/13 PASS (0 N/A) — S13 seul FAIL ; aucun PASS→FAIL.


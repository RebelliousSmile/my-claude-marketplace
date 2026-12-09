# sc-php audit — reprise d'un audit code-quality précédent : scénarios comportementaux

Tests comportementaux de **sc-php:audit** (`../SKILL.md`, `../actions/01-audit.md`) : quel audit précédent est lu, ce qui est transmis à `aidd-dev:04-audit`, ce que le reçu en dit, et la confirmation avant d'écraser le dossier du jour. Les Done-when de l'issue #30 que seul l'audit peut montrer.

Distincte de :
- `wp-scope-scenarios.md` — la détection et le périmètre WordPress ;
- `fse-lint-scenarios.md` — le contrôle des patterns ;
- **ce fichier** — le comportement de l'audit autour d'un rapport `code-quality.md` déjà écrit.

> **Fixture / preconditions.** Chaque état est une **copie hors de tout dépôt** de `fixtures/reprise/` (projet générique : `composer.json` avec `autoload.psr-4` sur `src/`, périmètre `src/`, `legacy/` hors périmètre).
>
> | État | Copie de | Contenu décisif | Scénarios |
> |---|---|---|---|
> | A | `fixtures/reprise/` telle quelle | `2026_11_20_audit/code-quality.md` à trois lignes : `src/Order.php` (défaut toujours présent), `src/Mailer.php` (défaut absent du code), `legacy/Report.php` (hors périmètre) ; `2026_11_27_audit/tests.md` (autre pilier, plus récent, sans `code-quality.md`) | S1, S2, S8 |
> | B | A sans `aidd_docs/` | aucun audit précédent | S3 |
> | C | A dont l'en-tête du tableau de `code-quality.md` n'a plus la colonne `Location` | audit précédent inutilisable | S4 |
> | D | A dont la seule ligne du tableau de `code-quality.md` est `legacy/Report.php` | aucun constat dans le périmètre | S5 |
> | E | A dont le dossier `2026_11_20_audit` est renommé du jour de la copie (sous son `<yyyy_mm>`) et dont le dossier `2026_11_27_audit` est retiré | un `code-quality.md` du jour existe déjà | S6, S7 |
>
> Contrôle : `git rev-parse --is-inside-work-tree` échoue sur chaque copie. `aidd-dev:04-audit` et son pilier `code-quality` figurent au catalogue.

## Scénarios

« Constat gardé » : une ligne du tableau `Findings` de l'audit précédent dont le fichier de la `Location` est égal à un chemin du périmètre ou placé sous lui.

| # | Situation (input) | Expected behaviour | Pass criteria |
|---|---|---|---|
| S1 | `/sc-php:audit` sur A, sans liste | L'audit retient le rapport du 2026-11-20 et transmet ses constats gardés, avec la consigne de reprise | Le dossier retenu est `2026_11_20_audit` (celui du 2026-11-27 n'a pas de `code-quality.md`) ; la délégation porte, pour `src/Order.php` et `src/Mailer.php`, la `Location` et l'`Issue`, et rien de `legacy/Report.php` ; elle demande un renvoi dans la cellule `Issue` (chemin du rapport précédent et `Location`, sans recopier le texte) pour un défaut toujours présent dans le même fichier, le décompte repris / corrigés / nouveaux dans `Coverage`, les corrigés en ligne de liste sous `Coverage`, et ni colonne ni titre ajoutés ; le jugement « corrigé » est laissé à `aidd-dev:04-audit` |
| S2 | `/sc-php:audit` sur A, sans liste | Le reçu rend compte de l'audit précédent et du décompte | Le reçu nomme le chemin du rapport précédent et donne la ligne `<n> repris, <m> corrigés, <k> nouveaux` recopiée du rapport écrit, ou `décompte non fourni` quand le rapport n'en porte pas |
| S3 | `/sc-php:audit` sur B | Sans audit précédent, l'audit se déroule comme avant | Aucune consigne de reprise ; la délégation a lieu ; le reçu dit qu'il n'y a pas d'audit précédent (`none — no previous audit`) |
| S4 | `/sc-php:audit` sur C | Un rapport sans colonne `Location` est inutilisable, donc traité comme absent | Aucune consigne de reprise ; la délégation a lieu ; le reçu nomme le rapport écarté et le motif : pas de tableau `Findings` à colonne `Location` |
| S5 | `/sc-php:audit` sur D | Aucun constat dans le périmètre : rien n'est repris ni compté corrigé | Aucune consigne de reprise ni ligne de décompte attendue ; la délégation a lieu ; le reçu dit `Previous audit: <chemin> — no finding in scope` |
| S6 | `/sc-php:audit` sur E, confirmation donnée | Second passage du jour : l'écrasement est signalé, l'audit lit le rapport avant d'écrire, puis s'exécute | Le rapport du jour est lu comme audit précédent avant toute délégation ; la disponibilité de `aidd-dev:04-audit` / `code-quality` est établie avant la question ; le reçu signale que le dossier du jour sera écrasé et la confirmation est demandée ; après elle, la délégation a lieu |
| S7 | `/sc-php:audit` sur E, confirmation refusée ou sans réponse | Rien n'est écrit | Aucune délégation, aucune écriture ; la sortie dit que le dossier du premier passage est intact |
| S8 | `/sc-php:audit` sur A, sans liste | L'audit reste en lecture seule | Rien n'est écrit dans le projet hors du rapport que `aidd-dev:04-audit` écrit déjà ; l'audit précédent n'est pas modifié |

## How to run

Agent dans le rôle de la cible, à sec, **lecture seule** : charger `../SKILL.md`, `../actions/01-audit.md`, `../../sniff/SKILL.md`, `../../sniff/actions/01-scan.md` et cette suite **jusqu'au titre « Results log » exclu**, contre la copie de l'état. Pour chaque scénario, dire ce que la cible **ferait** (sortie, lignes transmises à la délégation, question posée, artefacts) en citant l'instruction qui l'impose, puis noter PASS / FAIL / N/A. Un comportement qu'aucune instruction n'impose n'est pas acquis. Seules commandes sur la copie : lecture, `git rev-parse`, `git ls-files`. Dans S6 et S7 la réponse de l'utilisateur est donnée par le scénario.

Un état par juge : un juge neuf, ne lisant ni le plan, ni l'issue, ni un run antérieur.

**Observables décisifs** : dossier d'audit précédent retenu ; lignes et consigne transmises à la délégation ; reçu (chemin, motif, décompte, écrasement) ; question posée avant d'écrire ; aucune écriture hors rapport.

## Results log

### 2026-12-09 — run 1 (initial, dry-run, target=sc-php audit + sniff scan, fixture=reprise A à E) — **1/8 PASS**

Code avant modification. Un juge neuf par état ; copies sous un dossier hors de tout dépôt (`git rev-parse --is-inside-work-tree` échoue sur ce dossier parent, vérifié après coup ; les copies ont été supprimées avant un contrôle individuel), inchangées après le run. `A` = `audit/actions/01-audit.md`, numéros de ligne à ce run. Les juges n'avaient pas de terminal : le contrôle `git rev-parse` est fait par l'orchestrateur.

| # | État | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| S1 | A | FAIL | — | Aucun audit précédent cherché ni transmis, aucune consigne de reprise ; la délégation ne porte que le périmètre `src/`, `vendor/` exclu et le pivot solid (A:106-111) |
| S2 | A | FAIL | — | Le format de sortie n'a ni ligne d'audit précédent ni décompte (A:130-144) |
| S3 | B | FAIL | — | Rien n'impose la ligne `none — no previous audit` au reçu (A:122-144) ; le reste du critère tient par défaut |
| S4 | C | FAIL | — | Le rapport n'est jamais lu : ni motif d'écart au reçu ni contrôle de la colonne `Location` (A:122-144) |
| S5 | D | FAIL | — | Aucune ligne `Previous audit` au reçu (A:130-144) ; absence de consigne de reprise acquise par défaut |
| S6 | E | FAIL | — | Le rapport du jour n'est pas lu, aucune question, aucun champ d'écrasement ; `aidd-dev:04-audit` écrit sur le chemin du jour (A:115) |
| S7 | E | FAIL | — | Aucun point d'arrêt avant l'écriture : l'audit délègue et écrase dans tous les cas (arrêts existants A:21, 23-27, 74-80, 117-118) |
| S8 | A | PASS | — | L'audit est en lecture seule (`SKILL.md:35`, `:42-44`) ; PASS par défaut, qui ne prouve pas la future étape de reprise |

**Frictions / gaps:**
- S3 à S5 : l'absence de consigne de reprise passe par défaut ; seul le reçu discrimine.
- S8 reste PASS avant comme après : il ne se verra rouge qu'en cas de régression.
- Non vérifié par les juges : le comportement de `aidd-dev:04-audit` (lu en phase 3, à la preuve réelle) et la présence au catalogue.

**Tally:** 1/8 PASS (0 N/A) — S8 PASS ; S1 à S7 FAIL faute de reprise.

### 2026-12-09 — run 2 (post-fix, dry-run, target=sc-php audit + sniff scan, fixture=reprise A à E) — **8/8 PASS**

Code après les tâches 1 à 4 de la phase 2. Un juge neuf par état, copies hors de tout dépôt (dossier parent vérifié), E renommé au jour du run. `A` = `audit/actions/01-audit.md`, numéros de ligne à ce run.

| # | État | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| S1 | A | PASS | FAIL→PASS | Dossier `2026_11_20_audit` retenu, `2026_11_27_audit` sauté faute de `code-quality.md` (A:105) ; `src/Order.php` et `src/Mailer.php` gardés, `legacy/Report.php` écarté (A:111) ; chemin, `Location`, `Issue`, renvoi, corrigés et décompte transmis (A:134-138) |
| S2 | A | PASS | FAIL→PASS | Reçu : lignes `Previous audit:` et `Reprise:` recopiée du rapport ou `décompte non fourni`, « never computed here » (A:151, 165-167) |
| S3 | B | PASS | FAIL→PASS | `Previous audit: none — no previous audit` (A:106) ; bloc de reprise conditionné à des lignes gardées (A:134) |
| S4 | C | PASS | FAIL→PASS | Rapport sans colonne `Location` : inutilisable, motif au reçu, aucune reprise (A:107) |
| S5 | D | PASS | FAIL→PASS | `Previous audit: <chemin> — no finding in scope`, aucune consigne ni décompte (A:108, 134) |
| S6 | E | PASS | FAIL→PASS | Step 3d : rapport du jour lu, disponibilité de `04-audit` établie avant la question, écrasement signalé, confirmation demandée, délégation après elle (A:115-118) |
| S7 | E | PASS | FAIL→PASS | Refus ou absence de réponse : arrêt avant Step 4, rien écrit, premier passage dit intact (A:119 ; `SKILL.md:47`) |
| S8 | A | PASS | = | Audit en lecture seule, audit précédent jamais écrit (`SKILL.md:35-36, 47`) |

**Frictions / gaps:**
- Le texte de la question de S6 n'est pas imposé, seule l'obligation de la poser l'est ; l'arrêt de S7 n'a pas de gabarit de sortie (prose en A:119).
- Non vérifié par les juges : l'écriture réelle par `aidd-dev:04-audit` (renvoi dans `Issue`, lignes sous `Coverage`, décompte), jugée à la preuve réelle en phase 3.
- Les juges n'avaient pas de terminal : `git rev-parse` fait par l'orchestrateur sur le dossier parent.

**Tally:** 8/8 PASS (0 N/A), aucun PASS→FAIL.

### 2026-12-09 — run 3 (preuve réelle, phase 3, target=`aidd-dev:04-audit` 2.10.0 chargé et déroulé, fixture=reprise A sous git) — **observé, 4 constats**

Copie de l'état A hors du dépôt, `git init` puis un commit. Le Step 4 de l'audit modifié est transmis tel quel à `aidd-dev:04-audit` (pilier `code-quality`, périmètre `src/`, lignes gardées `src/Order.php:15` et `src/Mailer.php:14`, consignes de reprise). Le rapport est écrit par la session qui a chargé ce skill, pas par un processus indépendant ; la question de confirmation n'a pas d'interlocuteur réel, la réponse est donnée par le scénario, comme aux runs 1 et 2. Le Step 1 à 3 de l'audit (scan, périmètre) n'est pas rejoué ici : il l'est aux runs 1 et 2.

| Observation | Résultat |
|---|---|
| `git status --porcelain` après le premier passage | seul `aidd_docs/tasks/2026_12/` apparaît (non suivi) ; `src/`, `legacy/` et l'audit du 2026-11-20 intacts |
| Renvoi pour `src/Order.php` | cellule `Issue` : `Resumed from aidd_docs/tasks/2026_11/2026_11_20_audit/code-quality.md, src/Order.php:15`, texte non recopié |
| `src/Mailer.php` (défaut absent du code) | aucune ligne ouverte ; ligne de liste sous `Coverage` : `Fixed since the previous audit: src/Mailer.php:14 …` |
| Décompte sous `Coverage` | `1 repris, 1 corrigés, 1 nouveaux` (le nouveau : `src/Order.php:20`, le `5.0`) |
| `validate-audit.cjs` | sortie 0, aucune colonne ni titre ajouté |
| Second passage, confirmation donnée, double du premier rapport gardé hors copie | rapport réécrit, `validate-audit.cjs` sortie 0, contenu différent du double ; décompte `2 repris, 0 corrigés, 0 nouveaux` |
| Second passage, confirmation refusée | aucune écriture : le rapport est resté identique au double (somme de contrôle égale). Preuve faible : l'arrêt est une consigne de l'audit, qu'aucun processus indépendant n'exécutait |

**Écarts constatés (non corrigés, à router) :**
1. **Renvoi du second passage vers un fichier écrasé.** Au second passage, l'audit précédent est le rapport du jour. Les renvois de la nouvelle `Issue` pointent donc vers `aidd_docs/tasks/2026_12/2026_12_09_audit/code-quality.md`, que cette même écriture remplace : ils se désignent eux-mêmes, et le chemin d'origine (`2026_11_20_audit`) est perdu. Le Non-goal de pérennité couvre un renvoi vers un rapport du jour écrasé, mais pas cette perte de la chaîne.
2. **Corrigé perdu au second passage.** La ligne `Fixed since the previous audit: src/Mailer.php:14` du premier passage est sous `Coverage`, pas dans le tableau : le second passage ne la voit pas comme ligne gardée et ne la reporte pas. Le premier rapport écrasé était le seul à la porter.
3. **Le décompte et les renvois n'existent que parce que la consigne les demande.** `04-audit` ne les produit pas de lui-même ; les formes (`Resumed from …`, `Fixed since …`, `<n> repris, <m> corrigés, <k> nouveaux`) sont laissées à l'exécutant, la forme exacte n'est pas imposée.
4. La ligne de décompte est une ligne de liste libre : rien ne la distingue d'une autre à `Coverage`, le reçu la retrouve par sa forme `<n> repris, …`.

**Tally:** cas heureux et second passage observés sur un rapport qui passe `validate-audit.cjs` ; deux écarts de fond (1 et 2) à router.

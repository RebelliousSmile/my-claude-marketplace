# Challenge: plan sc-php:audit — reprise d'un audit code-quality précédent (#30)

## Round 1

Aim: un passage de `/sc-php:audit` reprend par renvoi les constats ouverts d'un audit `code-quality` précédent, écarte les corrigés, donne le décompte au reçu, et ne demande une confirmation qu'avant d'écraser le dossier du jour.

### Deal breakers

- Phase 2 task 3.1 ne dit pas où vit le renvoi ni où sont consignés les corrigés ; un modèle qui ajoute une colonne ou un titre fait échouer `validate-audit.cjs`, evidence : `Renvoi` ajouté au tableau → `table header differs from the template`, exit 1 ; titre `### Reprise` sous `Coverage` → `heading "Reprise" is not in the template under "Coverage"`, exit 1 ; une ligne `- **Reprise**: …` sous `Coverage` → exit 0 (essais sur trois copies du scratchpad) → l'instruction de `phase-2.md` task 3.1 impose le renvoi dans la cellule `Issue` (chemin du rapport précédent et `Location`, sans le texte), et les corrigés ainsi que le décompte en lignes de liste sous `Coverage`.
- Phase 2 task 3.1 transmet les constats « avec leur `Location` » seulement ; `aidd-dev:04-audit` ne peut pas juger « le même défaut est toujours dans le même fichier » sans le texte du défaut, evidence : `phase-2.md` task 3.1, et `04-audit/actions/01-code-quality.md:16-21` ne prévoit aucune entrée « constats connus » → transmettre pour chaque ligne gardée `Location` et `Issue`, chemin du rapport précédent en tête.
- Phase 2 task 1.2 écrit `Previous audit: none` quand aucun dossier n'existe, alors que le Done-when 2 exige la raison au reçu, evidence : `phase-2.md` task 1.2 face à task 3.2 qui porte `none — <motif>` → `none — no previous audit` (motif nommé) dans les deux cas.

### To decide

- Done-when 3 (aucun constat précédent dans le périmètre) : le plan ne dit pas si l'audit demande alors un décompte ; sans consigne le reçu afficherait « décompte non fourni », ce qui contredit « aucun constat repris ni compté », evidence `phase-2.md` task 1.3 et task 3.2 → quel reçu : ligne `Previous audit: <chemin> — no finding in scope`, aucune instruction de reprise, aucune ligne de décompte (recommandé : un décompte à zéro n'apporte rien et « non fourni » dirait à tort qu'il manque) ?

### Suggestions

- `pnpm test` n'exerce pas `01-audit.md` : aucune des gardes de la chaîne (`package.json` scripts.test) ne lit le texte de l'action pour un token de Step 3c, et `coverage.mjs` sort 0 sans la suite → ajouter à `sc-php-fse-behave.mjs` (carte `required`) les jetons de `skills/audit/actions/01-audit.md` : `Previous audit`, `Location`, `décompte non fourni`, `no finding in scope`, à ajouter en phase 2 et à relancer en phase 3.
- `phase-3.md` Test Scope dit « après avoir corrigé le défaut de `src/Mailer.php` » alors que la fixture de `phase-1.md` task 1.2 le livre déjà corrigé → retirer la clause en phase 3.
- Le fichier d'une `Location` se lit avec ses accents graves et peut porter une plage (`file:12-20`) → task 1.3 : retirer les accents graves, couper au premier `:`.
- Le second passage demande la confirmation avant que Step 4 ait vérifié que `aidd-dev:04-audit` / `code-quality` existe ; sans lui, Step 4 s'arrête et l'utilisateur a confirmé un écrasement qui n'a pas lieu → résoudre la disponibilité du skill avant de demander.

### Holds

- Un dossier plus récent sans `code-quality.md` (audit d'un autre pilier) est ignoré : la fixture `2026_11_27_audit/tests.md` le couvre et le plan retient `2026_11_20`.
- Le décompte écrit comme ligne de liste sous `Coverage` passe `validate-audit.cjs` (essai A, exit 0), comme le plan l'affirmait en Impact.
- La lecture de l'audit précédent précède la délégation : l'écrasement n'a lieu qu'au Step 4 (`01-audit.md:101-118`), donc le premier passage du jour est lu avant d'être réécrit.
- Un projet générique à `composer.json` est détecté (`01-scan.md:21`) et ses racines viennent de `autoload.psr-4` (`01-audit.md:69`) : la fixture `reprise` a un périmètre `src/` hors `legacy/`.
- Aucune suite n'a besoin d'être enregistrée : `coverage.mjs` compte `evals/*-scenarios.md` et sort 0.
- L'absence de script tient : le filtre de périmètre compare un chemin à des chemins de Step 3, sans glob.

## Round 2

Aim: le plan corrigé au tour 1 tient face aux cinq Done-when de #30, sans défaut introduit par les corrections.

### Deal breakers

### To decide

### Suggestions

- `plan.md` Impact « Handled in » ne cite pas la phase 2 pour la régression ni pour `audit/SKILL.md`, alors que `phase-2.md` task 3.3 et task 4 les traitent, evidence : `phase-2.md` tasks 3.3 et 4 face aux colonnes `Handled in` (« 1, 3 » et « 3 ») → « 1, 2, 3 » et « 2, 3 » (appliqué).
- `phase-3.md` Test Scope : « après avoir sorti le premier rapport de la copie » se lit comme « retiré », ce qui supprimerait le second passage → « après avoir gardé hors de la copie un double du premier rapport » (appliqué).
- Le périmètre WordPress compte des entrées fichier (`wp-content/plugins/<file>.php`, `01-audit.md:67`, lu) : « sous un chemin de Step 3 » ne couvre pas un fichier égal au chemin → « égal à un chemin de Step 3 ou placé sous lui » (appliqué dans `plan.md` et `phase-2.md`).

### Holds

- « sans liste » dans la suite `reprise` suit la convention des suites existantes (`wp-scope-scenarios.md:33`, `fse-lint-scenarios.md:25`, lus).
- Les gardes de jetons ajoutent un fichier à la carte `required` de `sc-php-fse-behave.mjs` sans autre registre à tenir à jour (`tools/eval/sc-php-fse-behave.mjs:13-35`, lu) ; `01-audit.md` n'est cité par aucune autre garde (`grep 01-audit tools/eval/*.mjs`, aucune sortie).
- Les cinq Done-when ont chacun un scénario (S1/S2, S3/S4, S5, S6, S7) et une tâche de phase 2 ; S8 couvre la contrainte de lecture seule.
- Le pas 3c reste après 3b : les arrêts sans délégation de Step 3 ont lieu avant toute question.

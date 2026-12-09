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

## Round 3

Aim: la branche livrée tient face aux cinq Done-when de #30 : reprise par renvoi, corrigés écartés, décompte au reçu, raison d'absence, périmètre, confirmation avant écrasement.

### Deal breakers

- None

### To decide

- Un audit précédent qui est lui-même un rapport de reprise ne donne plus à `aidd-dev:04-audit` le texte du défaut : ses lignes repris portent en `Issue` un renvoi (`Resumed from <chemin>, <Location>`, texte non recopié, contrainte dure de #30), et Step 4 ne transmet que `Location` et `Issue` de chaque ligne gardée ; au troisième audit de la série (cas courant d'un suivi) ou au second passage du jour, « le même défaut est toujours dans le même fichier » ne se juge plus que par la `Location`, donc un défaut nouveau placé à la même ligne se compte repris et un défaut déplacé se compte corrigé, evidence `plugins/sc-php/skills/audit/actions/01-audit.md:134-138` (lit « `Location` and `Issue` »), et `reprise-scenarios.md` run 3, écart 1 (les `Issue` du second passage sont des renvois qui se désignent eux-mêmes), lus → faut-il demander à `aidd-dev:04-audit` de suivre le renvoi de la ligne gardée vers le rapport cité pour lire le texte, en lecture seule, et de juger sur ce texte (recommandé : sans lui le décompte du suivi récurrent n'est pas fondé ; coût : une phrase au Step 4, et le renvoi vers un rapport déplacé ou écrasé retombe sur la `Location` seule, ce que le Non-goal de pérennité accepte) ?

### Suggestions

- Une ligne précédente dont la `Location` ne se coupe pas proprement (chemin absolu ou de lecteur `C:\…`, plusieurs `file:line` dans une cellule) est écartée sans trace, et le reçu dit alors `no finding in scope` alors que le rapport en contenait, evidence `01-audit.md:111` (« cut at the first `:` », lu) → ajouter au reçu le nombre de lignes du rapport précédent écartées par le filtre (`<k> of <N> rows out of scope`), pour que l'écart se voie.
- Le décompte n'a pas de forme imposée, le reçu le retrouve « par sa forme » (`reprise-scenarios.md` run 3, écart 4, lu) → nommer dans l'instruction de Step 4 le libellé exact de la ligne de liste (`- **Reprise**: <n> repris, <m> corrigés, <k> nouveaux`), pour que le reçu la reconnaisse sans dépendre de l'exécutant.

### Holds

- Les arrêts de Step 3 (scan sans projet PHP, `--scope` sans bloc, périmètre WordPress vide) précèdent 3c et 3d : aucune question de confirmation n'est posée avant eux, `01-audit.md:21-27, 74-80` face à `:101-119`, lus.
- Step 3d vérifie `aidd-dev:04-audit` avant de demander : l'utilisateur ne confirme pas un écrasement qui n'a pas lieu, `01-audit.md:117`, lu.
- La question n'est posée que si `code-quality.md` du jour existe : le dossier du jour qui ne porte qu'un autre pilier n'est pas écrasé et ne déclenche rien, `01-audit.md:114`, lu.
- Refus ou absence de réponse : arrêt avant Step 4, donc aucune écriture ; la délégation est la seule étape qui écrit, `grep` des écritures dans `01-audit.md` et `SKILL.md` : seule la règle « Never write or modify a previous audit » les nomme, lu.
- Aucun appelant ne lance l'audit sans interlocuteur : `setup`, `sniff` et `bruno` ne font que le nommer, `grep "sc-php:audit"` sur ces trois fichiers, aucune invocation en chaîne.
- La garde `sc-php-fse-behave.mjs` rougit quand un jeton de 01-audit disparaît (jeton `no finding in scope` altéré → sortie 1, restauré → sortie 0, essai de la phase 2) : la reprise ne se perd pas en silence au prochain remaniement du fichier.
- Un audit d'un autre pilier plus récent est sauté, et le décompte écrit comme ligne de liste passe `validate-audit.cjs` (round 1, essais A, sortie 0 ; run 3 de la preuve réelle, sortie 0).

# Challenge: plan #34, forge reprend au tour k depuis le disque

## Round 1

Aim: `forge #N` lancé dans une session neuve reprend au bon tour depuis le disque, avec le plafond total de 3 corrections, le test « ne converge pas » sur les constats déjà portés et un rapport identique à celui d'un run d'une traite.

### Deal breakers

- Le rapport d'une reprise perd les `Notes`, les To decide réglés par une recommandation et les To decide ouverts des tours d'une autre session : le registre de la phase 1 n'avait pas ces colonnes, alors que `Rounds`, `Notes` et `Open To decide` en dépendent, evidence `plugins/overcode/skills/alias/actions/10-forge.md:48-52` (champs `Rounds`, `Notes`, `Open To decide`) contre la tâche 1.1 de `phase-1.md` → ajouter les colonnes « To decide réglés » et « Notes » et reconstituer ces trois champs depuis toutes les lignes.
- La tâche de documentation modifiait `plugins/overcode/README.md` et `README.md`, qui ne décrivent pas `forge` : evidence `plugins/overcode/README.md:56` (`forge` n'y figure que dans une liste de noms, détail renvoyé à `docs/aliases.md`) et `rg "forge" README.md` ne renvoie que la ligne 49, sans rapport avec la commande → retirer ces deux fichiers de la phase 3.
- Une interruption après `review.md` ou `challenge.md` et avant l'écriture de la ligne de registre laissait un `review.md` sans `forge.md` (tour 1) ou un tour sans ligne (tour ≥ 2) : la reprise s'arrêtait sur un motif faux ou ne savait pas quel tour reprendre, evidence `10-forge.md:18-37` (étapes 2 à 5 sans écriture sur disque entre elles) → écrire la ligne du tour, état `open`, à son ouverture.
- Une écriture partielle de l'appel `01-plan` (`phase-<n>.md` sans sa ligne, ou une partie des phases demandées) n'était pas détectée par une comparaison de nombres de lignes, evidence `10-forge.md:38` (l'appel écrit des fichiers puis des lignes, sans transaction) → au tour `routed`, retirer ce qui dépasse `phases avant`, refaire l'appel avec les constats du registre.

### To decide

- None

### Suggestions

- L'enregistrement qui précède l'appel `01-plan` couvre `plan.md` et les phases, pas `forge.md` : un appel qui modifierait le registre ne serait pas vu, evidence `10-forge.md:38` → inclure `forge.md` dans l'enregistrement et la comparaison.
- Un `Format: 1` dans le registre évite qu'une autre version de `forge` l'interprète à tort → arrêt avant écriture sur un autre format.

### Holds

- `02-implement` ne refait pas les phases `done` : `state.cjs:19` lit `phase-<n>.md` depuis les lignes de `plan.md`, `state.cjs:38-40` ne propose que les phases `pending` aux dépendances `done`.
- Un `forge.md` dans le dossier du plan ne gêne ni `02-implement` (`contract.json` : les règles visent `plan.md`, `phase-*.md`, `run.md`) ni `validate-plan.cjs` (passé en sortie 0 avec le fichier voisin, essai sur une copie).
- La garde `tools/eval/aidd-delegation.mjs:196` porte sur des jetons de `10-forge.md` : l'ajout du jeton `forge.md` est vérifiable ; aucune garde de `tools/eval` ne dépend de `assets/` ni de `02-endtask.md` (`rg "forge|review.md"` dans `tools/eval` : seule la ligne 196).
- Les versions : `6.9.2` aux trois manifestes (`plugin.json:4`, `.codex-plugin/plugin.json:3`, `marketplace.json`), mineur pour un ajout rétro-compatible (`CONTRIBUTING.md:82`).

## Round 2

Aim: `forge #N` lancé dans une session neuve reprend au bon tour depuis le disque, avec le plafond total de 3 corrections, le test « ne converge pas » sur les constats déjà portés et un rapport identique à celui d'un run d'une traite.

### Deal breakers

- None

### To decide

- None

### Suggestions

- Le test « ne converge pas » lisait « toutes les lignes du registre » : une ligne `routed` du même tour, relue à la reprise, pouvait servir de référence à ses propres constats, evidence `10-forge.md:29` (le test vise « a finding an earlier correction carried ») → comparer aux seuls tours `corrected`. Appliqué.
- `Branch` était dans le modèle du registre sans qu'aucune tâche le lise, evidence `10-forge.md:19` (la branche est résolue à l'étape 3 de chaque tour : celle que `02-implement` nomme, sinon la courante) → retiré du modèle. Appliqué.

### Holds

- Interruption après chacune des étapes 2, 3, 4, 5 et pendant 6 : la ligne `open` ou `routed` du tour existe dans chaque cas, la reprise reprend à l'étape 2 ou refait l'appel `01-plan` sans recompter.
- Plafond : le compte est le nombre de tours `corrected`, un tour `routed` refait n'est compté qu'une fois ; une 4e correction exigée donne `correction cap` avant tout appel `01-plan` (`10-forge.md:38`, « fewer than 3 corrections »).
- Les scénarios de reprise décrivent leur état synthétique dans la colonne Situation, comme S21 à S28 (`forge-loop-scenarios.md`), et restent en lecture seule sur le dépôt.
- Aucun champ du rapport n'est ajouté ni retiré (`10-forge.md:44-52`) ; `Receipts` des sessions précédentes vient du registre.

## Round 3

Aim: `forge #N` lancé dans une session neuve reprend au bon tour depuis le disque (bon compte, constats portés), s'arrête sur `correction cap` ou sur un état ambigu avant d'écrire, ne refait pas les phases `done`, refait revue et challenge avant `clean`, et rapporte comme un run d'une traite.

### Deal breakers

- Le tour suivant une correction n'a pas de ligne dans le registre : seule l'étape 1 ajoute une ligne (`10-forge.md:30`), alors que l'étape 6 finit par « Go back to step 2 » (`10-forge.md:53`) ; dans la même session, l'enregistrement des To decide et des Notes (`:51`), la fermeture sur arrêt (`:54`) et `Open To decide` du dernier tour (`:69`) n'ont aucune ligne à viser, et un arrêt `clean` ou `correction cap` au tour 2 n'écrit pas `Stop` pour ce tour (critères 1 et 3), evidence `10-forge.md:30` contre `:53` → ouvrir la ligne `open` du tour suivant avant de revenir à l'étape 2.
- Une correction qui s'arrête sur `plan check` laisse ses phases écrites et non approuvées, puis la relance les implémente sans les compter : la ligne passe à `closed` (`10-forge.md:54`), le compte ne retient que les tours `corrected` (`:30`), le test « ne converge pas » ne lit que les tours `corrected` (`:42`) et la table de reprise envoie un dernier tour `closed` à « last plus 1 » (`:26`) puis à l'étape 2, qui implémente les phases `pending` ; aucune ligne ne revérifie le ✗ qui a causé l'arrêt ni ne compte cette correction, evidence `10-forge.md:26,:30,:42,:53-54` ; la garde de `plan check` (S21, S24, S26, S28 : « no `02-implement` while the change stands ») ne vaut donc que dans la session qui l'a vue, et le plafond de 3 corrections (critère 2) se contourne en relançant après chaque `plan check` → à la reprise d'un dernier tour `closed` dont `Stop` est `plan check`, s'arrêter sur le même motif tant que le ✗ subsiste, et compter la correction dont les phases restent dans le plan.

### To decide

- `Open To decide` se lit « son dernier tour » (`10-forge.md:69`) : une question sans recommandation posée au tour 1, que la revue du tour 2 ne soulève pas de nouveau (la correction a changé le diff), disparaît du compte et la sortie propose `endtask`, alors que le texte d'origine la rapportait telle quelle (`10-forge.md:47`, « Question for the user, in the report ») et que `Rounds` la liste au tour 1 ; le run d'une traite et la reprise ne disent pas la même chose du même état, evidence `10-forge.md:47,:69` → garder les questions ouvertes de tous les tours, ou seulement celles du dernier tour (recommandé : toutes les questions sans réponse de l'utilisateur, une question reposée comptant une fois, car aucun tour ne les a fermées) ?

### Suggestions

- La retraite d'un tour `routed` supprime des fichiers `phase-<n>.md` au-delà de `Phases before` sans consentement (`10-forge.md:28`), là où l'étape 6 attend le consentement quand l'appel a posé une question (`:53`) ; un utilisateur qui écrit `phase-5.md` à la main entre deux sessions les perd, sans trace Git → lister la suppression et attendre le consentement comme l'étape 6, ou déplacer au lieu de supprimer.
- La garde `tools/eval/aidd-delegation.mjs:196` reçoit le jeton `forge.md`, que la ligne 10 de `10-forge.md` suffit à satisfaire (`grep -c forge.md` : 7 occurrences, dont la ligne 10 ; la garde teste `text.includes`, `aidd-delegation.mjs:204`), sans exiger le tableau de reprise (non exécuté sur une version amputée) → ajouter un jeton propre à la reprise, par exemple `registry missing`.
- « `challenge.md` est absent » (`10-forge.md:25`) ne se produit jamais après `ground`, qui écrit ce fichier avant `forge` (ce plan en porte deux tours) : le critère 4 de l'issue ne protège que les plans venus d'ailleurs → ne l'écrire que pour `review.md`, ou compter les tours de `challenge.md` contre le registre.

### Holds

- Critère 1, reprise au bon tour : dernier tour `corrected` ou `closed` → dernier + 1 (`10-forge.md:26`), `open` → étape 2 (`:27`), `routed` → appel refait sans recompter (`:28`) ; `Phases before` se lit dans le tableau `| # |` de `plan.md`, dont la colonne est numérique (relu dans `plan.md`).
- Critère 2 : après 3 tours `corrected`, un tour qui route une correction ne passe pas l'étape 6 (« fewer than 3 corrections », `:53`) et l'étape 7 le compte dans `forge.md` (`:54`) ; une reprise sur ligne `routed` avec 3 tours `corrected` donne le même arrêt, et une relance après `correction cap` retombe sur lui sans boucle.
- Critère 4 : les trois motifs d'état ambigu (plan absent ou illisible, registre absent avec `review.md`, format inconnu ou tour `corrected` sans `review.md`) s'arrêtent avant toute écriture (`:19-25`), sans ligne à fermer (`:54`, dernière phrase).
- Critère 5 : un tour `open` reprend à l'étape 2 ; `02-implement` ne propose que les phases `pending` (`state.cjs:19,:38-40`, déjà lu au tour 1).
- Critère 6 : un dernier tour `closed` sur `clean` ouvre un tour qui passe par les étapes 3 et 4 avant tout `clean` (`:26`, `:32-33`, `:54`) ; S39 le décrit.
- `forge.md` n'est ni lu ni écrit par `01-plan` : l'enregistrement et la comparaison l'incluent (`:53`), les reçus de l'appel arrivent après la dernière comparaison (`:30`).
- `pnpm test` : sortie 0, `selftest — 7/7 garde(s) OK` ; le jeton `forge.md` est lu dans `10-forge.md` (`tools/eval/aidd-delegation.mjs:196`).

## Round 4

Aim: après la correction du tour 1 (phase 4), `forge #N` lancé dans une session neuve reprend au bon tour depuis le disque (bon compte, constats portés), s'arrête sur `correction cap` ou sur un état ambigu avant d'écrire, ne refait pas les phases `done`, refait revue et challenge avant `clean`, et rapporte comme un run d'une traite.

### Deal breakers

- None

### To decide

- None

### Suggestions

- `Stop` n'est jamais effacé quand la reprise réussit (`10-forge.md:28`, `:54` ; `assets/forge-ledger.md`, « empty until the first stop ») : un tour `routed` interrompu avant le retour de `01-plan`, après un tour antérieur arrêté sur `plan check` puis repris et `corrected`, lit un `Stop` périmé (`plan check`, ✗ ancien) et demande à l'utilisateur d'accepter un ✗ qui n'existe plus ; un refus arrête sur un ✗ périmé. Hors des critères 1 à 6 (compte, constats portés et plafond restent justes), dans le périmètre, à rattacher à une correction, sinon Note → effacer `Stop` quand une ligne `routed` passe à `corrected`, ou ne le lire que s'il date du tour concerné.
- Les deux corrections du run 10 (`forge-loop-scenarios.md`, journal) sont rejugées par lecture du texte corrigé, sans nouveau passage du juge : S1-S49 est vérifié sur le contrat du tour 1 puis relu, jamais rejoué sur le contrat de la phase 4 en un seul passage ; l'écart est documentaire → rejouer S35, S42 et S49 sur le texte final à la prochaine passe de `forge-loop-scenarios.md`, sinon le laisser tel quel.

### Holds

- Critère 1, reprise au bon tour : dernier tour `corrected` ou `closed` → dernier + 1 (`10-forge.md:26`), `open` → étape 2 (`:27`), `routed` → vérification, accord, consentement puis étape 6 refaite sans recompter (`:28`) ; le tour suivant une correction a sa ligne `open` avant le retour à l'étape 2 (`:53`) ; `forge.md` du dossier du plan porte `| 2 | 1 | 4 | … | open |` (`Corrections before` = 1 `corrected`, `Phases before` = 4).
- Critère 2 : un tour qui route une correction après 3 tours `corrected` reste `open` (« fewer than 3 corrections », `:51`, `:53`) et l'étape 7 le ferme sur `correction cap` (`:54`) ; une relance retombe sur le même arrêt, sans boucle.
- Critère 3 : le rapport relit tous les tours de `forge.md` pour `Plan`, `Rounds`, `Notes`, `Receipts`, `Open To decide`, et les fichiers pour `Review` et `Challenge` (`:69`).
- Critère 4 : plan absent ou illisible (`:18`), registre absent avec `review.md` (`:24`), format inconnu ou tour `corrected` sans `review.md` ou `challenge.md` (`:25`) s'arrêtent avant toute écriture, sans ligne à fermer (`:54`, dernière phrase).
- Critère 5 : un tour `open` reprend à l'étape 2 ; `02-implement` ne reconstruit pas une phase `done` (`:31`).
- Critère 6 : un dernier tour `closed` sur `clean` ouvre un tour qui passe par les étapes 3 et 4 avant tout `clean` (`:26`, `:32-33`, `:54`).
- Garde : `pnpm test` sorti à 0 (`selftest — 7/7 garde(s) OK`) ; le jeton `registry missing` est lu dans `10-forge.md:24` (`tools/eval/aidd-delegation.mjs:196`) ; `git status` : 9 fichiers modifiés et 2 chemins non suivis (dossier du plan, `assets/forge-ledger.md`), rien de committé.

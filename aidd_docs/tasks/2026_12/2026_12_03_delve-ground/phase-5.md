---
status: in-progress
---

# Instruction: essai réel sur 2 ou 3 issues

## Architecture projection

```txt
.
└── aidd_docs/
    └── tasks/
        └── <yyyy_mm>/
            └── <yyyy_mm_dd>_<N>-<slug>/   (un dossier par issue essayée)
                ├── plan.md ✅
                └── challenge.md ✅
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| -------- | ------ | ------------------ | ----- |
| Setup | L'utilisateur installe `aidd-pm`, réinstalle overcode et choisit 2 ou 3 issues : une petite, une moyenne, une grosse comparable au plan #11 | catalogue avec `aidd-pm:04-spec` et overcode 6.4.0 ; issues nommées | cli |
| Happy path | Pour chaque issue, `delve #N` jusqu'à `status: clean`, puis `ground #N` | issue prête à planifier ; plan arrêté en 1 à 3 tours avec au moins un deal-breaker réel prouvé : l'hypothèse tient | cli |
| Edge case | `ground` atteint 5 tours sur une issue que `delve` a rendue propre | pause et rapport ; hypothèse réfutée | cli |
| Edge case | `ground` s'arrête en 4 tours, ou sans aucun deal-breaker prouvé | non concluant, noté à part : le challenge n'a peut-être rien vérifié | cli |
| Edge case | `ground` remonte un deal-breaker contre l'issue elle-même | arrêt et renvoi vers `delve` ; compté comme un défaut de `delve`, pas de `ground` | cli |
| Teardown | Garder ou fermer les issues et les plans d'essai selon leur valeur | décision de l'utilisateur | cli |

## Tasks to do

### `1)` Choix des issues

> Les tailles doivent mettre l'hypothèse à l'épreuve.

1. Proposer 2 ou 3 issues candidates (ouvertes ou sujets mûrs) avec leur taille estimée en phases ; l'utilisateur choisit. La grosse est comparable au plan #11.

### `2)` Essai

> Mesurer la convergence issue par issue.

1. `delve` : tours, TBD posés et restants, brainstorm déclenché ou non.
2. `ground` : par tour, deal-breakers avec leur preuve, suggestions, To decide ; raison de l'arrêt.
3. #28, moyenne (pivot `fse-patterns`), `delve` : brainstorm non déclenché ; 1er brouillon : 3 TBD ; 1er rapport : 5 zones ouvertes, 0 contradiction.
4. Défaut de `delve` relevé au tour 1 de #28 : 8 questions en une passe, et rien n'empêchait de reposer une question déjà tranchée par le brief ou déjà portée par un TBD. Corrigé dans `09-delve.md` (étapes 3 et 5) : au plus trois questions par tour, TBD d'abord, dédoublonnage contre le brief, les réponses et les TBD. Le tour 1 de #28 continue sous la règle corrigée.
5. #28, `delve`, fin : 4 tours à l'étape 5 ; 3 TBD posés, 0 restant ; zones d'ombre : 5 au tour 1, puis 1 contradiction, 0 à la fin (`clean`). Au tour 4, l'utilisateur a délégué le choix (« choisis la meilleure réponse »), faute de contexte.
6. Défauts de `delve` relevés sur #28, non corrigés : (a) une zone d'ombre posée sans dire ce qui change selon la réponse a obtenu un « oui » qui a rendu faux un Done-when, puis une contradiction ; (b) `04-spec` a posé un TBD auquel son propre Done-when répondait déjà ; (c) l'ordre « TBD d'abord » fait attendre une contradiction derrière des TBD moins graves (corrigé dans `09-delve.md`, étape 5, avec l'accord de l'utilisateur après les trois essais : contradictions, puis TBD, puis les autres zones ouvertes ; aucun tour d'essai n'a suivi cette règle).
7. #28, `ground`, tour 1 : 0 deal-breaker ; 3 suggestions appliquées (catégorie de la fixture enregistrée par un `functions.php`, puisque `fse-patterns.md:76-77` signale une catégorie non enregistrée ; un scénario positif déjà vert sur le pivot actuel est consigné, pas bloquant ; `wp_json_encode()` reconnu comme échappement JSON à côté de la convention `serialize_block_attributes()`) ; 0 To decide. Arrêt : premier tour sans deal-breaker. Plan : `aidd_docs/tasks/2026_12/2026_12_03_28-fse-patterns-contenu-fige/` (2 phases).
8. #28, `ground`, avant le tour 1 : le contrôle indépendant de `01-plan` (plan-checks) a relevé 4 défauts prouvés, corrigés avant le challenge et donc hors décompte : citation `01-audit.md:99-100` au lieu de `:50-51` ; suite nommée `.suite.md` alors que `behave/actions/01-scaffold.md:46` écrit `<name>-scenarios.md` ; catégories de la fixture non enregistrées ; prérequis `aidd-dev:04-audit` / `code-quality` non vérifié. Le challenge a été conduit par l'agent qui a écrit le plan.
9. #27, petite à moyenne (périmètre et détection de `sc-php:audit`), `delve` : brainstorm non déclenché ; 10 tours à l'étape 5 ; 3 TBD posés (2 au brouillon, 1 au tour 2 sur une réponse libre qui reformulait le but sans trancher), 0 restant. Zones ouvertes par rapport : 6 au 1er, puis 7, 5, 5, 4, 1, 1, 1, 1, 0 (`clean`) ; 2 contradictions (tours 4 et 6). À partir du tour 5, chaque tour n'a porté qu'une zone, née de la réponse précédente ou de sa reformulation. Issue réécrite en contrat (`gh issue edit 27`), brouillons supprimés.
10. Défauts de `delve` relevés sur #27, non corrigés : (a) les deux contradictions viennent de la reformulation de `04-spec` refine : la règle ajoutée n'est pas relue contre les contraintes existantes (« tiers » pris en deux sens ; liste « fournie » puis facultative), et une troisième, interne à une ligne, a été corrigée avant le scan ; (b) l'étape 5 n'a pas de plafond de tours : rien n'arrête une suite de zones isolées en cascade ; (c) l'étape 1 renvoie un « écart observé » à `09-defect`, mais ne dit pas si cela vaut pour un `#N` déjà ouvert et étiqueté `bug` : traité comme #28, sans `09-defect`. Écart d'exécution à signaler : à partir du tour 4, chaque question a dit ce qui change selon la réponse, c'est-à-dire la correction de 6(a) appliquée sans décision.
11. #27, `ground`, avant le tour 1 : le contrôle indépendant de `01-plan` (plan-checks) a relevé 12 défauts, vérifiés puis corrigés avant le challenge et donc hors décompte. Les principaux : la règle tiers excluait par `Stable tag:` seul, que le gabarit `wp scaffold plugin` écrit aussi (`Stable tag: 0.1.0`, lu par `gh api` sur `wp-cli/scaffold-command`), donc un plugin maison sans le nommer ; le recensement exigeait un `style.css` que le thème `demo-fse` de la fixture #28 n'a pas ; Sage et Bedrock, sans `wp-content/`, n'étaient pas mis à l'écart du Step 2b ; la suite n'avait ni rangée rouge (`harness-conventions.md:34`) ni un run par fixture (`02-run.md`) ; un critère « aucune ligne ne contient `install` » était intenable ; un motif nommait un parent exclu. Les autres : thème de bloc à un seul signal, `local-only` sans en-tête, libellé de S2, lecteur `improve/01-analyze.md:32-38` absent de l'Impact, `README.md:45` au lieu de `:43`, état de départ de `pnpm test`. Le challenge a été conduit par l'agent qui a écrit le plan.
12. #27, `ground`, tour 1 : 1 deal-breaker. Un thème en sous-module git était exclu comme non suivi : `git ls-files` sur un dépôt d'essai rend `wp-content/themes/acme`, l'entrée du sous-module, sans aucun fichier sous elle, contre « au moins un fichier est suivi » (`phase-2.md:46`) ; corrigé en « une entrée qui est le chemin de l'élément ou se trouve sous lui », avec un sous-module dans l'état git de la phase 1. 2 suggestions appliquées : la sortie de sniff lancé seul n'est pas « inchangée », puisque les Steps 2b et 4c s'y appliquent aussi ; un seul glob à accolades pour `code-quality`, qui ne prend qu'un répertoire ou glob (`01-code-quality.md:7`). 1 To decide : les plugins courants de wordpress.org (`classic-editor`, `health-check`) ne désignent wordpress.org que par `Plugin URI` et `Stable tag`, que l'issue (l. 11) et la correction précédente écartent ; versionnés, ils sont audités et cités.
13. #27, `ground`, tour 2 : 0 deal-breaker ; 1 suggestion appliquée (une cible unique se passe sans accolades, que `ls` ne développe pas : `No such file or directory`) ; 1 To decide, rattaché à celui du tour 1 sans le rouvrir : `hello.php`, livré avec chaque WordPress (`gh api repos/WordPress/WordPress/contents/wp-content/plugins`), n'a que `Plugin URI: https://wordpress.org/plugins/hello-dolly/` et serait audité sans git ni liste. Les deux To decide portent sur la règle tiers de l'issue, pas sur le plan ; aucun deal-breaker contre l'issue. Arrêt : premier tour sans deal-breaker. Plan : `aidd_docs/tasks/2026_12/2026_12_03_27-sc-php-audit-perimetre-wp/` (3 phases), challenge dans `challenge.md`.
14. #27, après l'arrêt de `ground` : l'utilisateur a tranché les deux To decide (« se baser sur la convention d'écriture de WordPress, le nom des variables dans le frontmatter est fixe »). Seul l'en-tête `Update URI` à hôte rend un élément tiers ; `Plugin URI`, que la convention interdit à wordpress.org (header-requirements : « You cannot use a WordPress.org URL here »), `Stable tag` et le texte du `readme.txt` ne décident rien. `classic-editor` et `hello.php` restent audités et listés. Plan modifié sans nouveau tour : Decisions de `plan.md`, règle de `phase-2.md`, fixtures `seo-lite` (tiers par `Update URI`) et `forms-lite` (`Plugin URI` wordpress.org, audité), S5 et S8, comptes portés à 7 retenus et 3 exclus. Le plan contredit désormais l'issue, l. 11 : « son en-tête ou son readme désigne une source de mise à jour externe : wordpress.org ou un `Update URI` ». La règle tiers du contrat écrit par `delve` n'a pas tenu face aux plugins réels, ce qui compte comme un défaut de `delve` : aucune question n'a confronté la règle à un plugin publié. Ligne 11 réécrite avec l'accord de l'utilisateur (`gh issue edit 27`) : « Un thème ou un plugin est tiers quand son en-tête `Update URI` porte un hôte. Ni `Plugin URI`, ni `Theme URI`, ni le `readme.txt` ne décident. »
15. #29, petite (linter FSE en lecture seule de `sc-php:audit`), `delve` : brainstorm non déclenché ; 4 tours à l'étape 5 ; 3 TBD posés au brouillon, 0 restant. Zones ouvertes par rapport : 7 au 1er, puis 7, 3, 1, 0 (`clean`) ; 0 contradiction. Au tour 1, l'utilisateur a délégué les trois TBD (« tu me poses des questions techniques sans avoir le contexte, je ne peux pas te répondre, choisis au mieux ») ; ils ont été tranchés après lecture du code (`01-realize-lint.md:5`, plan #28). À partir du tour 2, chaque question a porté son contexte et une recommandation, acceptés tels quels (« oui », « ok », « l'audit continue »). L'issue portait deux objectifs : la règle « une cible » de `04-spec` a mis la reprise d'un audit précédent en Non-goal ; elle a été recopiée telle quelle dans une nouvelle issue, #30, créée avec l'accord de l'utilisateur. #29 a été réécrite en contrat et renommée (`gh issue edit 29`), brouillons supprimés.
16. Défauts de `delve` relevés sur #29, non corrigés : (a) deuxième occurrence de 6(a), plus forte : posées sans contexte, des questions techniques sont sans réponse possible pour l'utilisateur, qui délègue ; le tour ne sert alors à rien ; (b) l'étape 5 interdit de répondre à la place de l'utilisateur mais ne dit rien d'une délégation explicite, ni de qui lit le code pour trancher alors que `04-spec` n'explore jamais le code ; (c) quand la règle « une cible » écarte un second objectif de l'issue source, rien dans `delve` ne le garde vivant : sans la nouvelle issue, ajoutée hors du workflow, la réécriture de #29 l'aurait sorti des issues ouvertes.
17. #29, `ground`, avant le tour 1 : le contrôle indépendant de `01-plan` (plan-checks) a relevé 10 défauts, vérifiés dans le code puis corrigés avant le challenge et donc hors décompte. Les principaux : deux affirmations « (lu) » fausses dans l'Impact et des gardes non vues (`sc-php-fse-behave.mjs:82-87`, `consistency.mjs`) ; rien n'imposait que la cellule `Issue` nomme le contrôle ; « S3 PASS » faux sur le code actuel (`01-audit.md:64`) ; S4 impossible et aucune fixture sans `wp-content/` ; « node absent » sans moyen de le jouer ; les deux rapports du Happy path s'écrasaient ; les fixtures de slug en double violaient aussi `slug-filename`. Les autres : recouvrement avec #28 non cherché, évidence non fournie. Le challenge a été conduit par l'agent qui a écrit le plan.
18. #29, `ground`, tour 1 : 2 deal-breakers, tous deux dans la règle « produit par PHP » des Decisions. (a) « tout segment PHP après l'en-tête » est marqué non vérifié : un pattern écrit par `echo` dans le segment de l'en-tête, sans `?>`, n'a que ce segment et aucun HTML, donc ni contrôlé ni signalé, contre le Done-when « la sortie la marque non vérifiée » ; corrigé en « tout code PHP, commentaires et syntaxe de contrôle exclus », fixture `php-entete.php`. (b) « une imbrication en échec devient non vérifiée quand le fichier a une branche `else` » : un délimiteur réellement non fermé à côté d'un `else` sans rapport ne donnait aucun constat, et la liste attendue de la phase 1 passait quand même ; corrigé en « seulement quand un délimiteur `wp:` est dans une branche ou dans un segment PHP », fixture `non-ferme-else.php`. Preuves : lignes de `plan.md`, aucune commande, le script n'existant pas encore. 2 suggestions appliquées : message propre au script sur une ligne et `|` échappé (`node -e` sur `JSON.parse` rend un message avec saut de ligne et `|`), ligne 1 pour un en-tête absent ; `FSE lint: not run — scope empty` dans le message d'arrêt de #27. 1 To decide : le linter rendra en erreur un formulaire ou un pattern `Inserter: no` en `wp:html`, que `fse-patterns.md:30-37` déclare conformes ; recommandation : garder la lettre de l'issue.
19. #29, `ground`, tour 2 : 0 deal-breaker ; 1 suggestion appliquée (le Setup de la preuve réelle copie les deux fixtures) ; 0 To decide. Aucun deal-breaker contre l'issue. Arrêt : premier tour sans deal-breaker. Plan : `aidd_docs/tasks/2026_12/2026_12_03_29-sc-php-audit-fse-lint/` (3 phases), challenge dans `challenge.md`. Note hors périmètre : `fse-patterns.md:83-84` dit que le dernier slug enregistré gagne, `block-patterns.php:428-447` saute le second.
20. #29, après l'arrêt de `ground` : l'utilisateur a accepté la recommandation sur le To decide du tour 1 (« ok ») : la lettre de l'issue est gardée, un formulaire ou un pattern `Inserter: no` en `wp:html` donne un constat. Plan inchangé hors la raison inscrite dans ses Decisions ; issue inchangée.

### `3)` Verdict

> Juger selon le critère fixé d'avance, pas après coup.

1. Par issue : tient, réfutée ou non concluante.
2. Global : réfutée dès qu'une issue propre atteint le plafond ; comparaison avec le journal du plan #11 (44 itérations).
3. #28, `ground` en 1 tour, 0 deal-breaker : **non concluante**. L'arrêt sans deal-breaker prouvé est le cas « le challenge n'a peut-être rien vérifié ». Les 4 défauts de l'item 8 viennent du contrôle de `01-plan`, hors décompte.
4. #27, `ground` en 2 tours, 1 deal-breaker prouvé par commande (item 12) : **tient**. Réserve : la règle tiers de l'issue, passée par `delve` jusqu'à `clean`, a été réécrite après l'arrêt (item 14), et le plan modifié n'a pas été rechallengé.
5. #29, `ground` en 2 tours, 2 deal-breakers prouvés par les lignes du plan (item 18), preuve que `01-ground.md` étape 5 admet : **tient**.
6. Global : **non réfutée à ce stade, pas encore jugeable**. Aucune des trois issues n'a atteint le plafond (2 tours au plus). Mais `brainstorm.md` demande « une grosse comparable au plan #11, avant de juger », et le critère 1 de la tâche `1)` n'est pas rempli : les trois plans font 196 à 309 lignes, contre 1694 pour le plan #11. Aucune issue ouverte au 2026-12-03 n'est de cette taille (#27 à #30).
7. Comparaison avec le plan #11 : sa borne comparable n'est pas 44 itérations mais 19, première itération à 0 deal-breaker, contre 1 à 2 tours ici, à des tailles différentes. Son journal montre en outre que des deal-breakers sont sortis après cette itération 19 : un tour à 0 mesure l'arrêt, pas l'absence de défaut.
8. Limites de la mesure : (a) chaque challenge a été conduit par l'agent qui a écrit le plan ; (b) le contrôle de `01-plan`, avant le tour 1, a relevé 26 défauts (4, 12, 10) contre 3 deal-breakers pour `ground` (0, 1, 2) : la convergence rapide ne peut pas être attribuée à la seule issue propre ; (c) aucun des trois plans n'est implémenté, leur justesse n'est pas mesurée ; (d) `delve` a été modifié pendant l'essai (items 4 et 6) et a pris 4, 10 et 4 tours, contre 2 à 3 estimés.

## Test acceptance criteria

| Task | Acceptance criteria |
| ---- | ------------------- |
| 1 | Les issues retenues couvrent au moins deux tailles, dont une grosse. |
| 2 | Le rapport donne les comptes par tour de chaque alias et la preuve de chaque deal-breaker. |
| 3 | Le verdict applique le critère de `brainstorm.md` tel qu'il est écrit, sans le reformuler. |

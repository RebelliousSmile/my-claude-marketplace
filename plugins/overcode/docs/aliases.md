# Les alias

Un alias n'est pas une skill de plus : c'est un **prompt pré-écrit** qui enchaîne des skills existantes dans un ordre éprouvé. On l'appelle une fois, il tire la séquence complète.

L'intérêt est la reproductibilité. Une séquence retapée à la main dérive à chaque fois — celle-ci est figée dans un fichier versionné.

```
/overcode:alias <nom>
```

Le nom peut aussi être formulé en langage naturel : « clôture la tâche » atteint `endtask`, « où en est le projet » atteint `previously`. La table de correspondance est dans le `SKILL.md`.

Pendant le déroulé, un alias tient une ligne par étape. Toute question qu'il vous laisse arrive en fin de message, numérotée, sous un titre dédié, et se lit sans le reste : son objet, l'enjeu, les options avec celle recommandée, ce que change chaque réponse.

## Table

| Alias | Ce qu'il enchaîne | Entrée |
|---|---|---|
| [`ground`](#ground) | issue → plan → challenge contre l'issue et le code, jusqu'au premier tour sans deal-breaker (5 tours au plus) | `#N`, sinon la tâche en cours |
| [`forge`](#forge) | plan → implémentation → review et challenge du diff contre l'issue → phases de correction dans le même plan, jusqu'au premier tour sans défaut bloquant (3 corrections au plus) | `#N`, sinon le plan en contexte |
| [`endtask`](#endtask) | commit → plan implémenté → learn → merge → changelog → tags → issue → nettoyage du worktree → proposition de contexte neuf | la branche courante |
| [`bump-plugin`](#bump-plugin) | bump de version → commit → push marketplace | nom du plugin + version ou type de bump |
| [`previously`](#previously) | backlog optionnel → reprise de contexte documentaire (conversations, `aidd_docs/`, git) | profondeur optionnelle, `--backlog <fichier.md>`, puis `--milestone`/`--ml <titre>` et `--exclude-milestone`/`--em <titre>` (plusieurs possibles) |
| [`gitit`](#gitit) | init → remote privé → commit → pull → push → tag | dossier cible (défaut : CWD) |
| [`mirror`](#mirror) | image deux navigateurs → diff → corrections via le contrat agent `design/agents/copycat.md` | une image |
| [`debrief`](#debrief) | transcripts + télémétrie AIDD optionnelle → méthode, qualité des skills et tokens | profondeur optionnelle, `--scope`, `--focus`, `--skill`, `--save <fichier.md>` |
| [`verify-prod`](#verify-prod) | recettes du projet → goal borné → vérification au navigateur → nettoyage → rapport | numéros d'issues, `--base-url`, `--allow-write <#issue>`, `--recipes <fichier>` |
| [`delve`](#delve) | sujet ou issue → spec brouillon → zones d'ombre → tours avec l'utilisateur → issue contrat, créée après accord ou réécrite directement sur `#N` | un sujet en conversation ou `#N` |
| [`cvs8`](#cvs8) | inventaire du dépôt → suppressions sans perte → le reste soumis un par un → rapport | le dépôt courant |

---

## `ground`

Part d'une issue `#N`, lue par `aidd-pm:01-ticket-info`. L'issue est la référence et ne bouge pas : le plan change, ce qu'il doit atteindre non. Une issue sans Target, sans Done-when ou avec une question `- TBD:` restante n'est pas prête à planifier : `ground` s'arrête et propose `delve #N`.

`/aidd-dev:01-plan` écrit le plan dans `aidd_docs/tasks/`, une vérification `ls` confirme qu'il a atteint le disque, puis `/aidd-refine:02-challenge` l'attaque avec l'issue pour demande. Trois techniques sont imposées : vérification des hypothèses (chaque fichier, symbole ou comportement que le plan suppose est lu dans le code, commande et sortie à l'appui), chemins d'échec, et réfutation contre chaque Done-when. La forme du plan relève du hook `aidd-dev`, le challenge ne juge que le fond.

Chaque constat suit une route. Un deal-breaker prouvé corrige le plan et ouvre un nouveau tour ; un deal-breaker sur le code sans preuve sort de la boucle et reste au rapport ; un deal-breaker qui montre que l'issue elle-même ne tient pas contre le code arrête tout et renvoie à `delve`. Une suggestion dans le périmètre est appliquée sans ouvrir de tour, une suggestion hors périmètre devient une note, un « To decide » qui porte une recommandation est appliqué au plan dans le tour et rapporté comme tranché, sans ouvrir de tour ; sans recommandation, il devient une question pour l'utilisateur. La boucle s'arrête au premier tour sans deal-breaker, ou après 5 tours.

Sans numéro, `ground` travaille sur la tâche en contexte et prévient que l'arrêt est moins fiable, faute de contrat. « rechallenge », l'ancien nom, atteint encore `ground`. Une fois ses « To decide » tranchés, la suite est `forge #N`.

## `forge`

Implémente le plan de `ground`, puis vérifie le diff contre l'issue, qui reste la référence. `/aidd-dev:02-implement` exécute le plan ; `/aidd-dev:05-review` relit la branche sur tous ses axes, plan et Done-when pour critères ; `/aidd-refine:02-challenge` l'attaque avec l'issue pour demande : réfutation contre chaque Done-when, chemins d'échec, vérification des hypothèses du diff.

Une preuve est un `fichier:ligne`, ou une commande et sa sortie. Un constat ou un critère non tenu qui empêche la review d'approuver, ou un deal-breaker du challenge, prouvé, ouvre une correction ; sans preuve, il sort de la boucle et reste au rapport. Un défaut nommé par les deux compte une fois. Les autres constats et les suggestions dans le périmètre rejoignent une correction ouverte, sans en ouvrir une ; sans correction ouverte, ils restent au rapport. La correction passe par `/aidd-dev:01-plan`, sous une contrainte explicite : ajouter des phases au **même** plan, sans toucher les phases faites ni les autres lignes de `plan.md` ; `forge` relève le plan, ses phases et l'état git avant l'appel ; seuls les écarts à la contrainte sont défaits, fichier par fichier (contenu relevé, `git restore` pour un fichier suivi, suppression d'un fichier nouveau), sans jamais toucher un changement de l'utilisateur antérieur à l'appel ; si `01-plan` a posé une question, la liste des remises en l'état attend l'accord de l'utilisateur, un refus arrêtant `forge` sans jamais les faire ; `forge` s'arrête aussi si un écart reste après une reprise. `endtask` retrouve ainsi un seul plan implémenté. Lancer `forge` vaut consentement à implémenter ces phases.

L'état de la boucle vit sur le disque, dans `forge.md` du dossier du plan : un tour par ligne (`open`, `routed`, `corrected`, `closed`), les constats portés avec leur preuve, les reçus, le dernier arrêt. Relancé dans une session neuve, `forge #N` reprend au tour où le run précédent s'est arrêté : le plafond de 3 corrections et le test « ne converge pas » comptent les tours des sessions précédentes, une phase `done` n'est pas refaite, et le rapport a les mêmes champs qu'après un run d'une traite. Un plan absent ou illisible, un registre absent d'un plan déjà revu, un format inconnu, ou des phases de correction sans `review.md` ou `challenge.md` arrêtent `forge` avant toute écriture, avec leur motif, sans repartir du tour 1.

La boucle s'arrête au premier tour sans correction, propre si la review approuve et qu'aucun deal-breaker prouvé ne reste, non résolu sinon ; sur tout arrêt de l'implémentation, `replan needed` renvoyant à `ground` ; sans travail à relire ; sur un deal-breaker qui montre que l'issue ne tient pas (qui renvoie à `delve`), quand un défaut corrigé revient, ou après 3 corrections, toutes sessions comprises, une correction étant l'unique appel à `01-plan` d'un tour. `forge` ne pousse ni ne fusionne : la suite est `endtask`.

## `delve`

Transforme un sujet mûri en conversation, ou une issue existante, en issue qui porte le contrat : Target, Hard constraints, Non-goals, Done-when. C'est l'entrée de `ground`.

Un écart observé dans le produit n'est pas un sujet à cadrer : il part vers `aidd-pm:09-defect`, qui l'écrit sous sa propre approbation. Une intention floue, sans résultat vérifiable, passe d'abord par `/aidd-refine:01-brainstorm`, dont le brief reste dans la conversation.

`/aidd-pm:04-spec` écrit une spec brouillon, `/aidd-refine:03-shadow-areas` en relève les zones d'ombre. `delve` répond alors ce qu'il peut sans interrompre : par les réponses de principe, sinon par sa recommandation, retenue provisoirement, et relance l'analyse jusqu'à ne plus rien pouvoir remplir (5 passes au plus). Toutes les questions arrivent ensuite dans une seule grille, en trois groupes : appliquées d'office, à confirmer, à répondre une par une. `ok` accepte les deux premiers seulement. Une question dont une réponse détruirait ou écraserait des données, toucherait la production, dépenserait de l'argent ou enverrait quelque chose vers l'extérieur reste toujours dans le troisième, comme celle qui n'a pas de recommandation nette. Une nouvelle grille ne porte que sur les lignes restées sans réponse et les questions nouvelles ou rouvertes. À la clôture, une recommandation non acceptée redevient ouverte et va dans la section Open Questions de l'issue, qui n'est alors pas prête à planifier. La spec reste `draft`.

Les réponses de principe sont écrites par l'utilisateur, jamais par `delve` : `~/.claude/delve-answers.md` (`~/.codex/` sur Codex) et, par projet, `aidd_docs/delve-answers.md`, qui l'emporte sur la même situation. Chaque ligne d'un tableau `| ID | Situation | Answer |` est un principe. Sans ces fichiers, la grille fonctionne avec les seules recommandations.

L'issue est rendue depuis le gabarit `assets/issue-contract.md` : ce que le changement doit atteindre, jamais comment. À la création, `delve` montre avant d'écrire le titre, le corps, les doublons possibles, l'opération GitHub exacte et la suppression des brouillons, puis attend un accord explicite. Lancé sur `#N`, il réécrit le corps de cette issue sans attendre : l'invocation désigne l'issue à faire évoluer, GitHub garde l'ancien corps dans l'historique d'édition, et le rapport montre le corps écrit. Une exécution annulée par l'utilisateur n'écrit rien. Après l'écriture, la spec et le rapport de zones d'ombre sont supprimés : l'issue est la seule autorité.

## `endtask`

La séquence de clôture complète : commit conventionnel → résolution du répertoire de feature dont `plan.md` porte `status: implemented` → extraction des apprentissages, validés par un sous-agent sans question à l'utilisateur → merge et push → changelog → push des tags → fermeture de l'issue → nettoyage du worktree de tâche. Les fichiers écrits par l'extraction des apprentissages sont commités avant la fusion. Le plan moderne n'est ni renommé ni déplacé : son répertoire, ses phases et son statut constituent l'archive durable.

Le mode de branche est détecté, pas demandé : sur `main`, `master`, `develop` ou `staging`, il n'y a pas de branche de plan à merger et l'étape est sautée. Si la branche cible est déjà ouverte dans un autre worktree, la fusion et la release s'y exécutent. Après toutes les étapes applicables réussies, `endtask` retire uniquement le worktree lié à la tâche s'il est propre et non verrouillé, puis supprime sa branche fusionnée. Un échec, des changements restants ou un verrou conservent le worktree et la branche et sont signalés dans le rapport. Le worktree principal n'est jamais supprimé. Le numéro d'issue est résolu automatiquement ; si aucune source ne correspond, la fermeture d'issue est simplement ignorée.

Une fois seulement la clôture entièrement réussie, `endtask` propose de repartir dans un contexte neuf avant une autre tâche. Ce choix reste manuel et terminal : aucune session n'est effacée automatiquement, et la proposition disparaît dès qu'une étape de release ou de nettoyage doit être reprise.

## `bump-plugin`

Spécifique à cette marketplace. Localise la racine du dépôt (via `~/.claude/plugins/known_marketplaces.json`, sinon par recherche d'un `index.json` portant un tableau `plugins`), calcule le semver depuis un type de bump, met à jour les manifestes, vérifie, commit et pousse.

La version d'un plugin vit dans **deux** fichiers — `plugins/<nom>/.claude-plugin/plugin.json`, qui fait foi pour la version **et** la description, et `.claude-plugin/marketplace.json`, qui n'en est qu'une copie mais que Claude Code lit à l'installation. `index.json` ne porte que `{id, name}` : rien qui puisse dériver, donc rien à propager — l'alias n'y touche que pour enregistrer un plugin nouveau. Une étape de vérification s'exécute avant le commit — le gate de cohérence du dépôt s'il en fournit un, sinon une relecture des deux manifestes — et s'arrête plutôt que de livrer un bump partiel.

## `previously`

Reprise de contexte en début de session. Avec `--backlog <fichier.md>`, commence toujours par appeler `status backlog`, y compris lorsqu'un rapport récent existe ; `--milestone <titre>` et son raccourci strict `--ml <titre>` sont transmis à cette action, ainsi que `--exclude-milestone <titre>` et son raccourci `--em <titre>` (plusieurs exclusions possibles). Un échec de synchronisation arrête la routine avant le snapshot.

Reconstruit ensuite l'état du projet à partir de trois sources documentaires, jamais d'un build : les conversations précédentes (`~/.claude/history.jsonl` filtré sur le projet, titres de session et résumés de compaction des transcripts), ce qui a bougé dans `aidd_docs/` (statut des `plan.md`, phase en cours, `review.md`, banques touchées par `10-learn`, backlog, suivis autonomes) et l'état git (branche, log, arbre de travail). N'exécute jamais la suite de tests, le lint, une couverture ni `status report` ; chaque sonde a un budget de temps et se dégrade en `N/A` plutôt que de bloquer. La sortie mène par le point de reprise et peut diverger du code — les traitements suivants réalignent.

Syntaxe : `previously [<profondeur>] [--backlog <fichier.md>] [--milestone <titre> | --ml <titre>] [--exclude-milestone <titre> | --em <titre>]...`. La profondeur optionnelle reste un nombre de commits ou une durée du type `7d`, placée avant les options.

## `gitit`

Transforme un dossier en dépôt git synchronisé en une commande : init local → remote GitHub via `gh` → commit → pull → push → tag SemVer si quelque chose a effectivement été poussé.

Deux garanties portées par l'action :

- **Le dépôt est privé par défaut, toujours.** Public uniquement sur `--public` explicite ; en cas d'ambiguïté, privé.
- **Chaque étape est idempotente** — précondition déjà satisfaite, étape sautée en silence. Si la création du remote est bloquée (scope `gh` manquant, politique SSO, absence de réseau), le commit local est préservé et seules pull/push/tag sont sautées.

## `mirror`

Reçoit une capture montrant deux navigateurs côte à côte — la référence et l'implémentation — identifie toutes les différences de texte et de style, puis les corrige. La référence est à gauche par défaut ; `--ref right` inverse. `--page <chemin>`, répétable, enchaîne plusieurs pages dans l'ordre fourni.

`mirror` ne rend pas le modèle plus intelligent : il apporte de la discipline de process et **délègue l'analyse de style à un sous-agent chargé avec `design/agents/copycat.md`**, qui repart d'un contexte neuf avec un prompt propriété-par-propriété. `copycat` n'est pas une skill publique. Ce gain a un coût réel en tokens et en latence.

| Situation | Choix |
|---|---|
| Une différence évidente (un titre, une couleur nommée) | prompt direct — `mirror` est du surcoût pur |
| Corrections précises déjà fournies | prompt direct soigné — équivalent |
| Analyse de style fine (fonds, puces, emphase, spacing) | **`mirror`** — la délégation à `copycat` est le vrai gain |
| Plusieurs pages à réconcilier | **`mirror --page`** — l'automatisation justifie le coût |

## `debrief`

Le pendant méthodologique de `previously`. Là où `previously` répond « où en est le projet », `debrief` répond « comment a-t-on travaillé, et qu'est-ce qui doit changer ». Il reconstruit le processus depuis les transcripts et, lorsque `aidd-telemetry` mesure effectivement le projet, lit son rapport officiel pour l'axe tokens.

Six axes :

- **Blocages** — erreurs d'outils, interruptions, compactions et corrections, sans transformer automatiquement chaque erreur en temps perdu. Les refus de hook ont leur propre rubrique : un refus par outil et par motif, avec la skill en cours (ou « aucune ») et le motif entier, jamais écarté comme règle de bac à sable ni classé en erreur d'environnement. Un lancement refusé n'est pas compté comme démarré : il n'entre ni dans les agents, ni dans la chaîne de skills, ni dans les épisodes. Les transcripts se lisent en UTF-8 quel que soit l'encodage local ; un caractère non écrivable ne fait jamais perdre le digest.
- **Usage des skills** — sélection, répétition et travail apparemment fait à la main, seulement lorsque l'intention et la disponibilité historique sont prouvées.
- **Qualité des skills** — jusqu'à trois contrats actifs sont comparés aux épisodes observés. Les changements rédactionnels ou fonctionnels sont réservés aux skills de `my-marketplace` ; une skill externe ne produit qu'un conseil d'invocation, un adaptateur local ou un candidat upstream.
- **Prompts** — formes récurrentes et reformulations étayées ; l'absence de correction n'est jamais présentée comme une preuve de succès.
- **Synergies entre plugins** — les chaînes adjacentes ne deviennent des workflows qu'après corroboration de leur intention et de leurs frontières de tâche.
- **Tokens** — quand `aidd-telemetry:01-usage`, la CLI et le consentement du clone sont disponibles, `debrief` consomme les rapports JSON officiels, par modèle et par agent. Sinon, il affiche seulement des proxys contextuels nommés comme tels, sans estimer de total ni de coût. La recette AIDD `token-optimization` fournit la grille d'interprétation, jamais une seconde mesure.

Deux garde-fous portés par l'action : **un signal vu dans une seule session est une anecdote**, pas un constat — il faut deux sessions pour qu'un motif soit rapporté ; et **chaque recommandation cite sa preuve** (session, date, signal). Une recommandation sans trace est supprimée, pas adoucie. Un volume de cache ou un modèle coûteux reste un point à investiguer, jamais une preuve de gaspillage à lui seul.

Lecture seule et bornée : aucune suite de tests, aucun lint, aucune action sœur, jamais un transcript lu en entier ni un corps de résultat d'outil. Seul le digest entre en contexte.

Les épisodes de skill du digest portent des signaux lus avec ces règles : une lecture de fichier de skill compte quel que soit le style du chemin (Windows ou POSIX) et qu'elle passe par `Read` ou par une commande shell qui ouvre le fichier, jamais une écriture ni une édition en place ; une correction exclut la réponse à une liste numérotée et le `non` qui répond à une question ou à une invitation de l'assistant ; les erreurs d'environnement (délai, refus de permission, validateur) sont comptées à part et ne classent pas les candidats ; une session sans prompt ne prend aucune place dans la fenêtre.

Syntaxe : `debrief [<profondeur>] [--scope project|global] [--focus frictions|skills|skill-quality|prompts|plugins|tokens] [--skill <plugin:skill>] [--save <fichier.md>]`. La profondeur est un nombre de sessions ou une durée (`30d`, plafonnée à 40 sessions) ; elle compte les sessions les plus récentes avec un prompt, une session sans prompt est écartée et signalée dans la couverture ; défaut : 8 sessions sur 30 jours. Une session ouverte avant la fenêtre et reprise dedans y entre entière — son `span` le montre, et un constat qui en vient se date par le span. `--scope global` élargit à tous les projets et attribue chaque constat au sien. `--skill` cible le contrôle qualité d'une skill. `--save` ajoute le rapport au fichier sous un titre daté, d'un niveau sous le titre courant, sans jamais tronquer l'existant.

## `verify-prod`

Vérifie en production, au navigateur, qu'une **liste fermée** d'issues est résolue. Il ne déploie rien : le déploiement reste à `overcode:deploy` et à son autorisation.

Le cœur de l'alias est la condition du goal qu'il génère. Une condition qui dit seulement « vérifie la résolution » traite un refus de permission comme du travail inachevé et relance la session en boucle. Celle de `verify-prod` écrit d'avance les sorties valables et définitives : refus du classifieur ou d'une permission, consigne de l'utilisateur, matériel ou compte absent, deux essais échoués.

Garanties portées par l'action :

- **contexte du projet hors de l'alias** : routes, sélecteurs, comptes par rôle et pièges vivent dans le dépôt (`--recipes`, `.claude/verify-prod.md`, ou la section « Vérification en production » de `aidd_docs/memory/testing.md`) ; sans recette, elle est déduite de l'issue et marquée comme telle ;
- **aucun secret lu** : les sessions sont ouvertes à la main dans le navigateur avant le lancement, jamais depuis un `.env` ;
- **au plus deux essais par issue**, actions groupées en un appel (`browser_batch`), attentes sur condition ;
- **inventaire unique avant le navigateur** : registre de données de test tenu hors version (identifiants seulement), plan d'écritures approuvé ligne par ligne en une seule question, plus aucune question ensuite ;
- **compte jetable de préférence** : créé à partir d'un alias de boîte jamais affiché, amené au palier voulu par un seed gardé, puis supprimé en fin de test ;
- **aucune écriture en production** hors `--allow-write`, une seule fois, valeur d'origine relevée puis restaurée ; un refus n'est jamais contourné par un autre chemin ;
- **nettoyage** des helpers injectés et des onglets ouverts par le run ;
- **rapport** qui sépare `vérifié`, `constaté`, `non prouvé` et `sauté`, chacun avec sa preuve ou son motif ; la formulation du CHANGELOG est proposée, jamais écrite ni commitée.

Syntaxe : `verify-prod <#issue>… [--base-url <url>] [--allow-write <#issue>]… [--recipes <fichier>]`.

## `cvs8`

Ramène le dépôt courant, en local comme sur son remote, à deux branches longues (production et développement) et à son seul worktree principal, et le prouve par un rapport. Les rôles viennent de `aidd_docs/memory/vcs.md` du dépôt traité ; à défaut, `main` (production) et `dev` (développement), et le rapport le dit.

Un inventaire complet, en lecture seule, précède toute suppression : worktrees (propres, sales, verrouillés), branches locales et distantes avec leur avance et leur retard sur le développement, âge du dernier commit, pull request ouverte. Sans l'information de pull request (hôte autre que GitHub, `gh` absent ou non authentifié), ou avec un remote injoignable, `cvs8` refuse avant d'écrire.

Seul est supprimé sans accord ce dont la perte est exclue : un worktree propre et non verrouillé dont le HEAD n'est pas détaché hors du développement et dont les fichiers ignorés se limitent à des dossiers de dépendances ou de build, une branche locale dont tous les commits sont dans le développement, par fusion ou par équivalence prouvée après une réécriture d'historique (même sujet, mêmes fichiers, même contenu final). Une branche avec des commits absents, un worktree sale ou verrouillé, un worktree en HEAD détaché hors du développement ou portant d'autres fichiers ignorés (`.env`), une pull request ouverte ou un dernier commit de moins de 7 jours sont soumis un par un. Quand le worktree principal est sur la production, `git branch -d` refuse une branche pourtant fusionnée : `cvs8` prouve l'ascendance (`git merge-base --is-ancestor`) puis emploie `git branch -D` en consignant le hash. Le développement en retard avance par `git merge --ff-only` ou `git fetch <remote> <dev>:<dev>` selon où il est extrait, jamais par `git pull`. Les suppressions distantes se présentent en un lot et attendent un accord explicite.

`cvs8` ne pousse jamais de force, ne touche ni aux tags ni aux releases, ne fait jamais avancer la production, ne réécrit ni l'historique ni `vcs.md`, et ne remplace pas le nettoyage de `endtask`. Relancé sur un dépôt aligné, il ne change rien et le dit.

## Voir aussi

- [`workflow.md`](workflow.md) — quelle skill pour quelle situation
- [`concepts.md`](concepts.md) — le modèle des pivots et les frontières entre skills

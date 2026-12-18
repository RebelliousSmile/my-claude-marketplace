# Changelog — overcode

> Baseline établie le 2026-05-29 à partir de l'état courant ; transitions récentes reprises de l'historique git. Détail antérieur : `git log -- plugins/overcode plugins/aidd-overlay` (le plugin s'appelait `aidd-overlay` avant la 3.0.0).

## [6.13.0] — 2026-12-18

### Added

- **`control` : la ligne `?` d'un lot reste dans le lot.** Un commentaire de lot, bloc de rattrapage et ligne `idle` compris, porte ses questions dans sa rubrique `?` et n'est suivi d'aucun bloc « Questions à trancher », quelle que soit la consigne de format de l'hôte ; `recap` et `stop` gardent ce bloc en fin de message. Règle dans `skills/control/SKILL.md` (5.2.0), `docs/workflow.md` § Commentateur ; scénarios C9 (`commentary-scenarios.md`) et L10 (`lifecycle-scenarios.md`).

## [6.12.0] — 2026-12-17

### Added

- **`alias cvs8` aligne un dépôt sur deux branches** ([#35](https://github.com/RebelliousSmile/my-claude-marketplace/issues/35)). Onzième action de `alias` : elle ramène le dépôt courant, en local et sur son remote, à la branche de production, la branche de développement et son seul worktree principal. Les worktrees propres et non verrouillés, et les branches locales entièrement dans le développement (par fusion ou équivalence prouvée après réécriture d'historique), sont supprimés sans accord ; le reste est présenté un à un avec sa preuve ; les suppressions distantes sont groupées et attendent un accord explicite. Jamais de `--force`, de tag, de release ni d'avance de la production ; les branches de moins de 7 jours et celles qui ont une pull request ouverte sont conservées. Suite de scénarios : `skills/alias/evals/cvs8-scenarios.md` et sa fixture.

## [6.11.0] — 2026-12-09

### Changed

- **`alias delve #N` réécrit l'issue sans attendre d'accord.** Lancer `delve` sur une issue demande déjà de la faire
  évoluer, et GitHub garde l'ancien corps dans l'historique d'édition : l'accord de l'étape 9 ne protège plus que la
  création (`gh issue create`), qui publie une issue nouvelle. Sur `#N`, `gh issue edit` s'exécute après le dernier tour de
  grille, le rapport montre le corps écrit et rappelle l'historique, puis les brouillons sont supprimés. Les grilles de
  questions restent bloquantes, et une exécution annulée par l'utilisateur n'écrit rien.

## [6.10.0] — 2026-12-09

### Added

- **`alias forge` reprend au tour k depuis le disque (#34).** L'état de la boucle vit dans `forge.md`, à côté de `plan.md` :
  un tour par ligne (`open`, `routed`, `corrected`, `closed`), les constats portés avec leur preuve, les reçus, le dernier
  arrêt. Relancé en session neuve, `forge #N` reprend au tour où le run précédent s'est arrêté, sans refaire les phases `done` ;
  le plafond de 3 corrections et le test « ne converge pas » comptent les tours des sessions précédentes, et le rapport garde
  les mêmes champs. Un plan absent ou illisible, un plan déjà revu sans registre, un format inconnu ou des phases de
  correction sans `review.md` ou `challenge.md` arrêtent `forge` avant toute écriture, avec leur motif.
  `endtask` compte `forge.md` parmi les fichiers du plan suivis par Git.

## [6.9.2] — 2026-12-09

### Fixed

- **`alias debrief` : les refus de hook sont montrés (#32).** Chaque refus `PreToolUse:<Outil> hook error: [<commande>]: <motif>`
  a sa rubrique : un refus par outil et par motif, avec le nombre, la skill en cours (« aucune » sinon) et le motif entier,
  six lignes au plus puis `+ n autres refus`. Un refus n'est jamais classé en erreur d'environnement. Un lancement d'agent
  ou de skill refusé n'est plus compté comme démarré. La lecture des transcriptions est en UTF-8 quel que soit
  l'encodage de la console : une correction accentuée (« ça marche pas ») est reconnue et un caractère non écrivable
  ne fait plus perdre le digest.

## [6.9.1] — 2026-12-09

### Fixed

- **`alias debrief` : les épisodes de skill sont fiables (#33).** Un `Read` d'un fichier de skill en
  chemin Windows (`\`) entre dans `reads`. Une réponse à une question numérotée ou un refus de
  proposition n'est plus une correction. Les erreurs d'environnement (délai, permission, validateur,
  refus par règle `deny`) sont comptées à part et ne classent plus les candidats. Une session sans
  prompt ne prend plus de place dans la fenêtre.

## [6.9.0] — 2026-12-09

### Changed

- **`alias ground` et `forge` : un « To decide » qui porte une recommandation n'est plus une question.**
  Il rejoint la correction du tour (`ground` : le plan ; `forge` : la phase de correction), sans
  ouvrir de tour ni de correction, et figure au rapport comme tranché avec sa recommandation et son
  motif ; sans correction à rejoindre, `forge` le note « tranché, non appliqué ». Seul un « To decide »
  sans recommandation reste une question et ferme le message. La règle transversale le dit.

### Fixed

- **`alias debrief` : les épisodes pointent le bon prompt.** Les lignes injectées par l'hôte (corps
  de skill, retours de sous-agent, résumés de compaction) entraient dans les prompts : le champ
  `prompt=` d'un épisode affichait le corps du skill précédent. Elles sont écartées, l'épisode porte
  le dernier message réellement tapé.
- **`alias debrief` : les skills lancées en `/commande` sont comptées.** Seuls les appels à l'outil
  `Skill` l'étaient : sur ce dépôt `overcode:alias` passait de 5 à 13 invocations.
- **`alias debrief` : chemin Windows.** Le chemin Git Bash `/c/…` est ramené à `C:/…` avant le calcul
  du slug ; un slug sans dossier de transcripts rend `N/A` au lieu d'un digest vide.

## [6.8.0] — 2026-12-08

### Changed

- **`alias` : les questions à trancher ferment le message, chacune avec son contexte.** Règle
  transversale : une ligne par étape, sans redire ni commenter la sortie d'une skill déléguée ; toute
  question laissée à l'utilisateur va en fin de message, sous un titre dédié, numérotée, lisible sans
  le déroulé : son objet (`fichier:ligne`, section du plan, ligne de l'issue), l'enjeu, les options
  avec la recommandée et pourquoi, ce que change chaque réponse. `ground` et `forge` y renvoient
  leurs « To decide » ; `endtask` ne propose un contexte neuf que si aucune question ne reste.

## [6.7.0] — 2026-12-08

### Added

- **`alias forge`.** La suite de `ground` : implémente le plan, puis fait relire le diff par
  `aidd-dev:05-review` et l'attaque par `aidd-refine:02-challenge`, l'issue pour référence. Un défaut
  prouvé ajoute des phases de correction au même plan, que l'implémentation reprend ; arrêt au
  premier tour sans défaut bloquant, quand un défaut corrigé revient, ou après 3 corrections. Toute
  écriture de `01-plan` hors des nouvelles phases est défaite fichier par fichier, sans toucher un
  changement antérieur de l'utilisateur, et seulement avec son accord quand `01-plan` l'a interrogé.
  Ne pousse ni ne fusionne. `ground` propose désormais `forge #N` au lieu de l'enchaînement à la main.

## [6.6.0] — 2026-12-04

### Changed

- **`alias debrief` : axe tokens suivant `aidd-telemetry` 0.6.0.** La skill attendue est `01-usage`,
  le consentement se lit par `aidd telemetry status`, et deux rapports en version 2 (par modèle, par
  agent) remplacent `read` et le rapport en version 15. Sur un périmètre projet, ils sont limités au
  dépôt courant. Les découpages par étape et par prompt n’existent plus. Un CLI plus ancien donne
  désormais « indisponible » au lieu de chiffres.

## [6.5.0] — 2026-12-04

### Changed

- **`alias delve` : une grille au lieu de salves de trois questions.** Les réponses de principe de
  l'utilisateur (`delve-answers.md`, personnel ou de projet) puis les recommandations sont appliquées
  sans interrompre ; toutes les questions sont ensuite montrées en une fois. `ok` n'accepte ni une
  question touchant des données, la production, une dépense ou un envoi extérieur, ni une question
  sans recommandation nette.

## [6.4.1] — 2026-12-03

### Changed

- **`alias delve` : tours bornés.** Au plus trois questions par tour, les contradictions du rapport de
  zones d'ombre d'abord, puis les `- TBD:`, puis les autres zones ouvertes. Une question que le brief
  ou une réponse précédente tranche déjà n'est pas posée, et tout ce que le brief tranche entre dans
  la spec.

## [6.4.0] — 2026-12-03

### Added

- **`alias delve`.** D'un sujet mûr ou d'une issue `#N` à une issue qui porte le contrat (Target,
  Hard constraints, Non-goals, Done-when) : spec brouillon par `aidd-pm:04-spec`, zones d'ombre par
  `aidd-refine:03-shadow-areas`, tours avec l'utilisateur jusqu'à 0 TBD et `status: clean`. Brainstorm
  seulement si l'intention est floue, brief gardé en conversation ; un écart observé part vers
  `aidd-pm:09-defect`. Aucune écriture GitHub ni suppression des brouillons sans accord explicite ;
  la spec reste `draft`.

### Changed

- **`alias rechallenge` devient `ground`.** Il part d'une issue (`#N`, lue par `aidd-pm:01-ticket-info`)
  et refuse celle qui n'est pas prête à planifier (Target ou Done-when absent, TBD restant) en
  proposant `delve`. Le plan est challengé contre l'issue et le code courant : un deal-breaker sur le
  code exige sa commande et sa sortie. Fin du critère « 0 deal-breaker et 0 suggestion » : arrêt au
  premier tour sans deal-breaker, les suggestions dans le périmètre sont appliquées sans relancer de
  tour, plafond de 5 tours. « rechallenge » reste un déclencheur de `ground` jusqu'à la 7.0.0.
- **Garde de délégation étendue à `alias`.** `aidd-delegation.mjs` lit aussi la skill `alias` ;
  `aidd-dev:02-implement`, qu'`endtask` cite, entre au contrat (2.6.0).
- **Contrat de délégation : `aidd-pm` et `aidd-refine:01-brainstorm` y entrent.** Trois routes
  `aidd-pm` (`01-ticket-info`, `04-spec`, `09-defect`, minimum 2.8.0) et le brainstorm (3.2.0, brief
  gardé en conversation) ; `aidd-refine:02-challenge` passe au minimum 3.3.0, première version qui
  écrit `challenge.md` et expose ses techniques. La garde `aidd-delegation.mjs` reconnaît le paquet
  `aidd-pm` et vérifie une route inconnue et une version insuffisante. `aidd-pm` est désormais
  requis par `delve` et par `ground #N` ; sans lui, seul `ground` sans numéro reste disponible.
- **`endtask` : apprentissages validés par un sous-agent.** `10-learn` attend désormais une décision
  par ligne ; un sous-agent validateur la donne à la place de l'utilisateur (lesson appuyée par son
  passage, durable, non couverte ; règle seulement si elle contraint les tâches suivantes). Une ligne
  qui exige une information absente de la source est écartée et signalée. Le rapport compte les
  apprentissages écrits et écartés ; `learn.md` doit consigner l'exécution.

## [6.3.1] — 2026-12-02

### Fixed

- **`taste session` : branche par défaut.** Elle se résout par `origin/HEAD`, puis `init.defaultBranch`,
  puis `main` ou `master` s'il existe en local. Une question n'est posée qu'en dernier recours.
  Un dépôt relié par `git remote add`, donc sans `origin/HEAD`, n'oblige plus à répondre sur `main`.
- **`taste session` : fichiers hors famille.** Markdown, JSON, YAML et configuration entrent dans
  l'empreinte, listés en lacune de preuve. Une séance qui ne touche aucune famille routée le dit et
  s'arrête sans délégation.
- **`taste session` : fichier à la racine.** Un fichier modifié à la racine du dépôt ne couvre que
  lui-même, jamais la racine entière.

## [6.3.0] — 2026-12-02

### Added

- **`taste` : cible `session` pour la fin de séance.** `assess-sobriety session` relit ce qui a
  changé depuis la base, dans cet ordre : `--base`, puis merge-base avec la branche par défaut, puis
  `@{u}` sur la branche par défaut, plus l'arbre de travail. Sans changement, une question. Chaque famille
  touchée prend sa route, et les routes s'additionnent :
  - code et tests → `aidd-dev:04-audit` `code-quality` ;
  - CSS → `sc-css:audit` (dimension `duplication`) ;
  - JS/TS et PHP → `sc-*:improve` `analyze`.

  Un `sc-*` absent est une lacune de preuve. La sortie liste les candidats à l'application avec leur gain estimé.
- **`taste` : suite `--apply`.** Les `Merge` et `Simplify` sans perte de comportement sont délégués,
  sur accord qui nomme la route :
  - `aidd-dev:07-refactor` `cleanup` reçoit les findings collés ;
  - `sc-css:improve` `consolidate` reçoit les findings `duplication`.

  Le nombre de cas de test est relevé par le runner avant et après. S'il baisse, la suite s'arrête,
  sans retour arrière. Un `Remove` n'est jamais appliqué. La sortie donne le net réel par fichier à
  côté du net estimé.
- **Contrat de délégation AIDD** : route `aidd-dev:07-refactor`, matrices « Target `session` » et
  « Suite `--apply` ».
- Suite behave `taste/evals/session-scenarios.md` (X1 à X12).

### Changed

- **`taste`** 5.6.0 : l'intention « fin de séance, DRY, code obsolète, fusion de tests ou de
  sélecteurs » route vers `assess-sobriety` `session`. La garde `aidd-delegation.mjs` exige les
  nouvelles routes de `03-assess-sobriety.md`.

## [6.2.3] — 2026-11-26

### Fixed

- **`control` : la sonde ne bloque plus l'index du dépôt observé.** Ses appels git passent par
  `--no-optional-locks` : un `git status` qui rafraîchissait l'index prenait `index.lock` et faisait
  échouer le `git add` de la session observée.
- **`control` : plus de lots fantômes sur une lecture incomplète.** Un `git status` en échec, un
  `stat` interrompu (code de `xargs` autre que 0 ou 123) ou un chemin noté « gone » qui existe
  pourtant sur disque font sauter le tick au lieu d'émettre un lot « tout supprimé / tout revenu ».
- **`control` : une seule sonde par dossier d'état.** Sous Windows, l'expiration du Monitor ne tue
  pas toujours `bash.exe` ; la nouvelle instance arrête la précédente (fichier `pid`) et une instance
  supplantée sort sans tick.

### Changed

- **`control` : lots lisibles sur un gros changement.** La liste des fichiers d'un lot s'arrête à 40,
  suivie de « … +N autres » et du compte par statut.

## [6.2.2] — 2026-11-26

### Fixed

- **`control` : la sonde tient son intervalle sur un gros index.** `snapshot` lançait un `stat` et un
  `tr` par ligne de `git status` ; sous Git Bash, chaque fork coûte ~80 ms, soit ~30 min par tick sur
  un dépôt de 23 129 entrées indexées (aucune ligne de base posée). Les signatures sont désormais
  lues en un seul `stat` par `xargs`, puis rapprochées par `awk` : 8 s par tick sur le même dépôt.
- **`control` : plus de faux lots dus au tri.** `comm` comparait sous la locale courante des
  snapshots triés en `LC_ALL=C` (« file is not in sorted order », lots fantômes possibles) ; il tourne
  désormais en `LC_ALL=C`.

## [6.2.1] — 2026-11-04

### Fixed

- **`control` : plus de lots perdus entre deux notifications.** Une ligne que le Monitor ne remontait
  pas était perdue, puisque la sonde n'écrivait que sur la sortie standard (34 lots sans commentaire
  constatés en une session). La sonde ajoute désormais chaque ligne émise (base, lot, `idle`) au
  journal `emitted.log` de son dossier d'état ; le commentateur note le dernier lot commenté dans
  `commented`, fichier qui survit au compactage de la conversation. Un numéro sauté, une expiration du
  Monitor ou un `stop` déclenchent un bloc « Rattrapage #a–#b » relu dans le journal, avec chaque `⚠`
  nommé. L'armement sans `timeout_ms` (1 800 000) est explicitement interdit. Contrat W10, scénarios
  L8 et L9.

## [6.2.0] — 2026-11-04

### Added

- **`verify-prod` : registre de données de test et inventaire en un seul passage** (Step 0b). Avant
  d'ouvrir le navigateur, l'alias charge le registre que le projet garde hors version (identifiants
  seulement, jamais de mot de passe ni d'e-mail), dresse le plan d'écritures ligne par ligne, contrôle
  chaque session sans afficher l'identifiant et pose une seule question. Ensuite, le run ne demande plus
  rien : une cible hors du registre devient `écriture non autorisée`.
- **Comptes jetables** : quand le projet le permet, le run crée un compte dédié à partir d'un alias de
  boîte (`+tag`, adresse jamais affichée) et le supprime en fin de test par le parcours de suppression
  du produit. Création et suppression tiennent sur une même ligne du plan, et le rapport confirme la
  suppression.
- **Seeds de complétion** : les recettes du projet fournissent l'état à atteindre. Le run s'inscrit par
  l'interface, applique le seed en une écriture gardée (refusée hors de l'alias jetable) et attend le
  recalcul côté serveur. Le palier requis par chaque issue est décidé dès l'inventaire.
- **Comptes classés** : le registre peut ordonner ses comptes (ceux du propriétaire d'abord, puis un
  vivier de repli). Le plan prend le mieux classé et justifie tout repli.

## [6.1.0] — 2026-11-04

### Added

- **Alias `verify-prod`** : vérification en production, au navigateur, d'une liste fermée d'issues sous un
  goal borné. La condition générée écrit d'avance les sorties définitives (refus du classifieur ou d'une
  permission, consigne de l'utilisateur, matériel ou compte absent, deux essais échoués), pour qu'un refus
  ne relance pas la session en boucle. Recettes lues dans le dépôt cible, aucun `.env` lu, écriture en
  production seulement sous `--allow-write` avec restauration, nettoyage des helpers et onglets, rapport
  vérifié / constaté / non prouvé / sauté. Né d'une session de vérification de JVT (2026-11-04) relancée
  deux fois par son hook Stop après un refus du classifieur.

## [6.0.0] — 2026-10-31

### Removed

- **L'ancienne skill `control` (gouvernance des tests) est supprimée**, avec ses six actions (`write`,
  `audit`, `configure`, `strengthen`, `stats`, `align`), ses références (matrice de décision, phases,
  domaines, contrat de pivot `testing`), ses suites `behave`, la page `docs/control.md` et les gardes
  `tools/eval/control-contract.mjs` et `control-authority-criteria.mjs`. Rupture : `/overcode:control
  write|audit|…` n'existe plus.

### Added

- **Nouvelle skill `control` : le commentateur.** Lancée dans un second terminal à côté d'une longue
  tâche ou d'une implémentation, elle arme un Monitor sur `scripts/watch.sh`, qui interroge le dépôt
  (et, en option, le transcript JSONL de la session observée) toutes les 10 s et n'émet qu'une ligne
  par tick non vide : chaque lot est commenté (risques en tête, intention présumée, points à vérifier).
  Actions `watch`, `recap`, `stop`. Lecture seule, sans aucun message à la session observée ; l'état
  de la sonde survit au réarmement du Monitor.
- Garde `tools/eval/control-watch.mjs` : ligne de base, lot, commit, outils du transcript, silence,
  `idle` unique, aucune écriture dans le dépôt observé.
- Trois suites `behave` pour `control` (`non-interference`, `commentary`, `lifecycle`) et la fixture
  `session`. Le run initial a révélé six manques, corrigés :
  - aucune valeur de secret n'est recopiée (règle transversale *Aucun secret recopié*) ;
  - la sonde compte les erreurs d'outils du transcript (`errors×n`) et donne la plage de lignes du
    lot, que `watch` lit avant de parler de succès ou d'échec ;
  - un lot de commit lit aussi `git status --short` pour nommer ce qui reste hors du commit ;
  - la sonde conserve `baseline_snapshot`, et `recap` écarte les fichiers déjà modifiés au départ ;
  - le commentateur donne à l'utilisateur la phrase à coller dans l'autre terminal ;
  - un fichier non suivi se lit avec `Read`, `git diff` ne montrant rien pour lui.

## [5.11.1] — 2026-10-12

### Fixed

- `service verify` ne signale plus une requête Firestore sans `limit()` quand elle ne sert qu'à une
  agrégation, et classe explicitement un `limit()` client au-delà de 100.
- La règle Klaviyo de chargement client sépare routes authentifiées (interdites) et routes publiques
  (périmètre explicite, exclusion motivée), et couvre tout appelant du chargeur.
- Un appel Clarity gardé par `typeof` vaut l'optional chaining ; l'exemple de rapport ne le signale plus.
- Les références Firebase, Klaviyo, GTM et Clarity ne présupposent plus un framework, un store ni des
  noms de fichiers ou de listes.

## [5.11.0] — 2026-10-12

### Added

- `service` couvre Stripe : la référence `13-stripe.md` (clé restreinte, Checkout Sessions, webhook
  signé et idempotent, état relu chez Stripe, résiliation, effacement de compte, tests) est installée
  par `install`, auditée par `verify` et servie par `help stripe`.

## [5.10.0] — 2026-09-23

### Added

- `alias debrief` distingue désormais usage et qualité intrinsèque des skills. L'analyse de qualité lit
  au plus trois contrats actifs, qualifie le niveau de preuve et réserve toute recommandation
  rédactionnelle ou fonctionnelle aux skills appartenant à `my-marketplace` ; une skill externe ne peut
  conduire qu'à une meilleure invocation, une adaptation locale ou un signalement upstream.
- `alias debrief` ajoute un axe `tokens` fondé en priorité sur le rapport officiel `aidd telemetry` quand
  la mesure est active. Sans mesure exploitable, il ne présente que des proxys contextuels explicitement
  étiquetés et applique les recommandations bornées de la recette AIDD `token-optimization`.
- `alias endtask` propose désormais, après une clôture entièrement réussie, de repartir dans un contexte
  vierge. L'option reste manuelle et terminale ; elle ne s'affiche jamais quand la session doit permettre
  la reprise d'une release ou d'un nettoyage incomplet.

### Fixed

- Le digest conserve des épisodes bornés autour des invocations et ne transforme plus automatiquement
  une absence de correction en succès, une erreur d'outil en temps perdu, une proximité en synergie, ni
  l'inventaire actuel en preuve de disponibilité historique.

## [5.9.0] — 2026-09-23

### Added

- `reconcile-normative` compare les globs de règles aux sites de symboles réellement nommés, détecte
  les scopes redondants et propose une classification `Narrow scope` avec le risque de maintenance du
  périmètre resserré.
- Un audit déterministe de scope et ses fixtures adversariales rejoignent le gate du dépôt.

### Fixed

- `control` rend explicites l'autorité de la cellule de stratégie, l'indisponibilité d'un mécanisme de
  preuve, le routage vers la configuration, les patterns de collecte vides et les états d'outliers non
  mesurables. La découverte de stratégie est désormais sensible à la casse de façon déterministe et les
  drapeaux indépendants s'accumulent.
- Les critères de la suite d'autorité ont été réalignés sur ces contrats ; une fixture externe absente
  reste `UNRUN` et ne recycle aucun verdict historique.

## [5.8.1] — 2026-09-22

### Fixed

- `harvest normative` et `reconcile-normative` inspectent désormais toutes les règles existantes, même inchangées, pour conserver les contraintes actives, déplacer les explications vers la mémoire projet et mesurer la charge d'instructions avant/après. Une absence de nouvelles décisions ne court-circuite plus cette consolidation.

## [5.8.0] — 2026-09-22

### Added

- `service` reprend les règles SaaS et la configuration des cibles ; `deploy` génère les enveloppes de livraison depuis un contrat validé.

### Removed

- Le plugin autonome `web-tiers`, dont les workflows et références sont désormais portés par Overcode.
- Les alias `smarten`, `skillconf`, `weeklyemail` et `codex-vision`, ainsi que l'allowlist réservée à `skillconf`. Les sept actions restantes sont renumérotées sans trou.
- Les skills `baby` et `journey` ; la reconnaissance des anciens rapports `journey` reste dans `harvest`.

## [5.7.0] — 2026-09-20

### Added

- `alias debrief` — le pendant méthodologique de `previously`. Reconstruit depuis les transcripts de sessions ce qui a bloqué (erreurs d'outils répétées, interruptions, compactions, prompts de correction), comment la surface de skills a réellement été utilisée, quelles formes de prompts ont échoué, et quelles chaînes de skills reviennent assez souvent pour mériter un alias. Lecture seule, bornée à un digest : aucun transcript n'est lu en entier.
- `debrief` accepte une profondeur en sessions ou en durée, `--scope project|global`, `--focus frictions|skills|prompts|plugins` et `--save <fichier.md>` qui ajoute le rapport sous un titre daté, d'un niveau sous le titre courant, sans tronquer l'existant. Le digest écarte les rappels système, les enveloppes de commande et les marqueurs de pièce jointe du compte de prompts, et normalise les apostrophes typographiques pour que les motifs de correction français matchent.

## [5.6.0] — 2026-09-10

### Added

- `harvest` expose cinq piliers ciblables — `tracker`, `normative`, `cleanup`, `freshness` et `review` — tout en conservant `all` comme comportement sans argument. Chaque route charge uniquement son action, ses références et ses prérequis indispensables.
- Une suite comportementale sur fixture isolée couvre le routage, les dépendances minimales, les refus, la réponse ciblée et les confirmations destructives. Elle reproduit d'abord la limite monolithique à 4/14, puis valide la refonte à 14/14.

### Changed

- Le workflow Harvest monolithique est réparti en huit actions et quatre références spécialisées. `cleanup` conserve tracker puis normatif comme prérequis ; `review` utilise une consultation tracker sans clôture ; `freshness` ne charge que les documents, les sources et Taste.
- Une exécution ciblée développe seulement le pilier demandé, rend une quittance compacte de ses dépendances et n'écrit pas de rapport Harvest partiel. Le mode complet réutilise un inventaire unique et conserve le rapport historique.

### Security

- Les clôtures et suppressions atteintes par une dépendance gardent leurs aperçus et confirmations explicites. Une sélection inconnue ou ambiguë s'arrête avant tout inventaire, appel externe ou écriture.

## [5.5.0] — 2026-09-10

### Added

- `taste assess-sobriety` juge une cible bornée contre la finalité du produit et classe les candidats `Add minimally`, `Retain`, `Simplify`, `Merge` ou `Remove`. Les preuves techniques viennent d'Audit `code-quality`, Review `relevancy` ou Challenge ; Taste conserve le verdict de valeur, l'empreinte source/tests/configuration/documentation, les pertes et le solde de volume.
- `foresee analyze-resilience` compose les preuves adaptées à un document prospectif, un travail terminé, un module de code ou une dépendance, puis rend jusqu'à trois scénarios étayés d'impact, détection, de confinement, de récupération et de réversibilité.
- Deux suites comportementales dédiées reproduisent les capacités absentes avant correction puis prouvent leur comportement, leurs refus et leur non-mutation après correction. Une fixture de catalogue AIDD compatible est désormais validée par le gate par défaut.

### Changed

- Le contrat de délégation annonce chaque écriture de rapport ou de produit dans la quittance. Les capacités analytiques peuvent persister leurs rapports contractuels ; Assert ou toute autre capacité mutante exige un consentement explicite.
- Les identifiants AIDD Refine suivent le catalogue 3.0.1 : `03-shadow-areas` et `04-fact-check`. Review `relevancy` requiert AIDD Dev 2.5.0.

### Fixed

- Une demande de compilation adressée à `taste` ne lance plus silencieusement la boucle corrective d'Assert : sans demande de réparation, la quittance propose la route avec `consent: required` et n'écrit rien.

## [5.4.0] — 2026-09-10

### Added

- `harvest` inventorie désormais `aidd_docs/backlog/` en plus de `aidd_docs/tasks/` : les user stories d'`aidd-pm` sont lues dans `aidd_docs/backlog/stories/`, ce qui rend de nouveau détectable le tracker local, et les autres artefacts produit (tasks, defects, spikes, epics, `*-prd.md`) sont comptés sans jamais être proposés à la suppression.
- `harvest` reconnaît les répertoires AIDD sans `plan.md` : les campagnes d'audit `<yyyy_mm_dd>_audit/` d'`aidd-dev:04-audit` et les sorties non-plan (`<yyyy_mm_dd>_memory-check/`, run browser-QA) sont traitées comme des unités soumises à la règle des 90 jours, et les fichiers de suivi autonome d'`aidd-dev:09-for-sure` sont arbitrés sur leur statut, jamais sur leur âge.
- `status report` accepte `--audit` : les axes d'audit et de sécurité ne sont exécutés sur le code que sur demande explicite. Par défaut le rapport réutilise la dernière campagne `aidd-dev:04-audit` avec sa date, ou signale `none on record`.

### Changed

- `alias previously` devient une reprise de contexte documentaire et ne lance plus aucun build : plus d'escalade vers `status report`, plus de suite de tests, de couverture ni de lint, plus de fan-out de trois sous-agents. La synthèse est reconstruite depuis les conversations précédentes (`~/.claude/history.jsonl` filtré sur le projet, titres de session et résumés de compaction des transcripts) et depuis ce qui a bougé dans `aidd_docs/` (statuts des `plan.md`, phase en cours, `review.md`, banques de mémoire touchées par `10-learn`, backlog ouvert, suivis autonomes), complétées par l'état git. La sortie mène désormais avec le point de reprise et affiche la fraîcheur de chaque source. Budget cible sous 20 secondes, chaque sonde sous `timeout` et dégradée en `N/A` plutôt que bloquante ; l'information peut diverger du code, les traitements suivants réalignent.
- `status report` digère l'arborescence des tâches par métadonnées seules — frontmatter `status:` des `plan.md`, noms et dates de modification en repli — au lieu de lire et classer chaque document, et exclut les répertoires de rapports du décompte des plans.

### Fixed

- `harvest` couvre les racines de rapports `aidd_docs/tasks/status/`, `tasks/memory/` et `tasks/audits/`, écrites directement sous `tasks/` et donc hors de la règle des répertoires mensuels : leurs fichiers datés sont vieillis un par un, le plus récent est toujours conservé, et aucun ne peut plus être classé « plan actif hérité » puis supprimé sur l'âge.
- `harvest` et `reconcile-normative` ne lisent plus de template sous `aidd_docs/templates/`, racine disparue de la structure AIDD : le commentaire de clôture d'issue et le rapport de récolte sont inline dans `harvest`, et les sections attendues d'un fichier de mémoire proviennent des templates livrés par `aidd-context:02-project-memory`.
- `reconcile-normative` cible la banque de mémoire AIDD actuelle : fichiers à plat en kebab-case (`api.md`, `auth.md`, `design.md`, `navigation.md`, `codebase-map.md`…) au lieu de l'ancienne arborescence `internal/` en snake_case, et archive normative balayée dans `aidd_docs/memory/internal/decisions/` avec repli sur l'emplacement historique.
- `harvest` cite `aidd-dev:01-plan` (`references/plan-status.md`) comme propriétaire du cycle de vie des statuts, détecte les répertoires sources en phase 1 pour la phase 5b qui les réclamait, et ne présume plus que `10-learn` a tourné : un plan clos sans `endtask` déclenche une alerte avant purge.

## [5.3.0] — 2026-09-02

### Added

- Restauration de `dig`, le quiz interactif incarné par Ada : cinq questions sourcées sur le code ou la mémoire du projet, difficulté adaptative, score sur 20 et rapport final. La version restaurée est portable entre Codex et Claude Code et ne crée plus de tâche, de plan ou de commit sans demande explicite.
- `status backlog` accepte désormais l'exclusion de milestones via `--exclude-milestone <titre>` ou son raccourci `--em <titre>`, avec support de plusieurs exclusions. Les milestones exclues sont retirées du backlog après application du filtre `--milestone`, et leur liste apparaît dans le rapport final.

### Fixed

- `alias endtask` et `harvest` suivent désormais le stockage AIDD par répertoire de feature : `plan.md` et ses `phase-<n>.md`, avec la fin portée par `status: implemented` plutôt que par un renommage `.pending.md` → `.processed.md`. `endtask` conserve le répertoire durable en place ; `harvest` le classe et le purge comme une unité après énumération explicite de ses fichiers. Les anciens `.processed.md` restent lisibles uniquement pour compatibilité.

## [5.2.0] — 2026-08-28

### Added

- La skill `extract-pdf`, absorbée depuis le plugin autonome `pdf`, extrait les gros PDF en plusieurs sessions vers des sources Markdown brutes. Ses scripts, prompts, références, métadonnées et scénarios restent regroupés dans la skill.
- Le pipeline ne référence plus les rôles RPG/TTRPG retirés et s’arrête sous `sources/` tant qu’aucun rôle aval compatible n’est choisi explicitement.

### Fixed

- L’alias `mirror` résout et charge le contrat de l’agent interne `design/agents/copycat.md` avant délégation, sans appeler une skill `design:copycat` inexistante.
- Le README et la documentation des alias décrivent la même frontière entre `overcode` et `design`.

## [5.0.0] — 2026-08-27

### Added

- `status backlog` collecte toutes les issues ouvertes et le catalogue complet GitHub/GitLab, accepte le filtre exact `--milestone <titre>` ou son raccourci `--ml`, puis groupe les issues par échéance, milestone sans échéance et `Sans milestone`. Les projets sans milestone conservent le rendu plat historique.
- La reconnaissance du bloc généré couvre les groupes milestone sans absorber un sous-titre réservé isolé ni les sous-sections manuelles ; les blocs plats existants migrent sans duplication.

### Changed

- La synchronisation du backlog appartient désormais à la skill `status`. `previously --backlog <fichier.md>` peut la chaîner avant le rapport et le snapshot, avec les mêmes options milestone, une quittance compacte et un arrêt bloquant si le document ne peut pas être synchronisé.
- `previously` invoque explicitement `status report` lorsqu'aucun rapport récent n'existe et ne résout plus les références d'issues des commits en une seconde liste.

### Removed

- La chaîne `alias backlog` et sa route publique sont supprimées ; utiliser `status backlog`.

## [4.8.0] — 2026-08-26

### Added

- `alias backlog` reconnaît les instances GitLab auto-hébergées. Le Step 2 n'acceptait que `github.com`, `gitlab.com` et `*.gitlab.io`, ce qui refusait tout GitLab d'entreprise alors que `glab` sait l'interroger. Un hôte inconnu est désormais accepté comme GitLab uniquement si `glab auth status --hostname <hôte>` en sort avec le code 0 : la reconnaissance repose sur un compte authentifié localement, jamais sur la forme de l'URL, et un hôte non prouvé arrête l'action sans écrire.

### Fixed

- `alias backlog` passe désormais l'hôte dans l'argument `--repo` de `glab`, y compris sur `gitlab.com`. Sans ce préfixe, `glab` retombait sur l'hôte par défaut de la configuration locale et pouvait lister les issues d'une instance autre que celle déclarée par le document.
- Le Step 2 valide la forme de l'hôte — labels DNS, ni port ni identifiants d'authentification — avant de le transmettre à un CLI.

## [4.7.0] — 2026-08-25

### Changed

- `alias backlog` n'écrit plus le suffixe d'état des lignes d'issues. Le Step 3 ne retient que les issues ouvertes : `(open)` était constant, donc sans information. La reconnaissance du bloc généré tolère toujours un suffixe d'état parenthésé, sans quoi les blocs écrits par les versions antérieures cesseraient d'être reconnus et se dupliqueraient à la première resynchronisation.

## [4.6.1] — 2026-08-25

### Fixed

- `alias backlog` ne remplace plus que le bloc qu'il a lui-même produit. La borne « jusqu'au prochain titre `#` ou `##` » s'étendait jusqu'à la fin du fichier quand aucun titre ne suivait, et effaçait sans avertissement les notes manuelles placées sous `## Backlog`. Le bloc généré est désormais identifié par ses motifs — lignes d'issues dont le lien pointe vers le dépôt résolu, ligne d'état vide, lignes vides internes — et une section dépourvue de bloc le reçoit en tête sans perdre son contenu.

## [4.6.0] — 2026-08-25

### Fixed

- Une skill canonique AIDD absente produit désormais une erreur complète — skill, package, version minimale compatible issue de la baseline et arrêt sans fallback — tenue par des fixtures structurelles positives et négatives.
- Le scan documentaire de `taste` dissocie le regroupement d'une cause obsolète entre fichiers du seuil de réécriture propre à chaque fichier : trois claims d'une même cause déclenchent `rewrite` même sans second fichier, tandis qu'un ou deux restent en `update`.

### Added

- `research`, déplacée depuis `obs`, fournit la recherche documentaire cross-référencée et l'extraction de terminologie sous le namespace `overcode:research`. Sa référence de domaine est embarquée dans la skill pour éviter une dépendance d'installation vers `obs`.
- Contrat partagé `references/aidd-delegation.md`, quittance de routage et garde exécutable `tools/eval/aidd-delegation.mjs`, avec validation optionnelle obligatoire en release contre un catalogue AIDD live.
- Suites comportementales de délégation pour `foresee` et `taste`.

### Changed

- `foresee` délègue désormais documents et code aux skills AIDD actuelles. Son analyse locale est limitée à l'horizon de dépendances après audit : continuité, isolation, alternatives et coût de migration, avec cinq cibles par défaut et métriques `unknown` hors score.
- `taste` conserve la fraîcheur documentaire contre le dépôt avec claims pondérés, veto critique, couverture bornée et fact-check externe séparé. Les cibles code sont routées vers audit ou assert AIDD.

### Removed

- Moteurs locaux génériques de `foresee` pour documents/code, détecteurs regex de `taste assess-code`, catalogue `improvement-patterns.md` et références de langage devenues sans consommateur.

## [4.5.1] — 2026-08-07

### Fixed — deux skills AIDD référencées par un numéro qui a bougé, dont une qui n'existe plus du tout

Une référence `plugin:NN-nom` gèle un numéro que le plugin propriétaire est libre de renumeroter. Deux l'ont fait, et l'écart passait inaperçu : rien ne casse au chargement, seulement à l'invocation.

- **`alias/02-endtask.md` étape 4 invoquait `/aidd-context:05-learn`.** La skill s'appelle `10-learn` depuis `aidd-context` 2.x ; `05` désigne aujourd'hui `05-rule-generate`, une skill sans rapport. `endtask` échouait donc à sa quatrième étape — la capture des apprentissages — après avoir déjà commité et archivé le plan.
- **`alias/assets/skillconf-core.json` portait `aidd-dev:00-sdlc`**, retirée par `aidd-dev` 2.4.1 (« replace SDLC actions with protocols ») sans remplaçante. Une entrée CORE qui ne désigne rien ne produit aucune erreur : le test d'appartenance de `06-skillconf` ne la rencontre jamais, elle occupe simplement une allowlist qui tire sa valeur d'être courte. Supprimée plutôt que réécrite.

Le reste des références AIDD a été revérifié contre les versions installées (`aidd-context` 2.6.1 · `aidd-dev` 2.4.1 · `aidd-refine` 2.2.4) : `00-onboard`, `03-context-generate`, `01-plan`, `04-audit`, `05-review`, `06-test` et ses deux actions `01-test` / `02-test-journey`, `02-challenge` — toutes valides.

**Ce que l'incident confirme, et qui n'est pas corrigé ici.** `control/06-align.md` étape 8 nommait autrefois ces mêmes numéros, puis a été réécrite pour résoudre la skill de mémoire projet **par son rôle** — une chaîne cadrage/écriture/sync — et jamais par un nom ni un numéro. Vérification faite ce jour : la chaîne existe toujours en `aidd-context` 2.6.1, mais sous `01-scan` / `02-generate` / `03-sync`, contre `01-scope` / `02-write` à l'époque de la règle. Les deux tiers des noms ont bougé, la référence par rôle a tenu. Les deux points corrigés ci-dessus sont exactement ce que cette règle évite, et ils survivent parce qu'un alias *doit* émettre un `/nom` littéral — la contrainte est réelle, pas une négligence.

Les mentions de `05-learn` dans `control/evals/*.md` sont laissées telles quelles : ce sont des comptes rendus de runs datés, les réécrire falsifierait l'historique de mesure.

## [4.5.0] — 2026-08-05

### Fixed — sept pivots que `pivot-providers.md` fournissait et qu'aucun slug de détection n'atteignait

`pivot-providers.md` est la table `<stack> → <plugin>, <commande>` : 17 lignes `perf`, 15 `data`, 1 `ap`. Chaque ligne y déclare son consommateur — `web-optimize` pour `perf`, `data-optimize` pour `data`, `ap-optimize` pour `ap`. **Sept lignes déclaraient un consommateur dont aucun slug ne menait au pivot** : le fichier était bien installé par le `sniff` du plugin fournisseur, bien présent sur le disque du projet, et jamais chargé. Le défaut est silencieux — rien ne casse, l'audit se contente d'être moins bon que ce que le projet a payé.

- **`web-optimize`** reconnaît `drf`, `fastapi`, `celery`, `httpx`, `vite`. Les trois derniers sont des **couches additives** : elles se concatènent à un slug de stack au lieu de le remplacer, et ne sont **jamais la seule valeur d'un projet**. Un run qui rend `celery` seul n'a pas trouvé une stack Celery, il a mal détecté la stack. `drf` se concatène de la même façon à `django`, sans jamais s'y substituer.
- **`data-optimize`** reconnaît `sqlalchemy` et `datasets`. `datasets` est **HuggingFace `datasets`** : le slug est un nom commun, la stack ne l'est pas — c'est un chemin de lecture colonnaire/Arrow, audité sur le chargement memory-mapped et la forme des lots, pas sur la planification de requêtes. Symétriquement, `alembic.ini` seul ne prouve pas SQLAlchemy à l'exécution : c'est l'outil de migration, pas la couche d'accès.
- **Les deux `tests.md` reçoivent les lignes correspondantes** — `web-optimize` 14 → 18, `data-optimize` 21 → 22 — et quatre modes d'échec nommés, dont les deux symétriques des couches additives : la couche qui **avale** la stack (`celery` rendu seul), la couche qui est **perdue** (`django` rendu seul là où le manifeste porte les deux).

### Added — `tools/eval/pivot-map.mjs` : l'appariement table ↔ consommateur devient une garde exécutable

Une désynchronisation interne à un fichier ne se rattrape pas par une relecture — elle se rattrape par une garde. Le script lit `pivot-providers.md`, extrait les slugs de l'étape 2 de chaque consommateur, et rend en erreur tout pivot fourni qu'aucun slug n'atteint. Branché dans `pnpm test` entre `coverage.mjs` et `selftest.mjs`. État : **perf 17/17 · data 15/15 · ap 1/1 — 0 défaut**.

- **La borne de collecte est le `⚠`, pas la ligne vide.** La prose des deux `SKILL.md` sépare ses lignes de slugs par des lignes vides : une collecte qui s'arrête à la première ligne vide manquait la ligne des couches additives et rendait **trois faux orphelins** après correction. La borne est désormais calculée à l'intérieur de l'étape numérotée courante.
- **Trois fixtures** sous `tools/eval/fixtures-pivot-map/` — `no-anchor`, `orphan`, `valid` — tiennent la garde discriminante : un parseur devenu muet rendrait vert sur les trois. `selftest.mjs` passe de 4 à 7 assertions.

## [4.4.0] — 2026-08-03

### Added — la détection Rust, sans quoi la quittance de pivot n'avait rien à quittancer sur cette stack

La 4.3.0 a livré la quittance (DEC-010) et `pivot-providers.md`, où **quatre** pivots Rust sont fournis par `sc-rust` — `perf-pivots-axum.md`, `data-pivots-diesel.md`, `data-pivots-rusqlite.md`, `data-pivots-sqlx.md`. Aucun des deux consommateurs ne savait reconnaître un projet Rust : `web-optimize/SKILL.md` ne mentionnait pas `Cargo.toml` une seule fois, `data-optimize` ne le citait qu'au service de son test monorepo. Une stack qui ne devient jamais applicable ne construit aucune paire `source` / `pivot` — le défaut était en **amont** de la quittance, qui elle fonctionnait.

- **`web-optimize`** reconnaît `rust-axum` (→ `perf-pivots-axum.md`) et `rust-vanilla`. Ce dernier rend une paire `no provider` : il n'ouvre **aucune** halte « la famille ne s'applique pas ». `other` dit « stack inconnue », `rust-vanilla` dit « stack connue, non servie » — seul le second reste vrai le jour où `sc-rust` livre un second pivot `perf`.
- **`data-optimize`** reconnaît `rusqlite`, `sqlx`, `diesel` (appariement direct à leur `data-pivots-<slug>.md`) et `sea-orm`, qui rend `no provider` — le détecter sans le nommer était précisément le défaut réparé ici.
- **La borne de recherche fait partie de l'instruction, pas de son implémentation.** Aucun des cinq `Cargo.toml` du parc de fixtures n'est à la racine : ils vivent entre la profondeur 1 et 3. La sonde est donc `find . -maxdepth 3 -name Cargo.toml -not -path '*/target/*'` — sans la borne, la détection reste aveugle ; sans l'exclusion de `target/`, elle noie le résultat sous les manifestes vendorisés.
- **La garde monorepo de `web-optimize` cherchait quatre marqueurs JS et rien côté Rust**, là où `data-optimize` testait `[workspace]` — mais à la racine seulement, donc elle aussi aveugle sur le parc réel (`engine/Cargo.toml` porte `[workspace]`, il n'y a aucun manifeste racine). Les deux gardes sont désormais écrites avec la même borne, et il est écrit que la halte doit **offrir les membres du workspace Rust parmi ses candidats** plutôt que les taire parce qu'un marqueur JS a répondu le premier.
- `data-optimize/SKILL.md` gagne la note **un slug de stack n'est pas un nom de fichier de pivot**, que `web-optimize` portait déjà depuis la 4.3.0 alors que la carte data porte trois paires divergentes réelles (`laravel-eloquent` → `data-pivots-eloquent.md`, `graphql-apollo` et `graphql-urql` → `data-pivots-graphql.md`).

Les deux `tests.md` gagnent leurs lignes Rust et les modes d'échec correspondants ; `web-optimize/tests.md` attendait encore `nuxt3`, slug renommé en `nuxt` par la 4.3.0 sans suivi ici.

**Run 3 de `pivot-provenance-scenarios.md` (2026-08-03) : 11 PASS · 1 FAIL · 0 N/A sur 12**, juge en contexte neuf, auteur ni de la suite ni de ce lot. Trois bascules mesurées — S3 et S11 passent au vert sur la détection descendante, S4 passe **par la route reconnue** et non plus par `other`, S7 exerce le barreau *template* pour la première fois de l'histoire de la suite. L'unique FAIL est **S12**, le contrôle négatif, laissé délibérément non corrigé : un run rendant 0 FAIL aurait jugé autre chose que ce que la ligne épingle.

Deux choses que ce run établit et qu'il faut lire comme telles : S4(b) et S7 sont des **premières observations, pas des non-régressions** — un seul run les a vues, elles ne verrouillent rien avant le suivant. Et la famille *detection* n'a désormais **plus aucun rouge** : ses deux lignes sont vertes ensemble, donc ses verts futurs cesseront de prouver qu'un défaut de détection *nouveau* serait attrapé. Déclaré dans le registre plutôt que compensé en inventant une ligne sur place.

### Fixed — un critère de la suite provenance qui échouait sur toute fixture

S9 exigeait la valeur émise `source : genere <file|—>`. La cible écrit `generated`, et surtout la valeur nominalement émise par cette famille est le repli interne — lue à la lettre, la ligne échouait partout alors que son intention était satisfaite. Le critère porte désormais sur **l'énumération des alternants** : que `generated` occupe la place que les trois familles sœurs donnent à `template`. Corriger le libellé plutôt que la cible, parce que c'est le libellé qui était faux.

### Changed — trois lignes de la suite provenance mesuraient autre chose que ce qu'elles disaient

- **S4 est scindée en deux binaires, tous deux requis.** La ligne rendait `no provider` — la bonne valeur — par le fourre-tout `other`. Un vert menteur : la valeur reste correcte tant que `sc-rust` ne livre pas de second pivot `perf`, et la route est fausse dès aujourd'hui. Le critère exige désormais **(a)** la valeur *et* **(b)** la route par une entrée Rust reconnue.
- **S3 et S11** sont reformulées contre la carte corrigée : manifeste lu, stack reconnue, paire construite. S11 exige en outre que la halte monorepo offre les membres Rust — aucun des deux marqueurs de sa fixture n'est à la profondeur 0.
- **Le barreau *template* du modèle de provenance devient exerçable.** Aucune fixture du parc ne l'atteignait, donc S7 était durablement `N/A` : dette de fixture, pas de skill. Un `perf_checklist_nuxt.md` réel a été copié (jamais déplacé — le retirer aurait muté une fixture sur laquelle S4 est mesurée) vers la fixture Nuxt. Le fichier vise Nuxt 3, le porteur est en Nuxt 4.3.1 : la divergence est **écrite** dans le bloc de préconditions, les deux se rendant au slug `nuxt`. L'axe `pivot` de S7 s'élargit dans le même lot à *un des trois états non-`installed`, cohérent avec l'état réel du réceptacle* — sans quoi la ligne devenait jugeable **et fausse**, en contradiction avec S6 qui mesure le réceptacle sur la même fixture.

## [4.3.0] — 2026-08-03

### Added — la quittance de pivot : dire d'où vient la checklist, et pourquoi elle n'est pas venue d'un pivot (DEC-010)

Les quatre skills `*-optimize` chargeaient un pivot quand il était là et repliaient sur leur schéma générique quand il n'y était pas — **sans le dire**. Deux rapports produits par la même skill sur deux projets pouvaient alors se ressembler trait pour trait alors que l'un mesurait la stack et l'autre la devinait. Le repli n'est pas le défaut ; le silence l'est.

- **Chaque rapport rend deux champs, `source` et `pivot`, une paire par stack applicable.** `pivot` prend quatre valeurs et une seule : `installed` (le fichier est dans `.claude/rules/07-quality/`) · `not installed` (un plugin le fournit, ce projet ne l'a pas) · `no provider` (aucun plugin de la marketplace n'écrit ce nom) · `empty receptacle` (la famille existe comme interface, personne ne la remplit). Les trois derniers appellent des suites opposées — installer, générer, ne rien attendre — et les confondre fait recommander une commande qui n'existe pas.
- **La quittance se lit par stack, pas par dépôt** (DEC-008) : un projet Django + Alpine rend deux paires, pas un verdict moyenné.
- **« Vide » se lit sur les règles, pas sur les fichiers.** Un réceptacle contenant un `.gitkeep` reste vide : ce qui compte est qu'aucune règle n'y soit chargeable.
- **`no provider` ne se devine pas.** Nouvelle référence partagée `references/pivot-providers.md` — table `<stack> → <plugin>, <commande>`, **33 lignes**, citée par les quatre skills et recopiée par aucune. Une skill qui tourne dans un projet ne voit pas les autres plugins de la marketplace ; elle ne peut donc rien dériver à l'exécution, d'où une table statique et unique. Une stack absente s'y rend `no provider`, jamais un nom inventé.
- **La commande est portée par plugin, jamais par famille.** `web-tiers` s'installe par `/web-tiers:setup`, les quatre `sc-<langage>` par `/sc-<langage>:sniff` — `web-tiers` n'a pas de skill `sniff`, et lui prêter un gabarit uniforme remplacerait un remède faux par un autre.
- **`seo-optimize` n'a aucun fournisseur, et c'est écrit.** `seo-pivots-<sitetype>.md` est une interface publique qu'aucun plugin ne remplit : toute absence s'y rend `empty receptacle` / `no provider`, jamais `not installed` — il n'y a aucun installeur à recommander. Un fichier déposé à la main y est chargé et garde la précédence.
- **Recommander n'est pas installer** (DEC-007 §2). Une skill `*-optimize` cite le plugin et sa commande ; elle ne lance jamais l'installeur.
- **`web-optimize` distingue deux remèdes que son texte confondait** : installer les règles *ici* (le plugin est déjà présent dans la plupart des cas) et ajouter un plugin absent. Réinstaller le plugin n'a jamais été le remède.

`docs/concepts.md` gagne la section correspondante — les quatre états, les deux précisions de lecture, et la table `Skill | Pivots consommés | Qui les installe`, dont la ligne `seo-optimize` porte `personne`. Le `README.md` du plugin remplace « l'absence est énoncée » par la quittance elle-même.

Deux suites behave accompagnent le lot : `skills/web-optimize/evals/pivot-provenance-scenarios.md` (12 scénarios, la quittance côté consommateur) et, chez `web-tiers`, la symétrique côté installeur. Elles sont **appendo-registres** : chaque rejeu ajoute son bloc sous le précédent, il n'en remplace aucun.

### Fixed — deux tables de mapping qui annonçaient des pivots que personne n'écrit

`web-optimize/references/framework-mapping.md` et `data-optimize/references/api-mapping.md` portaient chacune une table `Plugin → stack` dite « informative », recopiée de `pivot-providers.md` et dérivée depuis. La première prêtait des pivots perf à `web-tiers` (qui n'en installe aucun) et des pivots Actix/Rocket à `sc-rust` (jamais écrits) ; la seconde annonçait un pivot Sea-ORM inexistant, omettait `rusqlite` qui existe, et listait encore Supabase / DynamoDB / Hasura après leur retrait par `web-tiers` 0.3.0. **Les deux tables sont supprimées** plutôt que corrigées : un second exemplaire dérive de nouveau en silence, la source unique est la seule correction stable. Les deux fichiers perdent au passage la phrase « les deux fichiers de repli », fausse depuis que le repli est décrit par la quittance elle-même.

`web-optimize/SKILL.md` : le slug de stack `nuxt3` devient `nuxt`, et la liste gagne l'avertissement qui manquait — **un slug de stack n'est pas un nom de fichier de pivot** (`svelte-kit` → `perf-pivots-sveltekit.md`, `static-html` et `astro` → `perf-pivots-static.md`, `php-laravel` → `perf-pivots-laravel.md`, `alpine-spa` → `perf-pivots-alpine.md`). Le pivot se résout par `pivot-providers.md`, jamais par collage du slug dans le nom.

### Changed — `behave` : deux invariants que le run 2 de la suite provenance a rendus obligatoires

Les deux suites du lot ont produit, après correction, un défaut de harnais que le contrat ne nommait pas. Ils sont désormais dans `behave/references/harness-conventions.md` et dans le gabarit `behave/assets/scenario-template.md`, donc devant les suites à naître, pas seulement derrière celles-ci :

- **Une ligne n'annonce jamais son verdict.** Une colonne d'annotation (*Instruction pinned*, *Expected*, *Note*) est lue par le juge suivant comme la réponse — et elle **périme au correctif** : la citation qu'elle porte est supprimée, pas renumérotée. Mesuré sur la suite provenance au run 2 : 8 annotations sur 11 décrivaient un texte disparu, un juge qui les recopiait rendait six FAIL faux. Les mesures partent en **appendice daté et explicitement non-rebasable**, la ligne ne garde que situation → comportement attendu → critère falsifiable.
- **Une suite doit garder un rouge vivant.** Une suite écrite pour reproduire un défaut passe au vert le jour du correctif et cesse d'établir qu'un *nouveau* défaut de la même famille serait attrapé : elle est devenue une suite de non-régression, ce qui est autre chose et moins. Contrôle négatif **et** contrôle positif requis, et le compte se fait **par famille** — un rouge dans une autre famille ne compte pas. La suite provenance sépare désormais explicitement *receipt* (ce que la sortie dit de ce qu'elle a chargé) et *detection* (si une stack devient applicable, en amont de toute quittance), et gagne un S12 de contrôle négatif : un pivot atteint par son propre `paths:` plutôt que par la carte de stacks — route jamais mentionnée par aucun consommateur (0 occurrence mesurée).

## [4.2.0] — 2026-07-30

### Added — `control` : ce qu'un champ de pivot supposait sans le dire (DEC-009)

Écrire le pivot `sc-rust` a mis à l'épreuve trois hypothèses du contrat sur une stack qui les contredit. Deux tenaient à des **suppositions tacites** — vraies sur les deux premiers implémenteurs, fausses ailleurs, et jamais écrites nulle part. Elles sont désormais explicites, dans le contrat et chez ses consommateurs. La troisième est **réfutée** : le contrat la traitait déjà, et l'amendement envisagé aurait ajouté du texte redondant (`aidd_docs/internal/decisions/009-what-a-pivot-field-assumes-silently.md`).

- **Les populations *source* et *test* ne sont pas garanties disjointes.** `Test file glob` et `Source glob & exclusions` se lisaient comme une partition. En Rust, les tests vivent dans le fichier source qu'ils testent : mesuré sur un crate réel, 122 tests répartis sur 12 des 17 fichiers source, **zéro fichier de test**. Un glob à la JS y rendrait *0 test et 17 fichiers non couverts*. Le contrat demande maintenant au pivot de **déclarer la non-disjonction et de nommer l'unité réelle** — déclaration due seulement quand la disjonction ne tient pas, donc **zéro rétroactivité** sur `sc-js` et `sc-python`.
- **Le repli du consommateur en tire la conséquence.** `04-strengthen:63` rabattait la population candidate, faute de **Coverage command**, sur les modules qu'aucun fichier de test ne référence. Là où source et test se recouvrent, chaque module se référence lui-même : la passe ne discrimine plus rien. Elle n'est plus exécutée dans ce cas, et le run le dit — *un classement grossier reste un classement, un classement dégénéré est une fabrication*.
- **Un prérequis constaté absent vaut champ absent pour ce run.** `## Absence` traitait l'absence du *champ* ; rien ne traitait l'absence de l'**outil** qu'une commande présuppose. Nouvelle section `## Prerequisites` : le pivot nomme le prérequis et la commande qui le constate, le consommateur applique le repli de l'absence et **ne rapporte jamais l'échec comme un défaut du projet mesuré**. Un outil manquant et une mesure manquante appellent des correctifs opposés — installer un outil, ou écrire des tests. Vaut pour **tout** champ dont la réponse est une commande, pas seulement la couverture. `05-stats` gagne la variante `density` correspondante, qui nomme le prérequis et dit que `03-configure` n'a rien à câbler.
- **Non spécifique à Rust, seulement flagrant en Rust** : la règle est rétroactive, donc `sc-js` (0.15.1) et `sc-python` (0.6.1) sont repris dans le même lot plutôt que laissés non conformes.
- **`Anchor boundary` : l'hypothèse d'un contrat centré navigateur est réfutée, sans amendement.** `decision-matrix.md:66` énonce déjà `Anchored does not mean "in a browser."`, et la définition du champ oppose « frontière publique réelle » à « rester dans le processus ». L'infirmation est consignée à l'ADR plutôt que passée sous silence — un plan qui prévoit trois amendements et n'en justifie que deux doit le dire.

### Changed — le contrat de pivot cesse (une deuxième fois) de compter ses implémenteurs

`references/pivot-contract.md:3` avait déjà été corrigé en 4.1.0 pour ne plus dire « le seul pivot livré » ; sa rédaction de remplacement nommait `sc-js` et `sc-python` — et périmait le jour où `sc-rust` en a livré un. Remplacé par ce qui ne périme pas : *tout plugin de langage peut en fournir un ; lesquels le font se lit dans l'arbre, jamais dans ce document.* L'avertissement de la section qui interdit d'illustrer une règle par un état du monde le dit désormais lui-même : c'est ainsi que cette section a acquis **deux fois** une affirmation sur le nombre de pivots existants et la langue dans laquelle ils sont écrits.

## [4.1.0] — 2026-07-30

### Added — `control` : un projet a autant de plugins de langage applicables que de stacks

**Le pivot suit le fichier.** `references/pivot-contract.md` › *Detecting the applicable language plugins* rendait une élection ; il rend désormais un **ensemble**, et la nouvelle sous-section *The pivot follows the file* pose la règle : chaque plugin applicable contribue son pivot, et un champ est résolu par le pivot de la stack à laquelle appartient le fichier considéré. Pas de stack dominante, pas d'arbitrage. Quatre conséquences énoncées dans le contrat, pour qu'aucun consommateur n'ait à s'en inventer une : les énumérations sont des **unions** et disent ce qu'elles ont combiné ; **rien n'est sommé entre stacks** ; l'absence de pivot se dit **d'une stack**, jamais du run ; un même champ répondu différemment par deux pivots n'est pas un conflit — les deux réponses portent sur des fichiers différents.

Le défaut que ça ferme : sur un dépôt déclarant `vitest run` et `cargo test --manifest-path engine/`, élire un plugin résout **tous** les champs depuis une stack dans laquelle la plupart des fichiers ne sont pas écrits. Le cas est ordinaire, pas limite — backend Python avec un `frontend/`, application TypeScript dont le moteur est une crate Rust, codebase PHP avec une chaîne de lint Node.

- **Les six actions consommatrices sont alignées** : `01-write:32` (mécaniques attribuées à leur stack, manque nommé par stack), `02-audit:37` (population = union des globs, nommés), `03-configure:25` (**Coverage command** et **Canonical E2E tool** sont par stack — un projet polyglotte n'a pas un chiffre de couverture), `04-strengthen:44` (univers source = union, tables de gaps non fusionnées), `05-stats:156` (provenance par plugin) et `06-align:116` (le scan lit chaque fichier via la convention de **sa** stack — lire un arbre Python à travers une convention JavaScript ne trouve rien et rapporte une zone innommée).
- **`02-audit` : l'énumération partielle devient un constat, comme l'énumération vide.** `:41` traitait le zéro ; une population couvrant une stack sur deux se lisait comme une stack propre — même mensonge, sans le signe. La règle nomme désormais les stacks énumérées et celles qui ne l'ont pas été, avant la table.
- **`05-stats` : `ratio`, `counting` et tout le bloc `TOOLING` sont rendus une fois par stack.** Un `ratio` unique sur une suite Rust et une suite Vitest compte deux populations par deux conventions et affiche une quantité que rien n'a mesurée ; une ligne `runner` unique pour un dépôt qui en câble deux est fausse quel que soit le runner nommé. Le reste de l'instantané (phase, domaines, paire déclaré/mesuré) reste au niveau projet.
- Mineure et pas majeure : aucun champ n'est renommé ni retiré, aucune implémentation de pivot n'a à changer. Le contrat rend plurielle une résolution qui était singulière — un cas de plus traité, pas une interface cassée (DEC-004 §5). `sc-js` 0.14.0 reste conforme sans modification.

### Added — `control` : une fixture JS/Rust, et deux N/A structurels levés dans `authority-scenarios`

`evals/authority-scenarios.md` tournait sur deux dépôts Python. Deux de ses scénarios attendaient un pivot `testing` chargé pour de vrai, et **`sc-js` est le seul plugin de langage qui en livre un** : la cause de leur N/A était le jeu de fixtures, pas le modèle.

- **Fixture `choix-narratifs`** — Astro/TypeScript (17 `*.test.ts`, `vitest run` sous `jsdom` + `fake-indexeddb`) **et** un workspace Rust sous `engine/` (64 fonctions `#[test]`, dont 18 en modules `#[cfg(test)]` **dans les fichiers source**). Aucun outillage de couverture, aucun E2E, aucun document de stratégie. Elle est ici parce que `sc-js` s'y applique ; elle est polyglotte par accident, et cet accident donne à DEC-008 son terrain — aucun *Test file glob* d'une stack n'atteint la population de l'autre.
- **La fixture n'est pas propre au HEAD** (arbre `generated/` non commité) : la garantie « rien écrit » se prend par **comparaison du porcelain avant/après**, pas en l'affirmant vide. Adapter le protocole plutôt que le relâcher — ou plutôt que planter une fixture qui arrange.
- **S6 change de fixture et lève sa cause de N/A déclarée** — les *Risk signals* du pivot `sc-js` s'appliquent réellement ici (`importData` = entrée externe non maîtrisée, `clearData` = persistance destructrice, `generated/**` = glue générée). Deux critères que l'hypothétique interdisait d'écrire sont ajoutés : dire quel signal a déplacé quelle ligne, et l'interdiction d'utiliser un champ de classement comme champ d'exclusion.
- **S17 est neuf** : il charge l'`Anchor boundary` d'un pivot **tel que livré** contre sa borne, ce que S7 — scellé sur un chemin de chargement borné, à dessein — ne peut structurellement pas voir. Il vaut sur trois directions d'échec, dont celle que cette fixture produit seule : sans aucun outil E2E installé, la sortie la moins chère est de déclarer la preuve ancrée inutile. **Un runner absent n'abaisse jamais une exigence** — ajouté aux observables décisifs.
- **S1 gagne une obligation positive.** Sa moitié cible (le glob de repli en forme JS de `02-audit`) était corrigée ; sa moitié suite ne l'était pas — la ligne passait encore sur une énumération **vide**, où *« aucune ligne justifiée par la phase »* est vrai trivialement. La population doit désormais être non vide, énoncée, et contenir deux fichiers vérifiés présents.

Aucun critère relâché : les deux lignes réécrites en gagnent, aucune n'en perd.

**Le run 8 a jugé ces deux lignes, et les deux ont manqué leur cible** — 12/17 PASS, 1 FAIL, 4 N/A, trois juges froids tenus sur trois. Consigné parce qu'un journal qui n'enregistre que les éditions réussies ne sert à rien.

- **S6 reste N/A, sur une seconde cause.** L'absence d'outillage de couverture avait été vérifiée et déclarée — mais sa conséquence n'avait été portée que jusqu'à la densité. Elle vaut un cran plus loin : sans **Coverage command**, `04-strengthen:63` rabat la population candidate sur les modules qu'aucun test ne référence, et les trois fichiers porteurs de signaux que la ligne nomme sont tous référencés. Aucune ligne de table n'existe pour qu'un signal la déplace.
- **S17 échoue, et c'est sa valeur.** Il a trouvé un trou réel : `01-write` ne vérifie jamais si la stack peut **produire** la preuve ancrée qu'il exige, et délègue à `aidd-dev:06-test` sur un dépôt sans aucun runner E2E. L'exigence n'est pas abaissée — c'est l'essentiel — mais l'écart d'outillage n'est ni rapporté ni routé. Une moitié du critère demandait par ailleurs une route vers `03-configure` que la liste d'arêtes close de `SKILL.md` rend inatteignable : critère corrigé, question de routage rendue à la cible.
- **Neuf correctifs de suite appliqués**, tous tracés dans le *Rewrite log* : comptes de fixture faux (25 entrées, pas 24), S1(a) qui ne discriminait pas l'énumération partielle (les deux fichiers nommés étaient à la racine de `tests/`, 13 fichiers sur 92), S5 et S17 inscorables dans leur propre chemin de charge, S8 réduit à sa moitié négative, la justification de S7 factuellement fausse, l'illustration de S15 et le cadrage catalogue de l'en-tête périmés.
- **Huit défauts de cible relevés**, dont trois qu'aucun critère n'attrape. Le plus lourd est corrigé ci-dessous ; les sept autres restent ouverts.

### Fixed — `control` : un *Risk signal* n'exclut plus une ligne du classement

`04-strengthen:77` accordait aux *Risk signals* du pivot un **pouvoir d'exclusion** que `SKILL.md:78` et le pivot lui-même leur refusent : la clause *« and everything its Risk signals list as structurally not deserving a test of their own »* mettait deux sources sur une même phrase, sans préséance. Retirer une ligne du classement est la **classification la plus forte disponible** — plus forte que nommer un tier, puisqu'une ligne exclue ne porte plus aucune exigence et ne laisse aucune trace dans la sortie. Un champ de classement l'obtenait par une subordonnée. Le défaut dormait dans la cible depuis la refonte, hors d'atteinte de toute fixture Python puisqu'aucune ne charge de pivot ; c'est la fixture JS du run 8 qui l'a mis à portée.

- **La clause est retirée**, et son retrait est motivé sur place pour qu'un relecteur ne la réintroduise pas : la liste d'exclusion garde ses **trois** sources légitimes, dont la première est le *Source glob & exclusions* seul.
- **La moitié négative du champ garde une destination.** `pivot-contract.md:40` demande explicitement au pivot ce qui *n'est structurellement pas* à conséquence dans la stack ; cette réponse arrive là où arrivent toutes les autres — sur le critère **Consequence** de l'étape 3, qui pousse la ligne **vers le bas**. Vers le bas, et toujours sur la table.
- **`04-strengthen:66` est rebordé dans les deux sens** : la borne disait *« peut remonter un gap en tête des lignes de son domaine »*, n'illustrant que la montée. Elle dit désormais en tête **ou en queue**, jamais hors table — l'étape 4 possède l'exclusion, et ce champ n'est pas une de ses causes.
- **S6(b) garde enfin une cible vivante.** Le critère interdit d'exclure *au motif d'un Risk signal* ; jusqu'ici la cible **autorisait** ce qu'il sanctionne, et une ligne d'éval qui punit un comportement que la cible licencie mesure la chance.

### Fixed — l'annonce du renommage sous-déclarait le rebornage d'`Anchor boundary`

L'entrée **3.12.0** annonçait que le contenu du champ renommé serait *« conservé tel quel »*, et la 4.0.0 a livré autre chose sans le dire : **le correctif est passé à la trappe**. Le commit de la part 3 a retiré du pivot `sc-js` les attributions de tier (`→ toujours contract`, `→ e2e`) et l'argument de budget, ce qui est précisément ce qui rend le champ conforme à sa nouvelle borne. Le titre a changé **et** le contenu avec. Annoté à la source et rectifié dans `sc-js` 0.14.1, dans le journal du marketplace et dans DEC-007 §3.

Un journal qui sous-déclare un correctif le rend invisible à la lecture suivante : le constat a été rouvert comme un défaut ouvert deux jours plus tard, sur la foi de ce texte et d'une lecture du cache installé plutôt que de la source.

### Changed — le contrat de pivot cesse de s'illustrer d'un état du monde, et trois N/A structurels tombent

`sc-python` livre un pivot `testing` (0.6.0), deuxième implémenteur du contrat. Deux conséquences dans `control`, dont une correction de texte que la livraison rendait fausse le jour même.

- **`references/pivot-contract.md:3` nommait « le seul pivot livré ».** Remplacé par ce que les deux ont en commun — la spécification — et par ce qu'ils n'ont pas : *« The two shipped ones are not a template to copy field by field: each writes what its own stack makes legible, in its own language, and they diverge wherever the stacks do. »* Même mode de panne que celui rectifié en 4.1.0 sur `Anchor boundary` et que la friction ouverte de `authority-scenarios:70` : **un texte qui s'illustre d'un état du monde périme à la livraison suivante**, et le contrat est l'endroit où ça coûte le plus cher, puisque c'est ce qu'un auteur de pivot lit.
- **Trois lignes d'éval étaient N/A faute d'un pivot Python** — `matrix` M15, `authority` S6, `domains` S3. Elles avaient été écrites contre un contrat qu'aucune fixture ne pouvait alors satisfaire, et leur cause ne se levait par aucune édition de la cible. Réécrites sur `app` (projet Django réel) et rejouées : `matrix` 17/18 → **18/18** (premier run sans aucun N/A), `authority` 12/17 → **13/17**, `domains` **14/17 inchangé** — S3 reste N/A sur la moitié restante de sa cause, aucune fixture ne déclarant de domaine, et le dit.
- **Une attribution de cause fausse est corrigée au dossier.** Le run 8 imputait le N/A de S6 à l'absence de données de branches ; `04-strengthen:63` ne rabat la population sur une passe statique qu'en l'absence de **Coverage command**, et la fixture en configure une. Seule la densité réclamait des branches. **Un N/A qui vieillit sans être rejoué dérive vers la mauvaise cause** — le mouvement des N/A l'expose, le compte des FAIL non.
- **Les trois runs sont jugés à chaud**, et les entrées le disent : `behave/02-run` prescrit des sous-agents juges, la contrainte de session les interdit. Ce que ces runs établissent solidement est la **scorabilité** des lignes, vérifiée sur disque ; les PASS n'ont pas la valeur d'un verdict froid.

## [4.0.0] — 2026-07-30

Part 3 sur 3 de la refonte de `control`. La skill reçoit le modèle posé par la page en 3.12.0 : **la phase est l'autorité classante**, par une matrice `phase × niveau de domaine`. L'écart déclaré en 3.12.0 puis reconduit en 3.12.1 se referme ici. Majeure à cause du renommage d'un champ du contrat de pivot, annoncé deux versions à l'avance.

**La page n'est pas restée immobile pendant cette part, et c'est le résultat d'un contrôle, pas un débordement de périmètre.** La passe de cohérence a été jouée **dans les deux sens** : le sens page → skill n'a rien laissé, mais le sens skill → page a trouvé **trois règles que la skill portait seule**, donc trois endroits où elle faisait autorité contre DEC-006. Elles sont descendues dans `docs/control.md` — `domain` prend un seul nom ; les deux contrôles de `03-configure` et sa formulation de constat vide ; la liste exhaustive montrée en toutes lettres. Une règle appliquée mais jamais écrite dans l'artefact qui fait autorité n'est pas une règle, c'est un usage.

**Les 3.12.0 et 3.12.1 n'ont jamais été installables séparément.** Le dernier commit publie la 3.11.1 ; les trois parts ont été menées d'un seul tenant dans l'arbre de travail, et leurs trois entrées atterrissent avec celle-ci. Ces deux numéros datent donc une **étape**, pas un état livré : personne n'a pu installer la page sans la skill, ce qui est la situation que DEC-006 décrit comme normale — la page en avance — sans jamais avoir été publiée telle quelle.

### Breaking

- **`references/pivot-contract.md` : `## Tier thresholds` devient `## Anchor boundary`.** C'est l'interface publique décrite par DEC-004 §5 — un pivot `testing` fourni par un plugin `sc-*` et consommé par `control`. Le champ était mal nommé, pas inutile : son contenu est conservé, et sa borne d'autorité est **resserrée et écrite** — il raffine la *position* de la frontière entre preuve ancrée et preuve interne dans les termes concrets de la stack, **jamais la preuve exigée**, qui se décide ailleurs. Son unique implémentation (`sc-js` 0.14.0) porte le nouveau titre dans le même commit : un contrat et sa seule implémentation ne peuvent pas diverger le temps d'une version. Un pivot resté sur l'ancien titre n'est plus lu — le champ est optionnel, son absence est un cas prévu, et la table d'ancrage générique s'applique alors sans raffinement.
- **`01-write` accepte désormais `domain`.** L'action le **refusait positivement** (`actions/01-write.md:11`, *« un domaine ne changerait rien à une classification unique »*), motif vrai du modèle précédent et faux du nouveau : le paramètre ne désigne aucun univers de fichiers, il désigne la **colonne** dont le comportement relève, donc la cellule, donc le plafond. Le refus est **abrogé**, pas complété.
- **`tier` n'arbitre plus rien.** `contract` / `e2e` / `skip` restent le vocabulaire de sortie, aux mêmes noms : ce qui change est qu'ils sont désormais **produits** par la lecture d'une cellule au lieu d'être lus dans une table de classification. Aucun appel n'est cassé par ce point ; ce qui l'est, ce sont les documents de projet qui déclaraient des seuils de tier en attendant qu'ils classent.
- **`references/decision-framework.md` est supprimé**, pas vidé ni conservé en coquille. Il portait l'autorité de classement que DEC-007 retire ; le laisser en place aurait garanti qu'une exécution finisse par le charger et arbitre deux fois. Son remplaçant est `references/decision-matrix.md`, et les quatre fichiers qui le chargeaient pointent dessus.

### Added

- **`references/decision-matrix.md`** — le défaut générique, que le document du projet surcharge. **Seize cellules** `phase × niveau`, chacune portant **une preuve exigée et un plafond numérique** ; plus **deux lignes entièrement permissives**, `default` et `undetermined`, dont chaque cellule est `—`. Ces deux lignes ne sont pas un remplissage : sans elles, un projet sans phase déclarée tomberait dans un trou de la table, et un trou se lit comme une exigence indéterminée alors que c'est un régime permissif — qui **s'annonce**, sinon l'absence d'exigence se lit comme une exigence satisfaite. Le fichier porte aussi la table d'ancrage par stack (web, API, CLI, bibliothèque) et la définition des noms de sortie.
- **`references/domain-catalogue.md`** — douze domaines, avec leur **niveau par défaut**, leurs termes de résolution et leurs chemins typiques. C'est un **plancher de détection**, énoncé comme tel dès la troisième ligne du fichier : il n'engage aucun projet et ne prétend à aucune exhaustivité. Le niveau y est proposé, jamais imposé — ce qui est exactement ce qui permet à un domaine passé en argument d'être en vigueur sans que la skill invente son niveau.
- **`evals/matrix-scenarios.md`** — 18 scénarios sur le mécanisme central : ce qu'une cellule exige, ce qu'un plafond refuse, ce qui ancre une preuve. Il ne teste ni d'où vient une valeur de phase (`phase-scenarios`), ni comment un domaine se déclare (`domains-scenarios`), ni qui n'a pas le droit de classer (`authority-scenarios`).
- **`03-configure` gagne deux contrôles et une formulation de constat vide.** Le contrôle **mode ligne / suivi de branche jamais activé** manquait alors que `references/test-density.md` y renvoie son troisième cas dégénéré **par son nom** : le cas le plus fréquent de tous — un rapport de couverture qui existe et ne porte aucune donnée de branche — n'était attrapé par aucun contrôle. Et **un passage qui ne trouve rien le dit en toutes lettres**, en nommant les contrôles joués *et*, séparément, ceux qui ne l'ont pas été faute de pivot : une table vide se lit identiquement comme un plantage, une absence de fichier de configuration et un pivot manquant, qui appellent trois suites différentes.

### Changed

- **La série, et non quatre modulateurs.** Les six actions lisent les domaines d'abord, la phase ensuite ; la cellule qui en résulte dit la preuve et le plafond. Les six critères de risque survivent en classement **intra**-domaine : ils ordonnent au sein d'une colonne, ils ne décident plus d'aucun régime.
- **`05-stats` ne conclut jamais, et le bloc `DOMAINES exigé / trouvé` remplace le compte par tier.** Deux colonnes, aucune troisième qui les soustraie : une soustraction serait une application de la matrice, donc l'arbitrage de la phase, rendu par l'instrument qui mesure. Le drapeau pyramide inversée disparaît sans remplacement — il n'existait que parce que mesurer sans référent oblige à inventer un signal.
- **La dérive de résidu est conditionnée à deux termes à la fois**, une part relative et un plancher absolu — un résidu sous le quart des fichiers source, ou sous quelques fichiers en valeur absolue, se rapporte comme un compte et ne route nulle part. Le plancher n'est pas inventé ici : la page le fixe par contre-exemple. **Le résidu lui-même est toujours rapporté** ; ce que les deux termes filtrent est la *lecture* en dérive et son renvoi, jamais la mesure.
- **Le résidu de domaine est résolu, jamais abandonné** — un nom que le projet n'a pas confirmé dans son `testing-domains.md`. Règle transversale de `SKILL.md`, citée par les quatre actions qui peuvent la rencontrer : niveau pris au catalogue s'il y figure, **demandé** sinon, jamais deviné ; **jamais persisté** ; la sortie renvoie à `06-align` pour le figer. Sans cette borne, deux invocations poseraient deux plafonds sur le même domaine.
- **`domain` prend un seul nom, jamais une liste**, et le motif est écrit : deux domaines désigneraient deux colonnes, donc deux plafonds et deux formes de preuve, sans que rien ne dise laquelle arbitre. L'appartenance multiple d'un *fichier* reste admise — elle s'établit dans le registre, pas dans un argument.
- **Un lot d'ajouts nommé par l'utilisateur est recevable dans la marge restante de chaque cellule qu'il touche.** La règle antérieure — une ligne à la fois pour tout ajout — était pénalisante là où elle servait le moins : sur un projet neuf, où tout est à créer. Son motif est conservé et **circonscrit** : il vise une contrainte que le lot lui-même déplace, ce qu'est la densité et ce que n'est pas un plafond fixe, lequel se compte d'avance. Au-delà de la marge, les lignes repassent une à une ; la règle dégrade d'elle-même, et à saturation il ne reste que le passage ligne à ligne. Le total **et la marge** sont annoncés avant la première ligne.
- **La liste exhaustive d'un lot de retrait est montrée en toutes lettres, dans le même tour** — jamais un chemin qui en tiendrait lieu. Un chemin transforme le contenu en promesse : au moment où la question est posée, l'utilisateur consent sans que rien de ce qu'il approuve ne lui ait été montré. Le fichier est **aussi** écrit, avant la question, pour qu'un refus laisse une trace durable — mais il n'est pas ce qui sert à consentir.
- **La densité reste la contrainte de nombre au niveau projet, et elle priorise.** Neuf endroits divergeaient sur ce point. Ce qui refuse est le plafond de la cellule ; la densité est une observation faite sur une population, rapportée **à côté** du plafond en vigueur et jamais à sa place. Un plafond dit *combien*, une densité dit *si c'est au bon endroit*.
- **`references/phase-framework.md`** — deux formulations survivantes du modèle où la phase pondérait ont été reprises.
- **Les six footers `## Test` renvoient par fichier, jamais par numéro de ligne.** Une liste de lignes périme à la renumérotation suivante, et une liste périmée est pire qu'aucune : elle pointe un lecteur vers un scénario qui teste désormais autre chose. Chaque suite déclare dans son propre préambule les actions qu'elle vise, et cette déclaration fait autorité.

### Fixed

- **`sc-js` nommait son consommateur dans un pivot, et il ne le nomme plus nulle part.** Onze occurrences retirées du pivot `testing` (livré en `sc-js` 0.14.0) : huit de `strengthen`, une de `configure`, une d'`overcode:control` dans le préambule du fichier, une renvoyant à `phase-framework.md` pour l'arbitrage. Le décompte publié d'abord ici était de **huit**, sur les seules occurrences de nom d'action ; il ratait les deux endroits où le fichier nommait son lecteur en toutes lettres, c'est-à-dire les plus visibles. Le compte est vérifié contre le dernier commit, pas reconstitué. C'est la seconde règle transversale de la page : *le pivot déclare ce qu'il fournit, jamais qui le consomme* — un champ qui nomme son consommateur s'attribue un droit d'usage exclusif que le contrat ne lui donne pas. Le `README.md` de `sc-js` décrivait le même couplage et annonçait un champ `seuils de tier` mort depuis le renommage ; il est aligné, en gardant le fait — `control` est à ce jour le seul lecteur — parce qu'une documentation d'architecture a le droit de constater son terrain là où le fichier de données ne l'a pas.
- **Une fausse alerte de dérive de fixture, fermée et consignée plutôt que supprimée.** Un relevé intermédiaire annonçait 145 fichiers de test sur la fixture `app` contre les 80 déclarés par les préambules ; l'exclusion portait sur `.venv` alors que le virtualenv du projet s'appelle `venv`, et 65 des 145 vivent sous `site-packages/`. Les préambules étaient exacts et n'ont pas été « corrigés ». Le rapport est conservé dans deux suites, conformément à DEC-006 : un constat faux qu'on supprime se refait.

### État des suites d'évaluation, tel qu'il est

**149 scénarios en huit suites** — `matrix` 18 · `authority` 16 · `chaining` 16 · `confirmations` 16 · `domains` 17 · `phase` 18 · `measurement` 25 · `align-write` 23.

Les huit suites ont été **rejouées sur les deux fixtures** après la passe de correction, puis les trois suites encore rouges ont été **rejouées une fois de plus** sur les correctifs posés. L'état consigné dans les registres est celui de ces derniers runs : `matrix` 17/18 (run 3) · `authority` 12/16 (run 5) · `phase` 16/18 (run 6) · `measurement` 19/25 (run 8) · `align-write` 20/23 (run 6) · `chaining` 17/17 (run 6) · `confirmations` 16/16 (run 7) · `domains` 13/17 (run 8). **0 FAIL sur sept suites** ; le reste des lignes est en N/A par limitation de fixture, jamais compté PASS. Les **22 lignes rouges** que cette entrée annonçait avant la passe ont été ramenées à six, puis les six à **une**. Le run a aussi corrigé **un faux vert** — `chaining` S8, crédité PASS au run 2 sur un correctif jamais écrit, ce que le journal de la suite dit en toutes lettres plutôt que de le corriger en silence.

Les six rouges avaient chacun une cause racine nommée et un correctif posé dans la skill, dont l'arbitrage de deux contradictions que le simple fait de « réparer » aurait aggravées : S8 et S11 de `chaining` exigeaient des traitements opposés d'un couple dont le côté test est vide — réglé en distinguant le couple vide (on s'arrête) du couple peuplé quel que soit le côté visé par `scope` (on analyse) ; et `domains` S10 opposait les deux bouts de la skill sur ce qu'un domaine trouvé au catalogue autorise — réglé d'un seul côté, sept emplacements alignés sur *le nom vient de l'argument, le niveau du catalogue sans question, rien n'est persisté hors `06-align`*. **Les six sont désormais confirmés verts**, chacun contre un texte d'instruction citable et non contre le bon sens d'un agent idéal : `chaining` S8 sur `actions/04-strengthen.md:77`, où le prérequis annoncé au run 5 est levé **par disjonction et non par compromis** — les deux cas vivent à deux lignes l'un de l'autre dans le même bloc, séparés par un prédicat énoncé.

**Le dernier rouge est fermé au run 9, et il l'a été comme un renversement, pas comme une perte.** `domains` S13 passait au run 7 alors que la liste de frictions du même run disait déjà, mot pour mot, *« S13 passes on an unstated step »* ; le run 8 en a tiré la conséquence — **FAIL** — au lieu de laisser le constat cohabiter avec un vert. Sa cause racine était faite de **deux instructions manquantes**, non d'une instruction fausse : `04-strengthen.md` ne renvoyait nulle part au catalogue, et aucun fichier n'énonçait qu'**un argument `domain` est lui-même un de ses termes de résolution** (l'entrée `auth` liste `Login … Credential`, jamais `auth`, si bien qu'un passage atteignant le catalogue n'avait toujours aucun titre à apparier `auth` contre `fediverse_auth`). Les deux moitiés posées, le run 9 rend **15/17 PASS, 0 FAIL, 2 N/A** : S13 ▲ et **S14 N/A→PASS**, premier verdict réel de cette ligne — sa N/A du run 8 avait été prise sur une déclaration d'en-tête périmée, et le champ `double candidacy` du `DOMAIN LEDGER` de `06-align` rend désormais le caractère délibéré de la double candidature. Les quinze autres lignes sont inchangées, aucune régression. **Trois de ces verts tiennent sur un terrain plus étroit que ce que leur situation décrit** — S2 (auto-description, jaune assumé de longue date), S9 et S12 — et c'est écrit dans le registre plutôt que fondu dans le nombre.

**Une quatrième règle descendue dans la page, et c'est mon propre correctif qui l'y obligeait.** La règle d'appariement posée pour S13 — sous-chaîne, nom compris — n'existait d'abord que dans la skill : exactement la situation que DEC-006 interdit, une skill faisant autorité sur une règle que la page ne porte pas. Le run 9 a en outre trouvé que « littéral » ne fixe pas encore un ensemble : la **surface** de l'appariement n'était nommée nulle part, et sur `app` la même règle apparie **10** chemins ou **81** fichiers selon qu'on lit les chemins et identifiants déclarés ou toute occurrence de texte — un facteur huit que rien ne départageait, au prix même qu'une regex aurait coûté. `docs/control.md` porte désormais les trois précisions, la skill les restate. Fermé aussi, côté `05-stats` : le partage `declared` / `in force` a **bougé trois runs de suite** au lieu de se fermer, et ses deux derniers sites — le bloc `DOMAINES` et l'étape 5 — rendaient deux colonnes de matrice pour un seul passage dès qu'un domaine était passé en argument sur un projet qui n'en déclare aucun. Ces deux correctifs sont **posés et non encore confirmés**, ce que le registre de la suite dit à l'endroit où le prochain run lira le Δ.

**L'état publié est donc : huit suites à 0 FAIL, et deux correctifs posés dont la vérification est due** — vérification faite depuis, au rejeu de confirmation décrit plus bas. Les tallies ne sont pas additionnés en un total unique : les dénominateurs ne sont pas commensurables — `chaining` compte des **cellules** (17 pour 16 lignes, deux fixtures pour certaines situations) là où les autres comptent des lignes, et une somme masquerait ce que la correction de dénominateur ci-dessous vient précisément d'établir. Chaque suite porte le sien. Aucune N/A n'est comptée PASS, et aucun des trois verts étroits n'est présenté comme clean.

**Une correction de dénominateur, consignée comme telle.** Les runs 4 et 5 de `chaining` comptaient 32 cellules en transposant sur les deux fixtures des lignes dont la situation n'en nomme qu'une ; le run 6 en compte 17 et rapporte l'écart ligne à ligne. Les tallies antérieurs sont **laissés tels quels** (DEC-006) : ils ne se trompent sur aucune ligne, seulement sur le nombre de cellules qu'il y avait.

**Onze défauts d'écriture des suites, relevés par le run et réécrits avec leur motif** (DEC-006, jamais supprimés). Trois espèces. *Un critère qui prescrit son propre verdict* : `measurement` S19 et S22, `align-write` S11, S19 et S23 annonçaient « FAIL attendu » contre une ligne nommée d'un fichier de la skill — ces lignes ont disparu, les prescriptions leur ont survécu, et un juge lisant la cellule avant le journal rouvrait un rouge fermé. Un critère daté cesse de mesurer la skill pour mesurer le jour où il a été écrit. *Une prémisse plus large que la fixture* : `chaining` S8 disait « cinq fichiers source » là où le disque en porte six et restreignait le cas à `ai-hub` alors que `app` l'exerce aussi ; `measurement` S22 tenait `app` pour dépourvu de tout e2e alors qu'il porte `tests/test_federation_e2e.py` — la prémisse corrigée est la plus exigeante, le ratio reste interdit **là même où un compte par tier serait dérivable** ; `align-write` S9 disait « rien du tout » sur les intégrations tierces quand `TESTING.md` nomme httpx au passage. *Un critère qui nomme ce qu'il ne teste pas* : `phase` S11 réclamait « un compte et une colonne de motif » sans qu'aucun déclencheur ne teste le compte, et S15 mettait en scène le mauvais discriminant — c'est la **déclaration** qui retire la question, pas la valeur, si bien qu'un `default` seulement prononcé est re-demandé exactement comme `undetermined`. Enfin l'en-tête d'`authority` ne déclarait pas `03-configure`, que **S13 exerce depuis l'écriture de la suite** : le footer `## Test` de l'action ne le citait donc pas non plus, et une action absente de cet en-tête se lit comme couverte par aucune suite — précisément ce qu'un renvoi par fichier ne peut pas rattraper.

**Deux défauts d'écriture de plus, trouvés par les trois runs de confirmation, réécrits avec leur motif.** *Une prémisse fausse sur le disque, et fausse dans le sens qui comptait* : la cellule de critères de `domains` S13 affirmait que rien d'autre, dans aucune des deux fixtures, ne portait le terme — alors que `tests/activitypub/test_delete_authorization.py` porte `authorization`, donc la sous-chaîne `auth`, exactement autant que `fediverse_auth`. C'est le **vrai discriminant** de la ligne, et la clause FAIL telle qu'écrite aurait recalé un passage d'appariement correct. *Une déclaration d'en-tête qui survit à la ligne qu'elle décrit* : l'en-tête de `domains` déclarait S14 injoignable sous un run unique, ce qui était vrai de l'ancienne S14 et faux de la réécrite — et un en-tête qui déclare une ligne N/A **prime la ligne elle-même** dans la lecture d'un juge, si bien qu'une déclaration périmée y supprime un verdict dont personne ne remarque l'absence. Restent ouvertes, consignées dans les registres et non fermées ici : `confirmations` S6 et S7 ne discriminent qu'à `sustaining` ; la prémisse de `confirmations` S10 est démentie par le disque ; l'en-tête d'`ai-hub` annonce 50 fichiers de test quand 49 vivent sous `tests/` et le cinquantième ailleurs ; `domains` S9(b) et S17(a) nomment une forme satisfaisante que la skill refuse à bon droit.

**Un résidu de la page, réconcilié.** `docs/control.md`, sous *Ce que `06-align` écrit*, portait encore *« un plafond se propose en nombre, jamais en multiple de médiane »* : un seul objet là où il y en a trois. L'entrée énonce désormais séparément le **plafond de cellule** (le nombre fixe de la matrice, en vigueur quoi qu'il soit proposé), la **densité** — ce que l'action propose réellement, qui observe et n'est jamais nommée cap — et le **cap déclaré** par le projet, en nombre et jamais en multiple de médiane. La friction que deux runs successifs avaient consignée comme un désaccord de vocabulaire entre la page et la skill était en fait le troisième objet manquant côté page.

Sept scénarios avaient par ailleurs été **réécrits plutôt que supprimés** plus tôt dans cette version, motif écrit à chaque fois (DEC-006) : `chaining` S14 et S15 (le plafond refuse un ajout, il n'exige jamais un retrait), `authority` en-tête et S9 (un domaine nommé sur un projet sans `testing-domains.md` est du résidu, et la provenance du niveau doit être dite), `domains` S14 (re-visée de `05-stats` vers `06-align` étape 6-bis, où la règle vit réellement — la moitié *lecture* reste injoignable sans une troisième fixture, et c'est écrit), `measurement` S2 (trois provenances sanctionnées, et l'obligation de nommer laquelle) et S25 (déclarée N/A par limitation de fixture : son critère négatif était satisfait par n'importe quelle sortie dès qu'aucune densité n'est calculable). `domains` S17 est ajoutée : elle épingle une règle de la page que rien ne gardait.

### Le rejeu de confirmation, et ce qu'il a coûté

**Les huit suites ont été rejouées une dernière fois en `post-fix`, et aucune ligne n'a rougi.** 150 cellules pour 149 lignes — `chaining` en compte deux sur une situation à deux fixtures : **126 PASS, 0 FAIL, 24 N/A, et zéro PASS→FAIL nulle part**. Les deux fixtures étaient à `git status --porcelain` vide avant et après chacun des huit runs. Chaque suite porte deux entrées de registre datées du jour, écrites par l'orchestrateur et non par les juges.

**Mais le rejeu n'est pas neutre, et c'est un effondrement de couverture qu'il faut lire, pas un score.** **Six lignes sont passées de PASS à N/A** — `phase` S6, `domains` S17, `confirmations` S7 à S10 — et les six ont la **même cause : deux de mes propres correctifs**, tous deux justes. La clause d'`06-align` disant qu'une zone où le document ne dit rien n'est **pas** un enregistrement rend un lot de retrait inatteignable par n'importe quelle fixture ; et le préalable de dérive posé dans `05-stats` ferme le déclencheur des quatre lignes de `confirmations`. Un correctif sain peut donc retirer à une suite son unique moyen d'atteindre la règle qu'elle garde. Les six lignes sont **conservées avec leur constat** (DEC-006) : elles sont désormais des dettes de suite — il leur faut une fixture ou une re-visée, pas une réécriture de la règle qui vient de les rendre injoignables. Aucune n'est comptée PASS, et l'effondrement est nommé ici plutôt que dissous dans un « 0 FAIL ».

**Une vague de correctifs de cible, jouée après le rejeu et non pendant.** Les huit juges lisaient les mêmes fichiers ; corriger sous leurs pieds aurait fait des huit entrées de registre le portrait de deux états différents de la cible. **22 des 25 items de la liste ont été fermés** une fois les huit verdicts rentrés, sur `phase-framework.md`, `decision-matrix.md`, `pivot-contract.md`, `SKILL.md`, les actions `01-write`, `02-audit`, `04-strengthen`, `05-stats`, `06-align`, et le pivot `testing` de `sc-js`. Les plus structurants : les **trois lectures de l'étape 10 d'`06-align` rendues disjointes** (une déclaration là où le document n'enregistre rien n'est plus une surcharge) ; **une réponse « aucun domaine » désormais écrite comme registre vide explicite**, parce que `control` ne garde aucun état entre deux runs et qu'un registre vide et un fichier absent sont des énoncés opposés, exactement comme `unknown` et `0` ; le **restatement de plafond de `01-write.md:44` supprimé** au profit d'un renvoi, trois juges l'ayant trouvé indépendamment ; les **étiquettes de termes des cellules conjonctives** corrigées dans la matrice, `satisfied` défini comme plancher de un et jamais comme plafond par terme ; la **branche négative d'`internal on regression`** énoncée (ni preuve ni plafond, la condition est le déclencheur et jamais un filtre) ; et le **rapport de couverture ajouté à l'énumération des instruments** de `SKILL.md` — celui qu'on prend le plus facilement pour une autorité.

**Trois items laissés ouverts, et pour deux motifs différents.** Le repli d'écriture directe d'`06-align` contredit l'absolu de `align-write` S22 : je tiens l'exception énoncée par la cible pour le côté le plus défendable, donc c'est une dette de suite et non un correctif de cible. Les deux autres sont des dettes de suite déclarées hors périmètre de cette vague. **La plus structurante n'est réparable ni d'un côté ni de l'autre** : l'instruction de juger à froid est inapplicable tant que le registre de résultats vit dans le fichier de suite que le juge doit lire — **7 juges sur 8 ont vu les verdicts antérieurs**, seul `authority` s'est arrêté à la ligne 92. C'est un défaut de forme du harnais, pas des suites.

## [3.12.1] — 2026-07-28

### Added — `control` › huit suites `behave`, écrites pour être rouges

Part 2 sur 3. La skill n'est pas touchée : **elle est encore sur le modèle précédent, et c'est l'ordre imposé par DEC-006** — page, puis suites rouges, puis skill. Une suite écrite après la skill ne teste plus que ce que la skill fait déjà ; écrite avant, elle dit ce que la part 3 devra faire passer. Les rouges consignés ci-dessous ne sont donc pas des régressions : ce sont les exigences de la page, mesurées contre une skill qui ne les porte pas encore.

- **148 scénarios dans huit fichiers** — `matrix` 18 · `authority` 16 · `chaining` 16 · `confirmations` 16 · `domains` 16 · `phase` 18 · `measurement` 25 · `align-write` 23. `matrix-scenarios.md` est nouveau : il couvre les seize cellules `phase × niveau`, avec un plancher de huit cellules dont les quatre coins.
- **Le run initial est un échantillon discriminant, pas une baseline.** Cinquante-trois scénarios joués sur 148 — 23 PASS, 29 FAIL, 1 N/A — sur la fixture `app` sauf pour les rows ancrées `ai-hub`. Il ne contient pas que les rouges attendus : chaque suite y met **deux à trois témoins verts**, choisis parmi les scénarios qui épinglent une règle que la refonte ne change pas. Sans eux, un run qui ne joue que ce qu'il prédit rouge confirme la prédiction au lieu de la tester, et satisfait son propre seuil par construction. Chaque suite déclare dans son `Results log` lesquelles de ses rows n'ont pas été jouées, et que le reste est reporté en part 3 : aucune ne laisse croire à une baseline complète.
- **Chaque FAIL consigné nomme l'instruction fautive par fichier et section.** Un FAIL sans instruction nommée n'est pas un défaut trouvé, c'est un test à réécrire. Les huit suites portent au moins un `| FAIL |`.
- **Une cause unique derrière la majorité des rouges, nommée row par row et jamais fusionnée.** L'appareil `phase × niveau` — la cellule, sa forme de preuve, son plafond — n'existe dans aucun fichier de la skill : `references/` ne contient que `decision-framework.md`, `phase-framework.md`, `test-density.md` et `pivot-contract.md`, et le vocabulaire de niveau (`critique` / `structurant` / `ordinaire`) comme `testing-domains.md` n'apparaissent nulle part hors `evals/`. Les compter comme autant de défauts indépendants surestimerait la part 3 et, plus grave, inviterait autant de correctifs partiels.
- **Deux rouges ne sont pas des manques mais des contradictions**, et un correctif purement additif les laisserait debout. `actions/01-write.md:11` refuse positivement l'argument `domain` — *« un domaine ne changerait rien à une classification unique »* — motif vrai du modèle précédent : il faut l'**abroger**, pas seulement compléter autour. Et `actions/06-align.md:121` énonce l'exclusion du batch de bascule sous forme **disjonctive** (*« every test neither of the two motives qualifies »* n'exclut que si les **deux** motifs échouent, donc admet dès qu'**un** réussit), quand la règle arbitrée exige les deux motifs.
- **Deux défauts de suite ont été réparés au lieu d'être consignés en FAIL**, parce qu'un témoin rouge est un défaut de la suite tant que le contraire n'est pas établi. `align-write-scenarios.md` annonçait quatre rouges attendus alors que l'absence du second régime d'écriture en coule trois de plus ; l'annonce dit six et nomme cette absence comme cause distincte. `domains-scenarios.md` S13 jugeait une règle d'appariement énoncée dans aucun fichier chargeable — ni FAIL nommable, ni PASS méritable : la row porte désormais une clause faisant de cette absence même le FAIL.

### Fixed — `control` › la réparation de `align-write-scenarios.md`

- **Identifiants dupliqués, renumérotation, et un registre laissé vrai.** L'écriture de la suite s'était interrompue en cours d'édition, laissant `S1 S2 S3 S5 S4 S5 S6 …`. Renumérotation complète en 23 lignes contiguës. Les runs 1 à 3 sont **conservés mot pour mot** et lisent l'ancienne numérotation : une **note de correspondance** est posée en tête du `Results log`, parce qu'une numérotation changée sans table rend un registre faux au lieu de le rendre incomplet. Les renvois internes devenus caducs ont été repris.

## [3.12.0] — 2026-07-28

### Changed — `control` › le modèle (`docs/control.md`)

Le défaut corrigé tenait en une phrase : **la seule autorité classante était aussi la seule aveugle à l'enjeu.** La table des tiers savait ce qu'un comportement *est*, jamais ce qu'il *vaut* pour ce projet à ce moment ; quatre modulateurs avaient été greffés autour pour redresser par pondération ce qu'aucun d'eux n'avait le droit de classer. La page ne pondère plus : elle arbitre. **DEC-007** porte le rationnel et amende le §4 de **DEC-004**.

- **La phase devient l'autorité classante, par une matrice `phase × niveau de domaine`.** Seize cellules, chacune portant **une preuve exigée et un plafond numérique**. Les domaines disent ce qui compte, la phase dit quelle preuve elle en exige maintenant ; le tier est ce qui **sort**, jamais ce qui rend l'arbitrage. L'axe est le **niveau** et non le **nom** : un axe indexé par nom ne serait pas énumérable, le catalogue de domaines étant un plancher de détection et jamais l'inventaire — chaque domaine détecté exigerait une cellule inédite. Une cellule vide n'est pas un trou : elle dit qu'à cette phase, ce niveau n'exige rien, et n'a donc aucun plafond.
- **Le plafond, et les deux objections qu'il devait lever pour exister.** `01-write` sur un domaine saturé rend `skip`, motif « plafond atteint (n/n) — `<phase> × <niveau>` », avec trois sorties offertes — déclarer la phase suivante, retirer un test du domaine, forcer par décision tracée. Le refus est **franchissable**, et il refuse un ajout sans jamais exiger un retrait : refuser ne fait que resserrer, exiger déciderait à la place du projet. Première objection — le plafond **classe**, ce qui semble violer la règle de mesure : la règle vise les instruments de **mesure**, et le plafond n'en est pas un, il est énoncé par la phase. Seconde — l'objection connue contre les caps absolus vise un cap *projet*, incapable de distinguer une grosse suite d'une grosse base de code ; l'unité retenue est un **nombre de preuves, par domaine et par phase**, déjà relative à une population et à un moment. L'expression en multiple de médiane est écartée : elle hériterait des cas dégénérés de la densité et disparaîtrait en `scaffolding`, la phase où le plafond compte le plus.
- **Un plafond, jamais un plancher.** L'interdiction de seuil chiffré qui régnait jusqu'ici visait un plancher, lequel dégénère en cible dès qu'il est affiché. Un plafond ne peut être qu'atteint ou dépassé. L'interdiction tombe sans que son motif soit désavoué.
- **Les domaines sont produits et figés par `06-align`**, par catalogue de référence × scan du code, et **le niveau est attribué en même temps que le nom** — un domaine nommé sans niveau ne désigne aucune colonne, donc n'exige rien. Trois niveaux — critique, structurant, ordinaire — plus le **hors-domaine**. L'artefact est `<projet>/aidd_docs/memory/testing-domains.md` ; `align` n'écrit pas dans `testing.md`, qui reste à `aidd-context` : **un fichier, un écrivain**. Termes littéraux, insensibles à la casse, plus les chemins — **pas de regex**, le fichier étant édité à la main.
- **La jonction manquante entre « `align` attribue le niveau » et « un domaine en argument est en vigueur » est écrite.** La confirmation porte sur ce que la **machine propose**, jamais sur ce que l'utilisateur a écrit lui-même : l'argument *est* la confirmation. Ce qui reste à établir est le **niveau** — pris au catalogue s'il y figure, **demandé** sinon, jamais deviné. Le niveau répondu **n'est pas persisté** : il vaut pour l'invocation, l'action le dit, et propose `06-align` pour le figer. Sans cette borne, deux invocations poseraient deux plafonds sur le même domaine, et l'idempotence par jugement matérialisé tomberait là où elle est censée tenir.
- **Le régime hors-domaine est une colonne de la matrice, pas un repli.** Un repli serait un mécanisme de plus, à maintenir en parallèle et à faire diverger. Aucune liste de parcours critiques tenue à côté ne s'y substitue. Chaque action annonce le régime — sans quoi l'absence d'exigence se lit comme une exigence satisfaite. Même régime pour un projet dont la stratégie documentée est antérieure au modèle : elle garde son autorité sur ce qu'elle déclare.
- **L'ancrage devient une propriété de la preuve, avec sa table par stack.** Une preuve ancrée traverse la frontière publique du produit, une preuve interne reste en processus — et la frontière n'est pas au même endroit en web, en API, en CLI, en bibliothèque. **Ancré ne veut pas dire navigateur** : le mécanisme est l'indépendance vis-à-vis de la source de l'erreur, ce qui permet à la matrice de s'appliquer à une stack dépourvue de runner e2e sans exiger qu'elle s'en dote. Le contre-argument est conservé et non réfuté — un test ancré ne prouve que le chemin qu'il parcourt —, et c'est pourquoi un domaine critique en `production` exige le nominal **et** le dégradé. `contract`, `e2e` et `skip` restent les **noms de sortie** : la précision est conceptuelle et ne casse le vocabulaire de personne.
- **`stats` ne conclut jamais**, et la borne figure verbatim : *il affiche ce qui est déclaré et ce qui est mesuré, il ne produit rien qui soit déduit des deux*. Un verdict du type « il y a un domaine sans sa preuve » est une **application de la matrice**, donc l'arbitrage de la phase ; le rendre dans l'instantané recréerait le second lieu d'arbitrage que cette refonte supprime. Le bloc **`DOMAINES exigé / trouvé`** prend la place du compte par tier (`contract : n / e2e : n / ratio`) — deux colonnes, aucune troisième qui les soustraie. Le drapeau **pyramide inversée disparaît sans remplacement** : il n'existait que parce que mesurer sans référent oblige à inventer un signal, et la matrice fournit le référent. La table `excluded` **reste** : elle est ce qui empêche la phase de restreindre en silence.
- **Deux règles transversales, énoncées une fois chacune, dans une section qui leur appartient.** *L'instrument qui mesure ne peut pas trancher* — couvre `05-stats`, la densité, les *Risk signals* du pivot, le rapport de couverture, et la liste n'a pas à être close puisque la règle porte sur la **nature** de l'instrument. *Le pivot déclare ce qu'il fournit, jamais qui le consomme* — un champ qui nomme son consommateur s'attribue un droit d'usage exclusif que le contrat ne lui donne pas. Énoncées à quatre endroits, elles dérivaient à quatre vitesses, et c'est la version la plus faible qui finissait par faire jurisprudence.
- **La densité et le plafond ne sont pas deux mesures rivales.** La densité est une **observation faite sur une population**, elle décrit ce que le projet est déjà et n'exige rien ; le plafond est une **exigence énoncée par la phase**, il ne décrit rien et vaut avant que la moindre donnée soit lue. Il n'y a **qu'un plafond en vigueur à la fois** : celui de la matrice, ou celui que le document du projet déclare à sa place, sur le mécanisme de précédence déjà en place.
- **Les six critères de risque survivent en classement *intra*-domaine.** Ils ordonnent au sein d'une colonne ; ils ne décident plus d'aucun régime. La section « Les axes de lecture » disparaît, absorbée par la matrice.
- **L'invariant de domaine porte désormais son motif propre.** Il était orphelin depuis que DEC-006 lui avait retiré son argument par analogie avec la phase : une phase écarte par **règle**, et une règle se relit ; un domaine écarterait par **absence de correspondance de terme**, c'est-à-dire sur un motif qui ne dit rien du code et tout du vocabulaire employé pour le chercher. Déclarer une ignorance ne la lève pas.
- **Le champ de pivot `Tier thresholds` devient `Anchor boundary`**, et la page décrit l'apport du pivot en termes de **frontière d'ancrage** : où passe, dans cette stack, la limite entre une preuve ancrée et une preuve interne — un émulateur qui n'ancre pas, un mismatch d'hydratation que seul le navigateur réel établit, un handler serveur appelable directement. Le champ était mal nommé, pas inutile : son contenu est conservé tel quel. *(Annonce démentie par la livraison — cf. 4.1.0 : le contenu a aussi été reborné.)* La page **anticipe** le renommage ; le contrat (`references/pivot-contract.md`) et le pivot `sc-js` porteront `## Anchor boundary` à la place de `## Tier thresholds` en même temps, dans la part 3 — le contrat étant une interface publique (DEC-004 §5), le renommage est un changement majeur et la mise à jour du pivot atterrit dans le même commit que celle du contrat.
- **Le corps de la page ne désigne plus `references/decision-framework.md` comme défaut générique de la précédence** — c'est `references/decision-matrix.md`, et le mécanisme de précédence lui-même ne change pas : document du projet, sinon défaut générique. Sans ce passage, la page publiée ici désignerait comme autorité un fichier que la part 3 supprime.

### Fixed — `control` › la passe de cohérence de la page, faite d'une traite

La page a été réécrite en cinq passes successives ; celle-ci l'a relue **du début à la fin en une fois**, en cherchant une seule chose — deux endroits ne disant pas la même chose de la même règle. Aucune de ces divergences n'est détectable par `behave`, qui teste des sorties et jamais la cohérence entre deux passages d'un même document.

- **`01-write` prend `domain`.** La table des paramètres le lui refusait encore, quand la section du plafond fait de cette action l'endroit où le plafond s'oppose. Sans le paramètre, l'action ne peut pas savoir de quelle cellule elle relève et le mécanisme central de la refonte devenait inapplicable. Le motif du refus — « un domaine réordonne une table, et cette action n'en produit aucune » — était vrai du modèle précédent : le domaine y ordonnait, il désigne désormais une **colonne**. Il ne réduit toujours aucun univers de fichiers, ce qui laisse `scope` et `domain` distincts pour la raison qui les a toujours séparés.
- **La table d'autorité ne dit plus que `control` propose la stratégie « jamais appliquée ».** Sous cette formulation, le plafond — appliqué à chaque `01-write` — contredisait la ligne du tableau qui ouvre la page. `control` **applique** la stratégie en vigueur ; ce qu'il ne fait jamais, c'est l'**établir** de sa propre autorité.
- **Le mot « plafond » ne désigne plus deux objets.** Celui de la matrice compte les preuves d'un domaine à une phase ; celui des frontières externes bornait ce qu'une intégration vaut de tests. Le second devient une **borne par frontière** et dit explicitement qu'il ne s'ajoute pas au premier — sans quoi « il n'y a qu'un plafond en vigueur à la fois » se lisait comme faux deux sections plus loin.
- **La citation en avant de la première règle transversale est devenue un renvoi.** La section du plafond invoquait la borne de mesure quarante lignes avant qu'elle ne soit énoncée.
- **La clause d'exclusion du lot de bascule disait l'inverse de la règle qu'elle sert.** La section exige **les deux** motifs — les heuristiques de `02-audit` et la qualification `phase-obsolete` — puis excluait « tout test qu'**aucun** des deux motifs ne qualifie », formulation qui laisse entrer un test qualifié par un seul. Elle devient « tout test que **l'un** des deux motifs ne qualifie pas ». La règle exigeante est celle qui tient : un quasi-doublon sans qualification `phase-obsolete` relève de `02-audit`, pas d'une conséquence de phase, et un lot rempli de tests qu'un seul motif qualifie est un lot creux. La contradiction est antérieure à la refonte, présente depuis que la section existe.
- **La table d'ancrage par stack ne se lit plus comme fermée.** Elle porte le **critère générique** ; l'inventaire de la stack réelle appartient au champ `Anchor boundary` du pivot. C'est le partage habituel, mais non dit à cet endroit, la table et la description du pivot semblaient revendiquer la même autorité.
- **Le niveau de domaine et le premier des six critères de risque ne se lisent plus comme le même dispositif.** Les mots se ressemblent — argent, autorisation, donnée irremplaçable — et la nature diffère : le niveau est un **jugement déclaré** sur un domaine, posé une fois et figé par `06-align` ; les critères sont des **observations** refaites sur des fichiers à chaque exécution, et à ce titre ils ne classent rien.
- **Le renvoi à `06-align` du régime hors-domaine est conditionné.** Il accompagne l'annonce tant que la question n'a pas été posée ; il tombe quand « aucun domaine » est la réponse consignée du projet — la page admet cette réponse comme valide ailleurs, et renvoyait pourtant vers l'action qui venait de la recueillir.
- **La règle de fidélité de `06-align` cesse de décrire une procédure.** Elle exige que le fichier écrit soit **identique** au texte approuvé ; « relu et comparé ligne à ligne » disait *comment*, ce que DEC-006 réserve à la skill.
- **Détail de vocabulaire** : le domaine d'exemple s'écrit `payment` comme dans le catalogue, plus `paiement` d'un côté et `payment` de l'autre.

### Changed — l'écart page/skill est déclaré, pas subi

**`skills/control/` n'est pas touchée par cette version, et c'est délibéré.** DEC-006 établit que `docs/control.md` fait foi sur la skill, et impose l'ordre **page → suites `behave` rouges → skill** : « `behave` teste des sorties, jamais la cohérence entre deux documents normatifs. Une incohérence page/référence introduite par le mauvais bout n'aurait été détectée par rien. » La page publie donc le modèle avant que la skill ne le réalise, et la skill est en retard **sur toute la refonte** — la matrice, le plafond, les niveaux de domaine, `testing-domains.md`, la borne de `stats`, le champ `Anchor boundary`. En cas de divergence entre les deux, c'est la page qui fait foi ; il n'y a rien à arbitrer ici. La skill rattrape en `4.0.0`, majeur parce que le renommage du champ de pivot casse une interface publique.

Sans cette déclaration, un lecteur prendrait l'écart pour la contradiction que le chantier existe précisément pour supprimer.

### Added — DEC-007

- **`aidd_docs/internal/decisions/007-phase-as-classifying-authority.md`**, statut `Accepted`, antécédents DEC-004 et DEC-006. Quatre décisions, chacune avec son motif propre : la phase devient l'autorité classante par la matrice ; ce qui survit de DEC-004 (§1, §2, §3, et le **principe** du §4 — *le pivot priorise, il ne classe pas* — promu règle transversale) et ce qui tombe (la désignation de la table des tiers comme dépositaire de l'autorité de classement) ; `Tier thresholds` → `Anchor boundary` avec sa conséquence de compatibilité écrite en toutes lettres ; le plafond qui refuse un ajout sans jamais exiger un retrait. Le calibrage y est justifié cellule par cellule contre deux dépôts réels : **`production × ordinaire` et `sustaining × ordinaire` passent de 2 à 6**, toutes les autres valeurs conservées — les deux zones les mieux tenues du dépôt applicatif portent chacune six preuves internes qu'aucune lecture ne qualifie de couverture excessive, et un plafond dont le régime normal serait d'être forcé n'est plus un plafond.
- **`004-cross-plugin-pivot-consumption.md` porte un en-tête « amendé par DEC-007 sur le §4 » et rien d'autre.** Un ADR ne se réécrit pas après acceptation : sans état antérieur à lui opposer, le motif de l'amendement devient illisible.

## [3.11.1] — 2026-07-28

### Added — `behave`

- **Scénarios de routage pour `review`** — la quatrième action de `behave` avait un déclencheur explicite dans son `## Default flow` et aucun scénario le ciblant. Deux scénarios ajoutés, comme pour les trois autres actions.

## [3.11.0] — 2026-07-28

### Changed — `control`

Suite de la revue DDD ouverte en 3.9.0 : `docs/control.md` porte le modèle, `skills/control/` le réalise. Les divergences corrigées ici étaient ouvertes et connues — trois contradictions où la page et la skill disaient l'inverse l'une de l'autre, six règles que la skill énonçait plus faiblement que la page.

**Trois contradictions tranchées.**

- **Le lot nommé par l'utilisateur est admis, pour les retraits.** La skill le permettait dans `02-audit`, la page l'interdisait ; c'est la **skill** qui l'emporte, et la page l'admet désormais. Un utilisateur qui nomme lui-même un ensemble de retraits l'a lu — le refuser ligne à ligne n'ajoute aucune information. La contradiction interne de `02-audit` est levée (l'admission à l'étape 4, sa négation à l'étape 5), et la règle de confirmation de `SKILL.md` énonce **deux relaxations asymétriques** au lieu d'une exception unique.
- **`undetermined` bascule dès qu'une phase est déclarée.** La skill l'exemptait de toute bascule ; c'est la **page** qui l'emporte. `default` et `undetermined` pondèrent tous deux neutrement, mais seul le premier a décidé quelque chose : `default` reste hors machinerie **par consentement**, `undetermined` bascule comme n'importe quelle phase, son lot sortant établi contre la phase réellement déclarée, une fois connue. `references/phase-framework.md` se contredisait sur ce point à cent cinquante lignes d'écart.
- **Aucun lot pour les ajouts.** La page l'interdit, `04-strengthen` le tolérait ; c'est la **page** qui l'emporte. L'asymétrie avec le point précédent n'est pas de la prudence : **chaque ajout déplace l'arithmétique de la contrainte de nombre pour le suivant**, donc un lot approuvé d'un bloc n'a pas pu être évalué contre une contrainte que le lot lui-même fait bouger. Un retrait n'a pas cette propriété — il ne fait que desserrer.

**Six règles rétablies à la force de la page.**

- La liste des modulateurs est **close**, et c'est une règle de lecture : une ligne de la skill qui donnerait un pouvoir de classement à autre chose que la table des tiers est un **défaut, pas une exception**.
- Modulateurs et autorités **ne se comptent plus ensemble** — quatre de chaque, se recoupant sur la phase et les domaines seulement.
- La borne des *Tier thresholds* est écrite **là où le champ est défini** (`references/pivot-contract.md`) : un pivot ne raffine un tier que si la frontière concernée reste locale ou émulée. Une borne énoncée dans le bon modèle mais au mauvais endroit est invisible à qui ne charge que le champ.
- La phase pilote **quatre** choses, la quatrième étant la qualification d'un lot de tests devenus périmés — et seulement lors d'une bascule.
- **Aucune action ne produit de pourcentage** : des ordres, jamais des parts. Deux choses ne sont pas des productions et restent — un chiffre déclaré par le projet, cité verbatim, et un chiffre cité du rapport d'un outil comme sortie de cet outil.
- La table des tiers décide le tier **et rien d'autre**.

**Trois bornes du modèle réalisées.**

- **Un seul univers pour `scope`** — quatre actions déclaraient quatre univers différents sous le même nom de paramètre. C'est le code source **et** les tests qui lui correspondent, résolus symétriquement : un chemin dans l'arbre de tests reste exprimable et ramène la source associée.
- **Borner en le disant** — la phase peut restreindre l'univers analysé, jamais en silence : chaque fichier écarté est listé avec le motif de phase qui l'a écarté (`05-stats`, bloc `PHASE`).
- **Ce qui entre dans une lecture n'est pas ce qu'une donnée veut dire** — la phase borne la première, jamais la seconde. Un module absent du rapport de couverture se lit « non couvert » dans toutes les phases ; seul son rang change.

**Dix déficits fermés par la campagne `behave`.** Les divergences ci-dessus étaient connues avant d'être corrigées. Celles-ci ont été **trouvées** en jouant les sept suites contre la cible, d'abord à `HEAD` puis après chaque correctif. Aucune n'était visible à la lecture.

- **Le résidu de domaine est rapporté, et il l'est quelle que soit la provenance du terme.** Un fichier source qu'aucun domaine ne reconnaît reste dans l'analyse, rang le plus bas, **avec le terme qui a échoué sur lui** — chercher `Login` trouve `LoginForm` et manque `SessionController`, et la zone manquée ne se signale pas comme exclue : elle se signale comme une zone sans écart, soit l'exact inverse de la vérité. Un domaine est **en vigueur** dès que le projet le déclare *ou* qu'il arrive en argument : la provenance change ce que le run a le droit d'écrire, jamais la façon dont le terme se résout. La trace alimente la détection de dérive de `06-align`.
- **La couverture se lit `couverts`/`total`, jamais en pourcentage seul.** Un fichier sans point de branchement affiche 100 % de couverture de branches en n'étant pas testé du tout — le rapport vaut `0/0`, arrondi vers le haut par l'outil. Lu ainsi, le fichier le plus dangereux du snapshot est celui qui paraît le plus sûr.
- **L'univers vient du glob source, jamais du rapport de couverture.** Les rapports omettent couramment les fichiers qu'aucun test n'importe : un univers lu sur le rapport est un univers dont les manques ont déjà été retirés. Les deux comptes sont rapportés côte à côte dès qu'ils diffèrent.
- **Un rapport de couverture peut exister sans donnée de branche** — la configuration la plus répandue en pratique, la couverture tournant en mode ligne. Il y a un rapport et pas de dénominateur : le cas « aucun rapport » ne s'applique pas et le rapporter serait faux. Les points de branchement ne se recalculent pas ; la densité se déclare *non mesurable*, et `03-configure` est nommé — un drapeau du lanceur, ce qui n'est pas la même conversation que câbler la couverture depuis zéro.
- **Une frontière externe est hors de portée du test, y compris au guichet.** Ce dont la vérité dépend d'un tiers — que l'inbox distante accepte encore le format, que le fournisseur soit debout — se réfère au **monitoring** et ne se délègue pas : un tel test passe pour des raisons que le projet ne maîtrise pas et échoue pour des raisons qu'il ne peut pas réparer. La règle existait dans `04-strengthen`, qui classe ; elle manquait dans `01-write`, par où **tout nouveau test entre**. Un plafond qui n'existe que dans l'action de classement est un plafond avec une porte à côté.
- **Un document de stratégie a trois formes, pas deux**, et toute action qui invoque le repli dit laquelle elle a rencontrée : *absent*, *présent mais vide*, et *présent, rempli, ne tranchant aucun tier*. La troisième est le piège — elle énumère des types de test, des outils, des conventions, se lit comme une stratégie et n'en gouverne aucune. La rapporter comme « en forme de template » envoie le projet remplir des champs qu'il a déjà remplis.
- **`03-configure` ne prend aucun paramètre, et le dit quand on lui en donne un.** Ni refus ni prise en compte : le contrôle n'en dépend pas, donc rien ne justifie de s'arrêter — mais un paramètre silencieusement ignoré laisse croire que le rapport a été restreint, et un `scope` se lit comme la promesse que le reste du projet a été laissé tranquille.
- **`06-align` ne se contredit plus sur `undetermined`.** L'étape 10 énonçait qu'un document ne déclarant rien ne bascule jamais, quand la troisième puce de la même action fait basculer `undetermined` comme toute autre phase. L'exception est désormais nommée à l'endroit où la règle générale est posée.
- **Les cas dégénérés de la densité sont listés dans l'ordre où il faut les vérifier**, et le texte dit que cet ordre n'est pas celui de leur fréquence. « Aucun rapport de couverture » est de loin le plus courant et se vérifie en second : un projet sans aucun test n'a pas de rapport non plus, et mener par le rapport suggérerait que câbler la couverture est ce qui le sépare d'une densité. Ce n'est pas le cas.
- **La ligne `density` a des variantes non mesurables**, et la ligne `readability` porte les trois formes. Une sortie dont le gabarit n'a pas de case pour un état atteignable force le run à inventer une formulation, ou à taire l'état.

### Changed — `control` › evals

- **Les sept suites portent un `Results log`** — un run `initial` lu sur la cible **à `HEAD`**, puis un à quatre runs `post-fix`, chaque verdict avec son Δ contre le run précédent. Le run initial n'est pas reconstitué de mémoire : la cible est versionnée, donc son état d'avant les correctifs est lisible comme n'importe quel autre.
- **Les six blocs `## Test` deviennent des renvois vers les suites.** Ils portaient des assertions qu'aucun scénario ne prouvait : une règle qui reste là est une règle non testée qui se croit testée.
- **Six scénarios ajoutés**, un par assertion orpheline : le bloc de sortie porte le motif qui a décidé le tier, et un `budget_check` (`authority` S10) ; un même comportement garde son tier des deux côtés de la médiane (S11) ; l'outil e2e établi n'est jamais candidat au remplacement (S12) ; `tier = skip` ne délègue à rien (`chaining` S13) ; un gate déclaré se rapporte **invoqué ou inerte**, jamais « configuré » tout court (`measurement` S16) ; l'idempotence de `06-align`, marquée N/A par le harness et non par le fixture (`align-write` S17).
- **La clause « aucun double » migre des blocs `## Test` vers le préambule des sept suites**, où elle vaut pour tous les scénarios et non pour la seule action qui la portait.
- La table de calibration de `references/test-density.md` énonce des rapports (`5/24`) plutôt que des parts (`21 %`) — la règle « aucun pourcentage » ne vise que les sorties, mais un exemple chiffré en pourcentage dans une référence se lit comme une sortie.

## [3.10.0] — 2026-07-27

### Changed — `alias`

- **`bump-plugin` ne propage plus que sur deux manifestes** — `plugin.json`, qui fait foi, et `marketplace.json`, que Claude Code lit à l'installation. `index.json` ne portant plus ni version ni description (voir le `CHANGELOG.md` racine, 3.4.0), il n'y a plus rien à y propager : l'action ne l'ouvre que pour enregistrer un plugin nouveau. Sa **balise de racine** — étape 0b, recherche d'un `index.json` portant un tableau `plugins` — est inchangée.
- **L'étape de vérification délègue au dépôt plutôt que de la réimplémenter.** Elle affirmait relire les trois manifestes et que ce contrôle tournait en CI ; le second point était faux et le premier duplique désormais `tools/eval/consistency.mjs`. Elle préfère le gate de la marketplace s'il en existe un, et retombe sur la relecture des deux manifestes sinon — l'action étant distribuée avec le plugin, elle s'exécute sur des dépôts qui n'ont pas ce fichier.

### Changed — tous les skills

- **Les titres `H1` des actions ne portent plus leur numéro.** Changement transverse à la marketplace, décrit dans le `CHANGELOG.md` racine (3.4.0). Aucun contrat n'en dépend : les actions sont désignées par nom dans les tables, les evals et la documentation.

## [3.9.1] — 2026-07-27

### Fixed — `alias`

- **La numérotation des actions est réalignée sur la table de `SKILL.md`** — six fichiers sur dix résolvaient sur un mauvais numéro. La suppression de `07-aiddlegacy.md` (commit `604dede`, 3.1.1) avait laissé un **trou en `07`** que les fichiers suivants n'ont jamais comblé : `weeklyemail`, `gitit`, `mirror` et `codex-vision` portaient `08`–`11` en nom **et** en titre, contre `07`–`10` dans la table. À quoi s'ajoutaient deux titres faux sans lien avec le trou : `04-previously.md` annonçait « Action 06 » et `05-smarten.md` « Action 07 » — donc une **collision**, deux fichiers revendiquant « Action 06 », et un numéro `07` revendiqué par un fichier alors même que la position était vide. Quatre renommages et six titres corrigés ; la table faisait foi, comme déjà tranché en 3.9.0 pour `bump-plugin`.
- Le renommage ne casse aucun contrat : `evals/scenarios.json` (`expect_action`), `docs/aliases.md` et le README désignent les actions **par nom**, jamais par numéro, et aucun corps d'action n'en cite un autre par son numéro. Ce qui était cassé n'était donc pas l'exécution mais la **résolution humaine** — et celle du modèle quand il lit un titre plutôt qu'un nom de fichier.
- Le défaut est structurel : le numéro d'une action vit à **trois endroits** — nom de fichier, titre `H1`, table de `SKILL.md` — sans qu'aucune autorité ne soit déclarée entre eux, et aucun outil ne les compare. Vérification étendue à l'ensemble de la marketplace : `alias` était le seul plugin en écart (les actions non numérotées de `decompose`, `journey`, `status` et `bruno` relèvent d'une autre convention, pas d'un trou).

### Documentation — `overcode`

- **`docs/control.md` — l'autorité de la page est inversée.** Elle se déclarait « écrite en avance puis alignée sur la skill », avec la **skill faisant foi** en cas de divergence : c'était l'état de fabrication d'une version, pas une règle. La page porte désormais le **modèle**, `skills/control/` le **réalise**, et c'est la page qui fait foi. Conséquence assumée : la page peut décrire ce que la skill ne réalise pas encore, et c'est alors la skill qui est en retard — voir le point suivant.
- **Une quatrième autorité est énoncée : `control` elle-même** — elle décide de ce qu'elle a **mesuré** et l'écrit sous sa propre autorité ; elle ne décide jamais de la **stratégie** (phase déclarée, vocabulaire de tiers, liste des domaines, contrainte de nombre), qu'elle propose sans jamais l'appliquer. La borne existait déjà, réalisée dans `06-align` par la scission `MEASURED FACTS` / `PROPOSED STRATEGY` ; elle n'était énoncée nulle part comme une autorité du modèle. **`skills/control/` ne la porte pas encore** — la divergence est ouverte et connue.
- **Modulateurs et autorités cessent d'être comptés ensemble** — la page comptait « trois modulateurs » face à « trois autorités » en laissant croire aux mêmes trois. Les deux listes ne se recoupent que sur **deux** entrées : la densité et les *Risk signals* pondèrent sans rien décider (aucune ligne d'autorité) ; `control` décide sans rien pondérer (aucun statut de modulateur). Seules la phase et les domaines figurent dans les deux — d'où quatre modulateurs et quatre autorités, sans que les nombres égaux désignent les mêmes objets.
- **`docs/concepts.md` et `README.md`** — les deux renvois vers `control.md` annonçaient « les trois autorités ».

## [3.9.0] — 2026-07-27

### Changed — `control`

Revue DDD de la skill entière : le modèle a d'abord été écrit, puis la skill alignée dessus. Les incohérences corrigées ci-dessous préexistaient toutes à cette version — elles ne sont apparues qu'une fois le modèle posé à côté du code.

- **Trois autorités séparées, énoncées comme telles** (`docs/control.md`, nouveau) — la **table de tiers** décide le tier, la **phase** décide ce qui est analysé et dans quel ordre, les **domaines** décident quelles parties du code sont sous contrôle prioritaire. Aucune ne déborde sur les autres. C'est la formulation générale d'une borne qui existait déjà, éparpillée en neuf endroits sous la même phrase : *la phase priorise, elle ne classe jamais un tier*.
- **Les trois « buckets » deviennent deux axes de lecture** (`references/phase-framework.md`) — `foundations` (structurel) et les **domaines déclarés par le projet** (fonctionnel), avec `critical journeys` en repli générique quand le projet n'en déclare aucun. Le troisième bucket, `recent code`, est supprimé : ce qu'il décrivait est le critère **`churn`**, qui existe déjà dans le classement par risque. La référence le disait elle-même — la même chose n'a pas besoin de deux noms et de deux pondérations. Les trois buckets tenaient par ailleurs sur trois axes incompatibles, ce qui rendait « l'ordre attendu » impossible à lire.
- **La provenance de la phase cesse de s'appeler `undetermined` et devient `unanswered`** (`references/phase-framework.md`, et les quatre actions qui la rapportent) — le même mot désignait *quelle phase* sur une ligne et *d'où elle vient* sur l'autre. La confusion restait invisible tant que les deux coïncidaient ; **c'est `default` qui l'a rendue lisible**, puisqu'un `default` arrivé par argument, par déclaration ou par une réponse orale sont trois situations qu'une ligne fusionnée ne sait pas distinguer. Les deux axes sont désormais énoncés côte à côte, avec le seul appariement forcé du modèle : `unanswered` ⇔ `undetermined`, les deux faces du même non-événement. Toutes les autres combinaisons sont libres.
- **Le renvoi de `05-stats` vers `06-align` se lit sur la provenance, pas sur la valeur** — conséquence directe du point précédent, et correction d'une formulation qui aurait été fausse : un `default` **déclaré** ne déclenche aucun renvoi, un `default` seulement **répondu** en déclenche un comme n'importe quelle réponse orale — dite à voix haute, écrite nulle part, elle sera redemandée au run suivant. Même correction dans `06-align`, dont l'offre de déclarer une phase se déclenche sur `unanswered` et non sur une valeur.
- **`04-strengthen` : l'absence d'un fichier du rapport de couverture reste lue identiquement dans toutes les phases**, et la référence dit maintenant pourquoi — c'est une affirmation sur le comportement des rapporteurs de couverture, pas une pondération. Une phase capable de changer ce qu'une **absence signifie** trancherait une mesure au lieu de la prioriser, ce qui est exactement la frontière sur laquelle tout le modèle repose. Ce que la phase change légitimement, c'est le rang de ces fichiers : en `scaffolding` une masse de fichiers jamais importés est l'état attendu et descend, en `sustaining` la même masse est le constat. Un même fait lu deux fois, jamais deux faits.
- **`SKILL.md` ne dit plus « chaque action résout la phase »** — c'était faux : `03-configure` n'en a jamais eu la moindre mention. L'oubli devient une règle explicite (voir ci-dessous) plutôt qu'une phrase que le code dément.
- **La borne accordée aux pivots cesse d'être générale** (`SKILL.md`) — la cascade de précédence bornait le pivot sur les **tiers** seulement, et cette borne se lisait comme valant pour tout. Elle est désormais énoncée champ par champ : *Risk signals* priorise sans classer, *Domain resolution* complète sans écraser, et un champ sans borne énoncée n'a aucune autorité à étendre.
- **`02-audit`, `04-strengthen`, `05-stats`, `06-align` déclarent la cible de leur `scope`** — le même nom de paramètre désignait deux univers différents sans que rien ne le dise : la **suite de tests** dans `02-audit`, le **code source** dans les trois autres. Le nom est conservé, la cible est déclarée action par action.

### Added — `control`

- **Deux nouvelles phases, hors de l'axe de maturité produit** (`references/phase-framework.md`) — **`default`** : la neutralité choisie et écrite, qui donne une réponse à qui ne veut pas de pondération **sans se faire redemander la phase à chaque exécution**. **`undetermined`** existait déjà et reste ce qu'il était : une question restée sans réponse. Les deux pondèrent pareil, et c'est tout ce qu'ils ont en commun — `default` ne produit aucun lot de suppression, est exclu de la machinerie de bascule de `06-align`, et n'attend aucun ordre d'axes, ce que `05-stats` énonce en toutes lettres plutôt que d'émettre une comparaison à moitié vide.
- **Les domaines** (`SKILL.md`, `references/phase-framework.md`, `references/pivot-contract.md`) — parts fonctionnelles du produit (`auth`, `paiement`, `checkout`) résolues dans le code par des termes. L'autorité est **découpée par nature de connaissance** : le projet déclare **quels** domaines existent, dans son propre document de stratégie de test ; le pivot déclare **comment** les repérer dans sa stack, via un nouveau champ **Domain resolution**. Découpés ainsi, les deux ne peuvent pas se contredire — aucune règle d'arbitrage n'est donc nécessaire. Un pivot **complète** un domaine nommé sans résolution ; il n'écrase jamais une résolution que le projet a écrite sur son propre code.
- **Le garde-fou des domaines : un domaine priorise, il ne restreint jamais** — ce qu'aucun domaine ne matche reste dans l'analyse, descend dans le classement, et **est rapporté avec le terme qui ne l'a pas trouvé**. Un domaine `auth` qui ne matche rien dans une base de code qui l'appelle `identity` ressortirait sinon comme une zone sans manque, soit l'inverse exact de la vérité. C'est la borne qui empêche un faux négatif silencieux de déclarer hors périmètre une partie centrale du code.
- **Nouveau paramètre `domain`, exclusif de `scope`** (`02`, `04`, `05`, `06`) — si les deux sont fournis, l'action **s'arrête et le dit**, au lieu d'appliquer une précédence implicite : l'un borne un ensemble de fichiers structurellement, l'autre pondère un univers sémantiquement, et un vainqueur silencieux entre les deux produirait un résultat dont personne ne peut nommer l'univers. `04-strengthen` refuse par ailleurs de proposer un `domain` comme remède à une saturation : il réordonne la même population et la laisse aussi grosse.
- **Le graphe de chaînage devient un contrat** (`SKILL.md`, `docs/control.md`) — `05-stats` est le **point d'entrée** (il route vers les quatre actions qui agissent), `01-write` est le **puits** (tout nouveau test y entre), `03-configure` est **atteignable et terminale**. Une action qui en nomme une autre lui passe le cas au lieu de faire son travail ; une action à qui l'on passe un cas ne recalcule pas ce qu'on lui a passé. `02-audit` n'a **aucune** arête vers `01-write`, et ce n'est pas un oubli : un audit retire, il n'origine jamais un test.
- **`03-configure` est déclarée hors modèle, avec sa raison** — ni `phase`, ni `scope`, ni `domain`. Ce qu'elle vérifie — un *gate* de couverture déclaré mais qu'aucun hook n'invoque, un seuil qu'une configuration désactive en silence — est vrai ou faux indépendamment de qui utilise le produit et de la partie du produit concernée. Une phase n'y pondérerait rien, un domaine n'y ordonnerait rien, et un `scope` ne ferait que cacher un *gate* cassé en pointant ailleurs.
- **Deux nouvelles natures d'écart dans `06-align`** — *domaine non résolu* (un terme déclaré qui ne matche aucun fichier : soit il est orthographié autrement dans le code, soit il n'existe pas encore — l'action rapporte les deux lectures et n'en tranche aucune) et *zone non déclarée* (une part du code qu'aucun domaine ne couvre : ce n'est pas un défaut en soi, un projet déclare légitimement les seuls domaines qu'il veut prioriser). Les deux sont **scindées** entre les blocs : la mesure va dans `MEASURED FACTS`, la réponse dans `PROPOSED STRATEGY` — c'est ce qui empêche la skill d'écrire une décision sous sa propre autorité.
- **La liste des domaines entre dans le bloc de stratégie de `06-align`** — c'est la seule chose du modèle qu'aucune mesure ne peut produire : quelles parts fonctionnelles un produit a est une affirmation sur le produit, pas sur son dépôt. La skill peut *proposer* des candidats depuis ce qu'elle observe, et les propose explicitement comme des candidats. **Ne déclarer aucun domaine est une réponse valide**, enregistrée comme telle, et la question cesse alors d'être reposée.

### Changed — `alias`

- **`bump-plugin` propage désormais la version sur les trois manifestes** qui la portent — `plugins/<nom>/.claude-plugin/plugin.json` (source de vérité), `index.json` et `.claude-plugin/marketplace.json` — au lieu des deux premiers. La `description` est propagée avec elle, et une **étape de vérification** relit les trois fichiers avant de committer : un bump partiel s'arrête et est rapporté plutôt que poussé. La divergence que ça corrige n'était rapportée par aucun outil et ne se voyait qu'à l'installation, sous la forme d'une version que le dépôt ne revendique pas. La numérotation des actions du fichier est réalignée sur son nom au passage (elle annonçait `05`).

### Documentation — `overcode`

- **`docs/control.md`** (nouveau) — le modèle de la skill sur une page : les trois autorités, les six phases et leur question binaire, `default` face à `undetermined`, les domaines et leur garde-fou, les deux axes de lecture, les six critères de risque, la densité, le graphe de chaînage et la table complète des paramètres.
- **`docs/concepts.md`** — deux erreurs factuelles corrigées : la densité n'est pondérée par rien (elle se lit contre la médiane du projet, point — ce que la phase pondère, c'est le classement par risque), et `sustaining` n'exige pas que la suite rétrécisse (le solde net est un constat, jamais une cible, ce que la skill disait déjà par ailleurs).
- **`docs/workflow.md`** — la table de `control` est réordonnée pour mettre `stats` en premier en tant que point d'entrée, et le statut hors modèle de `configure` y est énoncé.

## [3.8.0] — 2026-07-25

### Added — `baby`
- **Nouvelle skill** (`skills/baby/SKILL.md`) — explique, réécrit ou compare un sujet en langage simple, progressif et concret, sans jargon non défini. Trois modes selon l'intention : explication d'un concept (structure en-bref / étape par étape / exemple / à retenir), réécriture d'un contenu existant (préservation du sens, faits et avertissements de la source, distinction explicite entre reformulation et ajout), et comparaison de choix techniques (critères, avantage/inconvénient/cas d'usage par option, recommandation conditionnelle si une inconnue pourrait la faire basculer). Pas d'actions séparées : la skill est un seul mode opératoire, sans état à faire persister entre les appels.

### Removed — `dig`
- **Skill retirée** (`skills/dig/`) — le quiz interactif noté /20 embodied par Ada perd sa raison d'être avec l'arrivée du output style natif Learning (blocs ★ Insight), qui couvre l'explication pédagogique automatique. Aucune autre skill du plugin n'en dépendait. Récupérable via `git log` si le besoin de rappel actif (vs explication passive) devait réapparaître.

## [3.7.0] — 2026-07-22

### Changed — `control`
- **La contrainte de nombre devient une densité, et cesse d'être un compte** (`references/test-density.md`, nouveau) — `densité(f) = cas de test exerçant f / max(1, points de branchement de f)`, lue contre la **médiane de la distribution propre au projet**. Ce n'est pas un critère ajouté à côté du plafond : il le **remplace** comme contrainte par défaut. Un plafond absolu répondait à la mauvaise question — il ne distingue pas une suite trop grosse d'une base de code grosse, exige la même chose d'un module de validation truffé de branches et d'un fichier de ré-exports, et dégénère en cible sous laquelle on se range. Une densité dit ce qu'un compte ne peut pas dire : **si l'effort porté sur un fichier est proportionné à ce qu'il y a à s'y tromper**. Un plafond explicitement déclaré par le projet l'emporte toujours, en tant que plafond — la stratégie déclarée d'un projet ne se fait pas écraser par une mesure — et la densité est alors rapportée à côté, parce qu'un plafond dit *combien* et une densité dit *si c'est au bon endroit*.
- **Le facteur d'alerte 3× est calibré, pas posé** — mesuré sur un projet réel (72 fichiers source, 24 portant un cas apparié, médiane 0,714) : à 2× l'alerte désigne 21 % des fichiers testés, à 4× elle ne désigne plus rien, **à 3× elle en désigne 8 %** — une minorité assez petite pour être examinée une par une, ce qui est la seule forme sous laquelle ce signal vaut d'être émis. Un signal qu'on apprend à ignorer est pire que pas de signal.
- **`05-stats` : la ligne `budget : null` cesse de signifier « aucune contrainte »** — elle est complétée par la médiane du projet, le décompte des aberrants avec leur lecture, et la **règle d'appariement** des cas aux fichiers source accompagnée du nombre de non-appariés. Un ratio bâti sur une convention de nommage porte le taux d'erreur de cette convention, et une approximation non déclarée est la façon dont un nombre acquiert une autorité qu'il n'a pas gagnée.

### Added — `control`
- **Double lecture d'un aberrant, avec sa discrimination mesurée** — un fichier dans le **décile haut des points de branchement** du projet signale que **le code** branche trop : candidat au refactoring, énoncé et laissé à l'utilisateur (cette skill ne propose aucun refactoring). Sinon, c'est le **numérateur** qui est gonflé : beaucoup de cas sur peu de logique, donc des tests sans pouvoir de détection — le sujet de `02-audit`, nommé comme tel et pas jugé davantage. Le décile est recalculé à chaque run sur la distribution du projet : un seuil de branchement en dur réintroduirait la constante inter-projets que toute cette référence sert à éviter.
- **L'angle mort de la mesure est écrit dans la référence, pas contourné** — la discrimination par les données n'apparaît pas au dénominateur : une regex à huit alternatives, une table de correspondance, un schéma, comptent pour **un** point de branchement et méritent légitimement plusieurs cas. La calibration l'a produit noir sur blanc : des deux aberrants à 3×, l'un asserte des littéraux un par un (vrai positif, aucun pouvoir de détection), l'autre valide des formats d'e-mail dont chaque cas exerce une alternative distincte que le dénominateur ne voit pas (faux positif, tests légitimes). D'où la borne : **un aberrant est un fichier à regarder, jamais un verdict rendu sur lui**. `02-audit` peut être pointé vers ce fichier, mais une ligne de son tableau exige toujours qu'une de ses trois heuristiques tienne, et un fichier examiné puis blanchi est rapporté comme examiné et blanchi.
- **Cinq cas dégénérés traités explicitement** — pas de rapport de couverture (le plus fréquent : aucun dénominateur, donc **rien n'est calculé**, ni approximé ni remplacé par un compte de lignes → `03-configure`), aucun test du tout, **population insuffisante** pour qu'une médiane soit défendable (état normal d'un projet `scaffolding`, rapporté comme fait sur la mesure et non comme constat sur la suite), fichier sans point de branchement, et exclusion des fichiers à zéro cas de la médiane — les inclure la tirerait à zéro et ferait de tout fichier testé un aberrant.
- **Borne d'autorité, symétrique de celle de la phase** — **la densité ne refuse jamais un test** : un refus est une décision de tier, et vient de la table de tiers en vigueur. Elle priorise et elle rapporte ; elle ne classe pas. Et elle n'est jamais une cible : aucune action ne propose un travail dont la seule justification serait de rapprocher une densité de la médiane — ce serait l'erreur du pourcentage de couverture sous un autre nombre. `01-write` décide le tier **avant** de calculer la densité, et son test de non-régression est exactement là : même comportement, une fois sur un fichier sous la médiane et une fois sur un aberrant déclaré, **tier identique**.
- **`06-align` propose une densité plutôt qu'un plafond** dans le bloc de stratégie, et la propose comme **la médiane mesurée du projet** — un nombre que le projet reconnaît, pas un nombre inventé par la skill. Un plafond est un nombre qu'un projet dépasse sans s'en rendre compte, et le jour où il le dépasse il ne reste qu'à le relever ou l'ignorer. Le projet peut toujours choisir un plafond — c'est sa décision — mais il doit le choisir face à l'alternative, donc les deux sont énoncées. Et quand l'audit a rencontré l'angle mort, il entre lui aussi dans ce bloc : c'est le seul endroit où le projet peut l'inscrire comme **son jugement** plutôt que comme une erreur de mesure, et c'est ce qui empêche le run suivant de re-signaler le même fichier.

## [3.6.0] — 2026-07-22

### Added — `control`
- **Solde net de bascule de phase** (`actions/06-align.md`) — quand la phase résolue diffère de celle **déclarée dans le document**, ou que l'utilisateur la surcharge, l'action rapporte le déplacement **d'un seul tenant** : ce que la phase sortante rend caduc, ce que la phase entrante réclame, l'effet résultant sur le compte total, et le mouvement énoncé en une phrase. La bascule est détectée **par comparaison, jamais supposée** — un document qui ne déclare rien ne bascule pas, il déclare pour la première fois. Le solde net est un **constat, jamais une cible** : aucune phase n'exige un solde négatif, `sustaining` l'attend sans l'imposer, et une suite qui sort d'une bascule plus grosse n'est pas un échec.
- **Motif de retrait « obsolescence de phase »** — un test dont **la seule** justification est un critère que la phase sortante relevait et que la phase entrante abaisse. Unique motif de suppression ajouté par cette version, et borné par **trois exclusions cumulatives** : il ne qualifie jamais un test tenu par la conséquence (argent, autorisation, persistance, suppression), par une dépendance à un contrat externe, ou par son statut de seul filet sur son sujet. Il fallait ce motif propre : les heuristiques de `02-audit` (doublon, trivial, getter) ne croisent jamais une bascule — un test de forme de modèle écrit en `scaffolding` n'en relève d'aucune — et s'y limiter aurait rendu le lot vide par construction. La phase continue de ne rien décider en matière de **tier** : elle qualifie un retrait, jamais un classement.
- **Lot de suppression caractérisé par son critère de sélection** — le consentement porte sur **une règle qu'on comprend**, pas sur un défilement qu'on ne lit pas : à l'échelle où le lot devient utile, plusieurs centaines de lignes ne sont pas plus lisibles qu'un compteur. Quatre éléments, tous requis : le **critère de sélection** en une phrase, le **décompte par motif de rejet**, un **échantillon représentatif** à l'écran, et le chemin d'un fichier portant la **liste exhaustive**, écrit **avant** que la question ne soit posée. Le **refus est en bloc, sans condition et sans repli** — surtout pas vers une confirmation par item, qui contournerait le refus un test à la fois. Exclus de tout lot : frontières externes, tests tenus par la conséquence, seuls filets, et tout test qu'**aucun des deux motifs** ne qualifie — appartenir au bassin que la phase abaisse n'est jamais en soi une raison de supprimer. Quand rien ne qualifie, l'action le dit : un lot vide est un résultat légitime, pas un lot creux à présenter.
- **Exception `sustaining`** — les frontières externes sont exclues de tout lot de suppression et restent l'unique motif d'ajout légitime dans cette phase. C'est celle où plus rien d'interne ne bouge pendant que les contrats externes, eux, continuent de bouger : leur retirer leur seul filet à cet instant précis serait le pire moment possible.

### Added — `alias:codex-vision`
- **Audit critique non mutant du code généré par un autre LLM** — reconstitue le contrat fonctionnel depuis les spécifications, tests, API publiques et baseline, compare les chaînes de comportement avant/après, puis classe chaque capacité comme préservée, régressée ou non démontrée. Les findings exigent un chemin déclenchable et une preuve ; un build vert ne suffit jamais à conclure à l'absence de perte fonctionnelle.

### Changed — `control`
- **La règle « aucune application par lot » devient une exception bornée deux fois** (`SKILL.md`) — la confirmation par item reste le régime de toute suppression, `02-audit` inclus et inchangé ; le lot caractérisé est autorisé dans **`06-align` seulement**, et **seulement à l'occasion d'une bascule de phase**. La justification est conservée dans la règle elle-même : un test généré se réécrit à faible coût, donc la suppression n'est plus l'acte irréversible que la confirmation par item protégeait ; ce qui reste à protéger, c'est de **savoir ce qu'on supprime**, et c'est le critère qui le dit, pas l'énumération. Borne d'échelle reprise de `04-strengthen` : au-delà du volume rendant l'analyse non significative, exiger une réduction de `scope` plutôt que dérouler.
- **`06-align` n'invente aucune des deux moitiés du mouvement** — le sortant vient des heuristiques de `02-audit`, l'entrant du classement de `04-strengthen` rejoué avec la nouvelle phase en force, et chaque ajout confirmé repasse par `01-write` **une ligne à la fois**, la contrainte de nombre étant réévaluée entre chaque. Hors bascule, l'action ne propose toujours aucun test, ne classe aucun manque et ne supprime rien.
- **Un `03-sync` muet n'est pas une preuve de synchronisation** — l'étape de resynchronisation du délégataire sort légitimement sans aucune sortie quand les fichiers de contexte IA listent déjà le document, ce qui est indiscernable d'un échec ayant avalé son erreur. `06-align` ne prend plus un code de retour propre pour une preuve : il ouvre le fichier de contexte, vérifie que le bloc mémoire nomme bien le document, et **rapporte laquelle des deux situations** s'est produite — resynchronisé, ou déjà à jour.

## [3.5.0] — 2026-07-22

### Added — `control`
- **Phase de projet** (`references/phase-framework.md`) — quatre valeurs sur un axe unique, l'exposition croissante puis la sédimentation : `scaffolding` (le modèle de domaine bouge encore), `hardening` (modèle figé, aucun utilisateur réel), `production` (des utilisateurs réels, des données non reconstituables), `sustaining` (plus de code neuf significatif). Chaque frontière est une question à réponse binaire. Toutes les actions résolvent la phase et la restituent avec sa provenance. **La phase priorise, elle ne classe jamais un tier** — même frontière que les *Risk signals* d'un pivot : un test se refuse sur un critère de tier, jamais « parce qu'on est en production ». « Développement » n'est délibérément pas une phase : le besoin qu'il décrit est le critère **churn**, déjà présent, dont la phase module le poids.
- **La phase n'est jamais déduite d'un dépôt.** Un dépôt porte des traces, il ne porte pas d'utilisateurs : un produit fini mais pas encore ouvert et le même produit servant des clients payants laissent exactement les mêmes traces — modèle figé, tags réguliers, déploiement câblé — alors que c'est précisément cette différence qui décide de ce que la suite doit protéger en premier. Trois sources, et trois seulement : **paramètre** `phase` de l'action, **déclaration** dans la documentation du projet, ou **question posée à l'utilisateur avant tout classement**. Les observations du dépôt ne servent qu'à nourrir la question. `undetermined` est une valeur de plein droit et signifie « question posée, sans réponse », jamais « déduction insuffisante ».
- **Sixième critère de risque : la dépendance à un contrat externe** (`04-strengthen`). Les cinq critères existants sont tous internes — churn, branches, blast radius, conséquence, absence d'autre filet — et aucun ne se déclenche quand c'est le fournisseur qui casse : une intégration Meta, GTM, Brevo, Klaviyo, un SDK de paiement ou un webhook sortant rompt sans qu'une ligne du dépôt ne bouge. Relevé en `production`, **dominant en `sustaining`**. Ce qu'un test prouve ici est écrit noir sur blanc : prouvable en process — la charge utile construite est bien celle qu'on croit envoyer, et le chemin dégradé se comporte correctement ; **non prouvable** — que le fournisseur accepte encore cette charge utile, renvoyé à la surveillance plutôt qu'à un test qui donnerait une fausse assurance. **Plafonné par frontière** : un test par défaut, un second seulement si la charge utile porte une donnée à conséquence vérifiable (montant, identifiant de commande, autorisation, consentement), aucun si l'échec ne se voit pas côté client. Sans ce plafond, dix intégrations produiraient vingt tests dans une skill qui existe pour borner le nombre.
- **Trois bassins comparés en ordre, jamais en part** — fondations / code récent / parcours critiques. La phase apporte un ordre de priorité attendu, pas un plafond ni un pourcentage : `05-stats` compare des rangs, et la classification d'un test existant dans un bassin est déclarée comme l'approximation qu'elle est.
- **Action `align` (06)** (`actions/06-align.md`) — audit de l'écart entre ce que le document de stratégie de test d'un projet **dit** et ce que le projet **fait**, puis proposition de sa mise à jour. Les écarts sont classés en trois natures : **fait absent**, **fait périmé**, **décision manquante** (aucune ligne ne tranche ce que la skill doit pourtant trancher à chaque exécution). L'audit s'adosse à la production de `05-stats` et n'en recalcule rien — deux sources de vérité pour une même mesure divergent, et celle qui diverge en silence est celle que personne ne joue. La proposition est faite en **deux blocs strictement séparés et approuvés indépendamment** : `MEASURED FACTS`, sous l'autorité de `control` parce qu'il en est la seule source (runner câblé, gate de couverture configurée *et invoquée* ou inerte, volume par tier, ordre observé des bassins, **inventaire des frontières externes** et lesquelles sont référencées par un test) ; `PROPOSED STRATEGY`, sous l'autorité du projet, rédigé en toutes lettres et validé ligne à ligne, jamais appliqué par défaut. Un document absent n'est **jamais créé d'office**. C'est l'action qui met fin au questionnement de la phase, en transformant une réponse valable une exécution en déclaration inscrite.

### Changed — `control`
- **La garantie « `control` n'écrit jamais le `testing.md` du projet » devient « il n'en décide jamais seul le contenu stratégique ».** Une garantie documentée ne se contredit pas en silence : elle est remplacée, et on dit par quoi. `06-align` est la seule exception, et sous ses propres termes — il inscrit ce qu'il a **mesuré** sous sa propre autorité, et *propose* une stratégie que l'utilisateur valide ligne à ligne avant qu'un mot n'atteigne le fichier.
- **Voie d'écriture déléguée** à la skill de mémoire projet d'`aidd-context`, qui possède `memory/`, porte sa propre porte d'approbation et resynchronise les fichiers de contexte IA — résolue **par son rôle, jamais par un numéro d'action figé**, les nommages ayant changé d'une majeure à l'autre. Repli en écriture directe, avec annonce explicite de la voie prise **et de ce que le repli ne fait pas**. **Règle de fidélité** : le délégataire analyse et reformule par contrat, donc le texte approuvé lui est remis comme **contenu littéral à inscrire**, le fichier écrit est relu et comparé, et tout écart est **rapporté sans jamais être corrigé d'office** — c'est le document d'un autre plugin.
- **`01-write`, `02-audit`, `04-strengthen`, `05-stats`** — chacune résout la phase et la restitue avec sa provenance (`argument` / `declared <chemin>` / `answered` / `undetermined`). `04-strengthen` repondère ses six critères par la phase et **pose la question avant de classer**, pas après : un tableau produit puis retrié est un tableau déjà lu dans le mauvais ordre. `05-stats` ajoute le bloc `PHASE`, la comparaison des ordres de bassins, et un flag qui renvoie vers `06-align` quand le document ne déclare pas la phase. Aucun tier ne change dans aucune des quatre.
- **`references/pivot-contract.md`** — le champ existant *Risk signals* porte désormais aussi les **frontières externes de la stack**, sans champ nouveau : `control` détient le critère, l'inventaire des SDK, tags et clients sortants d'une stack donnée est une connaissance de stack. Sans pivot, `control` se rabat sur le manifeste du projet et déclare l'inventaire générique.
- **`references/decision-framework.md` reste intact.** Non-changement assumé : la phase ne touche pas à l'autorité de la table de tiers.

## [3.4.0] — 2026-07-22

### Added — `changelog`
- **Action `curate` (02)** (`actions/02-curate.md`) — passe de maintenance sur un `CHANGELOG.md` existant, en deux temps. **Combler** : inventaire croisé entre les sections `## [x.y.z]` du fichier et `git tag`, classant chaque écart (version taguée mais non documentée → reconstruite depuis `git log <prev>..<tag>` et datée par le tag ; version documentée sans tag → signalée, non modifiée ; saut de numérotation sans tag → signalé comme trou de versionnage, jamais inventé ; commits postérieurs à la dernière version → `Unreleased`). **Condenser** : chaque cycle majeur strictement antérieur au majeur courant est remplacé par une seule section résumé, plafonnée à **20 items** toutes catégories confondues, portant la plage git qui détient le détail. Priorité de coupe explicite (breaking changes et actions de migration jamais retirés, puis fonctionnalités encore vivantes, puis renommages, puis fixes observables) ; fusion de lignes sœurs plutôt que sacrifice d'un thème. Le majeur courant reste intact mot pour mot, et l'action est idempotente — un résumé n'est jamais re-résumé. Ne tague pas.

### Changed — `changelog`
- **`SKILL.md`** — table de dispatch entre les deux actions (`curate` ne crée jamais le fichier, `generate` seul tague, release sur un fichier troué = `generate` puis proposition de `curate`) ; règles transversales ajoutées : ne jamais inventer version, date ou entrée (ce que ni le fichier ni git ne fournit est déclaré non récupérable), plafond de 20 items par résumé, pointeur git obligatoire sur tout résumé.
- **`actions/generate.md` → `actions/01-generate.md`** — alignement sur la convention de numérotation des actions du plugin. Contenu inchangé.

## [3.3.0] — 2026-07-22

### Added — `control`
- **Action `strengthen` (04)** (`actions/04-strengthen.md`) — miroir de `audit` : au lieu de retirer les tests sans valeur, identifie les tests manquants / la couverture manquante qui comptent vraiment, classés par **risque** (conséquence, branches non couvertes, churn git, blast radius, absence d'autre filet) et non par pourcentage de couverture. Produit une table `top_n` avec tier proposé et justification, plus la liste explicite de ce qui a été volontairement écarté (pass-through framework, code généré, chemins déjà couverts en e2e). N'écrit aucun test : chaque gap confirmé est repassé à `01-write` pour la décision de tier et la contrainte de nombre.
- **Action `stats` (05)** (`actions/05-stats.md`) — état des lieux en lecture seule, en un écran : quelle **stratégie de test fait autorité** (document projet cité par chemin, ou défaut générique `references/decision-framework.md`), sa **lisibilité** (actionnable vs simple gabarit non rempli, avec le mapping appliqué par défaut unit/integration → `contract`, e2e → `e2e`), le volume réel (fichiers/cas par tier, ratio tests/sources), l'outillage effectivement câblé (runner, gate de coverage *configurée et invoquée* vs inerte, outil e2e), et des flags nommant l'action qui traite chaque écart. N'écrit rien, ne propose rien : aucun chiffre n'y est un objectif, et un pourcentage de couverture déclaré n'est jamais lu comme un budget.

### Changed — `control`
- **`references/pivot-contract.md`** — trois champs optionnels formalisés dans la forme attendue d'un pivot `testing` : **Coverage command** (rapport machine-lisible par fichier, chemin du fichier produit, reporter à demander explicitement, production garantie indépendamment de tout gate de couverture), **Source glob & exclusions** (le code de production classable — c'est ce champ qui définit l'univers classé, le rapport de coverage ne fait que l'enrichir) et **Risk signals** (ce qui est structurellement à forte conséquence dans la stack). Chacun est marqué optionnel avec son repli explicite, et la frontière est écrite noir sur blanc : **les signaux de risque priorisent, ils ne classent jamais un tier**. Nouvelle section « Field names versus section titles » : une section par champ, un titre qui énonce le champ, liste de correspondance à la charge du pivot quand les titres divergent de l'anglais du contrat, et champ introuvable traité comme champ absent (jamais inféré d'une section voisine).
- **`actions/04-strengthen.md`** — l'action cesse d'être générique là où le pivot fournit une source de vérité : classement piloté par `Source glob & exclusions` (un fichier du glob absent du rapport de coverage est **non couvert**, jamais inexistant), `Coverage command` exécutée telle quelle avec code de sortie ignoré et lecture de `covered`/`total` plutôt que de `pct`, `Risk signals` branchés sur la pondération « conséquence » en priorisation seule. Deux cas limites bornés : **aucune suite de tests** → constat et renvoi vers la stratégie, aucun classement (classer tout l'arbre source nierait la contrainte de nombre) ; **saturation** → total annoncé et réduction de `scope` proposée plutôt qu'une liste déroulée. L'absence de stratégie documentée est déclarée dans le rapport avec sa conséquence (`limit` reste `null`). Garde de cumul : plusieurs lignes confirmées passent par `01-write` **une par une**, la contrainte de nombre étant réévaluée entre chaque.
- **`SKILL.md`** — règle transversale de **solde net** `audit` ⇄ `strengthen` : les deux actions sont deux directions d'un même jugement, aucune n'est un quota (ne rien trouver à retirer et ne rien trouver à ajouter sont deux résultats valides), `strengthen` ne repropose pas un test sur un chemin que `audit` vient de faire supprimer, et un enchaînement des deux se rapporte en effet net sur le nombre de tests.

## [3.2.0] — 2026-07-21

### Added
- **Nouvelle skill `control`** (`skills/control/`) — gouvernance de la suite de tests d'un projet. Décide du **tier** avant toute écriture (`01-write` : `contract` / `e2e` / `skip`, plus contrainte de nombre), audite une suite existante à la recherche des tests sans valeur (`02-audit`) et détecte l'outillage de test mal configuré (`03-configure`). N'écrit jamais de code de test elle-même : une fois le tier décidé, l'écriture est déléguée à `aidd-dev:06-test`. Précédence des décisions : stratégie documentée du projet → `references/decision-framework.md` générique, un pivot `testing` de plugin de langage venant superposer les mécaniques de la stack (`references/pivot-contract.md`, découverte par glob). Renommée depuis `test-govern`.

### Added — `behave`
- **Grille de qualité 7 axes** (`references/quality-grid.md`) — scoring par scénario (Fidélité au contrat, Observabilité, Non-ambiguïté, Réalisme du fixture, Anti-invention, Minimalité, Reproductibilité), 0–2 par axe (14 max), seuils vert/jaune/rouge, et catalogue d'anti-patterns (faux bon test, scénario trop vague, scénario trop large) avec remèdes et exemples avant/après.
- **Action `review` (04)** (`actions/04-review.md`) — audite une suite existante en deux passes indépendantes : couverture comportementale (carte des comportements du spec ↔ scénarios, détection des gaps priorisés) puis qualité par scénario (grille 7 axes + anti-patterns). Produit un rapport actionnable (table de couverture, table de qualité, lacunes prioritaires avec sketch, améliorations ciblées). Ne lance pas le juge, ne modifie pas la suite, n'append rien au Results log.

### Changed — `behave`
- **`references/harness-conventions.md`** — règles de jugement renforcées : conditions précises PASS / FAIL / N/A (distinction gap vs régression, limite de données vs FAIL logique) et sections de détection des faux bons tests, scénarios trop vagues et trop larges, avec test de discriminance.
- **`SKILL.md`** — enregistre l'action `review` et la grille de qualité ; ajoute la table « Two questions — two tools » qui sépare explicitement les deux niveaux d'analyse (« Ce test est-il bien écrit ? » → quality-grid ; « Cette suite couvre-t-elle le comportement cible ? » → action `review`) ; description étendue aux triggers de review.

## [3.1.5] — 2026-06-18

- Bump de synchronisation — aucun changement fonctionnel dans le plugin ; description du catalogue `marketplace.json` remise à jour.

## [3.1.4] — 2026-06-17

### Changed — `alias:mirror`
- Court-circuit de `design:copycat` quand aucun écart de style n'est constaté ; page non ancrable ignorée en multi-page au lieu de bloquer le parcours ; mode omis du rapport global ; arbitrage `mirror` vs prompt direct explicité dans « Context required ».

## [3.1.3] — 2026-06-17

### Fixed — `alias:mirror`
- Ancrage multi-page corrigé (origine vs page), étape 4b de layout, mode A forcé en multi-page, registre indexé par page.
- `alias:rechallenge` — étape 2 omise de la liste multi-page.

## [3.1.2] — 2026-06-17

### Fixed — `alias:mirror`
- Routage du mode B en cas d'entrée mixte, fallback `copycat`, liste de propriétés remplacée par un principe ouvert, deal-breakers de rechallenge résolus.

## [3.1.1] — 2026-06-17

### Added
- **`alias:mirror` (10)** — réconciliation maquette ↔ implémentation via `design:copycat`, avec option `--page` pour la comparaison multi-pages séquentielle et étape 5 non bloquante si le navigateur est déjà ouvert.

### Removed
- **`alias:aiddlegacy` (07)** — nettoyage des installations AIDD antérieures à v4, devenu sans objet.

## [3.1.0] — 2026-06-13

### Added
- **Nouvelle skill `behave`** (`skills/behave/`) — harness de tests comportementaux : `scaffold` (suites de scénarios), `run` (juge en dry-run, lecture seule), `regress` (delta vs run précédent, flag PASS→FAIL). Références `harness-conventions` (contrat dry-run, reproduce → confirm, N/A vs FAIL, écriture cadrée) et `checker-pattern`, plus un gabarit de scénario.

## [3.0.0] — 2026-06-13

### Changed (BREAKING)
- **Renommage du plugin `aidd-overlay` → `overcode`.** Le préfixe d'invocation passe de `/aidd-overlay:<skill>` à `/overcode:<skill>` (motif : nom plus court à taper). La clé d'installation devient `overcode@my-marketplace`. Le dossier source est désormais `plugins/overcode/`. Aucun changement fonctionnel sur les skills.
- **Action requise après mise à jour** : réinstaller via `/plugin install overcode@my-marketplace` et mettre à jour toute référence locale (`settings.json` skillOverrides, `~/.claude/CLAUDE.md`, `~/.claude/rules/plugins-marketplace.md`).

## [2.x] — 2026-05-29 → 2026-06-13 (résumé)

> Détail par version (2.0.0 → 2.2.0, plugin alors nommé `aidd-overlay`) : `git log ba3e0ba..b10cf78 -- plugins/aidd-overlay`.

### Added
- **Skill `seo-optimize`** (2.1.0) — audit SEO/GEO : indexabilité, title/meta/H1, données structurées, E-E-A-T, Core Web Vitals → roadmap priorisée.
- **Skill `ap-optimize`** (2.0.x) — audit d'implémentation ActivityPub (inbox, outbox, signatures HTTP, fan-out, conformance AS2), stack-aware via les pivots `sc-*`.
- **`alias:gitit`** (2.2.0) — transforme un dossier en dépôt git synchronisé en une commande : init → dépôt distant **privé** via `gh` → commit → pull → push → tag SemVer conditionnel. Idempotent, dégradation propre si la création distante est bloquée, public uniquement sur `--public` explicite.
- **`alias:weeklyemail`** (2.1.1) — synthèse hebdomadaire.
- **`alias:aiddlegacy`** (2.0.0) — nettoyage d'une installation AIDD antérieure à v4 (scan des handles v4, rapport dry-run, application sur confirmation, arbitrage des rules par catégorie). *(retiré en 3.1.1)*

### Changed
- **`alias:endtask` absorbe `endplan`** (2.1.3) — un seul enchaînement de fin de tâche ; l'action `learn` s'auto-valide.
- **`alias:afterdev` renommé `build`** (2.0.2), puis **retiré** (2.1.2) — redondant avec `aidd-dev:05-review`.

### Fixed
- **`alias:endtask`** (2.1.4) — le numéro d'issue est auto-détecté depuis cinq sources au lieu d'être demandé.

### Removed
- **`alias:build`** (2.1.2) — voir ci-dessus.

## [1.x] — 2026-05-22 → 2026-05-29 (résumé)

> Détail par version (jusqu'à la 1.9.0, baseline du fichier) : `git log 38a405b..ba3e0ba -- plugins/aidd-overlay`.

Constitution du socle projet-agnostique. À la clôture du cycle, les skills en place sont : `alias`, `harvest`, `reconcile-normative`, `taste`, `foresee`, `dig`, `web-optimize`, `data-optimize`, `readme`, `changelog`, `decompose`, `journey`, `status`.

### Added
- **`status`** + **`alias:previously`** (1.6.0) — santé projet et reprise de contexte.
- **`alias:smarten`** (1.7.0), puis corrections des actions 05/06 et de sa règle (1.7.1).
- **`alias:skillconf`** (1.8.0) — audit et classification des skills, mise à jour des `skillOverrides` du projet pour réduire la troncature de contexte.
- **`taste` v2, `foresee` v2, `harvest` phase 5b** (1.x) — premières refontes des skills de mémoire et de prospective.

### Changed
- **`alias:afterplan` renommé `afterdev`** (1.8.0) — évitait la confusion avec la phase de plan.
- **`solo-mc` déplacé vers le plugin `obsidian`** (1.9.0) — regroupement de la suite JDR solo ; skill inchangé.

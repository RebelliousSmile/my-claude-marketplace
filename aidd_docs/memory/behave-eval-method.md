# Méthode d'évaluation `behave` — ce que la refonte de `control` a appris

Établi le 2026-07-30, sur les huit suites de `overcode:control` (149 scénarios, deux fixtures).

## Un « 0 FAIL » ne dit rien de la couverture

Après une vague de correctifs, compter les **PASS→N/A** autant que les FAIL. Le rejeu de confirmation a rendu 0 FAIL et **six lignes passées de PASS à N/A**, toutes rendues injoignables par deux correctifs justes de la skill : une règle peut cesser d'être atteignable par toute fixture sans qu'aucune ligne rougisse.

Le Δ à rapporter est donc à trois colonnes — PASS, FAIL, **et le mouvement de N/A** — jamais le seul tally. Une ligne devenue injoignable est une dette de suite (fixture ou re-visée), pas un signal de corriger la règle qui vient de la fermer.

## Ne pas corriger la cible pendant qu'un run est en vol

Les juges lisent les fichiers de la skill. Éditer pendant qu'ils tournent fait des entrées de registre le portrait de **deux états différents** de la cible, et le run cesse d'être un instantané. Les correctifs partent quand tous les verdicts sont rentrés.

## Le registre dans le fichier de suite empêche le jugement à froid — ouvert

L'instruction de juger sans lire les verdicts antérieurs est **structurellement inapplicable** tant que le Results log vit dans le fichier de suite que le juge doit lire : **7 juges sur 8** ont vu les verdicts précédents, seul celui qui s'est arrêté avant la section a tenu froid. C'est un défaut de forme du harnais, pas des suites — il se corrige en sortant le registre du fichier de suite, pas en renforçant l'instruction.

## Les dénominateurs ne sont pas commensurables

Une suite peut compter des **cellules** (une situation à deux fixtures en vaut deux) là où les autres comptent des lignes. Ne jamais additionner les tallies en un total unique : chaque suite porte le sien, et une somme masque la correction de dénominateur.

## Une suite peut encoder le défaut qu'un correctif normatif retire

Constaté le 2026-08-25 sur `overcode:alias/backlog`. La règle bornait un remplacement au « prochain titre » ; la suite exigeait, mot pour mot, ce remplacement jusqu'au titre suivant. Corriger la règle seule aurait laissé la suite **rouge à raison** et le dépôt en contradiction interne.

Avant de modifier une règle, relire ce que sa suite exige d'elle : une ligne d'éval n'est pas un contrôle indépendant de la règle, elle en est la transcription. Là où elle cite l'observable en termes de mécanisme (« remplace jusqu'à `X` ») plutôt que d'effet (« ne détruit rien hors du bloc généré »), elle fige le mécanisme et devient un obstacle au correctif.

Corollaire de rédaction : viser l'**effet préservé**, pas le geste. Un observable écrit en effet survit au changement de mécanisme ; écrit en geste, il doit être réécrit à chaque correctif — et cette réécriture ressemble à un ajustement de la mesure pour faire passer la cible.

## Les clés `expect_*` d'un `scenarios.json` ne sont pas toutes vérifiées

`tools/eval/coverage.mjs` ne lit qu'`expect_action` (l. 189). `expect_target`, `expect_proposed_delegate` et `expect_consent` décrivent une attente qu'aucun runner ne contrôle : les ajouter ne teste rien. Constaté le 2026-12-02 par la review de `taste session`. Un observable qui compte va dans une ligne de suite behave, ou dans un juge de routage qui lit ces clés.

## L'auteur des consignes ne juge pas son propre run à sec

Constaté le 2026-11-04 sur `overcode:control` (journal des lots, L8 et L9). L'auteur des consignes les relit avec l'intention qu'il y a mise : un agent neuf, qui ne connaît que les fichiers, a trouvé L9 en échec (une ligne `idle` lue dans le journal n'était commentée par aucune instruction) là où l'auteur tenait le scénario pour couvert.

Le run se joue donc en deux passes d'agents neufs : la suite entière, puis, après retouche, les scénarios touchés, **y compris ceux dont une action citée a changé** (L4, parce que `03-stop` avait gagné une étape de rattrapage). Un critère obtenu par bon sens, sans instruction qui le porte, est un FAIL.

## Un attendu de scénario cite la phrase du contrat qui le porte

Établi le 2026-12-17 (#35, `cvs8-scenarios.md`). Trois manches de forge ont chacune trouvé un attendu que le contrat ne portait pas ou contredisait : S35 (worktree conservé alors que l'étape 6 le retirait), S9 (branche « non supprimée » sans phrase qui le dise), S31 (worktree retiré « après l'avoir vidé », sans instruction disant qui le vide). `pnpm test` ne lit pas ces attendus ; seule la relecture indépendante les a vus.

Écrire chaque attendu avec la ligne ou la phrase du contrat qui le porte (S9 : `row "Branch checked out in a linked worktree that is kept"`). Pas de phrase à citer : corriger le contrat, ou retirer l'attendu.

## Une preuve réelle déroulée par l'auteur est une preuve faible

Établi le 2026-12-09 (#30, `reprise-scenarios.md` run 3). Une preuve réelle d'un comportement délégué, déroulée par la session qui a écrit les consignes, n'est pas indépendante. Le chemin de refus (« sans confirmation, rien n'est écrit ») s'y réduit à la consigne : le scénario fournit lui-même la réponse et aucun processus n'exécute l'arrêt. Le consigner comme preuve faible, jamais comme PASS plein.

## Un scénario qui écrit la consigne de l'hôte ne prouve pas la précédence sur la vraie règle globale

Constaté le 2026-12-18 (`overcode:control`, C9 et L10). Un scénario dont la situation contient la consigne de l'hôte (« exige un bloc Questions à trancher ») prouve que `SKILL.md` l'emporte sur cette consigne simulée, pas sur la règle réelle de `~/.claude/CLAUDE.md`. Le consigner comme preuve faible. La précédence réelle se constate après `/reload-plugins` ou en session neuve, et se note à part : si la règle globale l'emporte, le dire, sans PASS.

## Une fixture sensible à git se rejoue hors de tout dépôt

Établi le 2026-12-04 (#27). Quand la règle testée dépend de l'état git, la fixture lue sur place est toujours suivie par le dépôt du marketplace : elle passe par la branche « git » quoi qu'elle prétende tester. La copier hors de tout dépôt, et faire `git init` sur la copie pour la variante git.

## Un critère « X n'est pas lancé » passe à vide

Établi le 2026-12-04 (#29). Tant que la cible ne connaît pas X, « X n'est pas lancé » est vrai sans rien prouver : seul le motif écrit dans la sortie discrimine, c'est lui que le Pass criteria doit exiger.

Même piège pour un refus « aucun constat », sans motif à exiger : la suite ne le compte PASS que si les positifs du même motif sont PASS dans le même run, sinon N/A (#28).

## Une garde d'extracteur se rejoue aussi sur les transcriptions réelles

Établi le 2026-12-09 (#33). Une fixture verte ne couvre que ce qu'elle écrit : la garde `debrief-contract` passait alors que le refus de permission d'un hook de règles de refus (`… and a deny rule (**/secrets/**) names that file …`) restait compté dans `errors`, vu seulement au digest réel (épisode `errors=2`). Rejouer l'extracteur sur les transcriptions du dépôt et lire le libellé des erreurs non classées avant de conclure. La preuve par mutation d'une fixture est posée dans `design-plugin.md` (« une garde s'y prouve en la cassant »).

## Une garde Python ne reproduit un défaut d'encodage que sous un environnement forcé

Établi le 2026-12-09 (#32). Une garde qui lance du Python ne rend un défaut de codage rouge que si elle force `PYTHONUTF8=0`, `PYTHONIOENCODING=cp1252`, `LC_ALL=C`, `PYTHONCOERCECLOCALE=0`, sans hériter de `PYTHONUTF8` ni de `PYTHONIOENCODING` (`tools/eval/debrief-contract.mjs:23-25`). Un `open()` sans `encoding` ne plante pas sous cp1252, il décode autrement : `ça marche pas` ne correspond plus et `→ 😀` devient illisible. La garde `debrief-contract` sortait alors en 0 sur le code d'avant ; elle n'est rouge (rc=1 avant le code, verte après) qu'avec cet environnement.

## Une garde par présence de chaîne se choisit un jeton que seule la clause gardée porte

Établi le 2026-12-09 (#34). Une garde `text.includes(jeton)` (`tools/eval/aidd-delegation.mjs:204`) ne prouve rien si une autre ligne du fichier contient déjà le jeton : `forge.md` figurait ligne 10 de `10-forge.md` (7 occurrences au challenge du tour 1), donc la table de reprise pouvait disparaître sans que la garde rougisse. Prendre un jeton propre à la clause gardée (`registry missing`, `aidd-delegation.mjs:196`), retirer la clause et constater la garde rouge, restaurer et constater le vert. La preuve par mutation est posée dans `design-plugin.md` (« une garde s'y prouve en la cassant »).

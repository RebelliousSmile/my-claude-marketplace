# Challenge: plan « debrief : épisodes de skill fiables » (#33), trois phases sur `07-debrief.md`

## Round 1

Aim: les épisodes de skill du digest de `debrief` portent des lectures, des corrections et des erreurs fiables, pour que l'échantillon de qualité choisisse les bons candidats.

### Deal breakers

- La phase 1, tâche 2, compte comme lecture de skill des commandes qui n'en sont pas : `SHELL_READ` cherche `cat|sed|head|tail|type…` n'importe où dans la commande et `SKILL_MD` prend tout chemin de skill, evidence : `probe p3.py` sur 10 commandes, `SHELL_READ` vrai pour les 10 et `SKILL_MD` capture un chemin pour `sed -i 's/a/b/' …/07-debrief.md` (écriture), `cat > …/new.md <<'EOF'` (écriture), `git diff -- …/07-debrief.md | head -50`, `rtk git diff …/SKILL.md | tail -5` et `grep -n debrief …/SKILL.md | head -3` (le `head` est un filtre de sortie) ; `reads` serait faux dans 5 cas sur 10 et l'étape 3 de l'action ne lit « que les fichiers d'action nommés par `reads` » → n'appliquer `SHELL_READ` qu'au premier segment de la commande (avant `|`, `&&`, `;`), ancré en tête de segment (`^\s*(?:rtk\s+)?(cat|sed|head|tail|…)`), refuser `sed` avec `-i` et toute commande portant `>` ou `>>`, puis ajouter à la fixture de phase 1 une commande `git diff … | head` et un `cat > … <<EOF` qui ne doivent produire aucune lecture.

### To decide

- Le critère (b) « un refus de proposition n'est pas compté comme correction » repose sur `asked` = dernière phrase de l'assistant finie par `?` ; le plan passe sa fixture, mais sur les transcriptions réelles (`p4.py`, 18 prompts qui s'ouvrent par `non`) seuls 5 suivent un texte fini par `?`, alors que les invitations comme « Je peux te préparer le message en brouillon, si tu veux. » ou « Dites-moi par laquelle commencer. » ne finissent pas par `?` ; avec `?` dans les 400 derniers caractères ou une formule d'invitation (« si tu veux », « dis-moi », « dites-moi », « à vous de ») 12 sur 18 sont reconnus, les 6 restants étant en majorité de vraies corrections (`non ca ne fonctionne pas`, `non cercles à cocher maintenant enlève le bloc`), evidence `phase-2.md` tâche 1.1 et tâche 2.2, recommandation : élargir `asked` à ce test, sans l'ériger en règle exacte → l'élargissement est-il retenu, ou la définition stricte `?` final reste-t-elle suffisante ?

### Suggestions

- Dans `is_correction`, le contrôle du numéro de liste passe avant les autres motifs, si bien que `1. ok 2. refais la mise à plat` n'est plus une correction → n'écarter que `non` pour une réponse à une liste : tester les autres motifs d'abord, puis le numéro de liste, puis le `non` de tête.
- `asked` n'est remis à jour que par une ligne `assistant` qui porte du texte : un tour d'assistant sans texte laisse l'ancienne valeur et un `non` suivant hérite d'une question périmée → remettre `asked` à faux après chaque prompt tapé, une fois `is_correction` évalué.

### Holds

- Les numéros de ligne cités (`:17`, `:70`, `:107`, `:118-119`, `:129`, `:146-147`, `:160`, `:171-172`, `:188-189`, `:203`, `:210`, `:217`, `:226`) correspondent au code lu avec `cat -n`.
- La garde actuelle sort en 0 (`node tools/eval/debrief-contract.mjs`), `python3` existe (3.13.14), et elle fixe `HOME` et `USERPROFILE`, donc `expanduser` retrouve le répertoire temporaire sous Windows ; les fixtures des phases 1 et 2 s'y ajoutent sans changer ce mécanisme.
- La fixture de classement à sept épisodes est observable : avec la clé `(correction, erreurs hors environnement, -index)` triée en ordre décroissant, l'épisode 0 (0 erreur hors environnement) est le seul écarté des six, alors que la clé actuelle (erreurs totales) le garde ; la différence se lit dans les lignes `@ … | errors=` imprimées.
- Les transcriptions réelles écrivent un bloc de contenu par ligne `assistant` (131 621 lignes sur 131 666), donc « dernier bloc de texte d'une ligne `assistant` » ne mélange pas deux blocs d'un même message.
- Critères (a), (c) et (d) : le plan les couvre par une tâche et une fixture chacun ; aucun contre-exemple trouvé qui passe les fixtures et défait le critère.

## Round 2

Aim: les épisodes de skill du digest de `debrief` portent des lectures, des corrections et des erreurs fiables, pour que l'échantillon de qualité choisisse les bons candidats.

### Deal breakers

- None

### To decide

- None

### Suggestions

- Une commande préfixée par `cd <dossier> &&` n'a plus de lecture reconnue une fois la commande coupée au premier `&&` : `cd plugins && cat overcode/skills/alias/SKILL.md` rend `reads` vide → retirer le préfixe `cd … &&` ou `cd …;` avant de couper (appliqué à `phase-1.md`, tâche 2).

### Holds

- `SHELL_READ` ancré en tête du premier segment, sans `>` ni `sed -i` (sonde `p5.py`, 9 commandes) : `cat`, `sed -n`, `rtk read`, `Get-Content` en chemin Windows et `cat … | head` donnent `alias/SKILL.md` ; `sed -i`, `cat > … <<EOF`, `git diff … | head` et `grep … | head` ne donnent rien.
- `phase-2.md` après élargissement de `asked` : `1. ok 2. refais la mise à plat` reste une correction, `1. ok 2. non 3. ok` n'en est pas une, `non, analyse aussi sa rédaction` après un prompt `oui` et un tour sans texte en est une, et `3 fichiers sont faux, refais` en est une.
- `validate-plan.cjs` sort en 0 sur le dossier du plan modifié.

## Round 3

Aim: les épisodes de skill du digest de `debrief` portent des lectures, des corrections et des erreurs fiables, pour que l'échantillon de qualité choisisse les bons candidats.

### Deal breakers

- None

### To decide

- None

### Suggestions

- `ENV_CMD` (`\bvalidate`) s'applique à toute la commande : une commande de 3 890 caractères dont `validate-plan.cjs` n'apparaît qu'à l'offset 3 737 voit son échec `mv: cannot move … Device or resource busy` classé en environnement (transcription `3a1f2b23`, `p6.py`, 4 erreurs classées par commande dont celle-ci) → n'accepter que le nom d'un script de validation (`validate-[\w-]+\.(?:cjs|mjs|js)`) au lieu du mot nu.
- Une session dont la seule entrée tapée est une commande slash sans corps de skill (`/doctor` : le corps injecté ne commence pas par `Base directory for this skill:`) est écartée comme « sans prompt » alors qu'elle porte 9 appels d'outils (`25db91a0`, `sessions without prompt skipped: 2`, `p7.py`) → compter la commande tapée comme prompt quand la session a au moins un appel d'outil, ou dire dans la couverture que les commandes sans skill ne comptent pas.

### Holds

- `shell_reads` sur 15 commandes adverses (`p8.py`) : chemin Windows entre guillemets avec espaces, `Get-Content -Raw 'C:\…\skills\a\SKILL.md'`, `cat` à deux fichiers, `cd … && cat`, `sed -n`, `head … 2>/dev/null` et `rtk read` donnent la bonne lecture ; `wc -l`, `grep`, `git show … | head`, `node … <skill.md>` et `ls … && cat` ne donnent rien, sans lecture inventée.
- `is_correction` sur 11 entrées (`p8.py`) : `non, il faut le faire autrement` est une correction hors question et ne l'est plus après une question, `Non.` et `Oui mais non, refais-le` en sont, `1) oui 2) non` n'en est pas, `non c'est pas ça` reste une correction même après une question.
- Classification des erreurs réelles (`p6.py`, toutes les transcriptions du dépôt) : 17 erreurs reconnues par le texte et 4 par la commande ; aucune erreur de lecture ou d'édition (`File has not been read yet`, `String to replace not found`) n'est classée en environnement par erreur.
- Fenêtre : 2 sessions sans prompt dans tout le dépôt, les deux écartées du compte, et le digest garde 9 sessions pour `60 40` sans en perdre une avec prompt.
- Les refus de hook de garde (`PreToolUse:Agent|Skill hook error … : refusé`, 6 erreurs réelles, `p6.py`) restent comptés comme erreurs de l'épisode : c'est la décision écrite du plan (« un refus de hook reste dans les autres erreurs », relève de #32), donc ni un défaut ni une question nouvelle ; seul le refus `deny rule` de la revue (finding 1) reste à reconnaître.

## Round 4

Aim: les épisodes de skill du digest de `debrief` portent des lectures, des corrections et des erreurs fiables, pour que l'échantillon de qualité choisisse les bons candidats.

### Deal breakers

- None

### To decide

- None

### Suggestions

- Le rejet d'un appel d'outil par l'utilisateur (`The user doesn't want to proceed with this tool use. The tool use was rejected …`) n'est pas reconnu par `ENV_TEXT` : dans un épisode il resterait dans `errors` et classerait le candidat, alors que la phrase de `07-debrief.md:299` range le « permission refusal » en environnement (2 occurrences réelles, session `b98e922b`, 13:27, toutes deux avant le premier épisode de la session, donc sans effet sur ce dépôt : `dg6.txt`, `python digest5.py <ce dépôt> 30 40 project`, ligne `! PowerShell: The user doesn't want…` hors épisode) → dire dans `:299` que le rejet par l'utilisateur est un signal de l'utilisateur et compte avec les autres erreurs, ou l'ajouter à `ENV_TEXT` ; le choix dépend de ce que l'utilisateur veut lire dans un rejet, aucun exemple dans un épisode n'existe pour trancher.

### Holds

- Faux positif du motif `deny rule` : `p9.py` sur toutes les transcriptions du dépôt (`is_error` seulement) donne 2 corps qui le portent, les deux sont le refus de permission du hook de règles de refus (`cat` et `grep … reads '…' after a cd whose target cannot be resolved, and a deny rule (**/secrets/**) names that file …`) ; aucun hook de `~/.claude/hooks` ni aucun fichier de `plugins/` en dehors de `07-debrief.md` n'émet ce texte, donc le refus de hook de garde (décision du plan, #32) n'est pas atteint par le motif.
- Refus de permission d'un autre libellé : sur les 16 corps `is_error` qui parlent de permission, de refus ou de rejet sans être reconnus (`p9.py`), il reste des refus de hook de garde (6, décision du plan), le rejet par l'utilisateur (2, suggestion ci-dessus), un rejet de motif de `Glob` par ripgrep (2) et des sorties `Exit code` qui contiennent seulement un de ces mots (6) ; aucun autre refus de permission du classifieur ou d'un hook de règles ne passe en `errors`.
- Motif `timeout` : le seul accès réel (`ac1b0aca`, `choco uninstall pnpm` non élevé : `… you have 20 seconds to make a selection … Timeout or your choice of '' is not a valid selection`) est un délai d'invite interactive, à l'offset 702 d'un corps de 1 027 caractères : le classement lit le corps entier, pas l'extrait de 160 caractères, donc il est reconnu.
- Épisode dont toutes les erreurs sont d'environnement : la fixture `ranking deny rule` (`debrief-contract.mjs:283-285`) le sort des six imprimés, et sur le digest réel de 40 sessions l'épisode `aidd-dev:01-plan` de 16:47 affiche `errors=1 | env=1` au lieu de `errors=2 | env=0` (`dg6.txt`, ligne 100) ; un `env=1` isolé (13:28 `aidd-refine:02-challenge`) ne remonte pas dans le classement des candidats.
- `ENV_TEXT` rangé sur le corps d'erreur seul : un `deny rule` cité dans la sortie d'une commande qui réussit n'est pas une erreur et n'entre pas dans le calcul ; seul un échec qui imprime ce texte est atteint, sans exemple réel (la limite de la revue, Round 2).

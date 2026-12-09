# Challenge: plan « debrief : refus de hooks, lecture UTF-8 » (#32), trois phases sur `07-debrief.md`

## Round 1

Aim: `debrief` montre chaque refus de hook avec son motif entier et la skill en cours, ne compte pas un lancement refusé comme démarré, et lit les transcriptions en UTF-8 sans perdre le digest.

### Deal breakers

- None

### To decide

- None

### Suggestions

- `HOOK_REFUSAL` est cherché n'importe où dans le corps : une erreur `Bash` dont la sortie cite un refus (ce dépôt manipule des transcriptions) serait classée en refus de hook et sortirait de `errors`, evidence `probe1.py` sur 207 transcriptions : 13 refus, 13 en tête de corps, 0 plus loin → ancrer en tête (`^\s*(?:<tool_use_error>)?PreToolUse:`), `.match`, et ajouter la fixture de la citation tardive (appliqué à `plan.md`, `phase-1.md`).
- La fixture `→`/`😀` ne passe au digest que si le prompt est imprimé (moins de 25 caractères ou correction) et, sous l'environnement de la garde, l'extracteur actuel ne plante pas : evidence `probe2.py`, sortie `cp1252 env exit 0 | corr False | arrow False` → préciser un prompt bref `→ 😀` et que le rouge d'avant correction vient de caractères absents, non d'un plantage (appliqué à `phase-1.md`).

### Holds

- La garde d'aujourd'hui sort en 0 (`node tools/eval/debrief-contract.mjs` → `✓ debrief-contract`) et l'environnement du plan la rend rouge pour le code d'avant : `probe2.py`, `utf8 env exit 0 | corr True | arrow True`, `cp1252 env exit 0 | corr False | arrow False`.
- La forme du refus tient sur les données réelles : `probe1.py`, 13 refus tous en tête de corps, tous `PreToolUse:Agent` ou `PreToolUse:Skill`, motif sur plusieurs lignes ; le texte `Exit code 2 … hook …` n'est pas capté ; les lignes `system`/`stop_hook_summary` ne sont pas des `tool_result` et n'entrent pas dans la branche.
- Le rejeu de la phase 3 retient des sessions à refus : les sessions de ce dépôt qui en portent datent du 2026-12-04 et du 2026-12-09, dans la fenêtre de 30 jours, et la profondeur 40 les couvre.
- Les `fichier:ligne` du plan (`:119`, `:143-150`, `:157-158`, `:168-172`, `:194-205`, `:286`, `:326`, `:344`, `:350`, `:114-118`, `:156-160`) correspondent au code lu.
- Replier les blancs du motif ne tronque pas : le motif garde tous ses mots, seule la mise en ligne du digest change ; la demande n'exige pas les sauts de ligne.

## Round 2

Aim: le code et la garde livrés (`07-debrief.md`, `assets/debrief.md`, `aliases.md`, `debrief-contract.mjs`) tiennent le « Done-when » de l'issue #32 : chaque refus `PreToolUse` montré avec motif entier et skill en cours, lancement refusé non compté, lecture UTF-8 sans perte du digest.

### Deal breakers

- None

### To decide

- None

### Suggestions

- Une commande de hook qui contient `]: ` déplace la frontière commande/motif : `probe.py` sonde B, commande `node g.cjs --msg [x]: y`, sortie `# Agent x1 | skill=aucune | y]: vrai motif` ; le motif perd son début au profit de la commande → laisser tel quel (la forme réelle n'en contient pas : 13 commandes réelles sans `]: `) ; l'issue ne fixe pas la grammaire, et la limite est déjà consignée dans `review.md` (Limits).
- Le digest n'a pas de plafond de taille : `probe.py` sonde H, un motif de 20 000 caractères sort entier sur une ligne `# Agent x1 | skill=aucune | zzzz…` ; l'issue demande « sans troncature » et `probe2.py` mesure sur 13 refus réels 343 à 737 caractères, donc au plus six lignes d'environ 4 Ko → ne rien changer ; revoir seulement si un motif réel dépasse quelques milliers de caractères.

### Holds

- Un refus dont le `content` est une liste de blocs est lu : `probe.py` sonde A, sortie `hook refusals: 1` et `# Agent x1 | skill=aucune | motif liste`.
- Un `Skill` sans résultat laisse l'attribution cohérente : sonde C (deux refus `Agent` après un `Skill` jamais répondu), code 0, `# Agent x2 | skill=aucune | m` : le refus n'est pas rangé sous une skill dont le résultat n'est pas revenu, et l'épisode `overcode:alias` reste listé ; et l'hypothèse « chaque appel `Skill` reçoit un résultat » est vraie sur les données réelles : `probe2.py`, `Skill calls 416 answered 416 unanswered 0`.
- Un octet UTF-8 invalide dans un prompt ne perd pas le digest : sonde D sous `PYTHONUTF8=0` `PYTHONIOENCODING=cp1252`, code 0, refus compté.
- Un lancement refusé n'est pas compté avec un lancement réussi du même type : sonde F, `agents` garde le seul `lecteur` abouti et `hook refusals: 1`.
- Seule la forme `PreToolUse:<Outil> hook error:` est un refus : sonde G, `PostToolUse:Bash hook error: [x]: m` n'entre pas dans la rubrique (`hook refusals: 0`) et reste une erreur d'outil ordinaire (`! Bash: PostToolUse:Bash hook error: [x]: m`), conforme à l'issue qui nomme `PreToolUse`.
- La rubrique ne perd aucun refus réel : `probe2.py` relève 13 refus réels sur toutes les transcriptions, tous en tête de corps, et `run.md` (3.2) en reprend 6 sur le dépôt sans refus classé dans `tool errors` ni `env`.

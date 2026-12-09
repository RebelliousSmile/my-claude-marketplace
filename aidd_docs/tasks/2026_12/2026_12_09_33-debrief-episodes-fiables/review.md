# Review: debrief, épisodes de skill fiables

## Round 1

- Diff: `main...b8ca75a`
- Uncommitted changes: yes
- Axes: code, functional, relevancy
- Verdict: changes-requested, because un refus de permission d'un hook (`a deny rule … names that file`) reste compté dans `errors` et classe encore un épisode, ce que le critère (c) de l'issue exclut

### Criteria

- [x] (a) un `Read` d'un fichier de skill en chemin Windows apparaît dans `reads` — `plugins/overcode/skills/alias/actions/07-debrief.md:151` (séparateurs ramenés à `/` avant le test), fixture `windows read` `tools/eval/debrief-contract.mjs:179`, 14 épisodes sur 23 à `reads` non vide sur les transcriptions de ce dépôt (`run.md`, ligne 3.2)
- [x] (b) une réponse à une liste numérotée et un refus de proposition après question ou invitation ne sont pas des corrections — `07-debrief.md:74` (`is_correction`), `:58-59`, fixtures `numbered answer`, `refusal after question`, `refusal after invitation`, `numbered answer with a correction`, `non inside a sentence`, `asked reset`
- [ ] (c) les erreurs d'environnement (délai, permission, validateur) sont distinguées et seules les autres classent les candidats — `07-debrief.md:60-61` et `:202-204` couvrent le délai, le refus du classifieur et le validateur ; le refus de permission d'un hook de règles de refus n'est pas reconnu (finding 1)
- [x] (d) une session sans prompt ne prend pas de place dans la fenêtre — `07-debrief.md:261-271`, fixture `empty session` `debrief-contract.mjs:200-207`, `sessions without prompt skipped: 1` sur ce dépôt
- [x] Plan, phases 1 à 3 faites — `plan.md` `implemented`, `validate-implement.cjs` sans reste
- Unverified at runtime: le comptage `env` sur des transcriptions réelles — les 23 épisodes de la fenêtre de ce dépôt sont à `env=0` ; il n'est exercé que par la fixture `environment errors`

### Assumptions

- Un `Read` porte `file_path` ou `path` — holds, checked at `07-debrief.md:151`
- Un tour d'assistant porte son texte dans un bloc `type: text` d'une ligne `assistant` — holds, checked at `07-debrief.md:136-138` et sur un transcript réel (une ligne par bloc)
- `tool_result.content` est une chaîne ou une liste de blocs `text` — holds, checked at `07-debrief.md:195-199` (reprend le traitement d'avant)
- Les textes d'erreur d'environnement ont les libellés du plan — limit : seuls `auto mode classifier` et `Permission for this action was denied` sont observés (`run.md`), le délai MCP reste sans exemple réel ; un autre libellé de refus existe (finding 1)
- La fenêtre de 30 jours s'applique aussi à une profondeur en nombre de sessions — holds, `07-debrief.md:43` et la consigne de substitution ; la phrase `:17` dit « whatever their age » (finding 2)

### Findings

- `plugins/overcode/skills/alias/actions/07-debrief.md:60` : `ENV_TEXT` ne reconnaît pas le refus de permission d'un hook de règles de refus (`… and a deny rule (**/secrets/**) names that file under a directory it may run in`), qui est classé dans `errors` et compte pour le classement, proof : digest réel de ce dépôt, épisode `aidd-dev:01-plan` de 16:47 à `errors=2`, dont `cat reads 'SKILL.md' after a cd whose target cannot be resolved, and a deny rule …` (deux occurrences de ce texte en sortie du digest, lignes `! Bash:` 24 et 87), alors que le critère (c) de l'issue range « permission » dans l'environnement → ajouter à `ENV_TEXT` le motif `deny rule` (et une fixture avec ce texte dans `environment errors`) — 🟡 major
- `plugins/overcode/skills/alias/actions/07-debrief.md:17` : « a count keeps the N most recent sessions with a prompt, whatever their age » contredit la consigne de substitution qui passe aussi la fenêtre de 30 jours à une profondeur en nombre de sessions, proof `07-debrief.md:43` (`cut`) et `:284` (consigne de substitution) ; la contradiction existe dans `main` (`07-debrief.md:17` et la consigne de substitution) et la phrase réécrite la garde → dire « inside the 30-day window » — 🟢 minor

### Limits

- Un refus de proposition que l'assistant n'a pas formulé comme question ou invitation (`Je propose de commiter.` puis `non pas la peine`) reste une correction — une capture du dernier texte de l'assistant ne peut pas le trancher ; à trancher par une série de transcripts annotés
- `ENV_CMD` (`\bvalidate`) classe en environnement toute erreur d'une commande shell qui contient `validate`, y compris un test qui échoue sous un nom de ce genre — sans exemple observé, à reprendre si un faux positif apparaît
- Un `non` en tête qui explique le test de l'utilisateur sans question préalable de l'assistant (`non car je n'ai pas de contrat…`, troisième exemple du constat 2 de l'issue) reste une correction ; le « Terminé quand » (b) ne le demande pas, et rien dans le digest ne le distingue d'une vraie correction

## Round 2

- Diff: `main...b8ca75a`
- Uncommitted changes: yes
- Axes: code, functional, relevancy
- Verdict: approve, because les quatre critères (a) à (d) de l'issue sont tenus par le travail, `deny rule` est reconnu comme erreur d'environnement et ne classe plus l'épisode ; il reste un finding mineur de formulation

### Criteria

- [x] (a) un `Read` d'un fichier de skill en chemin Windows apparaît dans `reads` — `plugins/overcode/skills/alias/actions/07-debrief.md:151`, fixture `windows read` `tools/eval/debrief-contract.mjs:179`, 14 épisodes sur 23 à `reads` non vide (`run.md`, ligne 3.2)
- [x] (b) une réponse à une liste numérotée et un refus de proposition après question ou invitation ne sont pas des corrections — `07-debrief.md:74` (`is_correction`), fixtures `numbered answer`, `refusal after question`, `refusal after invitation`
- [x] (c) les erreurs d'environnement (délai, permission, validateur) sont distinguées et seules les autres classent les candidats — `07-debrief.md:60` (`ENV_TEXT` couvre maintenant `deny rule`), `:61` (`ENV_CMD`), `:202-204` (classement `env` / `errors`), fixtures `deny rule` (`debrief-contract.mjs:268-271`, `errors=0 | env=1`), `deny rule mixed` (`:272-276`, `errors=1 | env=1`), `ranking deny rule` (`:283-285`, l'épisode qui ne porte que le refus quitte les six imprimés) ; reproduction réelle : l'épisode `aidd-dev:01-plan` de 16:47 passe de `errors=2 | env=0` à `errors=1 | env=1` (`run.md`, ligne 4.3) ; mutation prouvée, sans le motif la garde sort en erreur avec 3 échecs (`run.md`, ligne 4.2)
- [x] (d) une session sans prompt ne prend pas de place dans la fenêtre — `07-debrief.md:261-271`, fixture `empty session` `debrief-contract.mjs:200-207`
- [x] Plan, phases 1 à 4 faites — `plan.md` `implemented`, `validate-implement.cjs` sans reste (`run.md`, Run 2)
- Unverified at runtime: le comptage `env` sur un délai MCP réel — sans exemple dans les transcriptions de ce dépôt, il n'est exercé que par la fixture `environment errors` ; ce relevé n'a pas relancé la garde (lecture seule), il s'appuie sur `run.md`

### Assumptions

- Le refus de permission d'un hook de règles de refus porte le texte `deny rule` — holds, observé en sortie du digest réel (`run.md`, ligne 4.3) et reproduit dans la fixture `debrief-contract.mjs:267`
- Un refus de hook de garde (`PreToolUse:… hook error … : refusé`) reste compté dans `errors` — holds, décision écrite du plan (`plan.md:47`), relève de #32 ; le motif `deny rule` ne l'atteint pas
- `ENV_TEXT` s'applique au corps de l'erreur, non à la commande — holds, `07-debrief.md:202-204`
- La fenêtre de 30 jours s'applique aussi à une profondeur en nombre de sessions — holds, `07-debrief.md:43` et la consigne de substitution `:284` ; la phrase `:17` dit encore « whatever their age » (finding 1)

### Findings

- `plugins/overcode/skills/alias/actions/07-debrief.md:17` : « a count keeps the N most recent sessions with a prompt, whatever their age » contredit la consigne de substitution qui passe aussi la fenêtre de 30 jours à une profondeur en nombre de sessions, proof `07-debrief.md:43` (`cut = (time.time() - days * 86400) * 1000`, appliqué avant le tri) et `:284` (« a count depth passes that count and the default 30-day window ») ; la contradiction existe dans `main` (`07-debrief.md:17`), la phrase réécrite par ce travail la reprend → dire « inside the 30-day window » — 🟢 minor

### Limits

- `ENV_TEXT` cherche `timeout`, `deny rule` et les autres motifs dans tout le corps de l'erreur : une commande qui échoue en imprimant ce texte (un test sur des règles de refus, un script qui affiche `timeout`) est rangée en environnement sans l'être — sans exemple observé, à reprendre si un faux positif apparaît
- `ENV_CMD` (`\bvalidate`) classe en environnement toute erreur d'une commande shell qui contient `validate`, y compris un test qui échoue sous un nom de ce genre — déjà noté en manche 1, toujours sans exemple observé
- Les refus de hook de garde restent dans `errors` : ils faussent le classement tant que #32 ne les traite pas, par décision écrite du plan (`plan.md:47`), qui ne mentionne pas l'exception `deny rule` ; ce n'est pas un défaut du travail
- Une commande slash sans corps de skill (`/doctor`) fait perdre sa session au digest — hors des critères (a) à (d)
- `shell_reads` ne lit que le premier segment d'une commande (`ls && cat …` et `git show …` ne sont pas captés) — le critère (a) ne demande que `Read`

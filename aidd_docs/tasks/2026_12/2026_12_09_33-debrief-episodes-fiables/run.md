# Run: debrief, épisodes de skill fiables

## Run 1

- Head: `b8ca75a`
- Left: rien n'est commité (règle de l'utilisateur) : `07-debrief.md`, `debrief-contract.mjs`, `aliases.md` modifiés, dossier du plan non suivi. Écart observé à la reproduction : un refus d'un hook de permission (`cat reads 'SKILL.md' after a cd whose target cannot be resolved, and a deny rule … names that file`) n'est pas reconnu par `ENV_TEXT` et reste compté dans `errors` ; le plan ne le prévoyait pas, à qualifier à la revue.

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | Read d'un fichier de skill en chemin Windows, fixture `windows read` (`node tools/eval/debrief-contract.mjs`) | `reads=alias/actions/07-debrief.md` |
| 1.2 | `cat`, `Get-Content`, `cd … && sed -n` d'un fichier de skill, fixture `shell read` ; `git diff … \| head`, `cat >`, `sed -i`, fixture `shell non-read` | `reads=alias/SKILL.md` une seule fois ; `reads=none` pour les trois non-lectures |
| 1.3 | Session vide plus récente qu'une session pleine, profondeur 1, fixture `empty session` | `sessions: 1`, `sessions without prompt skipped: 1`, aucune ligne `prompts: 0` |
| 1.4 | Garde exécutée sur l'action d'avant la phase 1 (`git show HEAD:…`) puis sur la nouvelle | sortie 1, puis 0 |
| 2.1 | Fixture `asked reset` ; mutation : retrait des trois remises à faux de `asked` | la fixture échoue sous mutation, passe sans |
| 2.2 | Fixtures `correction head non`, `numbered answer`, `refusal after question`, `refusal after invitation`, `numbered answer with a correction`, `non inside a sentence`, `number without list mark` | correction retenue ou `correction=none` comme annoncé, sans ligne `correction-shaped prompts` quand elle est écartée |
| 2.3 | Fixture `environment errors` (délai, refus de permission, `validate-plan.cjs`, erreur ordinaire) ; fixture `ranking` (7 épisodes) | `errors=1 \| env=3` ; l'épisode à trois erreurs d'environnement n'est pas parmi les six imprimés |
| 2.4 | Phrases exigées de l'action dans la garde | `errors other than environment`, `never a contract defect by itself`, `not corrections` présentes |
| 2.5 | Garde exécutée sur l'état de fin de phase 1 | sortie 1 (13 échecs), puis 0 sur l'état de fin de phase 2 |
| 3.1 | `plugins/overcode/docs/aliases.md`, section `debrief` | profondeur par sessions avec prompt et paragraphe des quatre règles, sans version |
| 3.2 | Bloc Python extrait dans le scratchpad, `python digest.py <ce dépôt> 30 8 project` | exit 0 ; `sessions: 8`, `sessions without prompt skipped: 1`, aucune ligne `prompts: 0` ; `reads` non vide dans 14 épisodes de skill sur 23 (9 à `none`) ; épisodes `aidd-dev:01-plan` : `errors=0\|2\|2`, `env=0` (leurs erreurs sont des sorties de commande `Exit code` ou un refus de hook non reconnu, aucun refus du classifieur ni validateur) ; `env=0` dans les 23 épisodes de cette fenêtre : le comptage `env` n'est exercé que par la fixture, pas par ces transcriptions |
| 3.3 | `rtk pnpm test` | exit 0 |

## Run 2

- Head: `b8ca75a`
- Left: rien n'est commité (règle de l'utilisateur). Le statut du plan est passé par `in-progress` pendant la planification de la phase 4, le validateur refusant `pending` avec des phases `done`. Hors périmètre, non traités : les refus de hook de garde (`PreToolUse:… hook error … : refusé`, #32), le durcissement de `ENV_CMD`, les commandes slash sans corps de skill.

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | fixtures de la phase 1 rejouées par la garde (`node tools/eval/debrief-contract.mjs`, dans `rtk pnpm test`) | sortie 0, inchangé depuis le run 1 |
| 1.2 | fixtures de la phase 1 rejouées par la garde (`node tools/eval/debrief-contract.mjs`, dans `rtk pnpm test`) | sortie 0, inchangé depuis le run 1 |
| 1.3 | fixtures de la phase 1 rejouées par la garde (`node tools/eval/debrief-contract.mjs`, dans `rtk pnpm test`) | sortie 0, inchangé depuis le run 1 |
| 1.4 | fixtures de la phase 1 rejouées par la garde (`node tools/eval/debrief-contract.mjs`, dans `rtk pnpm test`) | sortie 0, inchangé depuis le run 1 |
| 2.1 | fixtures de la phase 2 rejouées par la garde (`node tools/eval/debrief-contract.mjs`, dans `rtk pnpm test`) | sortie 0, inchangé depuis le run 1 |
| 2.2 | fixtures de la phase 2 rejouées par la garde (`node tools/eval/debrief-contract.mjs`, dans `rtk pnpm test`) | sortie 0, inchangé depuis le run 1 |
| 2.3 | fixtures de la phase 2 rejouées par la garde (`node tools/eval/debrief-contract.mjs`, dans `rtk pnpm test`) | sortie 0, inchangé depuis le run 1 |
| 2.4 | fixtures de la phase 2 rejouées par la garde (`node tools/eval/debrief-contract.mjs`, dans `rtk pnpm test`) | sortie 0, inchangé depuis le run 1 |
| 2.5 | fixtures de la phase 2 rejouées par la garde (`node tools/eval/debrief-contract.mjs`, dans `rtk pnpm test`) | sortie 0, inchangé depuis le run 1 |
| 3.1 | `plugins/overcode/docs/aliases.md` non modifié par cette phase | inchangé depuis le run 1 |
| 3.2 | rejouée à la tâche 4.3 avec le bloc Python à jour | exit 0 ; `sessions without prompt skipped: 1`, aucune ligne `prompts: 0` |
| 3.3 | `rtk pnpm test` à la tâche 4.4 | exit 0 |
| 4.1 | `ENV_TEXT` relu à `07-debrief.md:60` | `deny rule` ajouté, aucun autre motif ni phrase de l'action modifié |
| 4.2 | Fixtures `deny rule`, `deny rule mixed`, `ranking deny rule` ; mutation : garde lancée avant l'ajout du motif (`node tools/eval/debrief-contract.mjs`) | sortie 1 (3 échecs : `errors=0 \| env=1` absent, `errors=1 \| env=1` absent, `overcode:first` imprimé), puis sortie 0 avec le motif |
| 4.3 | Bloc Python extrait dans le scratchpad, `python digest5.py <ce dépôt> 30 8 project` | exit 0 ; épisode `aidd-dev:01-plan` de 16:47 : `errors=1 \| env=1` (avant `errors=2 \| env=0`) ; `sessions without prompt skipped: 1`, aucune ligne `prompts: 0` |
| 4.4 | `rtk pnpm test` | exit 0 |

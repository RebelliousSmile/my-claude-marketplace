# Run: debrief, refus de hooks et UTF-8

## Run 1

- Head: `3d9307b`
- Left: tout le travail est non commité (règle de l'utilisateur : pas de commit sans demande) ; la phase 3 a aussi corrigé l'extracteur après le rejeu réel (attribution de la skill en cours pour des appels lancés ensemble, épisode refusé jamais laissé actif) et la garde règle les appels sans résultat des fixtures dans `runFixture`.

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | Fixtures `windows read`, glyphes `→ 😀` et correction `ça marche pas` sous l'environnement cp1252 : `node tools/eval/debrief-contract.mjs` | code 0 ; rouge avant le code (rc=1), vert après |
| 1.2 | Fixtures `refusal agent`, `refusal tools`, `refusal commands` (trois hooks), motif citant délai et règle deny : `node tools/eval/debrief-contract.mjs` | code 0 ; `errors=0 \| env=0`, erreurs Bash citant un refus non classées |
| 1.3 | Fixtures `refusal skill` et `refusal two skills` : même commande | code 0 ; skill refusée absente de `skills:`, épisode actif conservé |
| 1.4 | Fixtures `refusal groups`, `refusal overflow`, `refusal long` : même commande | code 0 ; groupes x3 et x1, six lignes puis `# + 2 autres refus`, motif de 600 caractères entier |
| 1.5 | Garde étendue, rejouée sur le code d'avant | rouge (rc=1) puis verte |
| 2.1 | Sept phrases de l'action absentes de HEAD, présentes maintenant : `grep` sur `07-debrief.md` | HEAD 0, maintenant 1 pour chacune |
| 2.2 | Needles du gabarit (`### Hook refusals`, `\| Tool \| Skill \| Count \| Motif \|`, `+ <n> autres refus`, `<n> hook refusals`) : `node tools/eval/debrief-contract.mjs` | code 0 |
| 2.3 | Garde complète : `node tools/eval/debrief-contract.mjs` | code 0 |
| 3.1 | Relecture de `plugins/overcode/docs/aliases.md` (axe « Blocages ») contre les trois règles : rubrique, pas de classement en environnement, lecture UTF-8 | les trois énoncées, sans version ni historique |
| 3.2 | Extracteur extrait de `07-debrief.md`, lancé sur ce dépôt (30 jours, profondeur 40, `PYTHONUTF8=0` `PYTHONIOENCODING=cp1252`) : `python3 extract.py <dépôt> 30 40 project` | code 0, stderr vide, 10 sessions, `hook refusals: 6` en agrégat ; sessions à refus : `e5c5822e` (1, `Agent x1`) et `482a8d58` (5 : `Agent x3`, `Skill x1`, `Skill x1`) ; motif entier dans chaque ligne ; aucune ligne `PreToolUse` dans `tool errors` ni dans les épisodes (`errors=`/`env=` inchangés) ; refus d'`Agent` et de `Skill` absents de `agents:` et de `skills:` |
| 3.2 | Premier rejeu, avant correction | défaut trouvé : deux skills refusées lancées en parallèle (transcription `482a8d58`, lignes 690-691) donnaient `skill=essai-fork-31-nu` aux refus d'`Agent` ; corrigé (un appel en attente de son résultat n'est pas en cours, un épisode refusé n'est jamais laissé actif), rejeu : `skill=aucune` sur les cinq refus de cette session, fixture `refusal parallel` ajoutée et rouge quand la correction est retirée |
| 3.2 | Teardown : script et sortie dans le scratchpad | rien gardé dans le dépôt hors du plan |

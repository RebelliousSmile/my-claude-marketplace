# Review: sc-php:audit — reprise d'un audit code-quality précédent

## Round 1

- Diff: `main...4f7cc66`
- Uncommitted changes: yes (cinq fichiers de `plugins/overcode/`, hors branche et hors revue)
- Axes: code, functional, relevancy
- Verdict: approve, because aucun constat n'est plus que mineur et chaque critère du plan et de l'issue est coché ou marqué non vérifié à l'exécution

### Criteria

- [x] Avec un audit précédent mêlant constats ouverts et corrigés : renvoi pour les ouverts, corrigés non listés ouverts, décompte au reçu — `plugins/sc-php/skills/audit/actions/01-audit.md:134-138` (instruction), `:151` (reçu), run 2 de `reprise-scenarios.md` S1 et S2 ; rapport réel observé au run 3
- [x] Sans audit précédent ou avec un audit inutilisable : déroulement inchangé, reçu avec la raison — `01-audit.md:106-107`, run 2 S3 et S4
- [x] Audit précédent sans constat dans le périmètre : rien repris ni compté corrigé — `01-audit.md:108` et `:111`, run 2 S5
- [x] Second passage du jour confirmé : écrasement signalé puis audit exécuté — `01-audit.md:115-118`, run 2 S6 ; second passage observé au run 3
- [x] Second passage refusé ou sans réponse : rien d'écrit, premier passage intact — `01-audit.md:119`, `SKILL.md:47`, run 2 S7
- [x] Le plus récent par nom de dossier, dossier sans `code-quality.md` ignoré — `01-audit.md:105`
- [x] Lecture seule : rien écrit hors du rapport de `aidd-dev:04-audit` — `SKILL.md:35-36,47`, run 2 S8
- [x] Schéma et chemin du rapport inchangés, aucune colonne ni titre ajouté — `01-audit.md:138`, `validate-audit.cjs` sortie 0 sur le rapport réel (run 3)
- [x] Phase 1 : chaque cas des Done-when a son fichier ou état de copie, run 1 daté — `fixtures/reprise/`, `reprise-scenarios.md` run 1
- [x] Phase 2 : S1 à S8 PASS ; garde de jetons rouge quand un jeton est retiré, verte sinon — `tools/eval/sc-php-fse-behave.mjs:32-33`, essai fait sur cette tête : jeton `no finding in scope` altéré, sortie 1 ; rétabli, sortie 0
- [x] Phase 3 : README sans version ni historique — `plugins/sc-php/README.md:64-70` ; aucun scénario antérieur ne régresse — `wp-scope-scenarios.md` run 5 (14/15, S14 rouge attendu), `fse-lint-scenarios.md` run 3 (6/6)
- Unverified at runtime: `pnpm test` « sort comme avant » — `pnpm test` sort en 1 à la tête comme à la ligne de base, sur `sc-cd` puis `consistency`, à cause de la version 6.11.0 d'overcode non commitée ; avec ce changement mis de côté, `consistency.mjs` et `sc-cd.mjs` sortent en 0, et les autres gardes de la chaîne, lancées une à une sur la tête, sortent en 0
- Unverified at runtime: l'exécution par un `aidd-dev:04-audit` indépendant — au run 3 le skill a été chargé et déroulé par la session qui écrit le rapport, sans processus séparé

### Assumptions

- Les `Location` d'un audit précédent sont relatives à la racine du projet, sans lecteur ni chemin absolu — holds pour le gabarit de `04-audit` (`assets/audit-template.md`, exemples `src/api/user.ts:30`), checked at `01-audit.md:111`
- Une cellule `Location` porte un seul `file:line` — holds pour le gabarit, non imposé par le validateur, checked at `01-audit.md:111` (« cut at the first `:` »)
- `aidd-dev:04-audit` écrit sans garde d'écrasement, donc la lecture précède la délégation — holds, checked at `01-audit.md:113` et `~/.claude/plugins/cache/aidd-framework/aidd-dev/2.10.0/skills/04-audit/SKILL.md:25-30`

### Findings

- `plugins/sc-php/skills/audit/actions/01-audit.md:117` : au second passage du jour, l'audit précédent est le rapport du jour, donc les renvois de la nouvelle `Issue` désignent le fichier que cette écriture remplace et le chemin d'origine (`2026_11_20_audit`) est perdu, proof `reprise-scenarios.md` run 3 écart 1 → ne rien corriger ici : le Non-goal de pérennité et la décision « renvoi vers un fichier réécrit » du plan le couvrent ; si on veut garder la chaîne, une consigne distincte (suivre un renvoi déjà écrit) relève d'une autre issue — 🟢 minor
- `plugins/sc-php/skills/audit/actions/01-audit.md:117` : la ligne « corrigé » du premier passage est une ligne de liste sous `Coverage`, que le second passage ne relit pas comme ligne gardée ; le second passage dit `0 corrigés` et le corrigé disparaît du rapport, proof `reprise-scenarios.md` run 3 écart 2 → couvert par le Non-goal « mettre de côté le premier passage » ; à signaler dans la question de confirmation si l'on veut que l'utilisateur le sache — 🟢 minor
- `plugins/sc-php/skills/audit/actions/01-audit.md:117` : l'étape 2 demande de mettre l'écrasement « in the receipt » avant de poser la question, alors que le reçu est la sortie finale, et le gabarit montre `Overwrite: <today's folder, confirmed>` après coup ; la forme de la question n'est pas imposée, proof `01-audit.md:117` et `:165` → dire que le signalement est dans la question et que la ligne `Overwrite:` du reçu final la reprend — 🟢 minor

### Limits

- `Location` avec chemin absolu, lecteur Windows ou plusieurs `file:line` dans une cellule : la coupe au premier `:` donnerait un fichier faux et écarterait le constat — se règle en lisant un audit précédent réel d'un projet Windows
- La forme des renvois (`Resumed from …`) et de la ligne de décompte est laissée à l'exécutant ; le reçu retrouve le décompte par sa forme `<n> repris, <m> corrigés, <k> nouveaux` — un exécutant qui écrit autrement donne `décompte non fourni` sans le dire à tort
- Le refus du second passage est une consigne de l'audit, observée sans processus indépendant (run 3) — un juge neuf l'a lue (run 2 S7), non exécutée
- S8 passe avant comme après le changement : il ne se verra rouge qu'en cas de régression

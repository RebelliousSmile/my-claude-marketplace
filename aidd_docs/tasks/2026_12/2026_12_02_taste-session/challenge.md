# Challenge: plan taste-session (cible `session`, suite `--apply`, sc-css 0.8.0)

## Round 1

Aim: en fin de séance, `taste` repère sur le diff depuis la base les doublons, le code obsolète et les fusions (code, tests, CSS), puis, avec accord, fait appliquer les seules réductions sans perte de comportement ; chaque phase se clôt sur une version publiable sans commit ni push non demandé.

### Deal breakers

- Les phases 2 et 3 lancent `bump-plugin`, puis écrivent le CHANGELOG et demandent le commit. Or `bump-plugin` committe et pousse lui-même, et c'est son commit qui porte le CHANGELOG. evidence : `plugins/overcode/skills/alias/actions/03-bump-plugin.md` et `git show --stat ccf49f4`, où le commit de bump contient `CHANGELOG.md` alors que le correctif 38cfdff a été commité à part. Cet ordre produit soit un push non demandé, soit un CHANGELOG hors du commit de bump → commit de feature sur demande (skills, évals, README, versions de skill), puis CHANGELOG, puis `bump-plugin`, avec push seulement si l'utilisateur l'a autorisé.
- `bump-plugin` ne touche pas aux versions en frontmatter des skills. Les deux phases lui confient pourtant taste 5.5.0 → 5.6.0 et audit/improve 0.5.0 → 0.6.0. evidence : `03-bump-plugin.md`, qui ne met à jour que les `plugin.json` et `marketplace.json` → bumper les frontmatter à la main, dans le commit de feature.
- La projection de la phase 2 fixe le `plugin.json` Codex de sc-css à `0.8.0`. La convention du dépôt suffixe ce numéro, evidence : `plugins/sc-css/.codex-plugin/plugin.json` porte `0.7.2+codex.20260828.2`. Le critère « versions cohérentes » est donc invérifiable → `0.8.0+codex.<horodatage>`.

### To decide

- None

### Suggestions

- La décision « la couche DRY de `code-quality` couvre les fichiers de test du périmètre » n'est garantie par aucune ligne de `04-audit` 2.10.0 : son scope est un glob ou un dossier, et il renvoie la couverture vers `06-tests`. → La délégation nomme explicitement les dossiers de test touchés dans le scope, et un test sans doublon remonté est déclaré en lacune de preuve.
- Le Teardown de la phase 1 attend que `git status` ne montre que trois fichiers, alors que la tâche 1 laisse le dossier du plan non suivi. → « les trois fichiers de la phase plus le dossier du plan ».

### Holds

- Preuve du rouge de la phase 1 : `unknownRoutes` lit `03-assess-sobriety.md` (cible `TARGET_ROOTS` taste, hors `evals/`). Une route `aidd-dev:07-refactor` y est donc signalée tant que `REQUIRED_SKILLS` ne la contient pas.
- Les routes `sc-*` ne déclenchent pas la garde : la regex `unknownRoutes` ne lit que `aidd-(dev|refine):NN-x`.
- Le refus des versions en dur (2.4.1, 2.2.4 dans `/actions/`) n'atteint ni 2.6.0 ni 2.10.0.
- La nouvelle suite `session-scenarios.md` ne perturbe pas `validateSuites`, qui n'exige que `delegation-scenarios.md`.
- Le nombre de scénarios correspond au Test Scope : phase 2, 8 lignes dont Setup → C1 à C7 ; phase 3, 13 lignes dont Setup → X1 à X12.
- `--apply` sans accord nommé n'écrit pas : la phase 3, tâche 4.1, s'arrête sur `consent: required`, conformément à `aidd-delegation.md:106`.


## Round 2

Aim: identique au round 1, sur le plan corrigé (ordre commit de feature → CHANGELOG → `bump-plugin`, frontmatter à la main, Codex suffixé, dossiers de test nommés dans le scope).

### Deal breakers

- None

### To decide

- None

### Suggestions

- La phase 3, tâche 3.4, déclare en lacune de preuve tout fichier de test touché sans finding. Or, une fois le dossier nommé dans le scope, l'absence de finding peut simplement signifier « pas de doublon » : chaque séance propre rapporterait de fausses lacunes. → Lacune seulement si le dossier de test est absent de la portée lue que rapporte l'audit.
- Phase 1 modifie `plugins/overcode/references/aidd-delegation.md` sans bump ; seule la phase 3 bumpe overcode, et son CHANGELOG ne nomme pas ce changement. → L'entrée 6.3.0 couvre aussi la route `07-refactor` du contrat.

### Holds

- Le push reste conditionnel : les phases 2 et 3, tâche 6.4, ne lancent `bump-plugin` qu'après un commit de feature accordé, et le push qu'avec une autorisation.
- Les critères d'acceptation de la tâche 6 (phases 2 et 3) se vérifient sur les fichiers : Claude et catalogue sans suffixe, Codex suffixé, frontmatter des skills.
- `validate-plan.cjs` sur le dossier : exit 0.

## Round 3

Aim: identique, après les corrections du round 2.

### Deal breakers

- None

### To decide

- None

### Suggestions

- None

### Holds

- La règle des lacunes de preuve pour les tests ne se déclenche plus sur une séance propre (phase 3, tâche 3.4 ; décision correspondante dans `plan.md`).
- Le CHANGELOG 6.3.0 couvre les deux phases qui touchent overcode (1 et 3).
- Ordre des dépendances : la phase 3 exige les phases 1 et 2 commitées (tâche 1.1) ; la phase 2 n'utilise aucun fichier de la phase 1.
- `validate-plan.cjs` sur le dossier : exit 0 ; `validate-challenge.cjs` : exit 0.
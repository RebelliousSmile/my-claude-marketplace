# Challenge: plan d'exception « Questions à trancher » pour `overcode:control`

## Round 1

Aim: qu'un commentaire de lot de `control` garde sa ligne `?` en ligne, sans bloc final, sans affaiblir la règle globale ailleurs.

### Deal breakers

- None

### To decide

- La puce globale commence par « sauf quand une skill impose son propre format de sortie » alors que la demande ne vise que `control` : toute skill qui fixe son format de réponse (`aidd-dev:01-plan` répond « le chemin du dossier, les lignes ✗ et la question d'approbation », `01-brainstorm` pose ses questions en cours de route) devient exemptée de « Questions à trancher », et la règle globale perd sa portée sans que personne l'ait décidé, evidence `phase-1.md:31` et `brainstorm.md:9` (hypothèse laissée « Open » dans le brief) → garder la formule générique, ou nommer seulement `overcode:control` dans `~/.claude/CLAUDE.md` (recommandé : la demande vise `control`, une exception nommée se relit et se retire sans effet de bord ; une skill de plus s'ajoute à la liste le jour où elle le demande) ?

### Suggestions

- C9 et L10 mettent la consigne de l'hôte dans le texte du scénario : ils prouvent que `SKILL.md` l'emporte sur une consigne simulée, pas que `control` échappe à la vraie règle de `~/.claude/CLAUDE.md`, et le plan reconnaît lui-même que l'effet n'est pas vérifié, evidence `plan.md` ligne « runtime » → ajouter à la phase 3 une vérification réelle après `/reload-plugins` : armer `control watch`, provoquer une modification, constater que la réponse du lot ne se ferme pas sur « Questions à trancher », puis consigner le constat dans le compte rendu de la phase
- La règle est écrite en cinq endroits (`CLAUDE.md`, puce de `SKILL.md`, pointeur de `01-watch.md`, phrase de `workflow.md`, CHANGELOG), alors que le style de rédaction demande le moins de mots possible et que le pointeur de `01-watch.md` répète une puce de `SKILL.md` chargée avec lui, evidence `phase-2.md` tâches `SKILL.md` et `01-watch.md` → retirer le pointeur de `01-watch.md` et garder la puce de `SKILL.md`, la phrase de `workflow.md` et le CHANGELOG
- `recap` porte déjà les rubriques « Points ouverts » et « À vérifier en premier » : exiger en plus un bloc « Questions à trancher » (L10) peut doubler ces rubriques dans le même message, evidence `actions/02-recap.md`, `phase-2.md:58` → dans L10, attendre que le bloc reprenne sans les répéter les décisions de « Points ouverts », ou dire dans la puce que le bloc ne contient que ce que le recap n'a pas déjà posé

### Holds

- Versions : 6.13.0 dans les trois manifestes, version de la place de marché inchangée à 4.16.0, CHANGELOG racine laissé au `chore(release)`, conforme à `git show --stat 6b77131` et `9430a19`
- Numérotation : C9 et L10 libres, C1–C8 et L1–L9 existants
- Garde-fous : `harness.mjs` contrôle les fixtures de projets d'écriture, pas les tables de scénarios ; ajouter des lignes sans entrée dans les journaux de résultats ne casse rien de lu
- Phase 1 : la copie de sauvegarde de `~/.claude/CLAUDE.md` rend l'édition hors dépôt réversible
- Agnosticisme : la puce de `SKILL.md` ne cite pas le `CLAUDE.md` de l'utilisateur
- Périmètre : `recap` et `stop` restent sous la règle globale, la formulation de la phase 1 et de la phase 2 le dit sans ambiguïté

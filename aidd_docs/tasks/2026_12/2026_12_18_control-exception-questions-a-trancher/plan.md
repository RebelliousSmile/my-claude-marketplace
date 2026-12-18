---
objective: "Un commentaire de lot de `overcode:control` garde sa ligne `?` en ligne sans bloc « Questions à trancher » final, côté skill et côté instruction globale, tandis que `recap` et `stop` restent soumis à la règle globale."
status: implemented
---

# Plan: exception « questions à trancher » pour `control`

Source: `aidd_docs/tasks/2026_12/2026_12_18_control-exception-questions-a-trancher/brainstorm.md`

## Phases

| #   | Phase        | File                         | Depends on |
| --- | ------------ | ---------------------------- | ---------- |
| 1   | Exception dans l'instruction globale | [`phase-1.md`](./phase-1.md) | none |
| 2   | Règle de la skill et scénarios d'éval | [`phase-2.md`](./phase-2.md) | none |
| 3   | Documentation, version et contrôles du dépôt | [`phase-3.md`](./phase-3.md) | 2 |

## External sources

| URL   | What it settled   |
| ----- | ----------------- |
| none | none |

## Impact

| Category                                           | Verdict and evidence | Handled in         |
| -------------------------------------------------- | -------------------- | ------------------ |
| runtime | observé : la phase 1 modifie `~/.claude/CLAUDE.md`, hors dépôt, non versionné, sans diff possible ; une copie de l'original est gardée avant édition (phase 1, tâche 1). Non vérifié par un run : l'exception de `CLAUDE.md` ne joue qu'à la session suivante, et la règle de `SKILL.md` qu'après `/reload-plugins` ou une nouvelle session (source lue directement par Claude Code) ; le cache installé ne suit le bump qu'avec `claude plugin update` (instruction globale de l'utilisateur) | 1, 3 |
| regression | risque faible : changement de texte seul, `scripts/watch.sh` et `tools/eval/control-watch.mjs` inchangés ; garde-fous : `consistency.mjs` M1 (en-tête du fichier : version et description identiques entre `plugin.json` et `marketplace.json`, M3 sur `index.json`) et `coverage.mjs`, tous deux chaînés dans le script `test` de `package.json` ; leur effet sur ces changements n'est pas lu, `pnpm test` le montre | 3 |
| architecture | none | none |
| documentation | `plugins/overcode/docs/workflow.md` § Commentateur décrit le contenu d'un commentaire de lot et doit citer la règle ; `plugins/overcode/CHANGELOG.md` consigne le bump ; `plugins/overcode/README.md` ligne 35 ne décrit pas la forme des questions ; `docs/concepts.md` : seules occurrences de « question » aux lignes 11 et 70, sans lien avec `control`, donc inchangé ; le `CHANGELOG.md` racine est écrit à la release : `git show --stat` montre que `6b77131` (cvs8) ne le touche pas et que `9430a19` (release 4.16.0) le touche | 3 |

## Rules

| Rule   | Why it applies |
| ------ | -------------- |
| Rédaction des skills : exhaustif, agnostique, le moins de mots possible | la règle de `SKILL.md` ne cite pas le `CLAUDE.md` de l'utilisateur |
| Un attendu de scénario cite la phrase du contrat qui le porte | C9 et L10 citent la phrase de `SKILL.md` |
| `CONTRIBUTING.md` § Versionnement : ajout de règle = mineur, un bump se consigne dans le `CHANGELOG.md` du plugin | `overcode` passe de 6.12.0 à 6.13.0 |
| Pas de commit, de tag ni de release sans demande ; tag et release à la release du dépôt (`/overcode:changelog`), pas à l'implémentation | le plan s'arrête aux fichiers modifiés |

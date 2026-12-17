---
objective: "`overcode:alias cvs8` existe comme onzième action, aligne un dépôt git sur deux branches longues et son seul worktree principal sans rien perdre, et reste routable, documentée, versionnée et couverte par des scénarios."
status: implemented
---

# Plan: alias cvs8 — aligner un dépôt sur deux branches et nettoyer worktrees et branches

Source: issue #35 de RebelliousSmile/my-claude-marketplace (`gh issue view 35 --json body --jq .body`), corps de l'issue = référence fixe.

## Phases

| #   | Phase        | File                         | Depends on |
| --- | ------------ | ---------------------------- | ---------- |
| 1   | Contrat de l'action `11-cvs8.md` | [`phase-1.md`](./phase-1.md) | none |
| 2   | Routage et documentation | [`phase-2.md`](./phase-2.md) | 1 |
| 3   | Scénarios de comportement sur dépôt synthétique | [`phase-3.md`](./phase-3.md) | 1 |
| 4   | Version, catalogues, changelog et `pnpm test` | [`phase-4.md`](./phase-4.md) | 1, 2, 3 |
| 5   | Correctifs de la manche 1 de forge | [`phase-5.md`](./phase-5.md) | 1, 2, 3, 4 |
| 6   | Correctifs de la manche 2 de forge | [`phase-6.md`](./phase-6.md) | 1, 2, 3, 4, 5 |
| 7   | Correctifs de la manche 3 de forge | [`phase-7.md`](./phase-7.md) | 1, 2, 3, 4, 5, 6 |

## External sources

| URL   | What it settled   |
| ----- | ----------------- |
| none | Les comportements git et gh se vérifient en local (`git 2.47.0`, `gh 2.86.0`), pas dans une documentation externe. |

## Impact

| Category                                           | Verdict and evidence | Handled in         |
| -------------------------------------------------- | -------------------- | ------------------ |
| runtime | Aucun code exécuté : `cvs8` est une action en prose, lue par le modèle. Elle émet des commandes `git worktree`, `git branch`, `git push --delete`, `gh pr list` ; le contrat voisin `02-endtask.md` (étape 9) fournit déjà `worktree list --porcelain`, `branch -d` puis `-D` sur preuve `merge-base --is-ancestor`, jamais `--force`. | 1 |
| regression | `tools/eval/consistency.mjs` lit la table `Action` de `SKILL.md` (lignes `\| NN \| \`nom\``) et refuse deux fichiers de même numéro : `11` est libre (01–10 occupés). `tools/eval/coverage.mjs` exige un scénario `expect_action` par action routable. `tools/eval/aidd-delegation.mjs` parcourt `skills/alias` mais `cvs8` n'appelle aucune skill AIDD. | 2, 4 |
| architecture | Aucune : une action de plus dans la skill `alias` (SKILL.md routeur, `actions/NN-nom.md`, `evals/`). | 1, 2 |
| documentation | `docs/aliases.md` (table + section), `README.md` du plugin (« dix » aux lignes 21, 29 et liste ligne 56), `docs/concepts.md:95` (« dix chaînes »), descriptions des deux manifests et du catalogue Claude, `CHANGELOG.md` du plugin, version de `SKILL.md`. | 2, 4 |

## Rules

| Rule   | Why it applies |
| ------ | -------------- |
| `CONTRIBUTING.md` : numéro dans le nom de fichier et la table, jamais dans le titre H1 ; action = Inputs → Process → Outputs → Test | Garde `A3` et `titleIsClean` de `consistency.mjs`. |
| `CONTRIBUTING.md` : SemVer par plugin, mineur pour une action ajoutée ; bump dans le même commit que son contenu | `aidd_docs/memory/marketplace-v3.md` : `pnpm test` lit l'arbre de travail, la parité se vérifie sur `git show HEAD:…`. |
| Contrat voisin `02-endtask.md` (nettoyage) : jamais `--force`, jamais de déverrouillage, jamais de `prune` global, worktree principal jamais retiré | `cvs8` étend ce nettoyage à un dépôt entier ; il ne le remplace pas (non-but de l'issue). |
| Réponses permanentes `~/.claude/delve-answers.md` P1 (rien supprimé en silence), P2 (prérequis absent → refus avant écriture), P4 (ni commit ni push sans demande), P6 | Chaque Done-when de l'issue les applique. |
| Rédaction des skills : exhaustif, agnostique, le moins de mots possible | Le dépôt `Marketplace` n'a pas de `vcs.md` : l'action ne cite aucun nom de branche propre à un projet. |

## Decisions

| Decision   | Why   |
| ---------- | ----- |
| Aucun garde `tools/eval/cvs8-contract.mjs` | `endtask-contract.mjs` et `debrief-contract.mjs` existent parce que ces contrats ont déjà dérivé ; ici le contrat est neuf. Les scénarios de la phase 3 portent la preuve ; un garde se crée au premier défaut constaté. |
| `cvs8` ne délègue à aucune skill AIDD | L'action est du git pur : `aidd-delegation.md` impose un reçu seulement pour ce qu'on délègue. |
| Version 6.12.0 (mineur) | Action ajoutée, rétro-compatible. |

---
status: done
---

# Instruction: Scénarios de comportement sur dépôt synthétique

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
└── plugins/
    └── overcode/
        └── skills/
            └── alias/
                └── evals/
                    ├── cvs8-scenarios.md  ✅
                    └── fixtures/
                        └── cvs8-repo/
                            └── fixture.md  ✅
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Suivre `fixture.md` : dépôt temporaire + remote nu local + branches et worktrees décrits | Dépôt prêt, état initial listé | cli |
| Happy path   | Lancer `cvs8` sur le dépôt, répondre aux questions selon la table | État final de la ligne « Attendu » du scénario | cli |
| Edge case    | Rejouer sur le dépôt aligné | « Rien à changer », aucun objet modifié | cli |
| Teardown     | Supprimer le dépôt temporaire et le remote nu | Aucun reste hors du dossier temporaire | cli |

## Tasks to do

### `1)` Fixture

> Un dépôt jetable reproductible, sans réseau.

1. `fixtures/cvs8-repo/fixture.md` sur le modèle de `fixtures/endtask-worktrees/fixture.md` : remote nu local (`git init --bare`), branches `main`, `dev`, et les surcouches par scénario ; `gh` simulé ou scénario « PR indisponible » explicite.

### `2)` Table de scénarios

> Un scénario par Done-when de l'issue.

1. `cvs8-scenarios.md` sur le modèle de `endtask-worktree-scenarios.md` (table Sn, « How to run », « Results log ») avec au moins : dépôt aligné, fusionnée ancienne supprimée, fusionnée récente conservée, non fusionnée conservée et soumise, équivalence après réécriture (prouvée / non prouvée), worktree sale/verrouillé, PR ouverte, production en retard, absence de `dev`, `vcs.md` absent/une seule branche/trois branches, remote injoignable, sans remote, suppression distante refusée, hors dépôt git, résidu Windows, worktree principal sur une autre branche.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | Le fixture se monte en moins de 15 commandes listées et se démonte entièrement. |
| 2 | Chaque Done-when de l'issue #35 est couvert par au moins un scénario nommé ; aucun scénario ne demande de réseau. |

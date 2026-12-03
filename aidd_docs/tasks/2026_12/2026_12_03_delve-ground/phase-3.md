---
status: done
---

# Instruction: `ground`, ex-`rechallenge`

## Architecture projection

```txt
.
└── plugins/
    └── overcode/
        └── skills/
            └── alias/
                ├── SKILL.md ✏️
                ├── actions/
                │   ├── 01-ground.md ✅  (git mv de 01-rechallenge.md, réécrit)
                │   └── (01-rechallenge.md supprimé par le git mv)
                └── evals/
                    └── scenarios.json ✏️
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| -------- | ------ | ------------------ | ----- |
| Setup | Une issue produite par `delve` | issue prête à planifier | cli |
| Happy path | `ground #N` | plan écrit, tours de challenge, arrêt sur un tour sans deal-breaker | cli |
| Edge case | Issue avec TBD ou sans Done-when | arrêt avant planification, `delve #N` proposé | cli |
| Edge case | Deal-breaker qui montre l'issue irréalisable avec le code courant | arrêt, retour à l'utilisateur | cli |
| Edge case | Constat déjà traité qui revient | non retraité, remonté à l'utilisateur | cli |
| Edge case | 5 tours atteints | pause et rapport | cli |
| Edge case | « rechallenge #12 » | route vers `ground` | cli |
| Edge case | `ground` sans numéro | fonctionne sur la tâche du contexte, avec l'avertissement sur l'arrêt | cli |

## Tasks to do

### `1)` Écrire `01-ground.md` à la place de `01-rechallenge.md`

> Planifier depuis l'issue, challenger contre l'issue et le code courant, s'arrêter.

1. Source : `#N` → `aidd-pm:01-ticket-info` ; sans numéro, la tâche du contexte avec l'avertissement « sans contrat, l'arrêt est moins fiable ».
2. Test « prête à planifier » : Target et Done-when présents, aucun TBD ; sinon arrêt et proposition de `delve #N`.
3. Plan : `aidd-dev:01-plan` avec l'issue comme source, dossier `aidd_docs/tasks/<yyyy_mm>/<yyyy_mm_dd>_<N>-<slug>/` ; garder la vérification `ls`.
4. Challenge : `aidd-refine:02-challenge`, œuvre = le plan, « what it was asked to do » = le corps de l'issue ; techniques imposées : Assumptions check (chaque fichier, symbole, schéma ou comportement existant lu dans le code, commande et sortie gardées), Failure paths, Falsify the claims contre chaque Done-when ; la forme du plan (PLAN-01 à PLAN-07) est déjà vérifiée par le hook Stop d'`aidd-dev`, le challenge ne juge que le fond.
5. Routage : deal-breaker contre l'issue ou le code, avec preuve → corriger, nouveau tour ; deal-breaker contre l'issue elle-même → arrêt et retour à l'utilisateur ; suggestion dans le périmètre → appliquée dans son tour, sans en relancer un ; hors périmètre → note ; To decide → question ; constat déjà traité → remonté, jamais retraité.
6. Arrêt : tour sans deal-breaker, deal-breaker remonté, ou 5 tours (pause et rapport).
7. Rapport : chemins du plan et de `challenge.md`, comptes par tour, notes, To decide ouverts, raison de l'arrêt ; aucune implémentation, la preuve après code restant `aidd-dev:05-review` puis `02-challenge` sur le diff.

### `2)` Routage

> Les déclencheurs ne promettent plus le critère 0/0.

1. Ligne de table `01 | ground` ; retirer « challenge the plan until clean » et « plan then challenge in a loop », qui promettent le critère 0/0.
2. Déclencheurs : « ground », « alias ground », « ground #12 », « valide le plan de l'issue 12 contre le code » ; « rechallenge » et « alias rechallenge » routent vers `ground` jusqu'à la 7.0.0.
3. Mettre à jour les scénarios existants qui attendent `rechallenge`.

## Test acceptance criteria

| Task | Acceptance criteria |
| ---- | ------------------- |
| 1 | Aucune suggestion ne déclenche seule un tour ; aucun deal-breaker sur le code sans commande et sortie. |
| 2 | `coverage.mjs` et `consistency.mjs` passent ; « rechallenge » route vers `ground` ; aucun texte de la skill ne mentionne « 0 deal-breakers and 0 suggestions ». |

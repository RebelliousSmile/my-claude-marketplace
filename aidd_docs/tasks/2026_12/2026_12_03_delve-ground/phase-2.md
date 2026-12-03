---
status: pending
---

# Instruction: alias `delve`

## Architecture projection

```txt
.
└── plugins/
    └── overcode/
        └── skills/
            └── alias/
                ├── SKILL.md ✏️
                ├── actions/
                │   └── 09-delve.md ✅
                ├── assets/
                │   └── issue-contract.md ✅
                └── evals/
                    └── scenarios.json ✏️
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| -------- | ------ | ------------------ | ----- |
| Setup | `aidd-pm` installé, dépôt avec remote GitHub | `gh auth status` valide | cli |
| Happy path | `delve` après une discussion mûre | spec brouillon, questions, issue créée après accord, brouillons supprimés | cli |
| Edge case | Sujet sans objectif vérifiable | `aidd-refine:01-brainstorm` déclenché, brief approuvé en conversation puis repris par `04-spec` ; aucun `brainstorm.md` écrit | cli |
| Edge case | Une zone d'ombre porte sur le pourquoi | retour au brainstorm, puis `04-spec` refine sur le brief corrigé | cli |
| Edge case | `delve #N` sur une issue existante | `gh issue edit` proposé, historique GitHub rappelé, corps réécrit après accord | cli |
| Edge case | Sujet qui décrit un écart observé | délégation à `aidd-pm:09-defect`, pas de spec | cli |
| Edge case | L'utilisateur clôt avec des TBD restants | issue écrite avec Open Questions, marquée non prête à planifier | cli |
| Edge case | Accord refusé | aucune écriture GitHub, brouillons conservés | cli |
| Edge case | `aidd-pm` absent | arrêt qui nomme le paquet et son minimum | cli |
| Teardown | Fermer l'issue d'essai si elle n'a pas de valeur | dépôt sans issue parasite | cli |

## Tasks to do

### `1)` Action `09-delve.md`

> Du sujet mûr à l'issue contrat, sans boucle autonome.

1. Source : `#N` → `aidd-pm:01-ticket-info` ; sinon le sujet de la conversation ; écart observé → `aidd-pm:09-defect`, puis fin.
2. Intention : si le sujet n'a aucun objectif vérifiable, `aidd-refine:01-brainstorm` ; à la question de conservation, répondre que le brief reste en conversation ; le brief approuvé devient l'entrée de `04-spec`.
3. Brouillon : `aidd-pm:04-spec` build dans `aidd_docs/tasks/<yyyy_mm>/<yyyy_mm_dd>_<N|slug>/spec.md`, laissé en `draft` (jamais `locked` : l'issue fait foi, et `aidd-pm` refuse toute écriture dans une spec verrouillée) ; un choix d'implémentation déjà tranché devient Hard constraint, les autres restent au plan.
4. Zones d'ombre : `aidd-refine:03-shadow-areas` sur `spec.md`.
5. Tour : poser les `- TBD:` et les questions du rapport, attendre la réponse, `04-spec` refine, relancer shadow-areas ; une question qui porte sur le pourquoi renvoie à l'étape 2 ; arrêt à 0 TBD et `status: clean`, ou quand l'utilisateur clôt.
6. Rendu : titre et corps selon `assets/issue-contract.md` ; à la création, recherche de doublons parmi les issues ouvertes.
7. Accord : montrer titre, corps, labels, opération exacte (`gh issue create` ou `gh issue edit N --body-file`) et suppression des deux brouillons ; attendre l'accord explicite.
8. Écriture, suppression des brouillons, reçus de délégation, rapport : URL, tours, TBD restants, prête à planifier oui ou non.

### `2)` Gabarit `issue-contract.md`

> Le corps de l'issue porte le contrat, jamais l'implémentation.

1. Sections : Target, Hard constraints, Non-goals, Done-when (au moins un cas refusé ou en échec), Open Questions (`- TBD:`), Stakeholders et Context optionnels.

### `3)` Routage

> `delve` se déclenche sur ses propres formulations, pas sur une simple création d'issue.

1. Ligne de table et déclencheurs dans `SKILL.md`.
2. Scénarios positifs (« delve », « alias delve », « le sujet est mûr, crée l'issue », « delve #12 ») et négatifs (« liste les issues », « ferme l'issue 12 », « dig into this module », « quiz-moi sur le projet », qui restent à `dig`).

## Test acceptance criteria

| Task | Acceptance criteria |
| ---- | ------------------- |
| 1 | Aucune écriture GitHub ni suppression avant un accord explicite ; chaque tour attend une réponse humaine ; le brainstorm n'est déclenché que sur une intention floue et ne laisse aucun fichier. |
| 2 | Le gabarit ne contient ni étapes d'implémentation ni commande de test. |
| 3 | `coverage.mjs` et `consistency.mjs` passent ; les scénarios négatifs ne routent pas vers `delve`. |

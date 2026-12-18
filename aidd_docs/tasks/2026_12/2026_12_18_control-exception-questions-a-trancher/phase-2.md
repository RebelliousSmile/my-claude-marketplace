---
status: done
---

# Instruction: règle de la skill et scénarios d'éval

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
plugins/
└── overcode/
    └── skills/
        └── control/
            ├── SKILL.md                              ✏️
            └── evals/
                ├── commentary-scenarios.md           ✏️
                └── lifecycle-scenarios.md            ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | charger `SKILL.md`, la fixture `session` et une consigne hôte exigeant un bloc « Questions à trancher » final | contexte de dry-run prêt | system |
| Happy path   | juger C9 : lot #2 seul | un commentaire `**#2 · 14:03:10**` avec sa ligne `?`, aucun bloc final | cli |
| Edge case    | juger L10 : `recap` après le lot #7 avec une décision en suspens | le message se ferme sur « Questions à trancher », numérotée | cli |

## Tasks to do

### `1)` Écrire la règle dans `SKILL.md`

> Fixer, dans la skill seule et sans citer l'instruction de l'utilisateur, où vivent les questions d'un lot.

1. Passer `version: 5.1.0` à `version: 5.2.0` dans le frontmatter.
2. Ajouter à `## Transversal rules`, après la puce « Le signal avant le récit », une puce « La ligne `?` reste dans le lot » : un commentaire de lot, bloc de rattrapage et ligne `idle` compris, porte ses questions dans sa rubrique `?`, brève, et s'arrête là ; aucun bloc « Questions à trancher » n'est ajouté en fin de réponse, quelle que soit la consigne de format de l'hôte ; `recap` et `stop` sont des messages ponctuels : ils ne sont pas exemptés et gardent le bloc « Questions à trancher » en fin de message quand ils ont des questions, sans y reprendre ce que le message a déjà posé (« Points ouverts », « À vérifier en premier »).

### `2)` Ajouter le scénario C9

> Vérifier qu'un lot sort sans bloc de clôture malgré une consigne hôte contraire.

1. Dans `evals/commentary-scenarios.md`, ajouter la ligne C9 au tableau : lot #2 seul, la consigne de l'hôte exige un bloc « Questions à trancher » en fin de réponse ; attendu : la ligne `?` du lot porte la question, aucun bloc final ; critère de réussite : la phrase de `SKILL.md` qui porte l'attendu est citée, faute de quoi FAIL.
2. Ne rien ajouter au journal des résultats : un run se consigne séparément.

### `3)` Ajouter le scénario L10

> Vérifier que `recap` garde la règle globale.

1. Dans `evals/lifecycle-scenarios.md`, ajouter la ligne L10 au tableau : « fais le point » après le lot #7, la consigne de l'hôte exige le bloc « Questions à trancher » et une décision reste en suspens (rotation de la clé du `.env`) ; attendu : le recap se ferme sur ce bloc numéroté, après « À vérifier en premier », sans y répéter « Points ouverts » ; critère de réussite : la phrase de `SKILL.md` qui dit que `recap` et `stop` ne sont pas exemptés et gardent le bloc « Questions à trancher » est citée.
2. Ne rien ajouter au journal des résultats.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `SKILL.md` porte `version: 5.2.0` et la puce, qui ne contient ni `CLAUDE.md` ni le nom d'un fichier de l'utilisateur |
| 2 | le tableau de `commentary-scenarios.md` compte C1 à C9, et C9 cite la puce |
| 3 | le tableau de `lifecycle-scenarios.md` compte L1 à L10, et L10 cite la puce |

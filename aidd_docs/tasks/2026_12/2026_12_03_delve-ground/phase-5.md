---
status: pending
---

# Instruction: essai réel sur 2 ou 3 issues

## Architecture projection

```txt
.
└── aidd_docs/
    └── tasks/
        └── <yyyy_mm>/
            └── <yyyy_mm_dd>_<N>-<slug>/   (un dossier par issue essayée)
                ├── plan.md ✅
                └── challenge.md ✅
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| -------- | ------ | ------------------ | ----- |
| Setup | L'utilisateur installe `aidd-pm`, réinstalle overcode et choisit 2 ou 3 issues : une petite, une moyenne, une grosse comparable au plan #11 | catalogue avec `aidd-pm:04-spec` et overcode 6.4.0 ; issues nommées | cli |
| Happy path | Pour chaque issue, `delve #N` jusqu'à `status: clean`, puis `ground #N` | issue prête à planifier ; plan arrêté en 1 à 3 tours avec au moins un deal-breaker réel prouvé : l'hypothèse tient | cli |
| Edge case | `ground` atteint 5 tours sur une issue que `delve` a rendue propre | pause et rapport ; hypothèse réfutée | cli |
| Edge case | `ground` s'arrête en 4 tours, ou sans aucun deal-breaker prouvé | non concluant, noté à part : le challenge n'a peut-être rien vérifié | cli |
| Edge case | `ground` remonte un deal-breaker contre l'issue elle-même | arrêt et renvoi vers `delve` ; compté comme un défaut de `delve`, pas de `ground` | cli |
| Teardown | Garder ou fermer les issues et les plans d'essai selon leur valeur | décision de l'utilisateur | cli |

## Tasks to do

### `1)` Choix des issues

> Les tailles doivent mettre l'hypothèse à l'épreuve.

1. Proposer 2 ou 3 issues candidates (ouvertes ou sujets mûrs) avec leur taille estimée en phases ; l'utilisateur choisit. La grosse est comparable au plan #11.

### `2)` Essai

> Mesurer la convergence issue par issue.

1. `delve` : tours, TBD posés et restants, brainstorm déclenché ou non.
2. `ground` : par tour, deal-breakers avec leur preuve, suggestions, To decide ; raison de l'arrêt.

### `3)` Verdict

> Juger selon le critère fixé d'avance, pas après coup.

1. Par issue : tient, réfutée ou non concluante.
2. Global : réfutée dès qu'une issue propre atteint le plafond ; comparaison avec le journal du plan #11 (44 itérations).

## Test acceptance criteria

| Task | Acceptance criteria |
| ---- | ------------------- |
| 1 | Les issues retenues couvrent au moins deux tailles, dont une grosse. |
| 2 | Le rapport donne les comptes par tour de chaque alias et la preuve de chaque deal-breaker. |
| 3 | Le verdict applique le critère de `brainstorm.md` tel qu'il est écrit, sans le reformuler. |

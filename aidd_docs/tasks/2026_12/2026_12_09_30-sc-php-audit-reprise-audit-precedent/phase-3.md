---
status: pending
---

# Instruction: documentation, gardes et preuve réelle

## Architecture projection

```txt
.
└── plugins/
    └── sc-php/
        ├── README.md ✏️
        └── skills/
            └── audit/
                └── evals/
                    └── reprise-scenarios.md ✏️  (Results log)
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Copier l'état A hors de tout dépôt, y faire `git init`, `git add -A`, `git commit` | copie propre sous git | cli |
| Happy path   | Dérouler l'audit modifié sur la copie avec un vrai `aidd-dev:04-audit`, depuis la source | `git status --porcelain` ne montre que le dossier du jour ; le rapport porte un renvoi vers `2026_11_20_audit/code-quality.md` pour `src/Order.php`, aucun constat ouvert pour `Mailer.php`, une ligne de décompte à `Coverage` ; `validate-audit.cjs` sort en 0 | cli |
| Edge case    | Second passage le même jour sur la même copie, confirmation donnée, après avoir gardé hors de la copie un double du premier rapport, pour le comparer | le reçu signale l'écrasement ; le rapport est réécrit ; `validate-audit.cjs` sort en 0 | cli |
| Edge case    | Refus de la confirmation | rien n'est écrit, le premier rapport est intact | cli |
| Teardown     | Supprimer la copie du scratchpad | aucun fichier hors du dépôt n'est gardé | cli |

## Tasks to do

### `1)` Documentation

> Ce que l'audit fait de plus, au présent.

1. `plugins/sc-php/README.md` : ligne `audit` (`:13`) et section dédiée sous la section WordPress : reprise d'un `code-quality` précédent, renvois, décompte, confirmation du second passage du jour. Rien de la version ni de l'historique, qui vont au `CHANGELOG.md` à la release.

### `2)` Gardes

> Rien d'autre ne casse.

1. `pnpm test` : même code de sortie qu'avant la phase 1.
2. Rejouer en entier `wp-scope-scenarios.md` et `fse-lint-scenarios.md` sur l'action modifiée.

### `3)` Preuve réelle

> Les Done-when que la lecture ne montre pas.

1. Dérouler le cas heureux et le second passage du jour du Test Scope, noter chaque observation, dont la ligne de décompte telle que `aidd-dev:04-audit` l'a écrite.
2. Consigner au Results log de `reprise-scenarios.md` un run post-correctif daté.
3. Si la délégation n'écrit pas le décompte ou les renvois demandés, ne pas masquer : consigner le constat et rouvrir la phase 2.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | Le README décrit la reprise et la confirmation, sans version ni historique |
| 2 | `pnpm test` sort comme avant ; aucun scénario antérieur ne régresse |
| 3 | Renvois, décompte et écrasement observés sur un rapport réel qui passe `validate-audit.cjs`, ou l'écart consigné |

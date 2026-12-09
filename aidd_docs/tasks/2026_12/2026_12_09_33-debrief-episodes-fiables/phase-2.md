---
status: done
---

# Instruction: corrections et erreurs d'environnement distinguées dans les épisodes

## Architecture projection

```txt
.
├── plugins/
│   └── overcode/
│       └── skills/
│           └── alias/
│               └── actions/
│                   └── 07-debrief.md ✏️
└── tools/
    └── eval/
        └── debrief-contract.mjs ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | `node tools/eval/debrief-contract.mjs` | `✓ debrief-contract`, code 0 (phase 1 faite) | cli |
| Happy path   | Prompt `non, analyse aussi sa rédaction` après un tour d'assistant sans question | `correction=non, analyse aussi sa rédaction`, comme aujourd'hui | cli |
| Edge case    | Prompt `1. ok 2. non 3. ok` | `correction=none` | cli |
| Edge case    | Tour d'assistant finissant par `?`, puis prompt `non pas la peine, commite` | `correction=none` | cli |
| Edge case    | Tour d'assistant finissant par `Je peux te préparer le message, si tu veux.`, puis prompt `non j'imagine que le module fonctionne ainsi` | `correction=none` | cli |
| Edge case    | Prompt `1. ok 2. refais la mise à plat` | correction retenue : un motif autre que `non` l'emporte sur le numéro de liste | cli |
| Edge case    | Tour d'assistant finissant par `?`, prompt `oui`, tour d'assistant sans texte, prompt `non, analyse aussi sa rédaction` | correction retenue : `asked` est remis à faux par le prompt `oui` | cli |
| Edge case    | Prompt `le bundle est non commité` | `correction=none` ; `non` hors de la tête du prompt ne compte pas | cli |
| Edge case    | Erreurs d'un épisode : un délai MCP, un refus de permission, un échec de `validate-plan.cjs`, une erreur ordinaire | `errors=1 \| env=3` | cli |
| Edge case    | Prompt `3 fichiers sont faux, refais` | correction retenue : un nombre en tête sans `.` ni `)` n'est pas une liste | cli |
| Edge case    | Sept épisodes sans correction : le premier a 3 erreurs d'environnement et aucune autre, les six autres une erreur ordinaire chacun | le premier est absent des six épisodes imprimés (sa place serait celle du premier avec le classement par erreurs totales) | cli |
| Teardown     | Le répertoire temporaire de la garde est supprimé par la garde | aucun fichier hors du dépôt | cli |

## Tasks to do

### `1)` Retenir ce que l'assistant a demandé

> Le digest sait si la dernière phrase de l'assistant était une question.

1. Mémoriser `asked`, vrai quand le dernier bloc de texte d'une ligne `assistant` contient `?` dans ses 400 derniers caractères, ou une invitation (`si tu veux`, `dis-moi`, `dites-moi`, `à vous de`, insensible à la casse) dans ses 300 derniers ; mis à jour à chaque ligne `assistant` qui porte du texte, et remis à faux après chaque prompt tapé, une fois `is_correction` évalué.
2. Remplacer `pend[id] = name` (`:107`) par `pend[id] = (name, input)` et adapter l'unique lecture (`:160`) y compris son défaut : `pend.get(id, ("?", {}))`.

### `2)` Qualifier une correction une seule fois

> Un seul test décide si un prompt est une correction, pour l'épisode comme pour la liste de la session.

1. Séparer `non` des autres motifs de `CORRECT` : les autres restent des motifs n'importe où.
2. Écrire une fonction `is_correction(text, asked)` : faux au-delà de 320 caractères ; vrai si un autre motif que `non` correspond ; faux si le prompt s'ouvre par un numéro de liste (`^\s*\d+[.)]`, ou `^\s*\d+\s+(?:oui|non|ok)\b`), réponse à une liste ; vrai si le prompt s'ouvre par `non` (`^\W*non\b`) et que `asked` est faux ; sinon faux.
3. Stocker le résultat comme troisième élément de chaque entrée de `prompts` : calculé aux deux `append` des prompts tapés (`:146`, `:171`), `False` à l'`append` de la commande slash (`:129`, qui ne porte pas de correction). L'utiliser pour la correction de l'épisode (`:147`, `:172`) et pour la liste `correction-shaped prompts` (`:188`) ; adapter les lectures de `prompts` à trois éléments (`:113`, `:188-189`, `:194`, `:196`).

### `3)` Séparer les erreurs d'environnement

> Seules les erreurs qui ne viennent pas de l'environnement comptent pour classer les épisodes.

1. Ajouter `ENV_TEXT` : `timed? ?out`, `timeout`, `ETIMEDOUT`, `-32001`, `Permission for this action was denied`, `auto mode classifier` (insensible à la casse) ; et `ENV_CMD` : un mot qui commence par `validate` dans la commande d'un outil `Bash` ou `PowerShell`.
2. À une erreur d'outil, ranger l'extrait dans `env` si le texte correspond à `ENV_TEXT` ou si la commande de l'appel correspond à `ENV_CMD`, sinon dans `errors` de l'épisode ; la liste `errors` de la session reste inchangée.
3. Classer les épisodes par `(correction, nombre d'erreurs hors environnement)` (`:203`) ; afficher `errors=<n> | env=<m>` (`:210`).

### `4)` Écrire la règle dans l'action

> La prose dit comment un épisode est lu.

1. Étape 2 (description du digest, `:226`) : l'épisode porte « le nombre d'erreurs hors environnement et le nombre d'erreurs d'environnement (délai, permission, validateur) », classé « correction first, then errors other than environment » ; une correction exclut la réponse à une liste numérotée et le `non` qui répond à une question de l'assistant.
2. Étapes 3 et 5 : le classement des candidats utilise les erreurs hors environnement ; une erreur d'environnement n'est jamais un défaut de contrat à elle seule.

### `5)` Étendre la garde

> La garde échoue sur le code d'avant les tâches 1 à 4 et passe après.

1. Dans `tools/eval/debrief-contract.mjs`, ajouter les fixtures du Test Scope et les phrases exigées de l'action.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | un prompt qui suit un tour d'assistant contenant `?` en fin de texte ou une invitation est traité avec `asked` vrai ; le prompt suivant un prompt tapé repart de faux |
| 2 | `1. ok 2. non 3. ok` et `non pas la peine, commite` après question ne sont pas des corrections ; `3 fichiers sont faux, refais` en est une ; `non, analyse aussi sa rédaction` sans question précédente l'est ; `refais la mise à plat` l'est toujours |
| 3 | délai, refus de permission et échec d'un validateur sont comptés dans `env`, l'erreur ordinaire dans `errors` |
| 4 | `07-debrief.md` énonce les deux règles, à l'étape 2 et aux étapes 3 et 5 |
| 5 | `node tools/eval/debrief-contract.mjs` sort en 1 avant les tâches 1 à 4, en 0 après |

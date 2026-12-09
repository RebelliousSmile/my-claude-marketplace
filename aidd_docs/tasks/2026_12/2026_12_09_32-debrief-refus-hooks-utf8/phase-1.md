---
status: done
---

# Instruction: extracteur, UTF-8, refus de hook et lancements refusés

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
| Setup        | `node tools/eval/debrief-contract.mjs` avant toute modification | `✓ debrief-contract`, code 0 | cli |
| Setup        | Tâche 5 écrite avant les tâches 1 à 4, puis la garde relancée | code 1, un échec par fixture nouvelle ; c'est la preuve que la garde attrape le code d'avant | cli |
| Happy path   | Épisode `overcode:alias`, appel `Agent` refusé par `PreToolUse:Agent hook error: [node /h/guard.cjs]: motif\nsur deux lignes` | une ligne `# Agent x1 \| skill=overcode:alias \| motif sur deux lignes` ; `agents:` absent | cli |
| Happy path   | Fixture « ça marche pas » après un épisode, sous un codage local cp1252 (garde sans `PYTHONUTF8`) | `correction=ça marche pas` et `correction-shaped prompts: 1` | cli |
| Edge case    | Prompt bref (moins de 25 caractères, donc imprimé aux `terse prompts`) `→ 😀`, même environnement | code 0, digest complet, `→` et `😀` présents dans la sortie UTF-8 ; avant correction la garde est rouge parce que ces caractères manquent à la sortie (lus en cp1252, ils deviennent illisibles), non par un plantage | cli |
| Edge case    | Appel `Skill` refusé par `PreToolUse:Skill hook error: […]: motif` dans un épisode actif | `skills:` n'inclut pas la skill refusée ; l'épisode actif reste celui d'avant ; la ligne porte `skill=<épisode d'avant>` | cli |
| Edge case    | Appel `Skill` refusé sans épisode actif | aucun épisode, `skills: none`, ligne `skill=aucune` | cli |
| Edge case    | Refus d'un outil `Bash` et refus d'un outil `mcp__x__call` | une ligne par outil ; l'outil est celui du préfixe | cli |
| Edge case    | Mêmes refus avec trois commandes de hook : `node C:/Users/x/hooks/g.cjs`, `/opt/h`, `bash -c "a]b"` | le motif et l'outil sont reconnus à l'identique ; le nom et le chemin ne comptent pas | cli |
| Edge case    | Refus dont le motif contient `timed out` et `deny rule` | classé en refus de hook ; `errors=0 \| env=0` pour l'épisode | cli |
| Edge case    | Erreur `Bash` dont la sortie cite plus loin `PreToolUse:Agent hook error: [x]: motif` | non classée en refus ; comptée dans `tool errors` | cli |
| Edge case    | Erreur d'outil contenant seulement `hook` (`Exit code 2 … hook …`) | non classée en refus ; comptée dans `tool errors` | cli |
| Edge case    | Trois refus identiques `(Agent, motif)` puis un refus `(Skill, autre motif)` | une ligne `x3`, une ligne `x1` | cli |
| Edge case    | Huit groupes distincts | six lignes plus `# + 2 autres refus` | cli |
| Edge case    | Même `(outil, motif)` sous deux skills | une ligne, `skill=overcode:a,overcode:b` | cli |
| Edge case    | Motif de 600 caractères | présent entier dans la ligne | cli |
| Teardown     | Le répertoire temporaire de la garde est supprimé par la garde | aucun fichier hors du dépôt | cli |

## Tasks to do

### `1)` Lire et écrire en UTF-8

> Le digest se lit et s'imprime en UTF-8 quel que soit le codage local.

1. Juste après les imports du bloc Python, reconfigurer `sys.stdout` (`encoding="utf-8"`, `errors="replace"`).
2. Remplacer `open(p, errors="ignore")` (`:119`) par `open(p, encoding="utf-8", errors="replace")`.

### `2)` Reconnaître un refus de hook

> Un refus de hook se reconnaît à sa forme, sans autre indice.

1. Ajouter `HOOK_REFUSAL = re.compile(r"^\s*(?:<tool_use_error>)?PreToolUse:(\S+) hook error: \[(.*?)\]: (.*)", re.S)`, appliqué avec `.match` au corps, et retirer du groupe 3 l'étiquette finale `</tool_use_error>` et les blancs de bout.
2. Dans la branche `tool_result` en erreur (`:194-205`), tester le corps avec `HOOK_REFUSAL` avant `ENV_TEXT`. Si correspondance : mémoriser `(outil du préfixe, motif aux blancs repliés, nom de l'épisode actif ou "aucune")` dans une liste `refusals` de la session, défaire le lancement (tâche 3), puis passer au résultat suivant sans toucher `errors`, `env` de l'épisode ni la liste `errors` de la session.

### `3)` Défaire un lancement refusé

> Un appel refusé n'est ni démarré, ni invoqué.

1. À l'appel `Skill`/`SlashCommand` (`:143-150`) et `Task`/`Agent` (`:157-158`), garder dans un dictionnaire `launched`, par identifiant d'appel, ce qu'il faut défaire : l'épisode d'avant, l'entrée de `skills`, l'épisode créé ; ou la clé `agents`.
2. Au refus, retirer l'entrée de `skills` et l'épisode de `episodes`, rendre `active_episode` à l'épisode d'avant seulement si `active_episode` est encore celui créé par l'appel ; décrémenter `agents` et retirer la clé à zéro. Lire l'épisode actif pour la mention de skill après ce retour en arrière.

### `4)` Émettre la rubrique

> Chaque session imprime ses refus groupés ; l'agrégat imprime le total.

1. Après les lignes `tool errors`, grouper `refusals` par `(outil, motif)` dans l'ordre d'apparition, avec le nombre et les skills distinctes. Imprimer `hook refusals: <n>` puis au plus six lignes `  # <Outil> x<n> | skill=<a,b|aucune> | <motif>` ; au-delà, `  # + <k> autres refus` où k est le nombre de groupes restants. Aucune ligne si la session n'a pas de refus.
2. `read_session` renvoie le nombre de refus ; la boucle d'agrégat l'additionne sur les sessions retenues et imprime `hook refusals: <total>` sous `## aggregate`, toujours.

### `5)` Étendre la garde

> La garde échoue sur le code d'avant les tâches 1 à 4 et passe après.

1. Dans `tools/eval/debrief-contract.mjs`, passer aux deux lanceurs (`:114-118`, `:156-160`) un environnement sans `PYTHONUTF8`/`PYTHONIOENCODING` hérités et avec `PYTHONUTF8=0`, `PYTHONIOENCODING=cp1252`, `LC_ALL=C`, `PYTHONCOERCECLOCALE=0`.
2. Ajouter à `row` un constructeur de refus (`refusal(n, id, outil, motif)`), puis les fixtures du Test Scope ; ajouter à la liste de l'extracteur les needles `HOOK_REFUSAL`, `launched`.
3. Écrire ces fixtures et constater le code 1 avant d'implémenter les tâches 1 à 4.
4. Les fixtures existantes dont la sortie contient des accents (`rédaction`) restent attendues telles quelles : la sortie est UTF-8 quel que soit `PYTHONIOENCODING`.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `ça marche pas` est une correction sous cp1252 ; `→` et `😀` passent sans `UnicodeEncodeError` |
| 2 | un refus `Agent`, `Skill`, `Bash` ou `mcp__x__call` donne une ligne ; le texte avec seulement « hook » ou qui cite un refus ailleurs qu'en tête n'en donne pas ; un refus citant un délai n'alimente ni `errors` ni `env` |
| 3 | `skills:` et `agents:` ignorent l'appel refusé ; l'épisode d'avant reste actif |
| 4 | trois refus identiques = une ligne `x3` ; huit groupes = six lignes plus `+ 2 autres refus` ; motif entier ; `skill=aucune` sans épisode |
| 5 | `node tools/eval/debrief-contract.mjs` sort en 1 avant les tâches 1 à 4, en 0 après |

---
status: done
---

# Instruction: exception dans l'instruction globale

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
~/.claude/CLAUDE.md               ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | copier `~/.claude/CLAUDE.md` dans le scratchpad, puis relever la section « Questions à l'utilisateur » | copie présente ; deux puces, la seconde porte « Questions à trancher » | cli |
| Happy path   | relire la section après édition | une troisième puce nomme l'exception et l'action `watch` de `control` | cli |
| Edge case    | relire la puce « Toute question laissée à l'utilisateur » | texte inchangé, la règle générale garde sa portée | cli |

## Tasks to do

### `1)` Poser l'exception

> Dire que la ligne `?` d'un commentaire de lot de l'action `watch` n'ouvre pas de bloc final, sans toucher à la règle générale ni viser une skill entière.

1. Copier `~/.claude/CLAUDE.md` dans le dossier scratchpad de la session avant toute édition : le fichier n'est pas versionné, la copie sert au diff et au retour arrière.
2. Relire la section « Questions à l'utilisateur » et repérer la puce qui contient « Une question posée en cours de route prend la même forme ».
3. Ajouter à la suite une puce : pendant une surveillance (`overcode:control`, action `watch`), la ligne `?` de chaque commentaire de lot reste en ligne, sans bloc « Questions à trancher » ; les autres messages de la skill (`recap`, `stop`) et toute autre skill gardent le bloc en fin de message, selon la règle ci-dessus. Aucune formule générique du type « sauf quand une skill impose son format ».
4. Ne modifier aucune autre puce.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | la section compte une puce de plus, qui cite l'action `watch`, la ligne `?` et `recap`/`stop`, sans formule générique sur les skills ; la comparaison avec la copie du scratchpad ne montre que cette puce ajoutée |

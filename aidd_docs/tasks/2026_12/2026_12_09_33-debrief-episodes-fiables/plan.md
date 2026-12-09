---
objective: "Les épisodes de skill du digest de `debrief` portent des lectures, des corrections et des erreurs fiables, et la fenêtre ne compte aucune session sans prompt."
status: implemented
---

# Plan: debrief, épisodes de skill fiables

Source: issue #33 (RebelliousSmile/my-claude-marketplace)

## Phases

| #   | Phase        | File                         | Depends on |
| --- | ------------ | ---------------------------- | ---------- |
| 1   | Lectures de skill et fenêtre de sessions | [`phase-1.md`](./phase-1.md) | none |
| 2   | Corrections et erreurs d'environnement | [`phase-2.md`](./phase-2.md) | 1 |
| 3   | Documentation et reproduction sur transcriptions réelles | [`phase-3.md`](./phase-3.md) | 1, 2 |
| 4   | Refus de permission à règle de refus classé en environnement | [`phase-4.md`](./phase-4.md) | 2 |

## External sources

| URL   | What it settled   |
| ----- | ----------------- |
| none | none |

## Impact

| Category                                           | Verdict and evidence | Handled in         |
| -------------------------------------------------- | -------------------- | ------------------ |
| runtime | observé par sondage local de `~/.claude/projects` (non rejouable hors de ce poste ; la reproduction de la phase 3 en garde la trace dans `run.md`) : `python3` 3.13.14 présent ; 206 transcriptions locales lues. Sur 11 sessions récentes de ce dépôt : 189 `Read` de fichiers de skill, tous en `\skills\`, aucun en `/skills/` ; 167 lectures `Bash` et 8 `PowerShell` de fichiers de skill ; 2 sessions sans prompt. Les textes d'erreur d'environnement relevés : `Permission for this action was denied by the Claude Code auto mode classifier…`, `… server-side auto mode classifier expected…`. Un texte de délai MCP n'apparaît dans aucune de ces sessions : unverified, le motif de délai repose sur les libellés courants (`timed out`, `timeout`, `-32001`) | 2 |
| regression | `tools/eval/debrief-contract.mjs` exécute l'extracteur sur une fixture (lecture en `/`, une erreur, la correction `non, analyse aussi sa rédaction`) et passe aujourd'hui (`✓ debrief-contract`). Risque medium : l'extracteur est un bloc Python embarqué (`07-debrief.md:40-220`) dont les trois `prompts.append` (`:129`, `:146`, `:171`) et quatre lectures de `prompts` (`:113`, `:188-189`, `:194`, `:196`) changent de forme. Filet : cette fixture, conservée telle quelle, plus les nouvelles. Pas de phase filet dédiée | 1, 2 |
| architecture | none : l'extracteur reste un bloc unique embarqué dans `07-debrief.md`, extrait par la garde | none |
| documentation | `07-debrief.md` (profondeur en nombre de sessions `:17`, description du digest `:226`, classement des candidats aux étapes 3 et 5, ligne de couverture de l'étape 6), `plugins/overcode/docs/aliases.md` (section `debrief`, dont la profondeur `:123`) ; `CHANGELOG.md` du plugin et bump relèvent de `endtask`, pas d'une phase | 1, 2, 3 |
| coordination | #32 (refus de hooks, télémétrie, encodage) modifie le même bloc Python et la même section de `07-debrief.md`. Aucune dépendance fonctionnelle ; conflit de fusion possible : rebaser sur celle des deux qui arrive seconde | 1, 2 |

## Rules

| Rule | Why it applies |
| ---- | -------------- |
| Rédaction des skills : exhaustif, agnostique, le moins de mots possible | la prose de `07-debrief.md` change |
| Diagnostiquer dans la source, pas le cache | tout `fichier:ligne` relu dans `plugins/`, jamais dans le cache installé |
| README = existant only | `aliases.md` décrit le comportement, ni version ni historique |

## Decisions

| Decision | Why |
| -------- | --- |
| Reconnaître une erreur d'environnement par le texte (délai, refus de permission) et par la commande (validateur), jamais par l'outil seul ; un refus de hook reste dans les autres erreurs | le « Terminé quand » nomme délai, permission, validateur ; un refus de hook relève de #32 et n'est pas écarté ici. Une erreur d'un outil MCP autre qu'un délai peut venir d'arguments mal choisis par la skill |
| Distinguer une réponse d'une correction par la forme du prompt (réponse à une liste numérotée, `non` placé ailleurs qu'en tête) et par la dernière phrase de l'assistant (`?` dans ses 400 derniers caractères, ou une invitation) | le digest ne garde pas le texte de l'assistant ; un seul booléen suffit pour écarter le refus d'une proposition ; sur 18 prompts réels ouvrant par `non`, le `?` final n'en reconnaît que 5 contre 12 avec cet élargissement |
| Capter aussi les lectures `Bash` et `PowerShell` | 175 lectures sur 364 de fichiers de skill passent par un shell sur l'échantillon : sans elles, l'action lue reste inconnue une fois sur deux |

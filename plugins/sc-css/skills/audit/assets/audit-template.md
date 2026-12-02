# Audit CSS — <yyyy>-<mm>-<dd>

## Périmètre

- Portée : <projet | dossier | fichiers>
- Dimensions : <toutes | liste>
- Feuilles analysées : <glob CSS>
- Sources de markup scannées (02) : <glob effectivement scanné>
- Contrat design : <`design/tokens.json` | absent>

## Préconditions mesurées

| Propriété | Constat | Effet sur les verdicts |
|---|---|---|
| Topologie de layer (01) | <aucune `@layer` · partielle · intégrale ; styles hôte hors layer ?> | <`!important` porteur → `info`> |
| Surface de classes (02) | <entièrement littérale · composée / stockée / runtime> | <fiabilité du scan> |
| Résolution des couleurs (04) | <résolues et appariées · `var()` en attente · multi-thème ; thème retenu> | <ratio calculé ou `info: non calculable`> |

## Synthèse

| Dimension | Statut | `error` | `warning` | `info` |
|---|---|---|---|---|
| 01 `specificity` | <évaluée · non applicable : raison> | | | |
| 02 `dead-code` | | | | |
| 03 `magic-numbers` | | | | |
| 04 `a11y` | | | | |
| 05 `modern-opportunities` | | | | |
| 06 `duplication` | | | | |

## Findings

Une section par dimension évaluée, dans l'ordre 01 à 06. Une dimension évaluée sans finding le déclare, avec ses exclusions appliquées (06 : contextes différents, fallbacks).

### <NN> — <dimension>

| Sévérité | `file:line` | Problème | Suggestion de fix | Effort |
|---|---|---|---|---|
| <`error` · `warning` · `info`> | <`file:line` ; deux emplacements en 01 conflit et 06> | <constat> | <correction ; sens de fusion et gain en lignes en 06> | <`xs` · `s` · `m` · `l`> |

Exclusions : <ce qui a été écarté et pourquoi>

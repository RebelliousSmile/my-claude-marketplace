---
name: audit
description: >-
  Audit CSS quality, specificity, dead code, accessibility, modern feature opportunities, and mergeable duplicate rules after stack detection.
author: François-Xavier Guillois
version: 0.6.1
vibe_version: ">=1.0.0"
permissions:
  - bash
  - files
tags:
  - frontend
  - audit
  - css
---

Read [host portability](../../references/host-portability.md) before resolving plugin files, invoking sibling skills, or persisting project guidance.

# sc-css:audit

Audit CSS sans modification des sources — détecte, classe, priorise ; seul le rapport est écrit.

## Dimensions d'audit

| # | Dimension | Ce qu'on cherche |
|---|-----------|-----------------|
| 01 | `specificity` | `!important` selon la topologie de layer **mesurée** (porteur → `info`, jamais `error`), ID / profondeur (`warning`, sélecteurs possédés seulement), conflits de cascade — spécificité calculée en honorant `:where()` / `:is()` / `:has()` |
| 02 | `dead-code` | Sélecteurs **non-référencés dans les sources scannées** (jamais « mort » : classes composées / stockées / runtime invisibles au scan), `@keyframes` non référencées |
| 03 | `magic-numbers` | Littéraux hors `var(--)` rapprochés **par rôle** avec **tolérance de proximité** (`ΔE ≤ 2` couleurs · `±1px`/`±3 %` espacement) — `warning` si == ou dans le rayon d'un token (uniformité), `info` hors rayon (légitime) ; **jamais `error`** (proximité ≠ faute prouvée) |
| 04 | `a11y` | Contraste WCAG **quand les couleurs sont résolues et appariées** (sinon `info: non calculable`), focus et `prefers-reduced-motion` résolus contre la cascade globale |
| 05 | `modern-opportunities` | Constructions remplaçables par `has()`, `:is()`, `:where()`, container queries, nesting natif, subgrid |
| 06 | `duplication` | Même sélecteur répété dans un même contexte, blocs de déclarations identiques, propriété répétée dans une règle hors fallback — `warning` si aucune règle intermédiaire ne déclare une propriété déplacée, sinon `info` ; **jamais `error`** |

## Routing

- Audit ciblé (`sc-css:audit specificity`) → une seule dimension.
- Audit complet (`sc-css:audit`) → toutes les dimensions, un rapport fusionné.

## Format du rapport

Fichier `aidd_docs/tasks/audits/<yyyy>_<mm>_css.md` (une seule passe), template `@assets/audit-template.md`.

Chaque finding : sévérité (`error`/`warning`/`info`) · dimension · `file:line` · problème · suggestion de fix · effort (`xs`/`s`/`m`/`l`).

## Règles

- Sources intactes : aucune modification de CSS, de markup, de configuration ni de test. La seule écriture est le fichier de rapport.
- Ne pas inventer des findings pour une dimension non applicable (ex. pas de `:focus-visible` à auditer si aucune interaction JS).
- **Cet audit, qui ne touche pas aux sources, alimente `improve` / `legacy`, qui mutent.** Réserver `error` au prouvable ; porter toute indécidabilité dans la **sévérité** (`info`), jamais dans une note de bas de finding que le pipeline ignore. Un `error` faux ici devient une casse réelle en aval.
- **Distinguer « hors périmètre / hors contrat » (`info`, peut être légitime) de « contredit le contrat » (`error`).** Le premier n'est pas une violation.
- Le code mort ne se prouve pas par scan statique : émettre « non-référencé dans les sources scannées » (glob listé), jamais « mort ».
- Conditionner tout verdict à une propriété **mesurée** de la preuve (topologie de layer, surface de classes, résolution des couleurs), jamais à une propriété supposée de la plateforme.

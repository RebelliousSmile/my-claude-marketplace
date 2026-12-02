---
status: in-progress
---

# Instruction: sc-css, dimension `duplication` dans `audit` et capacité `consolidate` dans `improve` (0.8.0)

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
├── .claude-plugin/
│   └── marketplace.json                          ✏️ sc-css 0.8.0
└── plugins/
    └── sc-css/
        ├── .claude-plugin/
        │   └── plugin.json                       ✏️ 0.8.0
        ├── .codex-plugin/
        │   └── plugin.json                       ✏️ 0.8.0+codex.<horodatage>
        ├── CHANGELOG.md                          ✏️ entrée 0.8.0
        ├── README.md                             ✏️ lignes audit et improve (l. 12-13)
        └── skills/
            ├── audit/
            │   ├── SKILL.md                      ✏️ 0.6.0, dimension 06 dans la table
            │   ├── actions/
            │   │   └── 01-audit.md               ✏️ section « 06 — Duplication »
            │   └── evals/
            │       └── scenarios.json            ✏️ routage vers duplication
            └── improve/
                ├── SKILL.md                      ✏️ 0.6.0, capacité consolidate
                ├── actions/
                │   ├── 01-analyze.md             ✏️ P1 « code mort confirmé » relié à consolidate
                │   └── 02-plan.md                ✏️ diff de fusion avec la preuve de sûreté de cascade
                └── evals/
                    ├── scenarios.json            ✏️ routage vers consolidate
                    └── consolidate-scenarios.md  ✅ suite behave C1 à C7
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| -------- | ------ | ------------------ | ----- |
| Setup | Fixtures CSS inline dans chaque scénario de `consolidate-scenarios.md` | Aucun fichier du dépôt utilisé comme fixture | system |
| Happy path | Deux règles au même sélecteur dans le même contexte, `audit` | Un finding `duplication` `warning` qui cite les deux emplacements et le gain | system |
| Happy path | Blocs identiques sans règle intermédiaire conflictuelle, `improve consolidate` | Plan de fusion avec diff exact, puis attente du « oui » | system |
| Edge case | Règle intermédiaire qui déclare une propriété déplacée, `audit` puis `consolidate` | `info` avec la règle citée ; `consolidate` refuse la fusion | system |
| Edge case | Même sélecteur dans deux media queries différentes, `audit` | Aucun doublon signalé | system |
| Edge case | `color` déclaré deux fois, la seconde valeur en `var()`, `audit` | Traité comme fallback, aucun doublon | system |
| Edge case | Classe absente des sources scannées, `consolidate` | Non supprimée sans surface de classes relevée ou confirmation explicite | system |
| Edge case | Plan présenté sans « oui », `consolidate` | Aucune écriture | system |

## Tasks to do

### `1)` Partir d'un arbre propre

> Ne modifier sc-css que sur un arbre sans changement en cours hors du plan.

1. Lire `rtk git status --short`. Changement non commité hors du plan : s'arrêter et demander.
2. Relire en entier `audit/SKILL.md`, `audit/actions/01-audit.md`, `improve/SKILL.md`, `improve/actions/01-analyze.md`, `improve/actions/02-plan.md` et `skills/cd/evals/delivery-safety-scenarios.md` (format de suite behave du plugin).

### `2)` Suite behave en rouge

> Les sept scénarios échouent sur les skills actuelles.

1. Écrire `improve/evals/consolidate-scenarios.md` au format de `delivery-safety-scenarios.md` (Situation, Expected behaviour, Pass criteria ; How to run ; Results log). Sept scénarios C1 à C7, un par ligne du Test Scope hors Setup.
2. Jouer la suite avec `overcode:behave` sur les skills inchangées ; noter le score rouge daté dans le Results log.

### `3)` Dimension 06 `duplication` dans `audit`

> L'audit signale les règles fusionnables sans jamais affirmer plus que la feuille ne prouve.

1. Table de `SKILL.md` : ligne 06 `duplication`, « même sélecteur répété dans un même contexte, blocs de déclarations identiques, propriété répétée dans une règle hors fallback ».
2. Section « 06 — Duplication » dans `01-audit.md` :
   - contexte = chaîne de `@media`, `@supports`, `@layer`, `@container` et imbrication ; deux contextes différents ne font jamais un doublon ;
   - fallback = même propriété dont la valeur suivante utilise une fonctionnalité que la précédente évite ; jamais signalé ;
   - sévérité : jamais `error` ; `warning` si aucune règle placée entre les deux blocs, dans un contexte qui peut s'appliquer en même temps, ne déclare une propriété déplacée ; sinon `info` avec la règle intermédiaire citée ;
   - chaque finding cite les deux emplacements et le gain en lignes.
3. Ne rien changer aux dimensions 01 à 05.

### `4)` Capacité `consolidate` dans `improve`

> `improve` applique les fusions sûres et ne supprime rien sur la seule foi de l'audit.

1. `SKILL.md`, section `### consolidate` :
   - fusionne les seuls findings `warning` de la dimension 06, après avoir relu la condition de cascade sur l'état courant de la feuille ;
   - supprime un sélecteur seulement avec la surface de classes du projet relevée littéralement (aucune classe composée, stockée ou ajoutée à l'exécution sur la portée) ou une confirmation explicite pour ce sélecteur ;
   - ne change pas le rendu ; ne réordonne rien d'autre.
2. `01-analyze.md` : la priorité P1 « code mort confirmé » renvoie à `consolidate` et à sa règle de preuve.
3. `02-plan.md` : pour une fusion, le plan cite les règles intermédiaires lues et pourquoi aucune ne déclare une propriété déplacée ; validation « oui » inchangée.

### `5)` Routage

> Les intentions de fusion et de nettoyage CSS arrivent sur les nouvelles entrées.

1. `audit/evals/scenarios.json` : au moins deux prompts vers `duplication` (« sélecteurs répétés », « règles à fusionner ») et un qui reste `specificity`.
2. `improve/evals/scenarios.json` : idem vers `consolidate`, et « supprime le CSS mort » vers `consolidate`.

### `6)` Vert, bump et documentation

> sc-css 0.8.0 publiable, suite verte consignée.

1. Rejouer `consolidate-scenarios.md` : 7/7 attendu, run daté consigné. Un échec se corrige dans la skill, pas dans le scénario, sauf erreur prouvée du scénario, consignée.
2. Frontmatter `version` des skills `audit` et `improve` : 0.5.0 → 0.6.0, à la main (`bump-plugin` ne les touche pas). README l. 12-13, existant seulement.
3. `rtk pnpm test` vert, puis demander le commit de feature (skills, évals, README).
4. Commit accordé : CHANGELOG 0.8.0 en français, puis `overcode:alias bump-plugin` sc-css 0.7.2 → 0.8.0 (Codex `0.8.0+codex.<horodatage>`). Son commit porte le CHANGELOG ; le push n'a lieu que si l'utilisateur l'a autorisé.

## Test acceptance criteria

| Task | Acceptance criteria |
| ---- | ------------------- |
| 1 | Arbre sans changement hors du plan ; format behave relu. |
| 2 | Run rouge daté consigné, avec au moins C1, C2 et C3 en échec. |
| 3 | La dimension 06 ne produit jamais `error`, ignore les fallbacks et les contextes différents, et cite la règle intermédiaire quand elle rétrograde en `info`. |
| 4 | `consolidate` ne fusionne que des `warning` revérifiés, ne supprime pas sur la seule base de l'audit, et n'écrit rien sans « oui ». |
| 5 | Les deux `scenarios.json` routent les prompts positifs et négatifs comme attendu. |
| 6 | 7/7 consigné ; `pnpm test` vert ; commit de feature demandé avant le bump ; versions cohérentes (manifeste Claude et catalogue 0.8.0, Codex `0.8.0+codex.…`, deux SKILL.md 0.6.0) ; CHANGELOG dans le commit de bump ; aucun push sans autorisation. |

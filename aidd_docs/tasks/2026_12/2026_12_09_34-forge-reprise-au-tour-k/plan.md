---
objective: "`overcode:alias forge #N`, lancé dans une session neuve sur un plan déjà en cours de correction, reprend au tour où le run précédent s'est arrêté, depuis ce qui est sur disque, avec le même plafond, le même test de non-convergence et le même rapport."
status: implemented
---

# Plan: forge reprend au tour k depuis le disque

Source: issue #34 (https://github.com/RebelliousSmile/my-claude-marketplace/issues/34) « forge : reprendre au tour k depuis le disque, dans une session neuve »

## Phases

| #   | Phase        | File                         | Depends on |
| --- | ------------ | ---------------------------- | ---------- |
| 1   | Registre `forge.md` et contrat de reprise | [`phase-1.md`](./phase-1.md) | none |
| 2   | Scénarios de reprise | [`phase-2.md`](./phase-2.md) | 1 |
| 3   | Documentation, garde et version 6.10.0 | [`phase-3.md`](./phase-3.md) | 1 |
| 4   | Correction du tour 1 de `forge` | [`phase-4.md`](./phase-4.md) | 3 |

## External sources

| URL   | What it settled   |
| ----- | ----------------- |
| none | none |

## Impact

| Category                                           | Verdict and evidence | Handled in         |
| -------------------------------------------------- | -------------------- | ------------------ |
| runtime | L'état d'un tour (numéro, compte des corrections, constats portés) n'existe pas sur disque : `plan.md` ne porte que le tableau des phases, `review.md` et `challenge.md` ne portent que leurs tours (`challenge.md` mêle ceux de `ground` et de `forge` : `01-ground.md:45` et `10-forge.md:47` nomment le même `challenge.md` du dossier du plan), `run.md` est écrit par `02-implement`. Un registre propre à `forge` est nécessaire. Vérifié par lecture de `10-forge.md`, `01-ground.md` et du gabarit de `plan.md`. | 1 |
| regression | Un run d'une traite doit rester identique : le registre ne change ni le routage, ni les arrêts, ni le plafond. Les scénarios S1 à S30 restent la base de non-régression. | 2 |
| regression | Un plan revu par un `forge` antérieur sans registre porte un `review.md` et pas de `forge.md` : la reprise s'arrête avec son motif au lieu de repartir à zéro. Vérifié : le plan de référence #27 n'a pas de `review.md` (journal de `forge-loop-scenarios.md`), donc il reste un départ à zéro valide. Non vérifié, accepté : des phases de correction ajoutées à la main, sans registre ni `review.md`, sont indiscernables de celles de `ground` ; le plan repart au tour 1. | 1, 2 |
| architecture | `02-endtask` étape 3 liste les fichiers du dossier de plan qui doivent être suivis par Git ; `forge.md` doit y figurer pour survivre à la clôture. | 3 |
| documentation | `docs/aliases.md` (section `forge`) et `CHANGELOG.md` ; les deux README ne listent `forge` que par son nom (`plugins/overcode/README.md:56`) et ne changent pas. | 3 |

## Rules

| Rule   | Why it applies |
| ------ | -------------- |
| SemVer : bump mineur pour un ajout rétro-compatible, deux manifestes plus `marketplace.json`, CHANGELOG, `pnpm test` (CONTRIBUTING) | Le contrat de `forge` gagne un comportement de reprise sans casser l'existant : 6.9.2 → 6.10.0. |
| Rédaction des skills : exhaustif, agnostique, le moins de mots possible | Le contrat de `10-forge.md` et le modèle du registre suivent ce style. |
| Travailler dans la source `plugins/`, jamais dans le cache | Toutes les modifications visent `plugins/overcode/`. |

## Decisions

| Decision   | Why |
| ---------- | --- |
| L'état de reprise vit dans `forge.md`, dans le dossier du plan, écrit par `forge` et par lui seul | `challenge.md` mêle les tours de `ground` et de `forge`, `review.md` n'a ni compte ni constats routés, `plan.md` est contraint à l'écriture d'un seul appel `01-plan` : aucun fichier existant ne peut porter le compte des corrections et les constats pour le test de non-convergence. |
| Un `review.md` sans `forge.md` arrête la reprise avec son motif | Le registre est écrit avant toute revue : cette combinaison est la trace d'un `forge` antérieur sans registre, et repartir du tour 1 remettrait le compte des corrections à zéro et violerait le plafond total. |
| La ligne d'un tour est écrite à son ouverture (état `open`), avant toute implémentation ou revue | Une interruption en milieu de tour laisse toujours une ligne : la reprise sait le numéro du tour, le compte des corrections et `phases avant`, et refait les étapes 2 à 5 du tour (les `## Round` en double dans `review.md` et `challenge.md` ne comptent que par le dernier). |
| La reprise d'un tour `routed` retire ce que l'appel interrompu a écrit au-delà de `phases avant`, puis refait l'appel avec les constats du registre | Un nombre de lignes ne détecte pas une écriture partielle ; les fichiers et lignes au-delà de `phases avant` ne peuvent venir que de cet appel, et aucune n'est encore implémentée. |
| Le registre porte `Format: 1` ; un autre format arrête la reprise avant écriture | Une version de `forge` plus ancienne ou plus récente ne doit pas interpréter un registre qu'elle ne connaît pas. |
| Les reçus de délégation sont gardés dans le registre | Le rapport d'une reprise doit avoir les mêmes champs, y compris `Receipts`, qu'un run d'une traite ; sans eux, ceux des sessions précédentes seraient perdus. |

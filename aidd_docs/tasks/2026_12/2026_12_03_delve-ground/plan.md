---
objective: "Deux alias en chaîne : `delve` transforme un sujet mûr (conversation ou issue existante) en issue au format contrat, sans TBD ni zone d'ombre ouverte ; `ground` part de cette issue, planifie et challenge le plan contre l'issue et contre le code courant, avec un arrêt qui converge."
status: in-progress
---

# Plan: alias `delve` et `ground`, ex-`rechallenge`

Source: conversation du 2026-12-03 et brief [`brainstorm.md`](./brainstorm.md) ; lecture de `alias/SKILL.md` 4.10.0, `01-rechallenge.md`, `docs/aliases.md`, `references/aidd-delegation.md`, `tools/eval/aidd-delegation.mjs` ; AIDD 5.15.0 : `aidd-pm` 2.8.0 (`01-ticket-info`, `04-spec`, `09-defect`), `aidd-refine` 3.4.0 (`02-challenge` avec `techniques.md` et `decision.md`, `03-shadow-areas`), `aidd-vcs` (`04-issue-create`), `aidd-orchestrator` (`01-sdlc`, `01-frame.md`, `03-check.md`) ; journal du plan #11 (`2026_07_31-11-declenchement-pivots-quittance-master.md:308-336`).

## Phases

| #   | Phase | File | Depends on |
| --- | ----- | ---- | ---------- |
| 1   | Contrat de délégation : `aidd-pm` entre dans la table, la garde et la fixture | [`phase-1.md`](./phase-1.md) | none |
| 2   | Alias `delve` : du sujet mûr à l'issue contrat | [`phase-2.md`](./phase-2.md) | 1 |
| 3   | Alias `ground` : de l'issue au plan validé contre l'issue et le code | [`phase-3.md`](./phase-3.md) | 1, 2 |
| 4   | Documentation et version overcode 6.4.0 | [`phase-4.md`](./phase-4.md) | 2, 3 |
| 5   | Essai réel sur 2 ou 3 issues | [`phase-5.md`](./phase-5.md) | 4 |

## External sources

| URL | What it settled |
| --- | --------------- |
| none | none |

## Impact

| Category | Verdict and evidence | Handled in |
| -------- | -------------------- | ---------- |
| runtime | `delve` écrit sur GitHub, uniquement après accord explicite, et supprime ses deux brouillons nommés dans cet accord. `ground` change d'arrêt et d'entrée préférée. | 2, 3 |
| regression | `ground` sans `#N` continue de fonctionner sur la tâche du contexte. Les autres alias ne sont pas touchés : `coverage.mjs` et `consistency.mjs` doivent passer sur toute la skill. | 3, 4 |
| architecture | Nouveau paquet délégué, `aidd-pm`, dans le contrat et la garde. | 1 |
| documentation | `aliases.md`, README, manifestes, catalogue, CHANGELOG. | 4 |

## Rules

| Rule | Why it applies |
| ---- | -------------- |
| Estimation dérivée de l'unité coûteuse (mémoire). | Unités : fichiers à écrire et tours réels de l'essai. Phase 1 : 3 fichiers, 20 à 30 min. Phase 2 : 4 fichiers, 45 min à 1 h. Phase 3 : 3 fichiers, 30 à 45 min. Phase 4 : 6 fichiers, 20 à 30 min. Phase 5 : 2 ou 3 couples `delve` + `ground` ; `delve` 2 à 3 tours (selon le temps de réponse de l'utilisateur), `ground` ≤ 5 tours de 10 à 20 min ; petite issue 30 à 45 min, moyenne 45 min à 1 h 15, grosse 1 h 30 à 2 h 30, soit 2 h 45 à 4 h 30, étalables sur plusieurs sessions. Total : 4 h 40 à 7 h 15. Si l'essai de `ground` dépasse 5 tours sans deal-breaker remonté, s'arrêter et rapporter. |
| Travailler dans `plugins/`, jamais dans le cache ; un bump ne met pas à jour le cache installé. | La phase 5 mesure l'ancien contenu tant qu'overcode n'est pas réinstallé. |
| La délégation collecte une preuve sans transférer le verdict ; reçu obligatoire ; échec explicite si une capacité manque (`aidd_docs/memory/aidd-delegation.md`). | Sans `aidd-pm`, `delve` et `ground #N` s'arrêtent en nommant le paquet. `ground` sans numéro reste disponible. |
| Pas de commit ni de push sans demande. | Chaque phase se termine par une demande de commit. |

## Decisions

| Decision | Why |
| -------- | --- |
| L'issue est l'autorité ; `spec.md` est un brouillon supprimé après écriture. | Une seule autorité par artefact (`aidd-orchestrator/skills/02-backlog/references/supports.md:15`). `verify-prod` lit `gh issue view`, donc Done-when y est directement exploitable. On perd `spec-lock.cjs`, mais le risque est faible : l'IA réécrit des plans, pas des issues GitHub, sauf par `gh issue edit` sous accord. |
| `gh` en direct, pas `aidd-vcs:04-issue-create`. | Son gabarit porte « Proposed Solution » en étapes, ce qui met le plan dans l'issue ; il charge `../assets/issue-template.md` en chemin fixe, sans surcharge par projet. On reprend ses deux bons comportements : la recherche de doublons et l'accord explicite. |
| Pour un bug, déléguer à `aidd-pm:09-defect` au lieu de suivre spec puis shadow. | Le format Expected/Actual/Reproduction est le contrat d'un défaut, et `09-defect` écrit lui-même sous accord. `03-shadow-areas` n'annonce que « idea, story, PRD or spec ». |
| `ground` challenge le plan contre l'issue, plus le code courant. | Aujourd'hui le plan sert à la fois d'œuvre et de référence : ce qu'il doit faire bouge à chaque correction. Sur le plan #11 : 44 itérations, jamais 0/0 ; le critère « 0 deal-breaker » seul aurait arrêté à l'itération 19 ; l'itération 39 corrigeait une erreur introduite par la boucle à l'itération 35. |
| Conformité au code par lecture outillée, pas par jugement du modèle. | `02-challenge/references/decision.md` ligne 2 : un deal-breaker doit être « shown by a command and its output, or by its own lines ». Un plan ne s'exécute pas : la preuve est une lecture (`grep`, `Read`, tests existants) gardée avec sa sortie. Sans preuve, un constat sur le code ne peut pas relancer la boucle. |
| Arrêt sur « aucun deal-breaker », suggestions appliquées sans relancer de tour, plafond de 5 tours. | Ce sont les garde-fous de `03-check.md`, plus un plafond local motivé par le journal du plan #11. |
| `rechallenge` devient `ground` et `scrutinize` devient `delve` ; `rechallenge` reste un déclencheur qui route vers `ground` pendant la 6.x, retiré en 7.0.0 ; bump mineur 6.4.0. | Le nom dit ce que fait l'alias : ancrer le plan dans l'issue et dans le code courant, et non plus la mécanique (challenger en boucle). `planify`, néologisme, et `scheme`, connoté « manigance » et proche de `schema`, ont été écartés. Garder l'ancien nom comme déclencheur évite de casser l'usage pendant la transition, ce qui justifie un mineur. Le CHANGELOG nomme la fin du critère 0/0 et le retrait annoncé. |
| Le brainstorm a lieu au début de `delve`, seulement si l'intention est floue ; son brief n'est pas conservé. | Entre les deux alias ou dans `ground`, il rouvrirait l'intention que l'issue a fixée ; conservé, il ferait une seconde autorité à côté de l'issue. |
| Critère fixé d'avance : hypothèse réfutée si `ground` atteint 5 tours sur une issue propre, tenue s'il s'arrête en 1 à 3 tours avec au moins un deal-breaker réel prouvé. | Sans critère écrit avant l'essai, le résultat serait interprété après coup. |

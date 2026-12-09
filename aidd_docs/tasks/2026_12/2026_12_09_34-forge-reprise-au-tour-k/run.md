# Run: forge reprend au tour k depuis le disque

## Run 1

- Head: `a8f43ff`
- Left: rien ne reste à faire dans le plan ; rien n'est committé (consigne de l'utilisateur : pas de commit sans demande) ; les scénarios S1 à S44 sont jugés en lecture seule, le comportement réel de `01-plan` sous contrainte n'est pas exécuté.

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | `assets/forge-ledger.md` relu : `Format`, les 9 colonnes de `Rounds`, `Receipts`, `Stop`, les 4 états | modèle complet, aucun terme non défini |
| 1.2 | table de reprise de l'étape 1 de `10-forge.md`, jugée sur S31-S43 | arrêts avant écriture nommés avec leur motif, reprise `open` / `routed` / `corrected` / `closed` |
| 1.3 | étapes 1, 5, 6, 7 et section Report de `10-forge.md`, jugées sur S31-S44 | ligne `open` avant toute implémentation, plafond et non-convergence lus au registre, rapport aux mêmes champs |
| 2.1 | `forge-loop-scenarios.md` : S31 à S44 ajoutés, les 6 Done-when et les 4 états cités | chaque Done-when couvert |
| 2.2 | passe agent-as-`forge` (lecteur indépendant), journal de runs 9 | 41/43 au premier passage (S1-S43), 44/44 après correction du contrat (S1-S44) |
| 3.1 | `docs/aliases.md` et `02-endtask.md` étape 3 relus | reprise décrite sans version ni historique ; `forge.md` nommé |
| 3.2 | `node tools/eval/aidd-delegation.mjs` avec `forge.md` retiré du contrat | `missing route token forge.md` |
| 3.3 | `rtk pnpm test` ; `JSON.parse` des trois manifestes | sortie 0 ; 6.10.0 aux trois endroits, Codex `6.10.0+codex.20261209163517` |

## Run 2

- Head: `a8f43ff`
- Left: rien ne reste à faire dans la phase 4 ; rien n'est committé (consigne de l'utilisateur) ; les scénarios S1 à S49 sont jugés en lecture seule, les deux corrections de la passe (étape 7 sur les arrêts d'étape 1, `routed` posé avant le plafond) rejugées par lecture sans nouveau passage ; le comportement réel de `01-plan` sous contrainte n'est pas exécuté.

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | `assets/forge-ledger.md` relu après la phase 4 : états `routed` et `closed`, colonnes `Notes` et `Stop` | aligné sur `10-forge.md` (juge indépendant, run 10) |
| 1.2 | table de reprise de l'étape 1 rejugée sur S31-S43 et S45-S49 | PASS ; arrêts avant écriture inchangés, reprise `routed` sur consentement |
| 1.3 | étapes 1, 5, 6, 7 et section Report rejugées sur S31-S44 | PASS ; aucune régression |
| 2.1 | `forge-loop-scenarios.md` : S31-S44 relus avec S45-S49 | PASS ; chaque Done-when toujours couvert |
| 2.2 | journal de runs 9 et 10 relu | tally du run 9 corrigé ; run 10 : 47/49 puis 49/49 |
| 3.1 | `docs/aliases.md` et `02-endtask.md` relus : aucune phrase contredite par la phase 4 | inchangés |
| 3.2 | `node tools/eval/aidd-delegation.mjs` avec `forge.md` retiré du contrat | `missing route token forge.md` (vérifié en phase 3, le jeton reste dans la liste) |
| 3.3 | `rtk pnpm test` ; `JSON.parse` des trois manifestes après la phase 4 | sortie 0 ; manifestes valides |
| 4.1 | S45 jugé par un lecteur indépendant | PASS : ligne du tour suivant `open` à la fin de l'étape 6 |
| 4.2 | S46 et la variante `plan check` de S38 | PASS : ✗ montré et accepté avant tout retrait, ligne laissée `routed`, aucun `02-implement` |
| 4.3 | S49 | PASS : retrait listé, consentement attendu, refus = `state refused` avec les chemins |
| 4.4 | S47 et S40 | PASS : `Open To decide` de tous les tours, pas de `endtask` tant qu'une question reste ouverte |
| 4.5 | S48 et S36 | PASS : motif `registry missing: review.md present without forge.md`, les deux issues nommées |
| 4.6 | journal run 10 ; tally du run 9 relu ; `run.md` ligne 2.2 | 47/49 au premier passage, 49/49 après correction ; run 9 : 41/43 puis 44/44 |
| 4.7 | `grep pending` dans `10-forge.md` ; `validate-implement.cjs` sur le plan | contrainte et écritures permises disent `in-progress` ; sortie 0 |
| 4.8 | `node tools/eval/aidd-delegation.mjs` avec `registry missing` remplacé par `registry absent`, puis restauré ; `rtk pnpm test` | `missing route token registry missing` (sortie 1), puis sortie 0 ; `pnpm test` sortie 0 |

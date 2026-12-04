# Reprise : #27, état au 2026-12-04

Plan `implemented` : voir `run.md`.

Reste : rien d'autre que la clôture par l'alias `endtask` (commit, version, fusion, release, issue).

## Corrections hors plan (après le run 1)

- Objet : défauts relevés au run 1 et dans la suite, hors tâches du plan ; le plan n'est pas réécrit
- Écart au plan : le motif FSE du manifeste est `theme.json/patterns in scope: …` au lieu de `block theme in scope: …` (phase 2, tâche 3.2) ; WordPress ne tient pour thème de bloc qu'un thème portant `templates/index.html` ou `block-templates/index.html`
- Reste : frictions non corrigées au run 4 du Results log

| Correction | Validation | Result |
| ---------- | ---------- | ------ |
| phrase doublée du Step 4 ; version retirée du gabarit des critères | relecture | fait |
| abandon du scan citant `wp-content/` ; `sniff/SKILL.md` | S2 | PASS |
| gabarit et exemples de sortie du scan alignés sur les Steps | S12 | PASS |
| `--scope` sans `wp-content/` : arrêt ; README | S15 (ajouté, fixture `sage/`) | PASS |
| libellé FSE ; en-tête de `fse-patterns.md` | S4, S9, S13 | PASS |
| `vendor/` exclu à la délégation ; cible unique sans ambiguïté sur la barre finale ; exemple de glob | S1, S5, S7 (exemple de glob non rejoué) | PASS |
| contrôles | `pnpm test` ; `git diff --check` | sorties 0 |

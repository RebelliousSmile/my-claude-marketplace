# Run: sc-php:audit — linter FSE en lecture seule

## Run 1

- Head: `f2fc078`
- Left: aucun commit (modifications des phases 1 à 3 et ce fichier non committés) ; CHANGELOG et version à la release ; S1 à S3 et S6 jugés avant la précision de deux libellés de `01-audit.md`, S4 à S6 rejugés après

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | un fichier de fixture par cas des Done-when de #29 | `fse-lint` (22 patterns retenus, 1 tiers) et `fse-lint-hors-perimetre` écrits |
| 1.2 | `node tools/eval/sc-php-fse-lint.mjs` sur le code initial | sortie 1 : module absent |
| 1.3 | suite sur le code initial, run 1 de `plugins/sc-php/skills/audit/evals/fse-lint-scenarios.md` | 1/6 : S3 PASS, les autres FAIL faute de linter |
| 2.1 | deux runs du script en ligne de commande | stdout identique octet pour octet ; arguments invalides : code 2, rien sur stdout |
| 2.2 | `node tools/eval/sc-php-fse-lint.mjs` | parties produites par PHP dans `unverified`, sans constat ; `non-ferme-else` signalé `delimiter` |
| 2.3 | même test | 12 constats et 5 parties non vérifiées, égaux à la liste attendue |
| 2.4 | `pnpm test` ; retrait de chacun des 10 contrôles sur une copie | sortie 0 ; chaque retrait fait sortir le test en 1 |
| 3.1 | S2 à S6 (run 2) ; relecture du message d'arrêt | PASS ; `FSE lint: not run — scope empty` présent |
| 3.2 | S1 ; deux audits réels sur une copie sous git ; `validate-audit.cjs` | S1 PASS ; seul le rapport écrit à chaque passage ; 12 lignes identiques dans les deux et égales aux `row` ; sorties 0 |
| 3.3 | relecture de `SKILL.md`, du pivot et du README | même contrôle décrit |
| 3.4 | run 2 consigné ; `pnpm test` ; copies du scratchpad supprimées | 6/6 PASS ; sortie 0, comme avant modification |

# Run: sc-php:audit — reprise d'un audit code-quality précédent

## Run 1

- Head: `c7d374a`
- Left: rien d'indéfini dans le plan. Écarts de fond relevés à la preuve réelle (renvoi du second passage vers un fichier écrasé ; ligne « corrigé » du premier passage perdue au second), consignés au run 3 de `reprise-scenarios.md`, à router à la revue. `pnpm test` sort en 1 comme avant la phase 1 (version d'overcode non alignée par le changement `delve` non commité, hors plan). Hors branche, non commités : cinq fichiers de `plugins/overcode/`. Release non faite (CHANGELOG, version de sc-php, manifeste Codex, `marketplace.json`).

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | Fixtures A à E ; `node tools/eval/sc-php-fse-behave.mjs` | fixtures lues par la suite ; garde au vert |
| 1.2 | Suite `reprise-scenarios.md` avant le correctif | 1/8 PASS (run 1) |
| 2.1 | Suite `reprise-scenarios.md` S1, S3 à S5 | PASS (run 2) |
| 2.2 | Suite `reprise-scenarios.md` S6, S7 | PASS (run 2) |
| 2.3 | Suite `reprise-scenarios.md` S1, S2, S8 | PASS (run 2) |
| 2.4 | `node tools/eval/sc-php-fse-behave.mjs` | garde au vert avec les cinq chaînes de la reprise |
| 3.1 | `plugins/sc-php/README.md` relu | ligne `audit` et section « Reprise d'un audit précédent », sans version ni historique |
| 3.2 | `pnpm test` ; `node tools/eval/sc-php-fse-behave.mjs` ; `node tools/eval/sc-php-fse-lint.mjs` ; rejeu `wp-scope` et `fse-lint` | `pnpm test` sort en 1, comme la ligne de base ; deux évals au vert ; wp-scope 14/15 (S14 rouge attendu), fse-lint 6/6 |
| 3.3 | `aidd-dev:04-audit` chargé et déroulé sur l'état A sous git ; `validate-audit.cjs` | renvoi, ligne corrigée et décompte observés, sortie 0 ; second passage confirmé et refus observés ; deux écarts consignés |

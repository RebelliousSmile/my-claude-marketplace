# Run: fse-patterns — trois formes de contenu figé

## Run 1

- Head: `8fe26c6`
- Left: aucun commit (modifications des phases 1 et 2 et ce fichier non committés) ; CHANGELOG et version à la release ; verdicts de suite tirés d'un jugement des instructions, aucun audit réel lancé ; la promesse portée par une documentation de pattern est couverte par la règle mais pas testée

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | Setup : `fse-lint.mjs --project <copie> themes/demo-fse` | 11 patterns, un seul constat : `html-text` de `html-literal-text.php:11` ; PHP en `unverified` ; le juge du run 1 retient `wordpress/fse-patterns.md` |
| 1.2 | run 1 de `plugins/sc-php/skills/audit/evals/fse-frozen-content-scenarios.md` | 6/13 PASS, S4, S6, S7, S13 FAIL, S8, S9, S11 N/A |
| 2.1 | run 2 : S1 à S3, S10 | PASS |
| 2.2 | run 2 : S4 à S6, S11 | PASS ; contradiction en S4 et S6, pas en S5 |
| 2.3 | run 2 : S7 à S9 | PASS |
| 2.4 | run 2, origine des constats ; relecture du README | constats de S1 à S7 attribués à la revue ; README corrigé |
| 2.5 | `pnpm test` ; mutation de « judged on its rendered form » puis restauration, `node tools/eval/sc-php-fse-behave.mjs` ; run 2 | sortie 0 ; mutation : sortie 1 qui nomme l'invariant, 0 après restauration ; 12/13, S13 seul FAIL |

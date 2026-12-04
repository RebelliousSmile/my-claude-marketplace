# Run: sc-php:audit — périmètre et détection WordPress

## Run 1

- Head: `a998e0b`
- Left: modifications des phases 1 (suite, statuts), 2 et 3 et ce fichier non committés (aucun commit sans demande) ; CHANGELOG et version à la release ; S1, S2, S9, S13 et S14 non rejoués après les deux dernières retouches de `01-audit.md`

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | catalogue ; `pnpm test` avant modification ; `php -l` sur les fixtures | `aidd-dev:04-audit` / `code-quality` présent ; sortie 0 ; 16 fichiers PHP sans erreur |
| 1.2 | suite sur le code initial, run 1 de `plugins/sc-php/skills/audit/evals/wp-scope-scenarios.md` | 3/14 : S2, S9, S12 PASS, les autres FAIL chacun pour son motif |
| 2.1 | lecture de `01-scan.md` `## Input` et de `sniff/SKILL.md` | appelant et liste facultatifs décrits aux deux endroits |
| 2.2 | déroulé à sec sur les copies ; S5, S7, S8 | 7 retenus et 3 exclus sans git ; `local-only` non suivi, `acme-sub` retenu ; la liste décide seule |
| 2.3 | S3, S4, S9, S13 | pivot FSE selon les seuls thèmes retenus et leur parent |
| 2.4 | S11, S12 | appelant `audit` sans invitation ; `sniff` seul renvoie à `02-install-pivots` |
| 3.1 | `grep` sur `01-audit.md` ; S1, S2 | liste d'abort supprimée ; S1 PASS ; S2 refusé sans délégation |
| 3.2 | S3 à S11, S13 ; `--scope` sur un élément absent | PASS (runs 2 et 3) ; l'absent est nommé, arrêt motivé s'il ne reste rien ; aucun exclu cité |
| 3.3 | relecture du README contre `01-scan.md` Step 2b | ligne `audit` et section `## WordPress` cohérentes |
| 3.4 | runs consignés ; `pnpm test` ; `git diff --check` | S1 à S13 PASS, S14 FAIL attendu ; sorties 0 |

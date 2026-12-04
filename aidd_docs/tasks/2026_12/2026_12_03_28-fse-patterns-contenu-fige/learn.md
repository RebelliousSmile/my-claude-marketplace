## 2026-12-04 - aidd_docs/tasks/2026_12/2026_12_03_28-fse-patterns-contenu-fige

| Lesson | Destination | Decision |
| --- | --- | --- |
| `01-audit.md` interdit aux lentilles de refaire les contrôles de `fse-lint.mjs` hors des parties `unverified`, qui ne donnent qu'une ligne par segment PHP. Toute règle sur une forme produite par PHP s'écrit dans le pivot `fse-patterns.md`, dont « Deterministic counterpart » la rend à la revue. | aidd_docs/memory/sc-php-stack.md | modified |
| Même piège pour un refus « aucun constat », sans motif à exiger : la suite ne le compte PASS que si les positifs du même motif sont PASS dans le même run, sinon N/A (#28). | aidd_docs/memory/behave-eval-method.md | modified |

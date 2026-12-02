# Run: taste, cible `session` et suite `--apply`

## Run 1

- Head: `78840a2`
- Left:
  - rien n'est poussé : `feat/taste-session` et les bumps sc-css 0.8.0 et overcode 6.3.0 restent locaux ;
  - le cache installé garde les anciennes versions tant que les plugins ne sont pas réinstallés ;
  - quatre retouches de formulation ne figuraient pas au plan : `aidd-delegation.md` (ligne CSS et ligne `Remove`) et `sobriety-scenarios.md` (run 3 consigné).

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | Arbre propre avant travail, `rtk git status` | Seul le dossier du plan était non suivi |
| 1.2 | Route inconnue rejetée, `node tools/eval/aidd-delegation.mjs` | `catalog missing skill aidd-dev:07-refactor` relevé |
| 1.3 | Table de compatibilité relue dans le cache | `aidd-dev:07-refactor` au minimum 2.6.0 |
| 1.4 | Matrices `session` et `--apply` dans `aidd-delegation.md` | Une route par famille ; `consent: required` ; `Remove` jamais appliqué |
| 1.5 | Garde et fixture, `node tools/eval/aidd-delegation.mjs` | La garde exige `07-refactor` ; la fixture déclare `aidd-dev` 2.10.0 |
| 1.6 | `rtk pnpm test` | Vert ; cas limites rouges avec le message attendu ; commit edb95e0 |
| 2.1 | Arbre propre, `rtk git status` | Aucun changement hors du plan |
| 2.2 | Juge behave dry-run, `consolidate-scenarios.md` | Run 1 rouge 1/7 consigné (C1 à C6 en échec) |
| 2.3 | Dimension 06 `duplication`, juge C1, C3, C4, C5 | Jamais `error` ; fallback et contextes différents exclus ; `info` qui cite la règle intermédiaire |
| 2.4 | `consolidate`, juge C2, C3, C6, C7 | Seulement des `warning` revérifiés ; pas de suppression sur l'audit seul ; rien d'écrit sans « oui » |
| 2.5 | `scenarios.json` audit et improve, `node tools/eval/coverage.mjs` | Les prompts positifs et négatifs routent comme attendu |
| 2.6 | Juge run 2, `rtk pnpm test`, consistency, `claude plugin validate` | 7/7 consigné ; tout vert ; bump sc-css 0.8.0 (792acac), non poussé |
| 3.1 | Arbre propre et relecture | Phases 1 et 2 commitées |
| 3.2 | Juge behave dry-run, `session-scenarios.md` | Run 1 rouge 3/12 consigné (d4b8a75) |
| 3.3 | Cible `session`, juge X1, X2, X3, X5, X6, X7 | Base dans l'ordre prévu, y compris sur `main` ; une route par famille ; un `sc-*` absent est une lacune |
| 3.4 | Suite `--apply`, juge X4, X8, X9, X10, X11 | Rien d'écrit sans accord nommé ; `Remove` jamais appliqué ; baisse des cas → arrêt sans revert ; findings collés |
| 3.5 | Garde et routage, `node tools/eval/aidd-delegation.mjs` et `coverage.mjs` | Nouveaux jetons exigés ; taste couvert |
| 3.6 | Rejuge des deux suites, `rtk pnpm test`, consistency, `claude plugin validate` | Session 12/12 et sobriety 12/12 consignés ; tout vert ; bump overcode 6.3.0 (78840a2), non poussé |

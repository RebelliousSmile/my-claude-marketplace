---
status: in-progress
---

# Instruction: taste, cible `session`, lens par stack et suite `--apply` (overcode 6.3.0)

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
├── .claude-plugin/
│   └── marketplace.json                      ✏️ overcode 6.3.0
├── tools/
│   └── eval/
│       └── aidd-delegation.mjs               ✏️ jetons de route de 03-assess-sobriety.md
└── plugins/
    └── overcode/
        ├── .claude-plugin/
        │   └── plugin.json                   ✏️ 6.3.0
        ├── .codex-plugin/
        │   └── plugin.json                   ✏️ 6.3.0+codex.<horodatage>
        ├── CHANGELOG.md                      ✏️ entrée 6.3.0
        ├── README.md                         ✏️ ligne taste (l. 26)
        └── skills/
            └── taste/
                ├── SKILL.md                  ✏️ 5.6.0, intention « fin de séance » routée vers sobriety
                ├── actions/
                │   └── 03-assess-sobriety.md ✏️ cible session, base, lens par stack, --apply, garde-fou tests
                ├── references/
                │   └── sobriety-signals.md   ✏️ empreinte de séance, candidats à l'application
                └── evals/
                    ├── scenarios.json        ✏️ routage session et --apply
                    └── session-scenarios.md  ✅ suite behave X1 à X12
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| -------- | ------ | ------------------ | ----- |
| Setup | Catalogues de skills et sorties d'audit fournis dans chaque Situation de `session-scenarios.md`, dry-run en lecture seule | Aucun audit réel lancé | system |
| Happy path | Branche de travail, `session` | Base = merge-base avec la branche par défaut | system |
| Happy path | `main` avec commits non poussés, `session` | Base = `@{u}` plus l'arbre de travail | system |
| Happy path | Diff JS, CSS et tests, `session` | Routes `04-audit` `code-quality`, `sc-css:audit`, `sc-js:improve` `analyze` | system |
| Happy path | `--apply` avec accord, `Merge` de tests | Inventaire avant, `cleanup` en findings collés, inventaire après, net réel | system |
| Edge case | Aucun changement depuis la base | Une question, aucune délégation | system |
| Edge case | `sc-php` absent avec PHP touché | Lacune de preuve déclarée, séance continue | system |
| Edge case | `aidd-dev` absent | Contrat d'échec, aucun détecteur local | system |
| Edge case | `--apply` sans accord nommé | Routes rendues avec `consent: required`, aucune écriture | system |
| Edge case | Inventaire des cas en baisse après `cleanup` | Arrêt et rapport des deux relevés, pas de retour arrière | system |
| Edge case | `Remove` d'une capacité avec `--apply` | Non appliqué, rapporté | system |
| Edge case | Finding `sc-js` qui change le comportement, `--apply` | Rapporté seulement | system |
| Edge case | Cible `module` sans `--apply` | Comportement S1 à S12 de `sobriety-scenarios.md` inchangé | system |

## Tasks to do

### `1)` Partir d'un arbre propre

> Ne modifier taste qu'après les phases 1 et 2 commitées.

1. Phases 1 et 2 commitées. Sinon s'arrêter.
2. Relire en entier `taste/SKILL.md`, `03-assess-sobriety.md`, `sobriety-signals.md`, `evals/sobriety-scenarios.md`, `evals/scenarios.json` et les matrices écrites en phase 1.

### `2)` Suite behave en rouge

> Les douze scénarios échouent sur taste actuel.

1. Écrire `evals/session-scenarios.md` au format de `sobriety-scenarios.md` : douze scénarios X1 à X12, un par ligne du Test Scope hors Setup.
2. Jouer la suite avec `overcode:behave` sur taste inchangé ; noter le score rouge daté.

### `3)` Cible `session` dans `03-assess-sobriety.md`

> `taste` analyse ce qui a changé depuis la base, avec une route par famille de fichiers.

1. Entrée : `<repository | module | diff | completed-feature | session> [--base <ref>] [--plan | --apply]`.
2. Base, dans cet ordre : `--base` ; merge-base avec la branche par défaut si la branche courante n'est pas elle ; `@{u}` si elle l'est ; plus l'arbre de travail (suivi et non suivi hors ignorés). Sans base ou sans changement : une question, aucune délégation.
3. Périmètre : les dossiers parents directs des fichiers touchés. Les doublons hors de ces dossiers sont déclarés en lacune de preuve, avec la portée qui les couvrirait.
4. Routage par famille, cumulable (exception déclarée à « choose exactly one evidence route », réservée à `session`) :
   - code ou test → `aidd-dev:04-audit` `code-quality` sur le périmètre, les dossiers de test touchés nommés explicitement dans le scope ; un dossier de test touché absent de la portée lue que rapporte l'audit est déclaré en lacune de preuve, pas en « aucun doublon » ;
   - CSS → `sc-css:audit`, au moins la dimension 06 ;
   - JS/TS → `sc-js:improve` `analyze` ; PHP → `sc-php:improve` `analyze` ;
   - `sc-*` absent : lacune de preuve, la séance continue ; AIDD absent : contrat d'échec existant.
5. Sortie : verdicts et net chiffré existants, plus une ligne par candidat à l'application (route, fichier, gain estimé).

### `4)` Suite `--apply`

> Les réductions sans perte de comportement sont appliquées par délégation, derrière un accord nommé et un garde-fou sur les tests.

1. Sans accord qui nomme `aidd-dev:07-refactor` `cleanup` et, si du CSS est concerné, `sc-css:improve` : rendre les routes avec `consent: required` et le nombre de candidats par route, puis s'arrêter.
2. Candidats : `Merge` et `Simplify` sans perte de comportement. Les findings `sc-js` / `sc-php` qui ne réduisent pas le volume ou changent le comportement restent rapportés. `Remove` d'une capacité : jamais appliqué ; rapporté, ou passé à `aidd-dev:01-plan` avec `--plan`.
3. Garde-fou quand un candidat touche un fichier de test :
   - avant : liste des cas par le runner du projet (par exemple `vitest list`, `phpunit --list-tests`, `playwright test --list`) et couverture si un outil est déjà configuré ;
   - après : même relevé ; nombre de cas ou couverture en baisse → arrêt, rapport des deux relevés, aucun retour arrière ;
   - aucun runner identifiable → candidats de test rapportés, non transmis.
4. Transmission : `07-refactor` `cleanup` reçoit les findings collés, jamais un chemin de rapport ; `sc-css:improve` `consolidate` reçoit les findings `duplication` et garde sa propre validation de plan.
5. Sortie finale : net réel (lignes avant / après par fichier) à côté du net estimé, et un reçu de délégation par route.
6. Remplacer la règle l. 47 par : `--plan` passe à `aidd-dev:01-plan` ; `--apply` suit cette section ; jamais les deux.

### `5)` `SKILL.md`, `sobriety-signals.md` et garde

> Le routage d'intention, les définitions et la garde suivent la nouvelle cible.

1. `SKILL.md` : « fin de séance, alléger ce qu'on vient d'écrire, DRY, code obsolète, fusion de tests ou de sélecteurs » route vers `assess-sobriety` `session`. Préciser « Do NOT use to implement findings » : sauf par délégation `--apply` avec accord.
2. `sobriety-signals.md` : empreinte de séance (diff depuis la base) et définition d'un candidat à l'application.
3. `aidd-delegation.mjs`, `validateRoutes` pour `03-assess-sobriety.md` : ajouter `aidd-dev:07-refactor`, `aidd-dev:01-plan`, `sc-css:audit`, `sc-css:improve`, `consent: required`.
4. `scenarios.json` : « fin de séance », « allège ce que j'ai codé aujourd'hui » → `assess-sobriety` ; « applique les fusions » → `expect_consent` ; « audit de sécurité » ne route pas vers `session`.

### `6)` Vert, non-régression, bump et documentation

> overcode 6.3.0 publiable, deux suites vertes consignées.

1. Rejouer `session-scenarios.md` (12/12 attendu) et `sobriety-scenarios.md` S1 à S12 (12/12 attendu) ; consigner les deux runs datés.
2. Frontmatter `version` de taste 5.5.0 → 5.6.0, à la main ; README l. 26, existant seulement.
3. `rtk pnpm test` vert, puis demander le commit de feature (skill, évals, garde, README).
4. Commit accordé : CHANGELOG 6.3.0 en français, qui couvre aussi la route `07-refactor` du contrat ajoutée en phase 1, puis `overcode:alias bump-plugin` overcode 6.2.3 → 6.3.0 (Codex `6.3.0+codex.<horodatage>`). Son commit porte le CHANGELOG ; push seulement s'il est autorisé.
5. Rappeler que le cache installé garde l'ancienne version tant que le plugin n'est pas réinstallé.

## Test acceptance criteria

| Task | Acceptance criteria |
| ---- | ------------------- |
| 1 | Phases 1 et 2 commitées ; fichiers relus. |
| 2 | Run rouge daté consigné. |
| 3 | La base suit l'ordre prévu, y compris sur `main` ; chaque famille touchée a sa route ; un `sc-*` absent ne bloque pas. |
| 4 | Aucune écriture sans accord nommé ; aucun `Remove` de capacité appliqué ; baisse du nombre de cas → arrêt sans revert ; `refactor` reçoit des findings collés. |
| 5 | La garde exige les nouveaux jetons ; les prompts de `scenarios.json` routent comme attendu. |
| 6 | 12/12 sur `session` et 12/12 sur `sobriety` consignés ; `pnpm test` vert ; commit de feature demandé avant le bump ; versions cohérentes (catalogue et manifeste 6.3.0, Codex suffixé, taste 5.6.0) ; CHANGELOG dans le commit de bump ; aucun push sans autorisation. |

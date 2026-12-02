---
objective: "En fin de séance de code, `taste` repère sur ce qui a changé depuis la base les passages non DRY, le code obsolète et les fusions possibles (code, tests, CSS), rend un verdict chiffré, puis, avec accord, fait appliquer les seules réductions sans perte de comportement par `aidd-dev:07-refactor` et `sc-*:improve`."
status: in-progress
---

# Plan: taste, cible `session` et suite `--apply`

Source: conversation du 2026-12-02 ; lecture de `taste` (SKILL.md 5.5.0, `03-assess-sobriety.md`, `sobriety-signals.md`), `plugins/overcode/references/aidd-delegation.md`, `tools/eval/aidd-delegation.mjs`, `sc-css:audit` et `sc-css:improve` 0.5.0, `sc-js:improve` 0.15.4, `sc-php:improve` 0.12.0, et AIDD `aidd-dev` 2.10.0 installé (`04-audit`, `06-test`, `07-refactor`).

## Phases

| #   | Phase | File | Depends on |
| --- | ----- | ---- | ---------- |
| 1   | Contrat de délégation et garde : `aidd-dev:07-refactor` devient une route connue | [`phase-1.md`](./phase-1.md) | none |
| 2   | `sc-css` : dimension `duplication` dans `audit`, capacité `consolidate` dans `improve` (0.8.0) | [`phase-2.md`](./phase-2.md) | none |
| 3   | `taste` : cible `session`, lens par stack et suite `--apply` (overcode 6.3.0) | [`phase-3.md`](./phase-3.md) | 1, 2 |

## External sources

| URL | What it settled |
| --- | --------------- |
| none | none |

## Impact

| Category | Verdict and evidence | Handled in |
| -------- | -------------------- | ---------- |
| runtime | `taste` gagne un chemin qui écrit (`--apply`), derrière un accord nommé ; sans `--apply`, toujours lecture seule. | 3 |
| regression | La cible `module`, `diff`, `completed-feature` de `assess-sobriety` ne doit pas bouger : `sobriety-scenarios.md` S1 à S12 rejoué. Les dimensions 01 à 05 de `sc-css:audit` et les capacités existantes de `improve` restent intactes. | 2, 3 |
| architecture | Nouvelle route `aidd-dev:07-refactor` dans le contrat de délégation, la garde et la fixture (`aidd-dev` 2.5.0 → 2.10.0). | 1 |
| documentation | README et CHANGELOG de sc-css (0.8.0) et d'overcode (6.3.0). | 2, 3 |

## Rules

| Rule | Why it applies |
| ---- | -------------- |
| Annoncer une fourchette chiffrée dérivée de l'unité coûteuse avant de lancer un plan (mémoire). | Unité coûteuse : les jugements `behave` (une passe rouge, une passe verte) et la relecture des fichiers. Phase 1 : 3 fichiers, 0 jugement, 20 à 30 min. Phase 2 : 13 fichiers, 14 jugements, 1 h à 1 h 30. Phase 3 : 11 fichiers, 36 jugements (dont 12 de non-régression `sobriety`), 1 h 45 à 2 h 30. Total : 27 fichiers, 50 jugements, 3 h à 4 h 30. Si une passe `behave` dépasse 45 minutes, s'arrêter et rapporter les scénarios déjà jugés. |
| Travailler dans `plugins/`, jamais dans le cache ; un bump ne met pas à jour le cache installé (CLAUDE.md global). | Les vérifications après bump mesurent l'ancien contenu tant que le plugin n'est pas réinstallé. |
| SemVer dans les deux manifestes et le catalogue, CHANGELOG à chaque bump, README existant seulement (`CONTRIBUTING.md`, mémoire). | Phases 2 et 3 bumpent un plugin chacune. |
| Pas de commit ni de push sans demande (CLAUDE.md). | Chaque phase se termine par une demande de commit. `bump-plugin` committe le CHANGELOG avec le bump et pousse : on ne le lance qu'après le commit de feature accordé, et le push seulement s'il est autorisé. |

## Decisions

| Decision | Why |
| -------- | --- |
| Pas de skill `diet` : `session` est une nouvelle **cible** de `assess-sobriety`, pas une nouvelle action. | Les verdicts `Merge`, `Simplify`, `Remove`, l'empreinte complète et le chiffrage net existent déjà dans `sobriety-signals.md`. Une action ou une skill à part les recopierait. |
| La détection reste déléguée : code et tests à `aidd-dev:04-audit` `code-quality`, CSS à `sc-css:audit`, idiomes JS/PHP à `sc-js:improve` / `sc-php:improve` `analyze`. | `taste` interdit « a local code-quality checklist, regex detector, or per-language catalogue » (`03-assess-sobriety.md:55`) et le contrat interdit de faire revivre un détecteur local (`aidd-delegation.md:47`). |
| Les tests passent par la même route que le code : `code-quality` avec les dossiers de test touchés nommés explicitement dans le scope, puisque rien dans `04-audit` 2.10.0 ne garantit qu'il les inclut d'office. Un dossier de test touché absent de la portée lue rapportée par l'audit est une lacune de preuve. Pas de lens de duplication propre aux tests dans ce plan. | `aidd-dev:06-test` ne fait qu'ajouter des tests et `04-audit` `tests` ne cherche pas la duplication. On n'ajoute un lens dédié que si `cleanup` rate en pratique les doublons de tests. |
| Avant de transmettre des tests à `refactor`, `taste` relève l'inventaire des cas (liste du runner) et la couverture si un outil est configuré ; après, il les compare. Un nombre de cas ou une couverture en baisse arrête la suite et est rapporté, sans retour arrière automatique. | `refactor` se vérifie en relançant les tests : quand il modifie les tests, il se vérifie sur ce qu'il vient de changer. Un retour arrière automatique serait une écriture destructive non demandée. |
| `--apply` ne transmet que les `Merge` et `Simplify` sans perte de comportement. Les `Remove` d'une capacité restent rapportés, ou partent vers `aidd-dev:01-plan` avec `--plan`. | Le contrat `cleanup` exige « public inputs and outputs are identical to pre-change » ; supprimer une capacité perd un comportement. |
| Transmission à `refactor` par findings collés, pas par chemin de rapport. | `07-refactor` attend un rapport sous `aidd_docs/tasks/audits/`, alors que `04-audit` 2.10.0 écrit dans `aidd_docs/tasks/<yyyy_mm>/<yyyy_mm_dd>_audit/`. Les findings collés sont l'autre entrée prévue par `refactor` et ne dépendent pas de ce décalage amont. |
| Les findings de `sc-js:improve` / `sc-php:improve` qui réduisent le volume sans changer le comportement sont appliqués par `07-refactor` `cleanup` ; les autres sont rapportés seulement. | Ces deux skills n'éditent pas (« do not apply changes »). `sc-css:improve`, lui, édite après validation de son plan : il applique le CSS. |
| Le CSS n'est fusionné que si la fusion est sûre pour la cascade : aucune règle placée entre les deux blocs ne déclare l'une des propriétés déplacées. Sinon `info`, jamais appliqué. | Regrouper `.a{…}` et `.b{…}` en `.a,.b{…}` déplace les déclarations de `.b` plus haut dans la source : une règle intermédiaire peut alors l'emporter et changer le rendu. La condition se mesure dans la feuille, sans navigateur. |
| Base de la séance : `--base <ref>` si fourni ; sinon la merge-base avec la branche par défaut sur une branche de travail ; sinon `@{u}` sur la branche par défaut ; plus l'arbre de travail. Sans base résoluble ou sans changement, une question, aucune délégation. | Le dépôt se travaille souvent sur `main` : la merge-base y serait `HEAD` et la séance vide. `@{u}` y donne « depuis le dernier push ». |
| Périmètre des audits : les dossiers qui contiennent les fichiers touchés, pas les seuls fichiers. Les doublons hors de ces dossiers sont déclarés en lacune de preuve. | Le doublon typique d'une séance est du code neuf qui refait ce qui existait déjà à côté ; un audit restreint au diff ne le verrait pas. Tout le dépôt coûterait un audit complet à chaque séance. |
| Accord pour `--apply` : une question qui nomme `aidd-dev:07-refactor` `cleanup`, `sc-css:improve` et le nombre de candidats par route. `sc-css:improve` garde en plus sa propre validation de plan. | `aidd-delegation.md:106` : l'accord doit nommer la capacité qui modifie ; ni `--plan` ni l'analyse précédente ne le donnent. |
| Minimum `aidd-dev` 2.6.0 pour `07-refactor`, fixture de la garde à 2.10.0. | 2.6.0 est la plus ancienne version installée relue qui accepte des findings collés ; la fixture à 2.5.0 ferait échouer `versionAtLeast`. |
| Un `sc-*` absent alors que des fichiers de sa famille sont touchés : lacune de preuve, la séance continue. Un AIDD absent : contrat d'échec existant, la branche s'arrête. | Les `sc-*` sont un complément ; AIDD porte la preuve principale. |

---
objective: "Un passage de /sc-php:audit sur un projet qui a déjà un audit code-quality reprend ses constats ouverts par renvoi, écarte les corrigés, et le reçu donne le décompte repris / corrigés / nouveaux (issue #30)."
status: implemented
---

# Plan: sc-php:audit — reprise d'un audit code-quality précédent

Source: issue #30 (https://github.com/RebelliousSmile/my-claude-marketplace/issues/30)

## Phases

| #   | Phase        | File                         | Depends on |
| --- | ------------ | ---------------------------- | ---------- |
| 1   | Spec de régression : fixtures `reprise` et suite qui échouent aujourd'hui | [`phase-1.md`](./phase-1.md) | none |
| 2   | `audit` : lecture de l'audit précédent, confirmation du second passage, délégation, reçu | [`phase-2.md`](./phase-2.md) | 1 |
| 3   | Documentation, gardes et preuve réelle | [`phase-3.md`](./phase-3.md) | 2 |

## External sources

| URL   | What it settled   |
| ----- | ----------------- |
| none | La délégation, le dossier d'audit et le validateur sont lus dans `aidd-dev` 2.10.0 (cache, lecture seule), non sur le web |

## Impact

| Category                                           | Verdict and evidence | Handled in         |
| -------------------------------------------------- | -------------------- | ------------------ |
| runtime | `aidd-dev:04-audit` écrit un dossier par jour, `aidd_docs/tasks/<yyyy_mm>/<yyyy_mm_dd>_audit/`, un fichier par pilier (`SKILL.md:30`), sans identifiant de constat ni garde d'écrasement (aucune occurrence de `overwrit`, `existing` ni `already` dans le skill, lu) : un second passage le même jour réécrit `code-quality.md`, et la lecture de l'audit précédent doit précéder la délégation. Le gabarit a pour colonnes `Sev, Category, Location, Issue, Suggested fix, Effort` et pour sections `Findings`, `Top actions`, `Coverage` ; `validate-audit.cjs` compare l'arbre des titres au gabarit (`ops.cjs:122-181`, lu) : une ligne de liste ajoutée à `Coverage` passe, un titre ajouté échoue. Non vérifié : que la délégation suive l'instruction d'écrire le décompte et les renvois, à la preuve réelle | 2, 3 |
| regression | Faible à moyen. Aucune suite ne fige le comportement de l'audit ; les gardes qui lisent ses fichiers sont celles du plan #29 (`sc-php-fse-behave.mjs`, `consistency.mjs`, `aidd-delegation.mjs`), non relues ici : leur sortie avant modification est notée en phase 1, relancée en phase 3. Les scénarios de `wp-scope-scenarios.md` et de `fse-lint-scenarios.md` décrivent un audit sans audit précédent : leur état reste celui qu'ils décrivent, les phases 2 et 3 les rejouent en entier ; la garde de jetons de `01-audit.md` est ajoutée en phase 2 | 1, 2, 3 |
| architecture | L'audit ne lisait aucun artefact du projet (`audit/SKILL.md:35`) : il lit désormais le rapport d'un passage précédent de `aidd-dev:04-audit` et en dépend par la colonne `Location` du tableau `Findings`. Une dérive du schéma est le cas « audit inutilisable » du contrat : l'audit continue comme aujourd'hui et le reçu le dit. L'audit pose aussi sa première question à l'utilisateur (confirmation du second passage du jour) ; ses arrêts actuels (`01-audit.md:21-27`, `74-80`) n'en demandent pas | 2 |
| documentation | `plugins/sc-php/README.md:13` (ligne `audit`) et la section WordPress `:46-62` ne connaissent ni la reprise ni la confirmation ; `audit/SKILL.md:35` dit que l'audit « detects, loads, checks and delegates » et `:40-45` ses règles. Entrée `CHANGELOG.md` et version du plugin : à la release, comme au plan #29 ; `audit/SKILL.md` est mis à jour en phase 2, le README en phase 3 | 2, 3 |

## Rules

| Rule   | Why it applies |
| ------ | -------------- |
| Rédaction des skills : exhaustif, agnostique, le moins de mots possible ; le terrain est du matériau, pas du contenu | Ni l'action ni les fixtures ne citent le projet d'origine de l'issue ; ses cas deviennent des fixtures |
| Travailler dans la source `plugins/<name>/`, jamais dans le cache installé | Action, README et suite sont ceux de `plugins/sc-php/` ; le cache `aidd-dev` n'est lu que pour son comportement |
| L'audit est en lecture seule et n'installe rien (`audit/SKILL.md:42-44`) | Contrainte dure de l'issue : rien n'est écrit hors du rapport que `aidd-dev:04-audit` écrit déjà |
| Le plan s'écrit dans `aidd_docs/tasks` | Relisable au cycle suivant |
| `pnpm` au lieu de `npm` ; ne pas committer sans demande | Contrôle `pnpm test` |

## Decisions

| Decision   | Why   |
| ---------- | ----- |
| Aucun script : la lecture de l'audit précédent, le filtre de périmètre et le décompte sont des instructions de `01-audit.md`, vérifiées par la suite behave et la preuve réelle | L'issue fait passer les constats « par une instruction » et laisse le jugement « corrigé » à `aidd-dev:04-audit` ; le dossier du plus récent audit, la table à colonne `Location` et la comparaison à `Step 3` tiennent en une règle écrite ; un script ajouterait une surface à tester (glob à accolades du périmètre) pour un gain que la suite ne mesure pas |
| Nouveau pas `Step 3c`, après le périmètre (Step 3) et le contrôle des patterns (3b), avant la délégation (Step 4) | Le périmètre est connu ; les arrêts sans délégation (périmètre vide, `--scope` sans `wp-content/`) ont eu lieu sans rien demander ; l'audit précédent est lu avant que la délégation n'écrase le dossier du jour |
| L'audit précédent est le dossier `<yyyy_mm_dd>_audit/` le plus récent qui porte un `code-quality.md`, celui du jour compris | Lettre de l'issue ; au second passage du jour il est donc le premier passage, lu avant l'écrasement, et le renvoi vers un fichier réécrit est couvert par le Non-goal de pérennité |
| Le second passage du jour : le reçu signale l'écrasement et demande la confirmation, une absence de réponse vaut refus, et le refus arrête avant toute délégation | Done-when de l'issue confirmé par l'utilisateur (delve, question 11, option a) ; l'écriture ne peut pas être défaite après la délégation |
| Le décompte et les corrigés sont des lignes de liste sous `Coverage`, le renvoi est écrit dans la cellule `Issue` ; jamais de colonne ni de titre | Essais sur trois copies : colonne ajoutée et titre ajouté sous `Coverage` échouent à `validate-audit.cjs` (exit 1), une ligne de liste passe (exit 0) |
| Les constats gardés passent à la délégation avec leur `Location` et leur `Issue` | `aidd-dev:04-audit` ne peut juger « le même défaut » sans le texte du défaut, et ne lit plus le rapport du jour une fois écrit |
| Aucun constat gardé : pas d'instruction de reprise, pas de ligne de décompte, reçu `no finding in scope` | Un décompte à zéro n'apporte rien et « décompte non fourni » dirait à tort qu'il manque (challenge, tour 1) |
| La disponibilité d'`aidd-dev:04-audit` est résolue avant de demander la confirmation de l'écrasement | L'utilisateur ne confirme pas un écrasement que Step 4 refuserait |
| Une garde de jetons sur `01-audit.md` rejoint `sc-php-fse-behave.mjs` | Aucune garde de `pnpm test` ne lit l'action ; `coverage.mjs` sort 0 sans la suite |
| Un constat est « dans le périmètre » quand le fichier de sa `Location` (avant `:`) est égal à un des chemins de Step 3 (fichier de `wp-content/plugins/<file>.php`) ou placé sous lui | Règle vérifiable à la lecture, sans glob ; elle écarte du décompte et de l'instruction les constats hors périmètre |

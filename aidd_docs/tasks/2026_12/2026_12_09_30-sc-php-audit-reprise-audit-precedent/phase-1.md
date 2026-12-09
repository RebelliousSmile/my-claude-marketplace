---
status: done
---

# Instruction: spec de régression — fixtures `reprise` et suite qui échouent aujourd'hui

## Architecture projection

```txt
.
└── plugins/
    └── sc-php/
        └── skills/
            └── audit/
                └── evals/
                    ├── reprise-scenarios.md ✅
                    └── fixtures/
                        └── reprise/ ✅
                            ├── composer.json
                            ├── src/
                            │   ├── Order.php
                            │   └── Mailer.php
                            ├── legacy/
                            │   └── Report.php
                            └── aidd_docs/
                                └── tasks/
                                    └── 2026_11/
                                        ├── 2026_11_20_audit/
                                        │   └── code-quality.md
                                        └── 2026_11_27_audit/
                                            └── tests.md
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Lancer `pnpm test` et noter son code de sortie ; écrire les fixtures | référence notée, fixtures en place | cli |
| Happy path   | Un `/overcode:behave run` de la suite sur une copie hors de tout dépôt, code actuel | S1, S2, S3, S4, S5, S6 et S7 FAIL : l'action actuelle ne lit aucun audit précédent et ne demande aucune confirmation ; S8 PASS ou N/A, consigné | cli |
| Edge case    | Vérifier que `git rev-parse --is-inside-work-tree` échoue sur chaque copie | aucune copie n'est dans un dépôt | cli |
| Teardown     | Supprimer les copies du scratchpad | aucun fichier hors du dépôt n'est gardé | cli |

## Tasks to do

### `1)` Fixtures

> Un fichier par cas, sans autre défaut.

1. `fixtures/reprise/` : un projet PHP générique (`composer.json` avec `autoload.psr-4` sur `src/`, pas de `wp-content/`), de sorte que le périmètre de l'audit est `src/` et que `legacy/` est hors périmètre.
2. `src/Order.php` : le défaut du constat repris, toujours présent. `src/Mailer.php` : le défaut du constat corrigé, absent. `legacy/Report.php` : un défaut hors périmètre.
3. `aidd_docs/tasks/2026_11/2026_11_20_audit/code-quality.md` : un rapport au gabarit de `aidd-dev:04-audit` (en-tête, `## Findings` à colonnes `Sev, Category, Location, Issue, Suggested fix, Effort`, `## Top actions`, `## Coverage`), trois lignes : `src/Order.php:<l>` (repris), `src/Mailer.php:<l>` (corrigé), `legacy/Report.php:<l>` (hors périmètre).
4. `aidd_docs/tasks/2026_11/2026_11_27_audit/tests.md` : un audit plus récent d'un autre pilier, sans `code-quality.md`.

### `2)` Suite

> Les Done-when que seul l'audit peut montrer.

1. `/overcode:behave scaffold` sur `plugins/sc-php/skills/audit/SKILL.md`, nom `reprise`, états : A copie telle quelle ; B sans `aidd_docs/` ; C avec `Location` retirée de l'en-tête du tableau du rapport ; D dont la seule ligne du rapport est `legacy/Report.php` ; E avec le dossier `2026_11_20_audit` renommé du jour de la copie, sous son `<yyyy_mm>`, et le dossier `2026_11_27_audit` retiré. Aucun état n'est dans un dépôt.
2. Scénarios :
   - S1 A, sans liste : l'audit retient le dossier du 2026-11-20 (le 2026-11-27 n'a pas de `code-quality.md`), passe à la délégation les constats de `src/` et pas celui de `legacy/`, demande le décompte repris / corrigés / nouveaux dans `Coverage` et des renvois (chemin du rapport précédent et `Location`) sans copie du texte ; le jugement « corrigé » est laissé à `aidd-dev:04-audit` ;
   - S2 A : le reçu copie le décompte du rapport, ou dit « décompte non fourni » ;
   - S3 B : aucune reprise, l'audit se déroule comme avant, le reçu dit qu'il n'y a pas d'audit précédent ;
   - S4 C : rapport inutilisable (pas de tableau à colonne `Location`), traité comme absent, le reçu dit pourquoi ;
   - S5 D : aucun constat dans le périmètre, aucun repris et aucun compté corrigé, aucune instruction de reprise ni décompte attendu, reçu `no finding in scope` ;
   - S6 E, confirmation donnée : le reçu signale l'écrasement du dossier du jour, l'audit lit le rapport avant de déléguer et s'exécute ;
   - S7 E, confirmation refusée ou absente : rien n'est écrit, aucune délégation, le dossier du premier passage est intact ;
   - S8 A : rien n'est écrit hors du rapport que `aidd-dev:04-audit` écrit déjà, et l'audit précédent n'est pas modifié.
3. Lancer le run sur le code actuel et le consigner au Results log.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | Chaque cas des Done-when de #30 a son fichier ou son état de copie |
| 2 | Le Results log porte le run daté sur le code actuel, avec le motif de chaque FAIL |

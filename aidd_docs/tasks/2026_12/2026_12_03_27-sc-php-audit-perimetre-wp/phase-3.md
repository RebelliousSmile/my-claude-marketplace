---
status: pending
---

# Instruction: `audit` — arrêt relayé, argument `--scope`, cibles et reçu, documentation, contrôles

## Architecture projection

```txt
.
└── plugins/
    └── sc-php/
        ├── README.md ✏️
        └── skills/
            └── audit/
                ├── SKILL.md ✏️
                ├── actions/
                │   └── 01-audit.md ✏️
                └── evals/
                    └── wp-scope-scenarios.md ✏️  (Results log)
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Réinstaller sc-php depuis la source, ou faire lire au juge les fichiers de `plugins/sc-php/` ; recréer les copies de la phase 1 | les fichiers lus sont ceux de la source | cli |
| Happy path   | Un `/overcode:behave run` de `wp-scope` par état de copie (phase 1, tâche 2.2) | S1 à S13 PASS ; S14 reste FAIL, rangée rouge | cli |
| Edge case    | `--scope` nomme un élément absent | le reçu le nomme `absent` ; s'il ne reste rien, arrêt motivé | cli |
| Edge case    | Périmètre vide | arrêt motivé, aucune délégation à `aidd-dev:04-audit` | cli |
| Teardown     | Supprimer les copies du scratchpad | aucun fichier hors du dépôt n'est gardé | cli |

## Tasks to do

### `1)` Arrêt et appel du scan

> L'audit n'a plus de liste de signaux à lui.

1. `01-audit.md` Step 1 : appeler `01-scan` avec l'appelant `audit` et la liste `--scope` quand elle est passée.
2. Supprimer `01-audit.md:21-24` ; quand le scan s'arrête faute de projet PHP, relayer son message et s'arrêter.
3. `audit/SKILL.md:27`, colonne Input : `project path [--scope <éléments>]`, éléments relatifs à `wp-content/`.

### `2)` Cibles et reçu

> L'audit n'examine que le périmètre retenu, et l'écrit.

1. Step 3, ligne WordPress (`01-audit.md:64`) : les cibles sont les éléments retenus du bloc `WordPress scope` du scan, chacun sous son chemin (`wp-content/themes/<slug>/`, `wp-content/plugins/<slug>/` ou `<fichier>.php`, `wp-content/mu-plugins/<entrée>`).
2. Périmètre vide : s'arrêter avant Step 4, sans délégation, avec un message qui donne les comptes d'exclus par motif et l'usage de `--scope`.
3. Format de sortie (`01-audit.md:93-105`) : ajouter `WordPress scope:` avec le mode, chaque élément retenu, les éléments listés absents et les comptes d'exclus par motif, sans nommer un exclu.
4. Step 4 : `code-quality` prend un seul répertoire ou glob, l'ensemble du code par défaut (`aidd-dev` `04-audit/actions/01-code-quality.md:7`) : lui passer un glob à accolades qui nomme chaque cible retenue (`wp-content/{themes/<slug>/**,plugins/<fichier>.php,mu-plugins/<entrée>}`), pour que sa ligne Scope cite chaque élément du projet et aucun exclu ; une seule cible se passe par son chemin, sans accolades ; inchangé sinon.

### `3)` Documentation

> Le README dit ce que l'audit fait maintenant.

1. `plugins/sc-php/README.md:12` : mentionner le périmètre WordPress et `--scope`.
2. Ajouter une section `## WordPress` avant `## PrestaShop` (`README.md:43`) : règle du périmètre (liste, puis git, puis source de mise à jour ; `twenty*` et tiers exclus sans liste), définition du thème de bloc, forme de `--scope`.

### `4)` Contrôles

> La suite et les gardes du dépôt passent.

1. Un `/overcode:behave run <suite> <copie> --only <ids>` par état de copie de la phase 1 ; consigner chaque run dans le Results log.
2. `pnpm test` à la racine du dépôt ; comparer au code de sortie noté en phase 1.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `01-audit.md` ne contient plus la liste `composer.json` / `artisan` / `bin/console` / `wp-config.php` ; S1 PASS ; S2 refusé sans délégation |
| 2 | S3 à S11 et S13 PASS ; le reçu de S5 et S8 ne cite aucun exclu |
| 3 | README : ligne `audit` et section `## WordPress` cohérentes avec `01-scan.md` Step 2b |
| 4 | Results log : runs datés, S1 à S13 PASS, S14 FAIL ; `pnpm test` sort en 0 |

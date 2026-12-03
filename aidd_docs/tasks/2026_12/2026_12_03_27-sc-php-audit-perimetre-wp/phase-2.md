---
status: pending
---

# Instruction: `sniff/01-scan` — périmètre WordPress, signal FSE sur les thèmes retenus, mode appelant

## Architecture projection

```txt
.
└── plugins/
    └── sc-php/
        └── skills/
            └── sniff/
                ├── SKILL.md ✏️
                └── actions/
                    └── 01-scan.md ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | Copies des fixtures `wp-scope` de la phase 1, hors dépôt et variante git | copies prêtes | cli |
| Happy path   | Dérouler `01-scan.md` modifié sur la copie de `mixed/` sans git ni liste | le bloc `WordPress scope` retient `themes/acme-classic`, `plugins/acme-core`, `plugins/acme-agency`, `plugins/acme-scaffold`, `plugins/forms-lite`, `mu-plugins/acme-loader.php`, `mu-plugins/host-cache`, compte 3 exclus (1 `twenty*`, 2 source de mise à jour), et le pivot FSE est absent | cli |
| Edge case    | `child/` : thème enfant retenu, parent `twentytwentyfour` exclu | pivot FSE présent, motif « hérité du parent », sans nommer le parent | cli |
| Edge case    | Liste nommant `themes/absent` | `❌ themes/absent — absent` dans le bloc, rien d'autre retenu | cli |
| Edge case    | Thème enfant dont le parent manque sur disque | signalé dans le bloc, pas d'héritage | cli |
| Edge case    | Projet Sage ou Bedrock, sans `wp-content/` | Step 2b ne s'applique pas ; cibles et pivots identiques à aujourd'hui | cli |
| Edge case    | `/sc-php:sniff` seul | invitation inchangée : `PRÊT (will be installed…)` et `→ Proceed to 02-install-pivots.` ; bloc `WordPress scope` et ligne FSE selon Steps 2b et 4c | cli |

## Tasks to do

### `1)` Entrée du scan

> L'audit dit qui appelle et passe sa liste.

1. Ajouter à `01-scan.md` une section `## Input` : chemin du projet ; appelant facultatif (`audit`) ; liste facultative d'éléments relatifs à `wp-content/` (`themes/<slug>`, `plugins/<slug>`, `plugins/<fichier>.php`, `mu-plugins/<entrée>`).
2. Dans `sniff/SKILL.md`, colonne Input de `scan` : ajouter l'appelant et la liste facultatifs.

### `2)` Step 2b — périmètre WordPress

> Un seul calcul, réutilisé par le signal FSE et par l'audit.

1. Après Step 2, WordPress avec un dossier `wp-content/` seulement (sans lui, Sage ou Bedrock, rien ne change) : recenser les éléments, soit chaque dossier de `wp-content/themes/`, avec ou sans `style.css`, les dossiers et les fichiers `*.php` à en-tête `Plugin Name:` de `wp-content/plugins/`, les fichiers `*.php` et les dossiers de `wp-content/mu-plugins/`.
2. Liste passée : retenir ses seuls éléments, sans regarder git ni la source de mise à jour ; un élément listé absent du disque est noté `absent`.
3. Sans liste, avec git (`git -C <projet> rev-parse --is-inside-work-tree`) : retenir les éléments dont une entrée de `git -C <projet> ls-files -- wp-content/themes wp-content/plugins wp-content/mu-plugins` est le chemin ou se trouve sous lui (un sous-module est listé à son seul chemin), puis retirer les `twenty*` et les tiers.
4. Sans liste ni git : retenir tous les éléments, puis retirer les `twenty*` et les tiers.
5. Règle tiers, une fois, selon les noms de champs fixés par WordPress : en-tête `Update URI` dont la valeur porte un hôte, lu dans le fichier principal du plugin ou dans le `style.css` du thème ; `Plugin URI`, `Theme URI`, `Author URI`, le `readme.txt` et `Update URI: false` ne décident rien.
6. Écrire le bloc `WordPress scope:` de la sortie, en texte brut : le mode (`list`, `git` ou `no git`), une ligne `✅` par élément retenu avec son motif, les éléments listés absents, et les exclus en comptes par motif (`twenty*`, source de mise à jour, non suivi par git), sans les nommer ; périmètre vide : `WordPress scope: empty`.

### `3)` Step 4c — thème de bloc

> Le pivot FSE suit les thèmes retenus.

1. Remplacer `01-scan.md:65-72` : activer `wordpress/fse-patterns.md` quand un thème retenu par Step 2b porte un `theme.json` ou au moins un `patterns/*.php`, ou quand son parent les porte ; le parent est le dossier que nomme `Template:` dans son `style.css`, lu sur disque même hors périmètre ; parent absent : le noter dans le bloc `WordPress scope`, sans héritage.
2. Le motif de la ligne FSE du manifeste nomme le thème retenu (`block theme in scope: themes/<slug>`, suivi de `hérité du parent` quand le signal vient du parent), dans le tableau 5a et dans l'exemple WordPress (`01-scan.md:201-217`).

### `4)` Mode appelant

> Seul sniff lancé seul invite à installer.

1. Appelant `audit` : les lignes de 5b et 5c (`01-scan.md:99`, `:110`) et des exemples (`:194`, `:198`, `:212`) rendent `APPLICABLE` au lieu de `PRÊT (will be installed…)`, et la sortie finit par `→ Manifeste rendu à /sc-php:audit.` au lieu de `:182` et `:219`.
2. Sans appelant : l'invitation à installer ne change pas ; le bloc `WordPress scope` et la ligne FSE suivent Steps 2b et 4c.
3. Contraintes de format (`01-scan.md:138-142`) : ajouter `WordPress scope` aux sections obligatoires quand WordPress est détecté.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `01-scan.md` décrit son entrée ; `sniff/SKILL.md` la reflète |
| 2 | Déroulé sur les copies de `mixed/` : sans git, 7 éléments retenus et 3 exclus ; variante git, `local-only` exclu comme non suivi et le thème en sous-module `acme-sub` retenu ; avec `--scope themes/acme-classic`, seul ce thème est retenu, git présent ou non |
| 3 | `mixed/` sans liste : pas de pivot FSE ; `child/` et `patterns-only/` : pivot FSE ; `--scope themes/twentytwentyfour` sur `mixed/` : pivot FSE |
| 4 | Appelant `audit` : aucune ligne ne propose d'installer ni ne renvoie à `02-install-pivots` ; sniff seul : `→ Proceed to 02-install-pivots.` présent |

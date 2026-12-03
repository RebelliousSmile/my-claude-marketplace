# Challenge: plan #27 — périmètre et détection WordPress de /sc-php:audit

## Round 1

Aim: sur un projet WordPress sans wp-config.php, /sc-php:audit n'audite que le code du projet, l'écrit dans son reçu et ne charge le pivot FSE que pour un thème de bloc retenu.

### Deal breakers

- Un thème du projet suivi comme sous-module git est exclu comme « non suivi », donc absent du rapport et du reçu (DW3), evidence dépôt d'essai avec `git submodule add ../sub/acme wp-content/themes/acme` puis `git ls-files -- wp-content/themes wp-content/plugins wp-content/mu-plugins` → `wp-content/plugins/own/own.php` et `wp-content/themes/acme` (l'entrée du sous-module, aucun fichier sous elle), contre `phase-2.md:46` « les éléments dont au moins un fichier est suivi » → un élément est versionné quand une entrée de `git ls-files` est son chemin ou se trouve sous lui ; ajouter un thème en sous-module à l'état git de la phase 1, cité par S5

### To decide

- La règle tiers du plan suit l'issue, mais les plugins de wordpress.org courants ne la déclenchent pas : ils sont audités et nommés au rapport quand ils sont versionnés, evidence `gh api repos/WordPress/classic-editor/contents/classic-editor.php` → `Plugin URI:  https://wordpress.org/plugins/classic-editor/`, sans `Update URI` ; son `readme.txt` → `Stable tag: 1.7.0`, sans URL wordpress.org ; même forme pour `WordPress/health-check` (`Plugin URI: https://wordpress.org/plugins/health-check/`, `Stable tag: 1.7.1`) ; issue l. 11 « Le `Plugin URI` ne décide rien » ; `Stable tag` figure aussi dans le gabarit `wp scaffold plugin` → faut-il faire décider un `Plugin URI` dont l'hôte est wordpress.org, contre la ligne 11 de l'issue, ou accepter que ces plugins soient audités et listés jusqu'à ce que l'appelant passe sa liste ?

### Suggestions

- `phase-2.md:63` « Sans appelant : sortie inchangée » et le cas limite de `phase-2.md:29` contredisent Steps 2b et 4c, qui s'appliquent aussi au scan lancé seul : sur `mixed/`, le scan actuel charge le pivot FSE (`01-scan.md:65-72`, `twentytwentyfour` porte `theme.json` et `patterns/`), le nouveau non → écrire : sans appelant, l'invitation à installer ne change pas ; le bloc `WordPress scope` et la ligne FSE suivent Steps 2b et 4c
- `code-quality` prend « An optional scope, a directory or file glob. Defaults to the entire codebase. » (`aidd-dev` `04-audit/actions/01-code-quality.md:7`) et `phase-3.md` tâche 2.4 ne dit pas comment plusieurs cibles deviennent ce périmètre → passer un seul glob à accolades qui nomme chaque élément retenu (`wp-content/{themes/acme-classic/**,plugins/acme-core/**,mu-plugins/acme-loader.php}`), pour que la ligne Scope du rapport cite chaque élément du projet et aucun exclu

### Holds

- Copies rejouées hors dépôt : `git -C <scratchpad> rev-parse --is-inside-work-tree` → `fatal: not a git repository`, exit 128 ; les copies sans `git init` sont bien en mode sans git
- Fixtures commitables : `git check-ignore -v` sur `acme-core.php`, `vendor-pro.php`, `mixed/wp-config.php` et `wp-scope-scenarios.md` → exit 1, aucun n'est ignoré
- DW1 : le scan reconnaît déjà `wp-content/` sans `wp-config.php` (`01-scan.md:18-19`, `:35`) ; le refus ne vient que de `01-audit.md:21-24`, que la phase 3 supprime
- DW10 : les seules invitations à installer du scan sont `01-scan.md:99`, `:110`, `:182`, `:194`, `:198`, `:212`, `:219` (grep `install|proceed|→`), toutes couvertes par la phase 2 tâche 4.1 ; les statuts de Step 6 et les gaps de Step 7 ne proposent rien
- DW3, reçu : la sortie de l'audit porte déjà `Review scope:` (`01-audit.md:99`) et le gabarit du rapport écrit le périmètre dans son titre et sa ligne Scope (`04-audit/assets/audit-template.md:1`, `:6`)

## Round 2

Aim: sur un projet WordPress sans wp-config.php, /sc-php:audit n'audite que le code du projet, l'écrit dans son reçu et ne charge le pivot FSE que pour un thème de bloc retenu.

### Deal breakers

- None

### To decide

- Même question qu'au tour 1, non rouverte, avec un cas de plus : `hello.php` est livré avec chaque installation de WordPress et ne désigne wordpress.org que par son `Plugin URI` ; sans git ni liste, il est audité et cité au rapport comme code du projet, evidence `gh api repos/WordPress/WordPress/contents/wp-content/plugins` → `hello.php`, `index.php` ; son en-tête → `Plugin Name: Hello Dolly`, `Plugin URI: https://wordpress.org/plugins/hello-dolly/`, sans `Update URI` → faut-il exclure sans liste les plugins livrés par le cœur, comme les thèmes `twenty*`, ou les laisser audités et listés ?

### Suggestions

- Le glob à accolades de `phase-3.md` tâche 2.4 ne vaut que dans l'outil qui l'interprète : `ls -d plugins/{sc-php}/README.md` → `No such file or directory` (le shell ne développe pas une accolade à un seul élément), alors que l'outil Glob et `rg -g` le résolvent ; S4, S6 et S7 n'ont qu'une cible → une seule cible se passe par son chemin, sans accolades

### Holds

- Glob à plusieurs éléments : l'outil Glob sur `plugins/{sc-php,sc-js}/README.md` → les deux README ; `rg --files -g 'plugins/{sc-php}/README.md'` → `plugins\sc-php\README.md`
- Fichiers livrés sans en-tête : `wp-content/plugins/index.php` n'a pas de `Plugin Name:`, il n'est pas recensé (`phase-2.md:44`) ; les fichiers de `wp-content/themes/` ne sont pas des dossiers, ils ne le sont pas non plus
- Sous-module du tour 1 : `git submodule add` dépose les fichiers du thème sur disque, Step 4c les lit ; l'état git de la phase 1 le reproduit avec `protocol.file.allow=always`, essayé au tour 1

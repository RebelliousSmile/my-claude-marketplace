# sc-php — état du plugin

| Champ | Valeur |
|---|---|
| Version courante | 0.20.0 |
| Dernière release | 2026-12-04 |

## Skills disponibles

sniff, audit, improve, legacy, teach, log-analysis, bruno, setup, design-bridge, builder-coverage, cd

## Capability pivots (chargés à l'audit)

`php/solid.md` (toujours), `testing/bruno.md` (si Bruno), `wordpress/ssr.md` (v0.5.2+, si WordPress détecté — authoring de blocs SSR : attributs additifs, `wp_kses_post`, compteurs serveur, `blocks/` vs `build/`, nav SSR vs show/hide JS), `prestashop/platform.md` (v0.17.0+, si PrestaShop détecté — code maison : modules, overrides, thème enfant)

## Pivot `tools/testing.md` (v0.10.0+)

Fournisseur du champ `testing` de `overcode:control` — 10 sections, anglais. Voir [pivots-testing.md](pivots-testing.md) pour la règle transversale. Deux faits propres à PHP à ne pas réapprendre : **l'unité de mesure est le composant, pas le dépôt** (une commande lancée à la racine d'un projet multi-modules rend zéro test), et **la couverture sans driver Xdebug/PCOV sort 0 sans écrire de fichier** — un consommateur qui lit le code de retour croit avoir réussi.

## Signal FSE et « thème de bloc »

Le signal FSE de sc-php (`theme.json` ou `patterns/*.php`) n'est pas la définition WordPress d'un thème de bloc, qui exige `templates/index.html` ou `block-templates/index.html` (`WP_Theme::is_block_theme()`). Ne pas libeller « block theme » ce que ce signal détecte.

## Contrôle propre de `sc-php:audit`

`skills/audit/tools/fse-lint.mjs` (#29) : script Node sans dépendance, exécuté depuis le plugin (PHP n'est pas supposé présent, rien n'est installé dans le projet), qui n'écrit aucun fichier et rend son résultat sur stdout. Node absent ou script en échec : l'audit continue et dit ce qui n'est pas vérifié. Le script prépare lui-même ses lignes au format `audit-template.md` d'`aidd-dev`, que `code-quality` a pour consigne de recopier telles quelles : un seul rédacteur du rapport. Ses messages de constat sont les siens, jamais repris du moteur (un message de `JSON.parse` peut porter un saut de ligne et un `|`), et `|` est échappé dans la ligne.

`01-audit.md` interdit aux lentilles de refaire les contrôles de `fse-lint.mjs` hors des parties `unverified`, qui ne donnent qu'une ligne par segment PHP. Toute règle sur une forme produite par PHP s'écrit dans le pivot `fse-patterns.md`, dont « Deterministic counterpart » la rend à la revue.

## Reprise d'un audit précédent (#30)

`01-audit.md` (Step 3c et 3d) lit le dernier `code-quality.md` du projet et le transmet à `aidd-dev:04-audit` par une instruction. Le renvoi se loge dans la cellule `Issue` du tableau `Findings`, les corrigés et le décompte `<n> repris, <m> corrigés, <k> nouveaux` en lignes de liste sous `Coverage` : `validate-audit.cjs` rejette toute colonne ajoutée au tableau (`table header differs from the template`) et tout titre ajouté sous `Coverage`, et accepte les lignes de liste. Toute évolution de la reprise reste dans ces deux emplacements.

## Patterns de thème côté WordPress

Relevé dans `wordpress-develop` trunk (#29) : `patterns/` est parcouru à toute profondeur, hors entrées cachées, `CVS`, `node_modules`, `vendor` et `bower_components` ; un fichier sans `Slug` ou sans `Title` n'est pas enregistré ; les en-têtes se lisent dans les 8 premiers Ko ; un thème enfant peut reprendre le slug d'un pattern du parent, le sien l'emporte (ce n'est pas un doublon à signaler). Le signal du pivot FSE (`sniff` Step 4c : `theme.json` ou `patterns/*.php`, du thème ou de son parent) ne descend pas dans les sous-dossiers : sans `theme.json`, un thème dont tous les patterns sont en sous-dossier n'active pas à lui seul le pivot, alors que le linter les vérifie.

## Pivots perf

WordPress, Laravel, Symfony, HTMX hybrid

## Pivots data

Eloquent, Doctrine

## Réceptacles pivot design

`design-bridge` (v0.5.0+) — réceptacle pour `design:enforce` + `design:diffuse` :
- `01-realize-lint` → génère `design/lint/check-classes.php` (checker PHP avec placeholders `__VALID_BASES__`/`__VALID_CLASSES__` + theme.json coherence)
- `02-render` → block pattern WP FSE (commentaires Gutenberg + classes design + theme.json palette)

## PrestaShop (v0.17.0+)

Pas de skill `ci` séparée : Docker local et script de déploiement PrestaShop vivent dans `cd` (`references/prestashop.md` + `prestashop-templates.md`), parce que le contrat SC-CD impose un seul propriétaire de façade. Deux faits à ne pas réapprendre : le `bin/console` de PrestaShop n'en fait **pas** un projet Symfony pour `sniff`, et un dépôt PrestaShop en liste blanche ne versionne pas le core — la détection passe alors par l'image Compose ou les modules du projet. Source terrain : boutique `personal-shop` (PrestaShop 9.2, Alwaysdata), 2026-11-02.

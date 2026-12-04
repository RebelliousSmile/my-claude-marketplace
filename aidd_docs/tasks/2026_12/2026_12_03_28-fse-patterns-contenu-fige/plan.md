---
objective: "Un audit sc-php d'un thème FSE signale le texte produit par PHP dans wp:html, les chiffres d'état écrits en dur dans un pattern et le PHP mal échappé dans le JSON d'attributs, sans faux positif sur les cas refusés par l'issue #28."
status: implemented
---

# Plan: fse-patterns — trois formes de contenu figé

Source: issue #28 (https://github.com/RebelliousSmile/my-claude-marketplace/issues/28)

## Phases

| #   | Phase        | File                         | Depends on |
| --- | ------------ | ---------------------------- | ---------- |
| 1   | Spec de régression : fixture, suite et run sur le pivot actuel | [`phase-1.md`](./phase-1.md) | none |
| 2   | Pivot `fse-patterns.md` : les trois formes, la grammaire et le partage avec le linter | [`phase-2.md`](./phase-2.md) | 1 |

## External sources

| URL   | What it settled   |
| ----- | ----------------- |
| https://developer.wordpress.org/reference/functions/serialize_block_attributes/ | existe depuis WP 5.3.1 (`wp-includes/blocks.php`) ; rend l'objet `{…}` entier et remplace `--`, `<`, `>`, `&`, `\"`, `\\` par des séquences Unicode sûres dans un commentaire HTML |
| https://developer.wordpress.org/reference/functions/register_block_bindings_source/ | source de liaison de bloc enregistrable depuis WP 6.5.0, sur le hook `init` |

## Impact

| Category                                           | Verdict and evidence | Handled in         |
| -------------------------------------------------- | -------------------- | ------------------ |
| regression | Moyen. Aucune garde ne fige les règles du pivot : `tools/eval/sc-php-fse-behave.mjs:82-87` le lit seulement pour interdire l'accès WP-CLI nu, `tools/eval/sc-php-fse-lint.mjs` ne le cite pas. La lentille « magic numbers » du pilier délégué (`aidd-dev` `04-audit/actions/01-code-quality.md:17`) peut signaler les nombres que l'issue refuse de voir signalés. La phase 1 fixe le comportement attendu avant la modification, cas refusés compris. | 1, 2 |
| architecture | Depuis #29, l'audit lance `tools/fse-lint.mjs` avant de déléguer, et la lentille du pivot ne refait pas ses contrôles hors des parties `unverified` (`01-audit.md:112-113`). Observé en lançant le linter sur une sonde des cas de #28 : le texte produit par PHP dans `wp:html`, par appel ou par boucle, ne donne aucun constat mais une entrée `unverified` ; `"x":"<?php … ?>"`, avec ou sans `esc_attr()`, ne donne aucun constat `attr-json`, seulement `unverified` ; un objet d'attributs écrit entier par PHP ne donne aucune erreur, mais `unverified` « imbrication ». Les trois formes restent donc au pivot, et ni `01-audit.md` ni le linter ne changent. | 1, 2 |
| documentation | `fse-patterns.md:100-104` dit que le linter vérifie « text in `wp:html` » sans dire que le texte produit par PHP lui échappe : à préciser. `plugins/sc-php/README.md:61` dit « Ce que PHP produit n'est pas jugé », vrai du seul linter : à préciser. Version et `CHANGELOG.md` à la release. | 2 |
| runtime | L'audit délègue à `aidd-dev:04-audit`, pilier `code-quality` (`01-audit.md:101-118`), absent du dépôt : `aidd-dev` 2.10.0 installé. Le linter demande `node` et `pnpm test` demande aussi Python et pytest : présents. Les fonctions WP prescrites sont lues dans la doc officielle (External sources). | 1 |

## Rules

| Rule   | Why it applies |
| ------ | -------------- |
| Rédaction des skills : exhaustif, agnostique, le moins de mots possible ; le terrain est du matériau, pas du contenu | Le pivot ne cite ni Ludovox ni ses fichiers : les cas observés deviennent des formes génériques |
| Travailler dans la source `plugins/<name>/`, jamais dans le cache installé | Les fichiers modifiés et la suite lue par le juge sont ceux de `plugins/sc-php/` |
| L'audit reste en lecture seule (`audit/SKILL.md`, « Transversal rules ») | Contrainte dure de l'issue : seules les règles du pivot changent |
| Une fixture sensible à git se rejoue hors de tout dépôt (`behave-eval-method.md`) | Le périmètre de l'audit dépend de l'état git (`01-scan.md:57-60`) |
| Les runs sont jugés par un agent neuf, qui ne lit ni le plan, ni l'issue, ni le Results log (`behave-eval-method.md`) | L'auteur des consignes ne juge pas son propre run |
| Un refus qui passe avant la modification ne prouve rien seul (`behave-eval-method.md`) | Les refus de #28 sont verts sans qu'aucune règle les porte |
| Une suite garde un témoin positif et un témoin négatif, et aucune ligne n'annonce son verdict (`behave/references/harness-conventions.md:33-34`) | Sans témoin encore rouge, la suite entièrement verte ne prouve plus qu'elle détecte |
| `pnpm` au lieu de `npm` | Commande de vérification `pnpm test` |

## Decisions

| Decision   | Why   |
| ---------- | ----- |
| Remédiation d'une valeur dynamique dans le JSON d'attributs : construire les attributs en tableau PHP et écrire l'objet entier par `serialize_block_attributes()` | C'est l'encodeur de WP pour ce contexte : il échappe aussi ce qui casserait le commentaire HTML (`--`, `<`, `>`), ce que `wp_json_encode()` seul ne fait pas ; l'issue laisse ce choix au plan |
| Chiffre d'état : remédiation par valeur calculée (source de liaison enregistrée par `register_block_bindings_source()` dont la fonction calcule la valeur, ou bloc dynamique), avec renvoi vers `ssr.md:40-49` sans la dupliquer | Une seule source pour la règle de calcul ; le pivot FSE n'ajoute que la forme propre au pattern |
| `wp_json_encode()` n'est admis que sans guillemets autour | Entre guillemets, il ajoute les siens et le rendu n'est plus du JSON |
| Témoin négatif : un chiffre d'état dans `parts/footer.html` | Même famille, hors du périmètre du pivot (`fse-patterns.md:2-3` : `patterns/**/*.php`) ; l'issue ne vise que les patterns |
| Le partage avec le linter s'écrit dans le pivot : ce que PHP produit n'est jamais vérifié par le linter et revient à cette revue ; `01-audit.md` et `fse-lint.mjs` ne changent pas | `unverified` ne donne que la première ligne d'un segment PHP et son étendue n'est pas définie ; le dire du côté du pivot évite qu'un auditeur écarte une forme de #28 comme « déjà contrôlée » |

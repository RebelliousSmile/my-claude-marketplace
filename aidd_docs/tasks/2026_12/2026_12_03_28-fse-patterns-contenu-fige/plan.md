---
objective: "Un audit sc-php d'un thème FSE signale le texte produit par PHP dans wp:html, les chiffres d'état écrits en dur dans un pattern et le PHP mal échappé dans le JSON d'attributs, sans faux positif sur les cas refusés par l'issue #28."
status: pending
---

# Plan: fse-patterns — trois formes de contenu figé

Source: issue #28 (https://github.com/RebelliousSmile/my-claude-marketplace/issues/28)

## Phases

| #   | Phase        | File                         | Depends on |
| --- | ------------ | ---------------------------- | ---------- |
| 1   | Spec de régression : fixture et suite qui échouent aujourd'hui | [`phase-1.md`](./phase-1.md) | none |
| 2   | Pivot `fse-patterns.md` : les trois formes et la grammaire | [`phase-2.md`](./phase-2.md) | 1 |

## External sources

| URL   | What it settled   |
| ----- | ----------------- |
| https://developer.wordpress.org/reference/functions/serialize_block_attributes/ | existe depuis WP 5.3.1 (`wp-includes/blocks.php`) ; rend l'objet `{…}` entier et remplace `--`, `<`, `>`, `&`, `\"`, `\\` par des séquences Unicode sûres dans un commentaire HTML |
| https://developer.wordpress.org/reference/functions/register_block_bindings_source/ | source de liaison de bloc enregistrable depuis WP 6.5.0, sur le hook `init` |

## Impact

| Category                                           | Verdict and evidence | Handled in         |
| -------------------------------------------------- | -------------------- | ------------------ |
| regression | Moyen. Seule couverture existante : `tools/eval/sc-php-fse-behave.mjs`, qui ne lit pas `fse-patterns.md` (lu, l. 13-31) ; aucune garde ne fige les règles actuelles du pivot. La phase 1 fixe le comportement attendu avant la modification, y compris les cas refusés. | 1, 2 |
| architecture | none : le pivot reste chargé par `sniff/actions/01-scan.md:72,83` et concaténé tel quel par `audit/actions/01-audit.md:50-51` ; aucun appelant ne change | none |
| documentation | `plugins/sc-php/README.md` ne décrit pas le contenu du pivot (lu, l. 25-47) : rien à changer. L'entrée `CHANGELOG.md` de sc-php s'écrit à la release (alias `endtask`, étape changelog) | none |
| runtime | L'audit délègue à `aidd-dev:04-audit`, pilier `code-quality` (`01-audit.md:71-85`), absent du dépôt. Observé : `aidd-dev` 2.10.0 installé, `04-audit/SKILL.md:15` expose `code-quality`. Les fonctions WP prescrites sont vérifiées dans la doc officielle (External sources) | 1 |

## Rules

| Rule   | Why it applies |
| ------ | -------------- |
| Rédaction des skills : exhaustif, agnostique, le moins de mots possible ; le terrain est du matériau, pas du contenu | Le pivot ne cite ni Ludovox ni ses fichiers : les cas observés deviennent des formes génériques |
| Travailler dans la source `plugins/<name>/`, jamais dans le cache installé | Les fichiers modifiés et la suite lue par le juge sont ceux de `plugins/sc-php/` |
| L'audit reste en lecture seule (`audit/SKILL.md:35,41-42`) | Contrainte dure de l'issue : seules les règles du pivot changent |
| `pnpm` au lieu de `npm` | Commande de vérification `pnpm test` |

## Decisions

| Decision   | Why   |
| ---------- | ----- |
| Remédiation d'une valeur dynamique dans le JSON d'attributs : construire les attributs en tableau PHP et écrire l'objet entier par `serialize_block_attributes()` | C'est l'encodeur de WP pour ce contexte précis : il échappe ce qui casserait le commentaire HTML (`--`, `<`, `>`), ce que `wp_json_encode()` seul ne fait pas, et l'issue laisse ce choix au plan |
| Chiffre d'état : remédiation par valeur calculée (source de liaison de bloc `register_block_bindings_source()`, `core/post-meta`, ou bloc dynamique), avec renvoi vers la règle de `ssr.md:40-49` sans la dupliquer | Une seule source pour la règle de calcul ; le pivot FSE n'ajoute que la forme propre au pattern |

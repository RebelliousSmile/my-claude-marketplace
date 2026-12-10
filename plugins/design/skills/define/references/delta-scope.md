# Delta borné

Portée réduite à un domaine nommé (formulaires, navigation, tableaux…) d'un système existant. Remplace l'exigence de token set complet par celle d'un delta complet sur ce domaine.

## Activation (01-intake)

- La demande nomme un domaine **et** une base existe : contrat figé (`design/release.json` présent) ou brouillon (`design/tokens.json` sans `design/release.json`). Consigner le domaine et l'état de la base.
- Domaine nommé sans base : rien à compléter ; chemin complet, hypothèse notée.
- Domaine aux contours flous : lister en une passe les composants et groupes de tokens qu'il couvre, faire valider avant de mesurer.

## Couverture (02-extract, 03-construct)

- Lire la base d'abord : `tokens.json` ; sur un contrat figé, chaque artefact que `release.json` déclare.
- Ne relever ou décider que les valeurs du domaine. Une valeur portée par un token existant est rattachée à son chemin, pas redéclarée ; une valeur sans token est un **ajout** ; un écart avec un token existant est une **modification** (ancien → nouveau), jamais un remplacement silencieux.
- Hors domaine : rien n'est proposé ; une incohérence vue en passant va en Open questions.
- Le core trio n'est présenté que si le delta ajoute ou modifie une ramp de palette, une famille de type ou le jeu d'icônes ; un rôle d'état (erreur, focus) rattaché à une ramp existante n'y suffit pas.
- Un composant de la base employé par le domaine est cité, pas redéclaré ; une variante qu'il n'a pas, ou une paire qu'il ne déclare pas, est un ajout à ce composant.
- Chaque composant candidat du domaine porte ses paires avant-plan/fond avec verdict de contraste, tokens existants compris.

## Forme

Domaine · base (version, figée ou brouillon) · ajouts (chemin → valeur, provenance) · modifications (chemin : ancien → nouveau) · suppressions · composants candidats du domaine avec fonds/avant-plans · Open questions.

## Écriture (04-write-material)

- **Base figée** : n'écrire aucun fichier sous `design/` — `tokens.json` et la charte appartiennent au contrat. Présenter le delta en conversation et le remettre à `design:adjust` (entrée « contrat figé + delta borné »), étape suivante suggérée à la place de `destructure`. Le rapport donne la version de la base et ne liste aucun chemin.
- **Base brouillon** : fusionner dans `tokens.json` et `design-system.md` existants. Groupes et lignes d'inventaire hors domaine inchangés ; version bumpée et changements résumés (§ Atomicity).

## Test

Seul le domaine est couvert ; chaque valeur est rattachée à un token existant ou déclarée en ajout, modification ou suppression ; chaque composant candidat du domaine porte ses paires avec verdict ; base figée → aucune écriture sous `design/`, delta remis à `adjust` ; base brouillon → seuls le domaine et la version changent.

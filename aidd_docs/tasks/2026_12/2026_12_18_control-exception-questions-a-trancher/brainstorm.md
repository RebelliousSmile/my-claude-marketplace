# Exception « questions à trancher » pour `control`

Un commentaire de lot de `control` garde sa ligne `?` en ligne, sans bloc de clôture. Les messages ponctuels (`recap`, `stop`) restent soumis à la règle globale.

## Clear

- Le conflit vient de deux formats incompatibles. La règle globale veut un titre « Questions à trancher » qui ferme le message final. `control` répond à chaque notification de la sonde par un bloc `**#k · …**` avec une ligne `? …`, et plusieurs lots peuvent tenir dans une même réponse, donc il n'y a pas de message final.
- L'exception est posée aux deux endroits :
  - `~/.claude/CLAUDE.md`, section « Questions à l'utilisateur » : une exception qui vise l'action `watch` de `control` (les commentaires de lot d'une surveillance), pas la skill entière et pas une formule générique sur les skills.
  - `plugins/overcode/skills/control/SKILL.md`, section « Transversal rules » : une règle qui dit que la ligne `?` d'un commentaire de lot reste en ligne et qu'aucun bloc « Questions à trancher » n'est ajouté.
- Seuls les commentaires de lot (`watch`, y compris le bloc de rattrapage et les lignes `idle`) sont exemptés.
- `recap` et `stop` gardent le titre « Questions à trancher » en fin de message quand ils ont des questions.
- Un scénario d'éval dans `evals/` vérifie qu'un lot sort sans bloc de clôture. Son attendu cite la phrase de `SKILL.md` qui le porte.

## Assumed

- La règle de `SKILL.md` est écrite sans citer le `CLAUDE.md` de l'utilisateur : le plugin reste agnostique et valable chez quelqu'un qui n'a pas cette règle.
- La ligne `?` garde sa forme brève actuelle et n'est pas tenue d'être « lisible seule » avec objet, enjeu et options. Un commentateur en flux court perdrait sa raison d'être sinon.
- Une modification de `SKILL.md` suit le circuit habituel du dépôt, avec bump de version de la skill et entrée dans `CHANGELOG.md`. La version 5.1.0 passe à 5.2.0 ou 5.1.1 selon la convention du dépôt.

## Open

- Réglé au challenge : l'exception cible l'action `watch`, pas une formule générique ; une autre action ajoute sa propre exception le jour où elle en a besoin.

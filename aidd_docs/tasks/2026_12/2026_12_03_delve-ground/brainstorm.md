# Alias `delve` et `ground`

Pour l'auteur du dépôt, quand un sujet mûri dans le projet doit devenir du code : `delve` en fait une issue bien cadrée, `ground` en tire un plan vérifié contre l'issue et contre le code actuel, sur le pari qu'une issue bien cadrée fait converger le plan là où `rechallenge` tournait jusqu'à 44 itérations.

## Clear

- `delve` sert pour toutes les issues, depuis la conversation ou depuis une issue existante ; il s'arrête quand il ne reste aucune question ouverte et que les zones d'ombre sont fermées, ou quand l'utilisateur clôt, et n'écrit sur GitHub qu'après un accord explicite.
- Le brainstorm a lieu au début de `delve`, seulement si l'intention est floue : aucun objectif vérifiable, ou des zones d'ombre qui portent sur le pourquoi. `delve` le déclenche de lui-même, et le brief qui en sort sert directement de point de départ à la spec, sans être conservé à part.
- Le brainstorm n'a sa place ni entre les deux alias, ni dans `ground` : `ground` ne rouvre jamais l'intention et, si l'issue s'avère fausse, s'arrête et renvoie vers `delve`.
- `ground` remplace `rechallenge` : il refuse une issue qui n'est pas prête (objectif ou critères d'acceptation absents, questions encore ouvertes), juge le plan contre l'issue et contre le code par des lectures dont il garde les preuves, s'arrête au premier tour sans deal-breaker et ne passe jamais à l'implémentation.
- L'hypothèse est réfutée si `ground` atteint le plafond de tours sur une issue que `delve` a rendue propre ; elle tient si `ground` s'arrête en 1 à 3 tours avec au moins un deal-breaker réel prouvé.
- L'essai porte sur 2 ou 3 issues réelles de tailles différentes, dont une grosse comparable au plan #11, avant de juger.

## Assumed

- Plafond de 5 tours pour `ground`, avec une pause et un rapport : un garde-fou local contre une boucle sans témoin.
- L'issue est l'unique référence ; la spec et le rapport de zones d'ombre sont des brouillons, supprimés après l'écriture de l'issue.
- `gh` est appelé en direct plutôt que `aidd-vcs:04-issue-create`, dont le gabarit met le plan dans l'issue.
- Un bug passe par `aidd-pm:09-defect` (Attendu / Obtenu / Reproduction) plutôt que par spec et zones d'ombre.
- « rechallenge » reste un déclencheur qui renvoie vers `ground` jusqu'à la 7.0.0, d'où une version 6.4.0.

## Open

- Le choix des 2 ou 3 issues de l'essai, et lesquelles sont assez grosses pour mettre l'hypothèse à l'épreuve.

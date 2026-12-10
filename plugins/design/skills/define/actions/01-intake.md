# Intake

Détecter la nature de la source de design et router vers le bon chemin : extraction (maquettes) ou construction (brief).

## Inputs

- `source` (required) — ce que l'utilisateur fournit. Peut être :
  - un visuel : chemin d'image / screenshot, URL live, export Figma (JSON/CSS/images), CSS ou feuille de style existante
  - un dossier exporté par un outil de design : planches HTML, index JSON, jetons CSS, note de passation
  - un rendu ou une base de code existante : page locale, composant, markup ou styles dont le rendu fait foi
  - un besoin écrit : brief client, positionnement produit, user story — sans visuel à copier
- La grille de détection : `references/intake-questions.md`.

## Process

1. **Classer la source** :
   - Présence d'un artefact visuel exploitable (image, URL, Figma, CSS, dossier d'export d'outil de design) ou d'un rendu/code existant → chemin **extraction** (`02-extract`).
   - Seulement du texte décrivant un besoin, sans visuel → chemin **construction** (`03-construct`).
2. **Lever l'ambiguïté** quand les deux coexistent :
   - Un brief qui *mentionne* un visuel mais ne le fournit pas → demander le visuel ; s'il n'arrive pas, basculer en construction et noter l'hypothèse.
   - Un visuel accompagné d'un brief → l'extraction fait foi pour les valeurs ; le brief informe l'intention (à reporter en Foundations / Open questions). Router vers `02-extract`.
3. **Délimiter la portée** : une demande qui nomme un domaine d'un système existant passe en delta borné (`references/delta-scope.md § Activation`) ; sinon, set complet.
4. **Proposer le profil optionnel** : demander une fois si le projet veut injecter le profil mobile-first / a11y / no-emoji (`references/profile-mobile-first.md`). Ne l'imposer pas ; consigner la réponse pour `04-write-material`.
5. **Passer la main** à l'action choisie avec la source identifiée.

## Outputs

Une décision de routage explicite (`extract` ou `construct`), la source qualifiée, la portée (set complet, ou delta avec son domaine et l'état de la base), et le choix d'injection du profil optionnel.

## Test

Le routage est explicite et justifié ; un cas mixte (visuel + brief) est tranché sans ambiguïté ; la portée est consignée ; le profil optionnel est proposé une seule fois, jamais imposé.

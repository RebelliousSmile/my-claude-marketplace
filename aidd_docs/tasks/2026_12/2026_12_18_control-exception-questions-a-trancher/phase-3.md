---
status: done
---

# Instruction: documentation, version et contrôles du dépôt

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
├── .claude-plugin/
│   └── marketplace.json                  ✏️
└── plugins/
    └── overcode/
        ├── .claude-plugin/
        │   └── plugin.json               ✏️
        ├── .codex-plugin/
        │   └── plugin.json               ✏️
        ├── CHANGELOG.md                  ✏️
        └── docs/
            └── workflow.md               ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | relever la version `6.12.0` dans les trois manifestes | trois occurrences | cli |
| Happy path   | lancer `pnpm test` après les modifications | tous les gardes passent, dont `consistency.mjs` M1 | cli |
| Edge case    | comparer la version Codex à la version Claude | `6.13.0+codex.<horodatage>` accepté, un écart de version refusé | cli |
| Live         | après `/reload-plugins` ou en nouvelle session, armer `control watch`, provoquer une modification, lire la réponse du lot | le commentaire garde sa ligne `?` et ne se ferme pas sur « Questions à trancher » | user |

## Tasks to do

### `1)` Décrire la règle dans la documentation

> Que le guide du commentateur dise où vont les questions.

1. Dans `plugins/overcode/docs/workflow.md`, § « Commentateur — `control` », ajouter une phrase après la description du lot : les questions d'un lot restent dans sa ligne `?`, sans bloc final ; `recap` et `stop` suivent la règle générale de l'hôte.

### `2)` Passer la version à 6.13.0

> Un ajout de règle est un mineur (`CONTRIBUTING.md` § Versionnement).

1. `plugins/overcode/.claude-plugin/plugin.json` : `version` à `6.13.0`.
2. `plugins/overcode/.codex-plugin/plugin.json` : `version` à `6.13.0+codex.<horodatage du jour>`.
3. `.claude-plugin/marketplace.json` : la version du bloc `overcode` à `6.13.0` ; la version du marketplace reste `4.16.0`, elle bouge à la release.
4. `plugins/overcode/CHANGELOG.md` : entrée `## [6.13.0] — 2026-12-18`, section `### Added`, qui dit la règle, le périmètre (lot, rattrapage, `idle`) et les deux scénarios C9 et L10.

### `3)` Lancer les contrôles de contribution

> Rien ne part sans que les gardes du dépôt passent.

1. Lancer `pnpm test` depuis la racine, par la session qui exécute le plan (source : `CONTRIBUTING.md` § Avant de pousser, script de `package.json`), et corriger tout échec dû à ces changements.
2. Vérifier à la main que les JSON modifiés sont valides et que README plugin, `CHANGELOG.md` et version concordent.
3. Signaler que `validate_plugin.py` et `quick_validate.py`, cités par `CONTRIBUTING.md`, sont introuvables dans le dépôt et n'ont pas été lancés.
4. Vérifier en réel, après `/reload-plugins` ou en nouvelle session : armer `control watch`, provoquer une modification qui appelle une question, constater que la réponse du lot garde sa ligne `?` sans bloc « Questions à trancher » final. C9 et L10 jugent sur une consigne simulée et ne prouvent pas que la vraie règle globale est battue. Si le bloc apparaît, le dire sans conclure à un succès.
5. Dire que la règle de `SKILL.md` ne s'applique qu'après `/reload-plugins` ou une nouvelle session, et que le cache installé attend `claude plugin update`.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | `workflow.md` contient la phrase, dans la section Commentateur, sans autre modification |
| 2 | les trois manifestes affichent `6.13.0` (Codex avec son suffixe) et le `CHANGELOG.md` du plugin a l'entrée datée |
| 3 | `pnpm test` sort avec le code 0 ; l'absence des deux validateurs et la condition de prise en compte (`/reload-plugins`, nouvelle session, `claude plugin update`) sont écrites dans le compte rendu ; le constat de la vérification en réel y figure, réussi ou non |

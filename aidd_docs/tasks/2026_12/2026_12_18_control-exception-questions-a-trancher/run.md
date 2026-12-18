# Run: Exception « questions à trancher » pour `control`

## Run 1

- Head: `9430a19`
- Left: rien n'est committé (consigne du dépôt : pas de commit sans demande) ; la vérification en réel (phase 3, tâche 4) reste à faire après `/reload-plugins` ou en nouvelle session ; `validate_plugin.py` et `quick_validate.py` (cités par `CONTRIBUTING.md`) sont introuvables dans le dépôt, non lancés ; `claude plugin update` reste à lancer pour le cache installé

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | copie de `~/.claude/CLAUDE.md` dans le scratchpad (`CLAUDE.md.bak`), puis `diff` après édition | une seule ligne ajoutée (la puce d'exception), aucune autre puce touchée |
| 2.1 | `grep -c "CLAUDE.md" SKILL.md`, relecture de `version` et de la puce | 0 occurrence ; `version: 5.2.0` ; puce « La ligne `?` reste dans le lot » présente |
| 2.2 | liste des lignes de `commentary-scenarios.md` | C1 à C9, C9 cite la puce |
| 2.3 | liste des lignes de `lifecycle-scenarios.md` | L1 à L10, L10 cite la puce |
| 3.1 | relecture du diff de `workflow.md` | une phrase ajoutée dans § Commentateur |
| 3.2 | `grep 6.12.0` dans les trois manifestes, `JSON.parse` de chacun | aucune occurrence ; trois JSON valides ; `6.13.0`, Codex `6.13.0+codex.20261218090000`, entrée `[6.13.0] — 2026-12-18` du CHANGELOG |
| 3.3 | `pnpm test` depuis la racine | code 0, `consistency` et `control-watch` OK |
| 3.4 | vérification en réel après rechargement | non faite : demande une nouvelle session |

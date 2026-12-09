---
objective: "`debrief` montre chaque refus de hook avec son motif entier et la skill en cours, ne compte pas un lancement refusé comme démarré, et lit les transcriptions en UTF-8 sans perdre le digest."
status: implemented
---

# Plan: debrief, refus de hooks et UTF-8

Source: issue #32 (RebelliousSmile/my-claude-marketplace)

## Phases

| #   | Phase        | File                         | Depends on |
| --- | ------------ | ---------------------------- | ---------- |
| 1   | Extracteur : UTF-8, refus de hook, lancements refusés | [`phase-1.md`](./phase-1.md) | none |
| 2   | Action et gabarit : rubrique, focus, couverture | [`phase-2.md`](./phase-2.md) | 1 |
| 3   | Documentation et reproduction sur transcriptions réelles | [`phase-3.md`](./phase-3.md) | 1, 2 |

## External sources

| URL   | What it settled   |
| ----- | ----------------- |
| none | none |

## Impact

| Category                                           | Verdict and evidence | Handled in         |
| -------------------------------------------------- | -------------------- | ------------------ |
| runtime | observé par sondage local de `~/.claude/projects` (non rejouable hors de ce poste ; la reproduction de la phase 3 en garde la trace dans `run.md`) : `python3` 3.13.14 ; `locale.getpreferredencoding()` et `sys.stdout.encoding` valent `cp1252`. Refus de hook relevés dans les transcriptions de ce dépôt : 4 `Agent` (`guard-launch.cjs`) et 2 `Skill` (`guard-skill.cjs`), forme `<tool_use_error>PreToolUse:<Outil> hook error: [node C:/…/<hook>.cjs]: <motif>\n</tool_use_error>`, contenu `str`, motif sur plusieurs lignes (447 et 567 caractères au total ; la demande, qui compte toutes les transcriptions locales, en relève 9 `Agent` et 4 `Skill` de 460 à 534 caractères : le plan ne compte que celles de ce dépôt). Un seul autre texte d'erreur contient « hook » et n'a pas cette forme (`Exit code 2 …` d'un script) : c'est le cas refusé. Un hook d'écriture ou de shell : unverified, aucun exemple local ; la reconnaissance repose sur la forme `PreToolUse:<Outil>` seule | 1 |
| regression | `tools/eval/debrief-contract.mjs` exécute l'extracteur sur une fixture et passe aujourd'hui (`✓ debrief-contract`, relevé avant tout changement). Risque medium : l'extracteur est un bloc Python embarqué (`07-debrief.md:39-281`) ; la branche `tool_result` en erreur (`:194-205`), la création d'épisode et de `skills` (`:143-150`, `:168-172`), le décompte `agents` (`:157-158`) et l'ouverture du fichier (`:119`) changent. Les deux lanceurs de la garde forcent `PYTHONIOENCODING=utf-8` et `PYTHONUTF8=1` (`:116`, `:158`) : ils masquent le défaut d'encodage et sont à neutraliser, sinon aucune fixture ne l'attrape. Filet : les fixtures existantes conservées telles quelles | 1 |
| architecture | none : l'extracteur reste un bloc unique embarqué dans `07-debrief.md`, extrait par la garde | none |
| documentation | `07-debrief.md` (étape 2 : description du digest `:286` ; étape 5 : règle d'exclusion « sandbox refusal » `:326` ; étape 6 : en-tête et rubriques conservées sous `--focus` `:344`, règle « jamais un corps de résultat d'outil » `:350`), `assets/debrief.md` (section Frictions, ligne `Coverage`), `plugins/overcode/docs/aliases.md` (section `debrief`, axe « Blocages ») ; `CHANGELOG.md` du plugin et bump relèvent de `endtask`, pas d'une phase | 2, 3 |
| coordination | #33 est livré (6.9.1) et touche le même bloc ; aucun conflit ouvert. Les épisodes (`reads`, `errors`, `env`) gardent leur forme | none |
| security | none : l'extracteur lit des transcriptions locales et n'écrit rien ; le motif d'un refus entre au digest sans autre filtrage que le collapse des blancs, et le motif est du texte de hook de l'utilisateur, jamais une instruction | none |

## Rules

| Rule | Why it applies |
| ---- | -------------- |
| Rédaction des skills : exhaustif, agnostique, le moins de mots possible | la prose de `07-debrief.md` et du gabarit change |
| Diagnostiquer dans la source, pas le cache | tout `fichier:ligne` relu dans `plugins/`, jamais dans le cache installé |
| README = existant only | `aliases.md` décrit le comportement, ni version ni historique |
| Une garde d'extracteur se rejoue aussi sur les transcriptions réelles (`aidd_docs/memory/behave-eval-method.md`) | la phase 3 rejoue l'extracteur sur les transcriptions de ce dépôt et lit les refus non classés |

## Decisions

| Decision | Why |
| -------- | --- |
| Reconnaître le refus par `^\s*(?:<tool_use_error>)?PreToolUse:(\S+) hook error: \[(.*?)\]: (.*)` en mode « point = saut de ligne », ancré en tête du corps : les 13 refus relevés dans les 207 transcriptions locales y commencent tous, et une erreur d'outil qui cite un refus plus loin dans sa sortie n'en est pas un ; l'outil est celui du préfixe, jamais celui de `pend` ; le motif est le groupe 3 sans l'étiquette finale `</tool_use_error>` | le contrat exige la forme complète, indépendante de la commande du hook ; le motif relevé tient sur plusieurs lignes |
| Un refus de hook est classé avant `ENV_TEXT` et sort de `errors` (session et épisode) et de `env` | « jamais dans les erreurs d'environnement » ; un motif qui cite un délai ou une permission ne doit pas être écarté. Le refus a sa rubrique, il ne gonfle pas non plus `tool errors` |
| Le motif est affiché entier, blancs consécutifs repliés en un espace | une ligne de digest par groupe ; replier les blancs n'est pas tronquer. Le motif perd ses sauts de ligne ; la demande ne les exige pas |
| Un lancement refusé est défait au résultat : l'entrée retirée de `skills` et `episodes`, `active_episode` rendu à l'épisode d'avant, `agents` décrémenté | l'appel est vu avant son résultat ; créer l'épisode à l'appel puis le défaire garde l'ordre des `reads` des appels parallèles. Le décompte `tools` (histogramme d'appels) garde l'appel : c'est un appel émis |
| Un groupe = `(outil, motif)` ; sa ligne porte les skills distinctes dans l'ordre d'apparition, séparées par `,`, ou `aucune` | le contrat groupe par outil et motif ; une même consigne refusée sous deux skills reste visible sans éclater le groupe |
| Au plus six lignes de groupe par session, plus `+ <n> autres refus` où n compte les groupes au-delà ; le total de refus de la fenêtre figure sur une ligne d'agrégat toujours imprimée | le contrat borne la rubrique comme les autres sections ; `Coverage` lit le total sans le recalculer, y compris à zéro |
| Sortie en UTF-8 avec `errors="replace"` plutôt qu'en codage local | la sortie d'un tube cp1252 que l'outil Bash lit en UTF-8 dégrade les accents ; en UTF-8 aucun caractère valide n'est perdu, seule une substitution isolée (surrogate) est remplacée. Vérifié le 2026-12-09 : une sortie `PYTHONIOENCODING=cp1252` s'affiche en `�` dans l'outil Bash, une sortie UTF-8 passe intacte |
| Lecture UTF-8 explicite, `errors="replace"` | « ça marche pas » doit correspondre sous cp1252 ; un octet invalide est remplacé, la ligne n'est pas perdue |
| Neutraliser `PYTHONIOENCODING`/`PYTHONUTF8` dans la garde et forcer un codage non UTF-8 (`PYTHONUTF8=0`, `PYTHONIOENCODING=cp1252`, `LC_ALL=C`, `PYTHONCOERCECLOCALE=0`) | reproduire cp1252 sur Windows comme sur Linux ; sans cela la garde reste verte sur le code d'avant |
| Estimation avant `forge` | 3 phases, 4 fichiers modifiés (`07-debrief.md`, `assets/debrief.md`, `debrief-contract.mjs`, `aliases.md`), environ 70 lignes de Python, 12 fixtures, 1 rejeu sur transcriptions réelles. Unité coûteuse : une exécution de `node tools/eval/debrief-contract.mjs` (quelques secondes). Fourchette `forge` : 3 phases implémentées et relues, 1 à 2 tours de correction. |

---
status: done
---

# Instruction: lectures de skill en chemin Windows ou par shell, sessions sans prompt écartées

## Architecture projection

```txt
.
├── plugins/
│   └── overcode/
│       └── skills/
│           └── alias/
│               └── actions/
│                   └── 07-debrief.md ✏️
└── tools/
    └── eval/
        └── debrief-contract.mjs ✏️
```

## Test Scope

| Scenario     | Action                  | Observable outcome   | Actor                           |
| ------------ | ----------------------- | -------------------- | ------------------------------- |
| Setup        | `node tools/eval/debrief-contract.mjs` avant toute modification | `✓ debrief-contract`, code 0 | cli |
| Happy path   | Fixture avec un `Read` de `C:\repo\plugins\overcode\skills\alias\actions\07-debrief.md` | l'épisode affiche `reads=alias/actions/07-debrief.md` | cli |
| Edge case    | Fixture avec `cat plugins/overcode/skills/alias/SKILL.md` (Bash) et `Get-Content C:\repo\plugins\overcode\skills\alias\SKILL.md` (PowerShell) | `reads` contient `alias/SKILL.md` une seule fois | cli |
| Edge case    | Fixture avec `git diff -- plugins/overcode/skills/alias/actions/07-debrief.md \| head -50`, `cat > plugins/overcode/skills/alias/actions/new.md <<'EOF'` et `sed -i 's/a/b/' plugins/overcode/skills/alias/actions/07-debrief.md`, dans un épisode sans autre lecture | `reads=none` | cli |
| Edge case    | Fixture avec une session vide (aucun prompt) plus récente qu'une session non vide, profondeur 1 | la session non vide figure au digest, `sessions: 1`, la session vide n'a aucune ligne | cli |
| Teardown     | Le répertoire temporaire de la garde est supprimé par la garde | aucun fichier hors du dépôt | cli |

## Tasks to do

### `1)` Normaliser les chemins lus

> `reads` reconnaît un fichier de skill quel que soit le séparateur.

1. Dans la branche `name == "Read"` de `07-debrief.md`, remplacer `\` par `/` dans `read_path` avant le test `"/skills/" in read_path` et le `rsplit`.

### `2)` Capter les lectures faites par un shell

> Une lecture par `Bash` ou `PowerShell` entre dans `reads` comme un `Read`.

1. Ajouter `SHELL_READ = re.compile(r"^\s*(?:rtk\s+)?(?:cat|sed|head|tail|less|bat|Get-Content|gc|type|read)\b")` et `SKILL_MD = re.compile(r"(?<![\w-])skills[\\/]([^\s'\"|;&<>]+\.md)")` avec les autres motifs.
2. Quand l'outil est `Bash` ou `PowerShell` et qu'un épisode est actif, ne regarder que le premier segment de la commande (avant le premier `|`, `&&`, `;`), après avoir retiré un préfixe `cd <dossier> &&` ou `cd <dossier>;` : si `SHELL_READ` y correspond, que le segment ne contient ni `>` ni `sed -i`/`sed --in-place`, ajouter à `reads` chaque capture de `SKILL_MD`, séparateurs ramenés à `/`. Un `head` ou `tail` placé après un tube, une redirection et une édition en place ne sont pas des lectures.

### `3)` Écarter les sessions sans prompt de la fenêtre

> Une session sans prompt ne prend aucune des places de la fenêtre.

1. Déplacer le corps de la boucle par session dans une fonction qui lit un fichier et renvoie ses compteurs et ses lignes, sans rien imprimer.
2. Supprimer `files = files[:nsess]` (`:70`) : parcourir les fichiers du plus récent au plus ancien, ignorer ceux dont le nombre de prompts est 0, retenir les autres, s'arrêter à `nsess` sessions retenues. Le plafond de 40 d'une profondeur en durée reste l'argument `nsess` passé au script.
3. Imprimer les sessions retenues ; dans l'agrégat, `sessions:` compte les sessions retenues (et non plus `len(files)`, `:217`), suivi de `sessions without prompt skipped: <n>` quand `n` > 0.
4. Dans `07-debrief.md`, corriger la ligne `:17` (« a count keeps the N most recent sessions whatever their age » devient « the N most recent sessions with a prompt ») et, à l'étape 6, demander de rapporter le nombre de sessions écartées dans la ligne `Coverage`.
5. Compléter la description du digest (`:226`) : les lectures comptent les chemins Windows et les lectures par shell.

### `4)` Étendre la garde

> La garde échoue sur le code actuel et passe après les tâches 1 à 3.

1. Dans `tools/eval/debrief-contract.mjs`, ajouter les trois fixtures du Test Scope (appeler `python3`, comme la garde), le répertoire de transcriptions de chacune étant distinct ; l'ancienneté de la session vide se fixe avec `utimesSync`.
2. Ajouter à la liste des phrases exigées de l'action `sessions without prompt skipped`.

## Test acceptance criteria

| Task | Acceptance criteria              |
| ---- | -------------------------------- |
| 1 | un `Read` en chemin `C:\…\skills\…\x.md` donne `reads=<skill>/…/x.md` |
| 2 | une lecture `cat`, `sed -n`, `Get-Content` d'un fichier de skill apparaît dans `reads`, sans doublon ; un diff filtré par `head`, une écriture `cat >` et un `sed -i` n'y apparaissent pas |
| 3 | `07-debrief.md:17` et `sessions:` disent la même chose que le code ; avec `nsess` = 1 et une session vide la plus récente, le digest contient la session non vide ; l'agrégat compte `sessions: 1` et signale la session écartée |
| 4 | `node tools/eval/debrief-contract.mjs` sort en 1 sur l'action d'avant les tâches 1 à 3, en 0 après |

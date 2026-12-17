---
name: alias
description: Fires a pre-crafted workflow prompt for recurring project operations. Use for plan/review chains, project snapshots, session retrospectives, or visual reconciliation. Do NOT use for custom workflows or when direct control over each step is required.
author: François-Xavier Guillois
version: 4.12.0
vibe_version: ">=1.0.0"
permissions:
  - bash
  - files
tags:
  - workflow
  - shortcuts
  - automation
  - workflows
  - productivity
---

Read [host portability](../../references/host-portability.md) before resolving plugin files, invoking sibling skills, or persisting project guidance.

# Alias

Expands a short command into a well-crafted, pre-authored prompt that chains aidd skills. Each alias carries the exact instruction sequence for a recurring workflow — call it once, it fires the right prompt.

## Available actions

| #   | Action        | Role                                                                           | Input                        |
| --- | ------------- | ------------------------------------------------------------------------------ | ---------------------------- |
| 01  | `ground`      | Issue → plan → challenge against the issue and the current code, until a round finds no deal-breaker (5 rounds at most) | `#N`, else the current task in context |
| 02  | `endtask`     | Commit → resolve implemented plan directory → learn (auto) → merge/push → changelog → push tags → close issue → safe worktree/branch cleanup | current branch + optional issue number |
| 03  | `bump-plugin` | Bump version + description across plugin.json and marketplace.json → verify → commit → push | plugin name + version or bump type |
| 04  | `previously`  | Documentary catch-up — previous conversations + `aidd_docs/` movement + git state, no build and no audit | optional depth (commit count or duration like 7d), `--backlog <file.md>`, and optional `--milestone`/`--ml <title>` |
| 05  | `gitit`       | Init git dans `R` + dépôt distant **privé** via gh (si absent) + commit + pull + push + tag SemVer si un push a eu lieu | dossier cible `R` (défaut CWD) `[--public]` |
| 06  | `mirror`      | Image deux navigateurs côte à côte → diff texte + style → corrections via le contrat agent `design/agents/copycat.md` | image (chemin ou collée) + optionnel `--ref right` |
| 07  | `debrief`     | Rétrospective de méthode, qualité bornée des skills et usage des tokens via AIDD telemetry quand il est actif | profondeur optionnelle (sessions ou durée), `--scope`, `--focus`, `--skill`, `--save <file.md>` |
| 08  | `verify-prod` | Vérification en production, au navigateur, d'une liste fermée d'issues sous un goal borné (sorties prévues, deux essais, écriture seulement autorisée, nettoyage, rapport vérifié / non prouvé) | numéros d'issues + `--base-url`, `--allow-write <#issue>`, `--recipes <fichier>` |
| 09  | `delve`       | Subject or issue → spec draft → shadow areas → standing answers → one grid for the user → issue carrying the contract, created after agreement or rewritten directly on `#N` | subject in context or `#N` |
| 10  | `forge`       | Plan → implement → review and challenge the diff against the issue → correction phases in the same plan, until a round finds no blocking defect (3 corrections at most) | `#N`, else the plan in context |
| 11  | `cvs8`        | Current git repository → two long-lived branches (production, development) and its main worktree alone, locally and on the remote: inventory, lossless deletions, the rest submitted one by one, report | none (current repository) |

## Default flow

Trigger-to-action mapping:

- "ground", "alias ground", "ground #<n>", "valide le plan de l'issue <n> contre le code", "plan and challenge", "plan then challenge", "plan with challenge" → `ground`
- "rechallenge", "alias rechallenge", "rechallenge #<n>" → `ground` (former name, removed in 7.0.0)
- "end task", "close task", "endtask", "alias endtask", "commit and release", "wrap up this task", "finish the task", "end plan", "close plan", "endplan", "merge the plan branch", "archive the plan", "finish the plan branch" → `endtask`
- "bump plugin", "release plugin", "bump-plugin", "alias bump-plugin", "monter en version", "bumper le plugin", "release <plugin>" → `bump-plugin`
- "where are we in the project", "catch me up", "what's the current project state", "project snapshot", "previously", "alias previously" → `previously`
- "gitit", "alias gitit", "git it", "init le dépôt git", "crée le dépôt git", "versionne ce dossier", "crée et pousse le dépôt", "git init + remote + push" → `gitit`
- "mirror", "alias mirror", "comparer les deux navigateurs", "corriger les différences maquette", "aligner l'implémentation sur la maquette", "réconcilier mockup vs impl", "trouve les différences dans l'image", "corrige les écarts visuels" → `mirror`
- "debrief", "alias debrief", "rétrospective", "retro", "qu'est-ce qui a bloqué", "où est-ce que j'ai perdu du temps", "comment j'utilise les skills", "analyse la qualité de mes skills", "analyse mon usage des tokens", "analyse mes conversations", "axes d'amélioration", "post-mortem des sessions", "what slowed us down", "how did we work" → `debrief`
- "verify-prod", "alias verify-prod", "vérifie en production", "vérifie la résolution en prod", "teste les correctifs en production avec Claude in Chrome", "verify the fixes in production", "check the issues are fixed in prod" → `verify-prod`
- "delve", "alias delve", "delve #<n>", "le sujet est mûr, crée l'issue", "transforme la discussion en issue", "cadre l'issue", "turn this discussion into an issue", "the subject is ripe, write the issue" → `delve`
- "forge", "alias forge", "forge #<n>", "implémente puis review et challenge", "implémente le plan de l'issue <n> jusqu'à ce qu'il tienne", "implement then review and challenge", "implement review challenge loop" → `forge`
- "cvs8", "alias cvs8", "aligne le dépôt sur deux branches", "nettoie les branches et les worktrees du dépôt", "ne garde que dev et prod", "supprime les branches fusionnées et les worktrees restants", "clean up the repo branches and worktrees", "keep only the dev and prod branches" → `cvs8`

## Transversal rules

- Preserve each pre-crafted prompt's semantics and ordering. Translate only host syntax: `$plugin:skill` on Codex, `/plugin:skill` on Claude Code, and native capability names for tools.
- No user confirmation is needed between steps unless the action explicitly requires it.
- If the required context (task description, plan file) is missing, ask for it before firing.
- Between steps, one line per step: what ran and what came out. A delegated skill's output is neither repeated nor commented.
- Every question the run leaves to the user (a To decide without a recommendation, a stop that needs a choice, a finding only the user can settle) closes the final message, after the report, under a heading *Questions to settle* in the user's language, numbered. Each reads without the run above it: its subject (`file:line`, plan section or issue line), what is at stake, the options with the recommended one and why, what each answer changes. A question asked mid-run takes the same form. No question left: no heading.

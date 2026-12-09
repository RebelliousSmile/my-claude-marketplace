---
name: audit
description: >-
  Audit a detected PHP stack by delegating review with the applicable framework and capability pivots.
author: François-Xavier Guillois
version: 0.12.0
vibe_version: ">=1.0.0"
permissions:
  - bash
  - files
tags:
  - backend
  - php
  - audit
---

Read [host portability](../../references/host-portability.md) before resolving plugin files, invoking sibling skills, or persisting project guidance.

# sc-php Audit

PHP code quality audit — detects applicable pivots via sniff and delegates to `aidd-dev:04-audit`.

## Available actions

| # | Action | Role | Input |
|---|--------|------|-------|
| 01 | `audit` | Detect stack → load pivots → invoke aidd-dev:04-audit (code-quality) | project path `[--scope <element>[,<element>…]]`, elements relative to `wp-content/` |

## Default flow

Single action: `audit`.

## Conceptual model

- audit is a read-only orchestrator: it detects, loads, checks and delegates — it never writes to `.claude/rules/`
- It reads the last `code-quality.md` of the project as the previous audit, and never writes it; the resumption of its findings is delegated to `aidd-dev:04-audit`, the receipt only copies the count
- On a second pass of the day, the delegation overwrites today's report: it is not made without the user's confirmation
- On WordPress, its own deterministic check (`tools/fse-lint.mjs`, run from the plugin with Node, standard output only) reads the block patterns of the themes in scope; its findings go into the delegated report
- The PHP knowledge lives in the plugin (`skills/sniff/references/capabilities/`) — loaded at runtime, not pre-installed
- `aidd-dev:04-audit` is the analysis engine — audit provides the acceptance criteria (pivots), AIDD audit provides the findings

## Transversal rules

- Never invoke `02-install-pivots` — audit is read-only.
- Never install any file to `.claude/rules/` or any project directory.
- Never copy the pattern check into the project, and never redirect its output to a file.
- Never write or modify a previous audit; never delegate on a second pass of the day without confirmation.
- Always invoke `01-scan` first to get the pivot manifeste before loading references.

## Actions

```markdown
@actions/01-audit.md
```

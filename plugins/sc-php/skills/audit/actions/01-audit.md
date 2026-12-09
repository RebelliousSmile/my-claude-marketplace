# Audit

Orchestrate a PHP code quality review: detect applicable pivots, load them from the plugin, and delegate analysis to `aidd-dev:04-audit`.

## Transversal rules

- Invoke `01-scan` only — never `02-install-pivots`. Audit is read-only.
- Never install any file to `.claude/rules/` or any project path.
- All knowledge is read from `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/` at runtime.

## Process

### Step 1 — Detect stack and scope (invoke 01-scan only)

Run sniff `01-scan` on the project, with caller `audit` and, when `--scope <element>[,<element>…]` is passed (elements relative to `wp-content/`), that list, to detect the stack and obtain the pivot manifeste.

**Important**: invoke `01-scan` only — do not invoke `02-install-pivots`. Audit never triggers side effects.

Output: pivot manifeste listing applicable capability reference paths (e.g. `php/solid.md`, `data/eloquent.md`, `testing/bruno.md`, etc.)

When the scan aborts for lack of a PHP project, relay its message and stop.

When `--scope` is passed and the scan output has no `WordPress scope` block, stop, without delegation:
```
❌ sc-php audit — --scope needs a wp-content/ directory
Run /sc-php:audit without --scope.
```

### Step 2 — Load capability pivots

For each capability pivot path in the manifeste, read the corresponding reference file:

```
${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/<pivot-path>
```

Example: for `data/eloquent.md` → read `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/data/eloquent.md`

Collect all loaded pivot contents into an acceptance criteria document. Structure it as:

```
PHP Code Quality Criteria — sc-php

## PHP SOLID violations
<content of php/solid.md>

## Bruno test conventions   (only if testing/bruno.md was in the manifeste)
<content of testing/bruno.md>

## WordPress SSR block authoring   (only if wordpress/ssr.md was in the manifeste)
<content of wordpress/ssr.md>

## WordPress FSE pattern authoring   (only if wordpress/fse-patterns.md was in the manifeste)
<content of wordpress/fse-patterns.md>

## PrestaShop custom code   (only if prestashop/platform.md was in the manifeste)
<content of prestashop/platform.md>

[...additional capability pivots from manifeste...]
```

### Step 3 — Identify review targets

From the `01-scan` output, identify PHP source directories:
- Laravel: `app/Http/Controllers/`, `app/Models/`, `app/Services/`, `app/Repositories/`
- Symfony: `src/Controller/`, `src/Entity/`, `src/Service/`, `src/Repository/`
- WordPress: each element retained by the scan's `WordPress scope` block, under its path (`wp-content/themes/<slug>/`, `wp-content/plugins/<slug>/` or `wp-content/plugins/<file>.php`, `wp-content/mu-plugins/<entry>`), with no other WordPress or Generic target; without a block, the Generic rule
- PrestaShop: project modules (`modules/<prefix>_*/`), `override/`, the child theme — never core, stock theme or marketplace modules
- Generic: check `composer.json` `autoload.psr-4` for custom source roots
- Always exclude: `vendor/`

These form the `review_target` for the AIDD audit.

On `WordPress scope: empty` with no other framework target, stop here, without delegation:
```
❌ sc-php audit — nothing to audit in wp-content/
<the scan's WordPress scope block>
FSE lint: not run — scope empty
Name what to audit: /sc-php:audit --scope <element>[,<element>…]
```

### Step 3b — Lint block patterns (WordPress only)

A read-only check of the block patterns of the themes in scope, run from the plugin before the delegation.

List the `patterns/**/*.php` files of each `themes/<slug>` retained by the `WordPress scope` block, outside `vendor/` and `node_modules/`. Do not run the check when a case below applies, and keep for the receipt the line of the first that does:
- there is no `WordPress scope` block: `FSE lint: not run — no WordPress scope`;
- the scope is empty: `FSE lint: not run — scope empty`;
- no file is listed: `FSE lint: not run — no pattern in scope`.

Otherwise run it with every retained theme, and read its standard output directly, never through a file:

```bash
node "${SC_PHP_PLUGIN_ROOT}/skills/audit/tools/fse-lint.mjs" --project <project> themes/<slug> …
```

It prints JSON: the `files` checked, the `findings` (`level` `error` or `minor`, and a report `row`) and the `unverified` parts (`file`, `line`, `reason`).

When `node` is missing or the command exits non-zero, continue the audit: the result is `FSE lint: not run — <cause>`, then one `non vérifié: <file> — <cause>` line per listed pattern.

### Step 3c — Previous audit

A read-only lookup of the last `code-quality` report, run before the delegation. Nothing is written to it, ever.

List the folders `aidd_docs/tasks/<yyyy_mm>/<yyyy_mm_dd>_audit/` of the project that hold a `code-quality.md`. Take the most recent by folder name, today's folder included; a folder without a `code-quality.md` (another pillar only) is skipped. Keep for the receipt the line of the first case below that applies:
- no such folder: `Previous audit: none — no previous audit`;
- its `code-quality.md` has no `## Findings` section holding a table with a `Location` column: the report is unusable and treated as absent, `Previous audit: <path> — unusable, no Findings table with a Location column`; no instruction of reprise follows;
- no row is kept (see below): `Previous audit: <path> — no finding in scope`; nothing is resumed or counted fixed, no instruction of reprise is passed and no count line is expected;
- otherwise: `Previous audit: <path>`.

A row is kept when the file of its `Location` (backticks removed, cut at the first `:`) equals a Step 3 target path or lies under it. A row on any other file is left out: not passed, not counted.

### Step 3d — Second pass of the day

Applies when today's folder `aidd_docs/tasks/<yyyy_mm>/<yyyy_mm_dd>_audit/` already holds a `code-quality.md`: the delegation would overwrite it, and the write cannot be undone afterwards. That report is read as the previous audit (Step 3c).

1. Resolve `aidd-dev:04-audit` and its `code-quality` pillar first. When either is unavailable, stop as Step 4 does, with no question.
2. Put in the receipt that today's folder will be overwritten, and ask the user to confirm before Step 4. No copy of the report is set aside: the `Location` of the rows it holds stays the reference of the renvois.
3. On a refusal or no answer, stop before Step 4: no delegation, nothing written, and say that the folder of the first pass is intact.

### Step 4 — Delegate to aidd-dev:04-audit

Resolve `aidd-dev:04-audit` from the host's available-skills catalogue and read its complete
`SKILL.md`. Invoke its `code-quality` pillar with:

- the PHP review targets identified in Step 3 as the audit scope;
  With a `WordPress scope` block, `code-quality` takes one directory or glob: pass one brace glob naming every target, directories ending in `/**` (`wp-content/{themes/<slug>/**,plugins/<slug>/**,plugins/<file>.php,mu-plugins/<file>.php,mu-plugins/<directory>/**}`); a single target is passed as its Step 3 path, without braces or `/**`. The report's `Scope` line quotes that value as passed;
- an instruction to exclude every `vendor/` directory under that scope;
- the capability pivots loaded in Step 2 as supplementary, stack-specific lenses;
- an instruction that every loaded pivot be accounted for either by a concrete finding, a
  "reviewed — no finding" coverage note, or an "unscannable" coverage note with its reason;
- when the check ran, its `row` lines, with an instruction to copy each one unchanged into the report's `Findings` table, in severity order, and to count it in the report header;
- when the check ran, its `files` and `unverified` lists, with an instruction that on those files, outside the `unverified` parts, the pivot lenses do not repeat its checks (`Title`, `Slug`, `Categories` and `Inserter` headers, slug against filename, duplicate slug within a theme, block delimiters, attribute JSON, text in `wp:html`, bare `li` in `wp:list`): they review the `unverified` parts and every other rule. Every row stays, even where a pivot carve-out would exempt its case;
- when Step 3c kept rows: the path of the previous report and, for each kept row, its `Location` and `Issue`, with these instructions:
  - a finding whose same defect is still in the same file, whatever its line or severity, is resumed by a renvoi: its `Issue` cell holds the path of the previous report and the previous `Location`, the text not copied;
  - a kept row whose defect is gone, judged by rereading the code, is not listed among the open findings: it is recorded as a list line under `Coverage`;
  - `Coverage` also carries one list line with the count `<n> repris, <m> corrigés, <k> nouveaux`; a finding with no equivalent among the previous rows is new;
  - no column and no heading is added: the validator rejects them.

Preserve the AIDD audit's own report schema and artifact path. Do not introduce a retired reviewer agent type or impose a second scoring rubric on the delegated report.

If the package, canonical skill, or `code-quality` pillar is unavailable, stop the delegation,
name the missing capability, and return no substitute generic audit. No report is written then: give the Step 3b result in the response, with its `row` lines.

### Step 5 — Present results

Read the resulting `code-quality.md` artifact. Return its path and a compact delegation receipt
that maps every loaded pivot to `finding`, `reviewed — no finding`, or `unscannable`. Do not
copy the report into a competing local report format.

The receipt carries the `Previous audit:` line of Step 3c and, when Step 3d applied, the overwrite line. When rows were kept, it carries the `<n> repris, <m> corrigés, <k> nouveaux` line copied from the report's `Coverage`, or `décompte non fourni` when the report has none; the count is never computed here.

On a WordPress project, end the receipt with the Step 3b result: either the counts by level and the number of `files`, followed by one line per `unverified` entry, or its `not run` lines.

## Output format

```text
🔍 sc-php audit — PHP code quality

Pivots loaded: <n>
Review scope: app/Http/Controllers/, app/Models/, app/Services/
<the scan's WordPress scope block, verbatim, when it has one>
Delegated to: aidd-dev:04-audit / code-quality
Artifact: <aidd_docs/tasks/.../code-quality.md>
Previous audit: <aidd_docs/tasks/.../code-quality.md> | none — no previous audit | <path> — unusable, <reason> | <path> — no finding in scope
Overwrite: <today's folder, confirmed>   (second pass of the day only)
Reprise: <n> repris, <m> corrigés, <k> nouveaux | décompte non fourni   (only when rows were kept)

Pivot receipt:
  <pivot-path>  <finding | reviewed — no finding | unscannable>

FSE lint: <n> erreur(s), <m> remarque(s) mineure(s) sur <f> pattern(s)   | not run — <reason>   (WordPress only)
  non vérifié: <file>:<line> — <reason>
```

# Scan

> **OUTPUT FORMAT — enforced before any processing:**
> The output of this action MUST use the exact plain-text format defined in the [Output](#output) section below.
> **Markdown tables are strictly forbidden.** Use `✅ / ❌` lines with indentation, exactly as shown in the template.

Detect project capabilities, map them to PHP knowledge pivots, and emit a pivot manifeste for use by `02-install-pivots` and `/sc-php:audit`.

## Input

- Project path.
- Optional caller: `audit`.
- Optional list of elements, relative to `wp-content/`: `themes/<slug>`, `plugins/<slug>`, `plugins/<file>.php`, `mu-plugins/<entry>`.

## Process

### Step 1 — Read project manifests

Check for the following files (in order of priority):

1. `composer.json` — parse `require` and `require-dev` sections
2. `artisan` — presence alone means Laravel
3. `bin/console` — presence alone means Symfony
4. `wp-config.php` — presence means WordPress
5. `wp-content/` directory — presence means WordPress
6. `classes/PrestaShopAutoload.php`, `config/defines.inc.php` (at the root or under one subdirectory) or a Compose file using the `prestashop/prestashop` image — presence means PrestaShop

If none of these exist, abort:
```
❌ sc-php sniff — no PHP project detected
   Expected: composer.json, artisan, bin/console, wp-config.php, wp-content/, or a PrestaShop sentinel
   Aborting.
```

### Step 2 — Classify framework

| Signal | Framework |
|---|---|
| `laravel/framework` in composer.json, or `artisan` present | Laravel |
| `symfony/http-kernel` or `symfony/framework-bundle` in composer.json, or `bin/console` present | Symfony |
| `roots/sage`, `wp-config.php`, or `wp-content/` present | WordPress |
| `classes/PrestaShopAutoload.php` or `config/defines.inc.php` at the root or under one subdirectory (e.g. `prestashop/`), `prestashop/prestashop` image in a Compose file, or a module main class `extends Module` under `modules/` | PrestaShop |

PrestaShop ships `bin/console` and Symfony packages: when PrestaShop is detected, report Symfony as `part of PrestaShop` and do not install the Symfony perf pivot. In an allowlist repository the core may be absent from Git; the Compose image or project modules are then the signal.

A project may match multiple (e.g. Laravel + HTMX).

### Step 2b — Scope WordPress elements

Only for WordPress with a `wp-content/` directory; without one (Sage, Bedrock), skip this step.

Elements:
- every directory of `wp-content/themes/`, with or without `style.css`
- every directory of `wp-content/plugins/`, and every `*.php` file there with a `Plugin Name:` header
- every `*.php` file and every directory of `wp-content/mu-plugins/`

Retain, by the first case that applies:
1. **`list`** — a list is passed: exactly the listed elements. Read neither git nor update sources. A listed element missing on disk is `absent`.
2. **`git`** — `git -C <project> rev-parse --is-inside-work-tree` succeeds: the elements that `git -C <project> ls-files -- wp-content/themes wp-content/plugins wp-content/mu-plugins` lists, as the path itself or under it (a submodule is listed at its own path only); then drop `themes/twenty*` and third-party elements.
3. **`no git`** — every element, then drop `themes/twenty*` and third-party elements.

**Third-party:** an `Update URI` header whose value carries a host, read in the plugin's file carrying `Plugin Name:` or in the theme's `style.css`. Field names are those WordPress fixes: `Plugin URI`, `Theme URI`, `Author URI`, `readme.txt` and `Update URI: false` decide nothing.

Output block, plain text. Name retained and absent elements; give excluded ones as counts per reason only, each counted once (untracked first), with no `Excluded` line in `list` mode:
```
WordPress scope: <list | git | no git>
  ✅ <element> (<listed | tracked by git | no external update source>)
  ❌ <element> — absent
  Excluded: <n> twenty*, <n> update source, <n> untracked by git
```
Nothing retained: the first line is `WordPress scope: empty`; keep the other lines.

### Step 3 — Classify data layer

| Signal | Data layer |
|---|---|
| `illuminate/database` or `laravel/framework` in composer.json | Eloquent ORM |
| `doctrine/orm` or `doctrine/dbal` in composer.json | Doctrine ORM |

### Step 4 — Detect frontend bridge

| Signal | Capability |
|---|---|
| `htmx` in any composer requires, or `hx-get`/`hx-post`/`hx-swap`/`hx-target` found in template files (*.blade.php, *.twig, *.html) | HTMX hybrid |

To detect HTMX from templates: search for `hx-get`, `hx-post`, `hx-swap`, or `hx-target` in template files within the project. Limit search to 200 files.

### Step 4b — Detect testing harness

Check the project root for:
- A `bruno/` directory (presence alone is sufficient)
- Any `*.bru` files at the project root level (limit search to 100 files)

If either signal is found, enable the `testing/bruno.md` capability pivot.

### Step 4c — Detect FSE block patterns (WordPress only)

Enable the `wordpress/fse-patterns.md` capability pivot when a theme retained by Step 2b, or its parent, carries a `theme.json` or at least one `patterns/*.php`.

The parent is the `wp-content/themes/` directory named by the `Template:` header of the theme's `style.css`, read on disk even outside the scope. Parent missing: add `❌ themes/<child> — parent theme absent` to the `WordPress scope` block; nothing is inherited. The manifest names one theme carrying the signal, a theme's own before an inherited one.

### Step 5 — Map capabilities to knowledge pivots

#### 5a — Capability pivots (loaded at audit time by `/sc-php:audit`, NOT installed to disk)

| Capability | Condition | Pivot path (via `${SC_PHP_PLUGIN_ROOT}`) |
|---|---|---|
| PHP SOLID violations | always (every PHP project) | `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/php/solid.md` |
| Bruno test conventions | `bruno/` folder or `*.bru` files detected | `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/testing/bruno.md` |
| WordPress SSR block authoring | WordPress detected (Step 2) | `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/wordpress/ssr.md` |
| WordPress FSE pattern authoring | `theme.json/patterns in scope: themes/<slug>`, plus `, hérité du parent` when the signal is the parent's (Step 4c) | `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/wordpress/fse-patterns.md` |
| PrestaShop custom code | PrestaShop detected (Step 2) | `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/prestashop/platform.md` |

After listing capability pivots, append the `/sc-php:audit` readiness line:
- → `/sc-php:audit` : PRÊT

#### 5b — Perf pivots (install targets, consumed by `/web-optimize`)

| Condition | Source | Target |
|---|---|---|
| Laravel detected | `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/perf/laravel.md` | `.claude/rules/07-quality/perf-pivots-laravel.md` |
| Symfony detected | `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/perf/symfony.md` | `.claude/rules/07-quality/perf-pivots-symfony.md` |
| WordPress detected | `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/perf/wordpress.md` | `.claude/rules/07-quality/perf-pivots-wordpress.md` |
| HTMX detected | `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/perf/htmx.md` | `.claude/rules/07-quality/perf-pivots-htmx.md` |

After listing perf pivots, append the `/web-optimize` readiness line:
- If ≥ 1 perf pivot applicable → `/web-optimize` : PRÊT (will be installed by 02-install-pivots); caller `audit`: APPLICABLE
- If no perf pivot applicable → `/web-optimize` : NOT APPLICABLE (no framework detected)

#### 5c — Data pivots (install targets, consumed by `/data-optimize`)

| Condition | Source | Target |
|---|---|---|
| Eloquent detected | `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/data/eloquent.md` | `.claude/rules/07-quality/data-pivots-eloquent.md` |
| Doctrine detected | `${SC_PHP_PLUGIN_ROOT}/skills/sniff/references/capabilities/data/doctrine.md` | `.claude/rules/07-quality/data-pivots-doctrine.md` |

After listing data pivots, append the `/data-optimize` readiness line:
- If ≥ 1 data pivot applicable → `/data-optimize` : PRÊT (will be installed by 02-install-pivots); caller `audit`: APPLICABLE
- If no data pivot applicable → `/data-optimize` : NOT APPLICABLE (no ORM detected)

### Step 6 — Status each perf/data pivot

For each perf and data pivot that is applicable (condition met), determine status:
- File does not exist → **MISSING**
- File exists, content matches plugin reference → **UP-TO-DATE**
- File exists, content differs from plugin reference → **OUTDATED**
- Condition not met → **NOT-APPLICABLE** (do not install, do not audit)

Capability pivots (from Step 5a) are never statused — they are not installed to disk.

### Step 7 — Detect gaps

A **gap** is a capability that is detected but for which the plugin has no matching pivot.

Check: are there packages in `composer.json` representing a capability not covered by any entry in Step 5?

Examples of gaps to report:
- `livewire/livewire` detected — no Livewire capability pivot in plugin
- `inertiajs/inertia-laravel` detected — no Inertia.js capability pivot in plugin
- `spatie/laravel-permission` detected — no authorization capability pivot in plugin

List all gaps explicitly in the output.

## Output

> **FORMAT CONSTRAINTS — do not deviate:**
> - Use EXACTLY the plain-text format shown below. Do NOT use markdown tables.
> - All sections are mandatory: Framework, Data layer, Frontend bridge, Testing harness, Pivot manifeste, Gaps; plus `WordPress scope` when Step 2b ran.
> - List every detection (✅ detected / ❌ not detected) for every framework, ORM, and frontend bridge — even when not detected.
> - Each subsection of Pivot manifeste MUST end with a `→ /skill-name :` readiness line (see template).

Emit a structured pivot manifeste:

```
📊 sc-php sniff — capability scan

Framework:
  <✅ | ❌> Laravel — <detected | not detected>
  <✅ | ❌> Symfony — <detected | not detected | part of PrestaShop>
  <✅ | ❌> WordPress — <detected | not detected>
  <✅ | ❌> PrestaShop — <detected | not detected>

Data layer:
  <✅ | ❌> Eloquent ORM — <detected | not detected>
  <✅ | ❌> Doctrine ORM — <detected | not detected>

Frontend bridge:
  <✅ | ❌> HTMX — <detected | not detected>

Testing harness:
  <✅ Bruno (<signal>) | ❌ Bruno — not detected>

<WordPress scope block of Step 2b, when it ran>

Pivot manifeste:
  Capability pivots (loaded at audit time, not installed):
    ✅ php/solid.md     (always — every PHP project)
    ✅ testing/bruno.md (bruno/ detected)
  → /sc-php:audit : PRÊT

  Perf pivots → .claude/rules/07-quality/:
    — aucun (pas de framework détecté)
  → /web-optimize : NOT APPLICABLE (no framework detected)

  Data pivots → .claude/rules/07-quality/:
    — aucun (pas d'ORM détecté)
  → /data-optimize : NOT APPLICABLE (no ORM detected)

Gaps (no plugin pivot):
  <package> — no <capability> capability pivot in plugin   (or `— aucun`)

→ Proceed to 02-install-pivots.
```

**Example — Laravel + Eloquent:**
```
Pivot manifeste:
  Capability pivots (loaded at audit time, not installed):
    ✅ php/solid.md (always — every PHP project)
  → /sc-php:audit : PRÊT

  Perf pivots → .claude/rules/07-quality/:
    perf/laravel.md → perf-pivots-laravel.md   MISSING
  → /web-optimize : PRÊT (will be installed by 02-install-pivots)

  Data pivots → .claude/rules/07-quality/:
    data/eloquent.md → data-pivots-eloquent.md MISSING
  → /data-optimize : PRÊT (will be installed by 02-install-pivots)
```

**Example — WordPress (theme.json/patterns in scope):**
```
WordPress scope: no git
  ✅ themes/acme-blocks (no external update source)
  Excluded: 1 twenty*, 0 update source, 0 untracked by git

Pivot manifeste:
  Capability pivots (loaded at audit time, not installed):
    ✅ php/solid.md             (always — every PHP project)
    ✅ wordpress/ssr.md         (WordPress detected)
    ✅ wordpress/fse-patterns.md (theme.json/patterns in scope: themes/acme-blocks)
  → /sc-php:audit : PRÊT

  Perf pivots → .claude/rules/07-quality/:
    perf/wordpress.md → perf-pivots-wordpress.md MISSING
  → /web-optimize : PRÊT (will be installed by 02-install-pivots)

  Data pivots → .claude/rules/07-quality/:
    — aucun (pas d'ORM détecté)
  → /data-optimize : NOT APPLICABLE (no ORM detected)
```

## Caller

**None** (sniff on its own): proceed to action `02-install-pivots`.

**`audit`:** nothing offers to install. Every `PRÊT (will be installed…)` above, examples included, renders `APPLICABLE`; the output ends with `→ Manifeste rendu à /sc-php:audit.` instead of `→ Proceed to 02-install-pivots.`; do not proceed to `02-install-pivots`.

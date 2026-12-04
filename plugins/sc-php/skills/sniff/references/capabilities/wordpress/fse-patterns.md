---
paths:
  - "wp-content/themes/**/patterns/**/*.php"
  - "!vendor/**"
---

# WordPress FSE block-pattern authoring — capability pivot for sc-php audit

Standalone pivot. Conventions for **static FSE block patterns** — the `patterns/*.php`
files a block theme registers (header-based auto-registration). Scope is *authoring
correctness and client editability*, not the design vocabulary (closed token/class set —
handled by the design contract / `sc-php:design-bridge`) and not dynamic render blocks
(see `wordpress/ssr.md`). Loaded at audit time when a theme in scope, or its parent,
carries a `theme.json` or a `patterns/*.php`.

#### Client-editable text lives in native blocks, never trapped in `wp:html`

- A `<!-- wp:html -->` block is edited as **raw HTML** in Gutenberg — the client cannot
  click a heading or paragraph and type. Visible copy (titles, body text, button labels)
  placed inside `wp:html` is effectively code-only, defeating the purpose of a pattern the
  client is meant to edit.
- Look for: a pattern whose copy sits inside `<!-- wp:html --> … </… > <!-- /wp:html -->`
  rather than in `wp:paragraph` / `wp:heading` / `wp:list` / `wp:button`. Copy counts however
  it gets there: written between the tags, or
  text output by PHP — a translation or escaping call (`esc_html__()`, `esc_html_e()`, `__()`),
  a loop over a PHP array — interface strings such as a button label included. Worst case: a
  whole content composition (callout, CTA, comparison table) authored as one `wp:html` blob.
- The fault is the `wp:html` wrapper, not the PHP: the same call inside a native block
  (`wp:heading`, `wp:paragraph`…) is the expected form, never flagged.
- Convention: author editable copy in **native RichText blocks**. Reserve `wp:html` for
  structural/decorative markup that carries *no* editable copy (an inline SVG icon, a CSS
  grid wrapper). For content/article patterns (the ones a non-dev edits), use **no
  `wp:html` at all** — every text-bearing node is a native block.
- Carve-outs (not violations):
  - **Forms.** WP core has no form/input block, so `<form>`/`<input>`/`<select>` legitimately
    need raw HTML. The carve-out covers the form's scaffolding, not its strings: lift the
    copy a client edits (submit-button label, a standalone consent/intro sentence) to native
    `wp:button` / `wp:paragraph` where the form allows it.
  - **Reference / non-inserter patterns.** A pattern marked `Inserter: no` (design-system
    showcases, code-only previews) is not client-edited — exempt it from the native-blocks
    rule. Scope this rule to inserter-visible, content-bearing patterns.

#### A figure describing a changing state is computed, never hardcoded

- A statistic, counter or total frozen in a pattern drifts as soon as the content changes.
  Computing it in the pattern's PHP does not help: an inserted pattern is a copy of the output.
- Look for: such a figure hardcoded in the markup or in the pattern's PHP data, whether or not
  anything promises to update it.
- Convention: compute it at render time — a block bindings source registered with
  `register_block_bindings_source()` (WP ≥ 6.5) whose callback computes the value, or a
  dynamic block (see `wordpress/ssr.md` « Compute counts/aggregates server-side, never
  hardcode »).
- When the `Description` header, a comment or the pattern's documentation promises that editors
  keep the figure up to date, report that contradiction too.
- A number that describes no state — a year, a step number, a version number — is not such a
  figure: never flag it, not even as a magic number.

#### PHP inside attribute JSON is encoded as JSON

- A block comment's attributes are JSON: `esc_attr()` and `esc_html()` escape for HTML, not
  for it, and a value that breaks the string or the comment invalidates the block.
- Look for: an attribute value written by PHP raw or through a non-JSON escaper — badly escaped
  for JSON, even when today's value renders valid; `wp_json_encode()` between quotes, which
  doubles them. `wp_json_encode()` without surrounding quotes is correct.
- Convention: build the attributes as a PHP array and write the whole object with
  `serialize_block_attributes()`, which also escapes `--`, `<` and `>`.

#### Native conversion must neutralize WP layout injection (else the render drifts)

- When copy is moved out of `wp:html` into native blocks, WordPress injects layout CSS the
  raw markup never had: `.is-layout-flex` forces `align-items:center`, and flow/flex groups
  add `block-gap` margins between children. A component whose CSS assumed bare `<div>`s then
  renders mis-aligned (icon vertically centered instead of top, extra gaps).
- Look for: a native-block pattern reusing a component class (`display:flex` in CSS) without
  a matching reset — icons/labels drift from the mock; vertical rhythm changes vs the prior
  `wp:html` version.
- Convention: when the component CSS owns the layout, reset the injected properties on the
  component (`align-items`, `margin-block:0` to kill `block-gap`) so the CSS governs. Style
  a native button on the **anchor** (`.<component>__x .wp-block-button__link`), not on the
  `.wp-block-button` wrapper where `className` lands — and raise specificity above the prose
  link rule.
- The same host-binding rule applies to `core/navigation-link`: `className` lands on the
  navigation item while `.wp-block-navigation-item__content` is the painted anchor. Both mappings
  live in the generated `assets/css/design/fse-bindings.css`; sc-php produces it and sc-css lints it.
- Presentation attributes that emit `has-*` classes or inline styles are removed when the DS
  stylesheet already declares the same property. A retained override needs an explicit deviation.

#### Pattern CSS must also be an editor style (WYSIWYG in Gutenberg)

- Block/component CSS enqueued only on `wp_enqueue_scripts` loads on the **front end only**.
  In the editor canvas the pattern then renders unstyled (raw text + emoji), so the client
  can't see what they're building.
- Look for: component stylesheets registered via `wp_enqueue_style` / `wp_enqueue_block_style`
  on `wp_enqueue_scripts` with **no** corresponding `add_editor_style()` (or
  `enqueue_block_assets`) call.
- Convention: feed the same block CSS to the editor — `add_editor_style()` on
  `after_setup_theme` (block themes load it into the canvas iframe).

#### Complete, consistent pattern headers; every category registered

- A header-registered pattern needs `Title` and `Slug` (WP-required); `Categories` and
  `Inserter` should be present for a consistent, discoverable library. A `Categories:`
  naming a category that was never passed to `register_block_pattern_category()` leaves the
  pattern ungrouped in the inserter.
- Look for: a `patterns/*.php` docblock missing `Title` / `Slug` / `Categories` / `Inserter`;
  a category string in a header with no matching `register_block_pattern_category()` call.
- Convention: declare all four headers; register every category used (one source of truth,
  e.g. a single `after_setup_theme` registration map).

#### Slug ↔ filename, and no duplicate slugs

- WP keys patterns by slug. A slug whose last segment differs from the filename is a
  maintenance trap; two files sharing a slug → the last registered silently wins.
- Look for: `Slug: <ns>/<x>` in `<y>.php` with `<x> != <y>`; the same slug in two files.
- Convention: the slug's final segment equals the filename; slugs are unique.

#### Valid block grammar (no "invalid content" in the editor)

- Malformed Gutenberg delimiters make Gutenberg flag the block as invalid content on open.
- Look for: unbalanced `<!-- wp:x -->` / `<!-- /wp:x -->` (or mis-nested), attribute JSON
  that doesn't parse, a `wp:name` that isn't a registered block.
- Convention: balanced/properly-nested delimiters, parseable attribute JSON, real block
  names.
- A block comment containing `<?php … ?>` is judged on its rendered form: each PHP segment
  stands for what it emits, a value or the whole object. A comment valid once rendered is never
  "invalid JSON" nor an unmatched delimiter; its escaping is judged by the rule above.
- Soft (not "invalid content"): a `wp:list` whose `<li>` children are bare (no inner
  `wp:list-item` blocks) is a registered core **deprecation** — it auto-migrates and is NOT
  flagged invalid, so grade it a consistency nit, not an error. Normalize to `wp:list-item`
  children for future-proofing.

> Deterministic counterpart: `sc-php:audit` runs its own read-only check
> (`skills/audit/tools/fse-lint.mjs`) of headers, slugs, block delimiters, attribute JSON,
> text in `wp:html` and bare lists; it applies none of the carve-outs above, which belong to
> this review. It never judges what PHP produces: every text or attribute value PHP outputs
> is left to this review, whatever the check reported on that file. A project gate wired into
> pre-commit is a separate path: `design:enforce` → `sc-php:design-bridge` (`01-realize-lint`).

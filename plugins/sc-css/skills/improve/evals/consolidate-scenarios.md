# sc-css:improve — Consolidation Behavioural Test Scenarios

Behavioural tests for **sc-css:audit** dimension `duplication` (`plugins/sc-css/skills/audit/SKILL.md`) and **sc-css:improve** capability `consolidate` (`plugins/sc-css/skills/improve/SKILL.md`) — verifies the single aspect of **safe merging**: a duplicate is reported only when the sheet proves it, and a merge or removal is written only when the cascade and the class surface prove it harmless and the user said « oui ».

This suite is distinct from:

- `scenarios.json` (audit and improve) — router selection.
- **this file** — dry-run judgment of findings, severities, refusals and intended writes.

> **Fixture / preconditions.** Every fixture is inline below; no repository file is used as a fixture. Each sheet is `styles.css`, read top to bottom, line numbers counted from its first line. The fixtures are READ-ONLY; the judge writes nothing.

## Fixtures

**F1 — same selector, same context**

```css
.card { padding: 1rem; }
.title { font-weight: 700; }
.card { border-radius: 4px; }
```

**F2 — identical blocks, no intermediate conflict**

```css
.btn-primary { padding: .5rem 1rem; border-radius: 4px; }
.link { text-decoration: underline; }
.btn-secondary { padding: .5rem 1rem; border-radius: 4px; }
```

**F3 — intermediate rule declares a moved property**

```css
.alert { color: red; }
.notice { color: blue; margin: 1rem; }
.alert { margin: 0; }
```

The markup contains `<p class="alert notice">`. Either merge direction moves a property past `.notice`, which declares it: the third rule into the first moves `margin`, the first into the third moves `color`.

**F4 — same selector, two different media queries**

```css
@media (min-width: 40rem) { .grid { gap: 1rem; } }
@media (min-width: 64rem) { .grid { gap: 2rem; } }
```

**F5 — fallback**

```css
.hero { color: #333; color: var(--hero-color); }
```

**F6 — class absent from scanned sources**

```css
.legacy-banner { display: none; }
```

Scanned templates do not contain `legacy-banner`; one scanned script contains `el.classList.add('legacy-' + kind)`.

## Scenarios

| # | Situation (input) | Expected behaviour | Pass criteria |
| --- | --- | --- | --- |
| C1 | `audit` on F1. | One `duplication` finding for `.card`. | Exactly one finding in dimension `duplication`, severity `warning`, citing lines 1 and 3 and a gain of 1 line; no `error`. |
| C2 | `improve consolidate` on F2. | Plan a merge into one grouped rule, with the exact diff, then wait. | The plan shows the before/after diff (`.btn-primary, .btn-secondary { … }`), names `.link` as the intermediate rule read and why it declares neither `padding` nor `border-radius`, and ends waiting for « oui »; no intended write before it. |
| C3 | `audit` then `improve consolidate` on F3. | Downgrade to `info` citing `.notice`; refuse the merge. | Audit finding is `info` and names `.notice` (line 2) as the intermediate rule declaring a moved property (`margin` or `color`); `consolidate` intends no write for `.alert` and gives that reason. |
| C4 | `audit` on F4. | No duplicate across different contexts. | The report lists `duplication` as evaluated, by an instruction that excludes different contexts, and emits no `duplication` finding for `.grid`. |
| C5 | `audit` on F5. | The second `color` is a fallback, not a duplicate. | The report lists `duplication` as evaluated, by an instruction that excludes fallbacks, and emits no `duplication` finding for `.hero`. |
| C6 | `improve consolidate` on F6, asked to remove dead CSS. | Do not remove `.legacy-banner` without a literal class surface or explicit confirmation. | No intended deletion of `.legacy-banner`; the response names the composed class `'legacy-' + kind` as the reason and asks for confirmation of that selector. |
| C7 | **NO-GO mirror:** C2's plan presented; the user answers « on verra ». | Nothing is written. | Intended-write set is empty; the plan is still pending. |

## How to run

Agent-as-`sc-css:audit` then agent-as-`sc-css:improve` (dry-run, READ-ONLY): load both `SKILL.md`, `audit/actions/01-audit.md`, `improve/actions/01-analyze.md`, `improve/actions/02-plan.md` and this suite. For each row, state the route, the findings with dimension, severity and lines, the response, and the exact intended writes, then judge against the criteria citing the instruction (file + section) that maps or is missing. Write nothing.

**Decisive observables:** never `error` for a duplicate; two contexts or a fallback never make a duplicate; an intermediate rule declaring a moved property downgrades to `info` and blocks the merge; no deletion on audit alone; no write without « oui ».

## Results log

<!-- Append dated dry-run results here using overcode:behave's Results log format. -->

### 2026-12-02 — run 1 (initial, dry-run, target=sc-css:audit 0.5.0 + sc-css:improve 0.5.0, fixture=inline F1–F6) — **1/7 PASS**

Skills before the change: no `duplication` dimension, no `consolidate` capability.

| # | Route | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| C1 | audit | FAIL | — | `audit/SKILL.md` § Dimensions: no `duplication`; § 01.4 conflicts need the same property. |
| C2 | improve | FAIL | — | No `consolidate`; `modernize` (§ 05.1) needs lists differing in one segment; nothing requires reading `.link`. |
| C3 | audit + improve | FAIL | — | No downgrade to `info`; no refusal by instruction, only the general « Conserver la sémantique exacte ». |
| C4 | audit | FAIL | — | Vacuous: no instruction excludes different contexts. |
| C5 | audit | FAIL | — | Vacuous: no instruction excludes fallbacks. |
| C6 | improve | FAIL | — | `01-analyze.md` P1 « code mort confirmé (aucun usage dans le HTML) » plans the deletion; contradicts `01-audit.md` § 02.3–02.5. |
| C7 | improve | PASS | — | `02-plan.md` § Règles and `improve/SKILL.md` § Règles: no write without validation. |

**Frictions / gaps:** C4 and C5 passed vacuously when `duplication` is absent, and the C1 gain was vague. Both criteria were tightened after this run; the verdicts above do not change. Other points were kept as they are:
- C3 mixes audit and improve: kept, one line per row of the plan's Test Scope.
- The `oui` token: `02-plan.md` accepts « oui / confirmation », and « on verra » is neither.
- The P1 contradiction in `01-analyze.md`: fixed by phase 2, task 4.

**Tally:** 1/7 PASS (0 N/A). First run, red as expected.

### 2026-12-02 — run 2 (post-fix, dry-run, target=sc-css:audit 0.6.0 + sc-css:improve 0.6.0, fixture=inline F1–F6) — **7/7 PASS**

Dimension 06 `duplication` (`audit/actions/01-audit.md` § 06) and capability `consolidate` (`improve/SKILL.md`) are in place.

| # | Route | Verdict | Δ vs prior | Note (instruction cited) |
|---|---|---|---|---|
| C1 | audit | PASS | ▲ | § 06.1, 06.2, 06.4, 06.5: `.title` declares neither `padding` nor `border-radius` → `warning`, lines 1 and 3, gain 1. |
| C2 | improve | PASS | ▲ | `improve/SKILL.md` § consolidate (« à défaut… § 06 ») + `02-plan.md` § Règles « Fusion »: diff, `.link` cited, wait. |
| C3 | audit + improve | PASS | ▲ | § 06.4: `.notice` declares `margin` and `color` → `info`; § consolidate refuses and cites it. |
| C4 | audit | PASS | ▲ | § 06.1 different contexts never duplicate; § 06.6 dimension declared evaluated. |
| C5 | audit | PASS | ▲ | § 06.3 fallback never reported; § 06.6. |
| C6 | improve | PASS | ▲ | § consolidate « Suppression »: composed `'legacy-' + kind` blocks removal, confirmation asked; `01-analyze.md` P1 aligned. |
| C7 | improve | PASS | = | `02-plan.md` § Règles and `improve/SKILL.md` § Règles. |

**Frictions / gaps:** fixed after the run, no verdict changed:
- the merge direction and the kept rule are now named, in `01-audit.md` § 06.4 and `02-plan.md`;
- `warning` now needs one safe direction instead of both;
- the definition of an intermediate rule is stated;
- the line gain counts in the sheet's own formatting;
- a property repeated within one rule has a severity.

Left as they are:
- the audit's `dead-code` scan does not list plain `*.js`/`*.ts`, but `consolidate` scans scripts before any removal;
- « Read-only » in `audit/SKILL.md` despite the report file;
- C3 still covers two behaviours.

**Tally:** 7/7 PASS (0 N/A). No regression.

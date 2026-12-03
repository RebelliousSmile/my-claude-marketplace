# Delve

Fires the pre-crafted prompt that turns a matured subject into an **issue that carries the contract** (target, constraints, non-goals, done-when), ready for `ground`.

The issue is the only authority. The spec and the shadow report are drafts, deleted once the issue is written. `delve` never plans, never codes, and never writes to GitHub without an explicit agreement.

## Context required

- A subject discussed in the conversation, or an existing issue `#N`. If neither, ask before firing: *"Which subject or issue should become the contract?"*
- A GitHub remote with `gh` authenticated (`gh auth status`).
- Resolve `aidd-pm:01-ticket-info`, `aidd-pm:04-spec`, `aidd-pm:09-defect`, `aidd-refine:01-brainstorm` and `aidd-refine:03-shadow-areas` through `@../../../references/aidd-delegation.md`. A missing package or skill stops the run under that contract's failure rules.

## Prompt

Execute the following workflow verbatim.

1. **Source.** `#N`: read it with `/aidd-pm:01-ticket-info`. Otherwise take the subject from the conversation. The subject describes an observed product mismatch: hand it to `/aidd-pm:09-defect`, which writes under its own approval, then stop.
2. **Intent.** The subject names no verifiable outcome: run `/aidd-refine:01-brainstorm`. When it asks where to keep the brief, answer that it stays in the conversation. The approved brief is the input of the next step.
3. **Draft.** Run `/aidd-pm:04-spec` build into `aidd_docs/tasks/<yyyy_mm>/<yyyy_mm_dd>_<N|slug>/spec.md`. Keep it `draft`: never set or offer `locked`. An implementation choice the user has already made becomes a Hard constraint; every other one stays for the plan. Every answer the brief settles goes into the spec, so no round asks it again.
4. **Shadow areas.** Run `/aidd-refine:03-shadow-areas` on `spec.md`.
5. **Round.** Drop each question that the brief or an earlier answer already settles, and each gap that a `- TBD:` already asks. Ask at most three questions: the report's contradictions first, then the spec's `- TBD:` lines, then its other open gaps. Wait for the answer. Pass the answer to `/aidd-pm:04-spec` refine, then rerun step 4; the questions left over are asked again only if the new report still holds them. A question about why the change is wanted goes back to step 2. Stop at no `- TBD:` and a report with `status: clean`, or when the user closes.
6. **Render.** Write the title and body from `@../assets/issue-contract.md`, out of the spec. Questions left open when the user closed go under Open Questions. On creation, search the open issues for duplicates (`gh issue list --state open --search "<keywords>"`) and show any match.
7. **Agreement.** Show the title, the body, the labels, the exact operation (`gh issue create`, or `gh issue edit N --body-file <file>` with a reminder that GitHub keeps the previous body in the edit history) and the deletion of `spec.md` and `spec-shadow-report.md`. Wait for an explicit agreement. Refused: no GitHub write, drafts kept, report and stop.
8. **Write.** Run the agreed operation, then delete the two drafts, and the task folder when it is left empty.

## Report

| Field | Value |
| --- | --- |
| Issue | URL |
| Rounds | number of step-5 rounds |
| Brainstorm | ran or not |
| Open questions left | count, or `0` |
| Ready to plan | yes when the issue has Target, Done-when and no `- TBD:`; else no |
| Receipts | one delegation receipt per delegated skill |

## Rules

- Every round waits for a human answer; never answer a question on the user's behalf.
- No GitHub write and no deletion before the explicit agreement of step 7.
- The brainstorm runs only on an unclear intent and writes no file.

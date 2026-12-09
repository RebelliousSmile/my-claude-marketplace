# Delve

Fires the pre-crafted prompt that turns a matured subject into an **issue that carries the contract** (target, constraints, non-goals, done-when), ready for `ground`.

The issue is the only authority. The spec and the shadow report are drafts, deleted once the issue is written. `delve` never plans, never codes, and never creates an issue on GitHub without an explicit agreement. Launched on `#N`, it rewrites that issue's body without waiting: the invocation names the issue to evolve.

## Context required

- A subject discussed in the conversation, or an existing issue `#N`. If neither, ask before firing: *"Which subject or issue should become the contract?"*
- A GitHub remote with `gh` authenticated (`gh auth status`).
- Resolve `aidd-pm:01-ticket-info`, `aidd-pm:04-spec`, `aidd-pm:09-defect`, `aidd-refine:01-brainstorm` and `aidd-refine:03-shadow-areas` through `@../../../references/aidd-delegation.md`. A missing package or skill stops the run under that contract's failure rules.

## Prompt

Execute the following workflow verbatim.

1. **Source.** `#N`: read it with `/aidd-pm:01-ticket-info`. Otherwise take the subject from the conversation. The subject describes an observed product mismatch: hand it to `/aidd-pm:09-defect`, which writes under its own approval, then stop.
2. **Intent.** The subject names no verifiable outcome: run `/aidd-refine:01-brainstorm`. When it asks where to keep the brief, answer that it stays in the conversation. The approved brief is the input of the next step.
3. **Draft.** Run `/aidd-pm:04-spec` build into `aidd_docs/tasks/<yyyy_mm>/<yyyy_mm_dd>_<N|slug>/spec.md`. Keep it `draft`: never set or offer `locked`. An implementation choice the user has already made becomes a Hard constraint; every other one stays for the plan. Every answer the brief settles goes into the spec, so no grid asks it again.
4. **Shadow areas.** Run `/aidd-refine:03-shadow-areas` on `spec.md`.
5. **Standing answers.** Read, when present, the user's `delve-answers.md` (`~/.claude/` on Claude Code, `~/.codex/` on Codex) and the project's `aidd_docs/delve-answers.md`: rows of `| ID | Situation | Answer |`. On the same situation the project row wins. Never create or edit either file.
6. **Fill.** Collect the open questions: the report's contradictions first, then the spec's `- TBD:` lines, then its other open gaps, including those a delegated skill ends with. Drop each question that the brief or an earlier answer already settles, and each gap that a `- TBD:` already asks. A question about why the change is wanted goes back to step 2. Give each of the others the first class that fits:

   | Class | The question | Answer |
   | --- | --- | --- |
   | Apart | has at least one answer that would destroy or overwrite data, change production, spend money or send something outside | left open; the standing or recommended answer is only proposed |
   | Standing | is covered by a standing row without stretching it | applied, with the row ID |
   | Recommended | has one answer clearly better on the evidence | applied provisionally |
   | Open | has no clear recommendation, or hangs on a fact only the user holds | left open |

   Pass the applied answers to `/aidd-pm:04-spec` refine, rerun step 4 and fill again, until a pass applies nothing, or after 5 passes. Ask nothing in between.
7. **Grid.** Show all the questions in one text message, never through a question tool, which splits them. Numbers stay stable across grids; each line reads alone, in plain words, and says what the answer changes. Three groups, an empty one omitted:
   - **Applied**: question, answer, standing row ID.
   - **To confirm**: question, recommended answer.
   - **Answer each**: Apart and Open questions, with the proposed answer when there is one.

   `ok` accepts the first two groups and nothing else; `<n>: <answer>` changes or answers line `<n>`. Wait for the reply. Pass it to `/aidd-pm:04-spec` refine, rerun step 4 and fill again; a further grid holds only the lines left unanswered, the new questions and those a changed answer reopens. Stop at no `- TBD:`, a report with `status: clean` and no line pending, or when the user closes. On closing, a recommendation the user has not accepted goes back to open.
8. **Render.** Write the title and body from `@../assets/issue-contract.md`, out of the spec. Questions left open when the user closed go under Open Questions. On creation, search the open issues for duplicates (`gh issue list --state open --search "<keywords>"`) and show any match.
9. **Agreement.** Only on creation (no `#N`): show the title, the body, the labels, the exact operation (`gh issue create`) and the deletion of `spec.md` and `spec-shadow-report.md`. Wait for an explicit agreement. Refused: no GitHub write, drafts kept, report and stop. On `#N` there is no agreement: go to step 10.
10. **Write.** Run the agreed operation (`gh issue create`), or on `#N` `gh issue edit N --body-file <file>`, then delete the two drafts, and the task folder when it is left empty. Cancelled by the user before this step: nothing written, drafts kept.

## Report

| Field | Value |
| --- | --- |
| Issue | URL |
| Operation | `gh issue create`, or `gh issue edit N` with the body as written and a reminder that GitHub keeps the previous body in the edit history |
| Grids | number of step-7 grids |
| Standing answers | row IDs applied, or `none` |
| Brainstorm | ran or not |
| Open questions left | count, or `0` |
| Ready to plan | yes when the issue has Target, Done-when and no `- TBD:`; else no |
| Receipts | one delegation receipt per delegated skill |

## Rules

- Every grid waits for a human reply. Only a standing answer, written by the user, or a recommendation the user accepts settles a question.
- No `gh issue create` and no deletion of the drafts before the explicit agreement of step 9; `gh issue edit N` runs without it, and the report shows what it wrote. A run the user cancels writes nothing.
- The brainstorm runs only on an unclear intent and writes no file.

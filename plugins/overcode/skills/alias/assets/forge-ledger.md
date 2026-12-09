# Forge ledger

`forge.md`, in the plan's folder. `forge` writes it and reads it to resume in a fresh session; nothing else writes it. A round's row changes state in place; a `closed` row is never rewritten.

```markdown
Issue: #<N>
Format: 1

## Rounds

| Round | Corrections before | Phases before | Phases added | Findings carried | To decide settled | To decide open | Notes | State |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <n> | <corrections made before this round> | <highest phase number of the plan's Phases table when the round opened> | <numbers, once corrected, else none> | <finding, with its proof `file:line` or criterion; one per correction item> | <question → recommendation applied, or the user's answer> | <question without a recommendation> | <out-of-scope suggestions, findings dropped for lack of evidence, findings left without a correction to join, To decide settled and not applied> | <open, routed, corrected or closed> |

## Receipts

- <one delegation receipt per invocation, as the contract defines it>

## Stop

<the last stop reported: clean, unresolved, or the reason, with its ✗ line for a `plan check`; empty until the first stop>
```

States of a round:

| State | Meaning |
| --- | --- |
| `open` | the round has started; nothing is routed |
| `routed` | a correction is decided; the `aidd-dev:01-plan` call has not returned, or the run stopped on a `plan check` or a refused removal of its phases |
| `corrected` | the correction's phases are written and checked |
| `closed` | the run stopped at this round, on any stop but those of a `routed` round |

Corrections made: the number of `corrected` rounds. Findings carried by earlier corrections: those of the `corrected` rounds.

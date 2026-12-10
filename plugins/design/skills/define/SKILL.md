---
name: define
description: Creates mutable design material from a brief, visual reference, stylesheet, or existing rendered code, or a delta scoped to one domain of an existing system. Use when the user wants to extract tokens, establish a draft direction, build a design-system draft, or complete one domain of a draft or frozen contract, without freezing it.
author: François-Xavier Guillois
version: 2.16.0
vibe_version: ">=1.0.0"
permissions:
  - files
  - bash
tags:
  - design-system
  - ui
  - contract
  - extraction
  - components
  - tokens
---

# Define

```mermaid
flowchart LR
  source([brief, visual, CSS, or rendered code]) --> intake
  intake -->|reference or code| extract --> write-material --> done([draft])
  intake -->|brief only| construct --> write-material
  source -->|measured multi-page reference| copycat-fanout --> write-material
  write-material -->|delta on a frozen contract| handoff([delta for adjust])
```

Read only the next action in the selected path.

| Action | Does |
| --- | --- |
| intake | classify the supplied source |
| extract | extract design evidence from a reference or rendered code |
| construct | construct design material from a written brief |
| write-material | write mutable tokens and a draft charter |
| copycat-fanout | reconcile a measured multi-page reference |

## Routing

- "create or extract design material from this source" → `intake`
- "extract or construct only this domain of our existing system" → `intake`
- "write this already prepared mutable token set" → `write-material`
- "reconcile this measured multi-page reference" → `copycat-fanout`

## Transversal rules

- Resolve the plugin root and subagent behavior using [host-portability.md](../../references/host-portability.md).
- Stop after producing mutable material; never freeze a contract, install gates, or render components.
- Treat existing rendered code as extraction evidence, not as a reason to run a complete lifecycle.
- Write no contract root or generated adapter from this capability.
- Present the palette, typography, and icon set before expanding the complete token set, then continue unless the user objects.
- A request scoped to one domain of an existing draft or frozen contract yields a bounded delta, not a complete set: [delta-scope.md](references/delta-scope.md).

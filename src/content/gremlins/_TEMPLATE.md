---
# TEMPLATE — files starting with "_" are excluded from the collection.
# One file per Gremlin. Copy, rename to <slug>.md, fill in, delete these comments.
# Schema is enforced at build time by src/content.config.ts.

slug: my-gremlin                # pinned; drives /gremlins/<slug>/ forever
name: "My Gremlin"
tagline: "Input in; artefact out, in one sentence."
type: B                         # A single-agent | B multi-agent pipeline | C Gremlin Team
status: example                 # example | coming | published (published = cleared the bar:
                                #   3+ real runs, portable, human sign-off)
maturity: draft                 # draft | v0 (run once) | v1 (3+ runs, stable) | v2 (roster changed)
artifact: "The specific, named artefact this Gremlin produces."

agents:                         # min 1 (unless status: coming)
  - role: Research
    purpose: "What this specialist does"
    input: "what it receives"
    output: "what it hands off"

handoffs:                       # empty list for type A
  - from: Research
    to: Writer
    contract: "What the receiver needs; what the sender must guarantee."

completion: "How the Gremlin knows it is done."
human_gates:                    # min 1 — Gremlins never publish/deploy autonomously
  - "Human approves X before Y."

# --- type C only ---
composes: []                    # slugs of the chained Gremlins
autonomy_policy: null

# --- metadata ---
image: ""                       # optional card/detail image under /assets/
tags: []
published: 2026-01-01
updated: 2026-01-01

# --- future product slots (leave empty until a packaged path exists) ---
runs_verified: null
package_version: null
install: null                   # { method, command?, artifact_url? }
compatibility: []
license: null
---

## Purpose

## When to use

## Roster in depth

## Handoff contracts

## Human gates

## Portability notes

## Definition source

```markdown
<!-- The copyable, self-contained definition a reader pastes into their own agent setup. -->
```

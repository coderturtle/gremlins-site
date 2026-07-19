---
slug: blogger
name: "Blogger Gremlin"
tagline: "Series brief and topic in; a reviewed, safety-checked post package out."
type: B
status: example
maturity: v1
artifact: "A reviewed, safety-checked post package awaiting human publication approval."

agents:
  - role: Research
    purpose: "Gather sources and facts for the topic"
    input: "series brief + topic"
    output: "research pack: sources, raw notes, key facts, open questions"
  - role: Writer
    purpose: "Produce the structured first draft"
    input: "research pack + series brief"
    output: "structured draft"
  - role: Editor
    purpose: "Improve clarity, structure, accuracy, and voice"
    input: "structured draft"
    output: "edit notes"
  - role: Visual/CX
    purpose: "Specify diagrams and interactive components"
    input: "structured draft"
    output: "diagram specs, component specs"
  - role: Reader Panel
    purpose: "Critique from the target audience's perspective"
    input: "structured draft"
    output: "audience critique"
  - role: Rewriter
    purpose: "Fold all feedback into a revised draft"
    input: "draft + edit notes + critique + visual specs"
    output: "revised draft"
  - role: Publication Safety
    purpose: "Sensitive-content check, AI-tell check, approval checklist"
    input: "revised draft"
    output: "safety-checked post package"

handoffs:
  - from: Research
    to: Writer
    contract: "Research pack lists sources for every key fact; the Writer may not invent citations."
  - from: Writer
    to: Editor
    contract: "Draft is structurally complete — no placeholder sections."
  - from: Editor
    to: Rewriter
    contract: "Edit notes are actionable line- or section-level items, not vague impressions."
  - from: Reader Panel
    to: Rewriter
    contract: "Critique states the audience assumption behind each objection."
  - from: Rewriter
    to: Publication Safety
    contract: "Revised draft records which feedback items were applied or rejected, and why."

completion: "The safety check has passed and the package is assembled for human review."
human_gates:
  - "A human approves publication; no agent publishes."

tags: [writing, multi-agent, review-pipeline]
published: 2026-07-19
updated: 2026-07-19
---

## Purpose

Turn a series brief and a topic into a post that has already survived editing,
audience critique, and a safety check — so the only remaining human decision is
"publish or not."

## When to use

You publish regularly, the quality bar matters more than turnaround time, and you
want the review pipeline to be the same every time instead of depending on who is
available to read a draft.

## Roster in depth

Seven specialists in sequence, each with one job (see the roster table above).
The pipeline is deliberately serial through the writing stages, with the Editor,
Visual/CX, and Reader Panel critiques all feeding the single Rewriter pass.

## Handoff contracts

Each transition is a contract, not a hope — the receiving agent's required inputs
are stated, and the sending agent must produce them (see table above). The
load-bearing one is Rewriter → Publication Safety: the revised draft must record
which feedback was applied or rejected and why, so the safety pass reviews
decisions, not archaeology.

## Human gates

One, at the end, non-negotiable: a human approves publication. The Gremlin
assembles a package; it never publishes.

## Portability notes

Nothing in this definition depends on a specific vendor, model, or repo layout.
You need: an agent runtime that can run seven sequential prompts, somewhere to
keep the intermediate artifacts, and a human at the end.

## Definition source

```markdown
# Blogger Gremlin (type B — multi-agent pipeline)
Input: series brief + topic
Output: reviewed, safety-checked post package for human publication approval

Pipeline:
1. Research    — sources, raw notes, key facts, open questions
2. Writer      — structured draft from research pack + brief
3. Editor      — clarity, structure, accuracy, voice → edit notes
4. Visual/CX   — diagram + interactive component specs
5. Reader Panel — audience-perspective critique
6. Rewriter    — revised draft folding in all feedback (log applied/rejected)
7. Publication Safety — sensitive-content check, AI-tell check, checklist

Handoff contracts:
- Research→Writer: every key fact has a source; no invented citations
- Writer→Editor: structurally complete draft, no placeholders
- Editor→Rewriter: actionable line/section-level notes
- Reader Panel→Rewriter: each objection states its audience assumption
- Rewriter→Safety: feedback decisions logged (applied/rejected + why)

Completion: safety check passed, package assembled for human review
Human gate: a human approves publication; no agent publishes
```

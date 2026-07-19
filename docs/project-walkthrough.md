# Gremlins.io — Plain-English Project Walkthrough

## What this project is in one paragraph

Public site (gremlins.io) for sharing proven, portable Gremlin patterns — named,
bounded agent workflows ("standalone loops") you can copy into your own agent setup.
A Gremlin only appears in the catalog after clearing the public-candidate bar defined
in `gremlin-model.md`: 3+ real runs, portable, human sign-off. No real Gremlin has
cleared the bar yet; the site launches with structure plus one clearly-labeled example.

## The simple analogy

A recipe book with a strict editorial rule: a recipe is only printed after it has been
cooked successfully three times by the author. Until then the book honestly says the
catalog is opening, and shows one "sample recipe" marked as a format example.

## What problem we are solving

Proven agent workflows die in private notes. Gremlins.io gives the ones worth sharing
a public, portable home — definitions first ("loops now"), possibly packaged/installable
versions later ("products later").

## What we have built so far

- Scaffolded 2026-07-05 — repo and vault control plane created.
- 2026-07-19 — positioning settled, old "Vault Split Live" site scrapped, 5-phase
  rebuild plan agreed. Phase 1 done: Astro scaffold (placeholder home + 404), AWS
  hosting terraform (private S3 + CloudFront + Route53, human-apply gate, not yet
  applied), CI/deploy GitHub Actions (deploy skips until infra exists).

## How the pieces fit together

One Gremlin = one markdown file with typed frontmatter (`src/content/gremlins/`, from
Phase 2). Astro builds the catalog and detail pages from those files. GitHub Actions
builds on push and syncs only the built output to a private S3 bucket behind CloudFront
at gremlins.io. Internal governance docs (`docs/*.md`, `.hekton/`) stay in the repo but
are never part of the deployed site.

## What is deliberately not automated yet

- `terraform apply` — human-only, per the Infrastructure Gremlin contract.
- Publishing a Gremlin — gated on the human-signed public-candidate bar.
- The extraction mechanism (private definition → published page) — deferred in the
  model doc until a real Gremlin clears the bar.

## How this could connect to the wider Hekton factory

Gremlins.io is the public shop window for the factory's agent-workflow layer: Hekton
stays the private OS, individual Gremlin definitions that prove themselves get promoted
out. Infra deliberately mirrors theagentictekton.com so the factory's sites form one
family, with room for backend demos later.

## Current confidence level

Medium — positioning and stack are decided and scaffolded green (build + terraform
validate); nothing is live yet and the human infra steps remain.

## Open questions

- Does the gremlins.io Route53 hosted zone exist yet?
- Track-or-fork for published vs private Gremlin definitions (deferred).

## Next recommended session

Owner runs the infra steps (tfvars → plan → apply → repo variables → disable GitHub
Pages → push). Then Opus checkpoint A: ratify the Gremlin frontmatter schema against
`gremlin-model.md`, and start Phase 2 (content collection + catalog pages).

# Walkthrough: Buildout plan + rebuild Phase 1

**Date:** 2026-07-19
**Project:** Gremlins.io
**Prompt / Session:** Buildout planning session

## What changed in plain English

We decided what gremlins.io actually is, threw away the old site, and laid the new
foundation. The old pages (written back in February under the name "Vault Split Live")
described a completely different idea — an AI software-delivery platform. The real
purpose, settled in the July positioning decision, is simpler: a public catalog of
**Gremlin definitions** — proven, reusable agent workflows written down so anyone can
copy one into their own setup. Think recipes, not a kitchen appliance.

Today we: agreed the positioning ("loops now, products later" — publish the recipes
first, maybe package them as installable products later); replaced the old hand-written
HTML with a modern site generator (Astro) that builds pages from simple markdown files;
and wrote the cloud infrastructure code to host it on AWS under your own domain,
matching how theagentictekton.com is hosted.

## Why this matters

The site finally matches the strategy — one Gremlin definition becomes one markdown
file, and the site builds itself around it. (During planning we briefly believed the
old GitHub Pages setup was serving the entire repo publicly, including internal
governance notes; later in the session you flagged and we verified that Pages was
never actually enabled, so that risk was recorded and closed as invalid. The new AWS
setup only ever publishes the built site, so the exposure can't arise there either.)

## The simple analogy

The old site was a brochure for a restaurant that never opened. The new site is a
recipe book with a strict rule: a recipe only gets printed after it's been cooked
successfully three times. Today we bound the empty book, designed the page template,
and built the printing press — the first recipe comes later, clearly marked as a
"sample recipe" until a real one qualifies.

## How this ties to Gremlins.io

Everything from here follows the 5-phase plan (`~/.claude/plans/splendid-noodling-thompson.md`):
schema → catalog pages → brand design → real copy + the example Blogger Gremlin → polish.

## How this ties to the Hekton factory vision

The public-candidate bar (3+ real runs, portable, human sign-off) from `gremlin-model.md`
is the site's editorial policy. The infra follows the Agentic Infra Lab rule — the agent
plans, the human applies — and reuses the exact pattern already proven on theagentictekton.com.

## What remains uncertain

- The gremlins.io Route53 hosted zone id (does the zone exist yet?).
- Whether published Gremlins will track or fork their private Hekton counterparts
  (deliberately deferred in the model doc).

## What you should check next (human-only steps, in order)

1. ~~Fill `terraform.tfvars`~~ — done later this session with verified values
   (zone `Z63GZYRBNWZND`, bucket `gremlins-site-static-600059206606`).
2. `terraform init` + `terraform plan -out tfplan`, review the classification, record
   approval in `deploy-manifest.yaml`, then `terraform apply tfplan`.
3. Set the four GitHub repo Actions variables from the terraform outputs.
4. Confirm the commit + push of this rebuild (public repo).

## Changed files

- See the 2026-07-19 entry in `docs/session-log.md` for the full list — new Astro
  scaffold (`src/`, `package.json`, `astro.config.mjs`), AWS terraform (`infra/`),
  CI/deploy workflows (`.github/workflows/`), rewritten `README.md`; old site HTML removed.

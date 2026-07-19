# Decisions: Gremlins.io

## ADR Log

| Date | Decision | Rationale |
|---|---|---|
| 2026-07-05 | Initial scaffold as factory-output | Public site for sharing proven, portable Gremlin patterns once they clear the public-candidate bar (see gremlin-model.md); onboarded with existing site content, no real Gremlins published yet |
| 2026-07-05 | Pushed onboarding commit to public `coderturtle/gremlins-site` | Owner confirmed first push; content was previously unpushed local WIP |
| 2026-07-05 | Fixed `scripts/sync-mirror-to-vault.sh` add/commit bug | `git add` included `decisions.md`, which is deliberately never mirrored to the vault; the atomic-add failure silently blocked staging and the script still reported false success. Same fix applied to the canonical templates. |
| 2026-07-19 | Positioning: "loops now, products later" | A published Gremlin is a self-contained portable workflow definition (standalone loop) you copy into your own agent setup, per gremlin-model.md. Content schema and IA keep optional slots (install, package_version, compatibility…) so a packaged/product path can be added later without restructuring. |
| 2026-07-19 | Scrap and rebuild the old site | The live HTML (branded "Vault Split Live", Horde/Blackboard agent-SDLC narrative, Feb 2026) contradicts the canonical catalog positioning. Old pages removed; retrievable via git history only. |
| 2026-07-19 | Stack: Astro + content collections | Each Gremlin is one markdown file validated by a typed (Zod) frontmatter schema at build time — schema evolution breaks the build, not the live site. Zero-JS static output. Chosen over Eleventy for first-class typed collections. |
| 2026-07-19 | Host on AWS, not GitHub Pages | Owner decision: same infra family as theagentictekton.com (private S3 + CloudFront OAC + ACM + Route53, Terraform in `infra/aws-static-site/`, human-apply gate), leaving room for future backend demos. Content deploys via GitHub Actions OIDC role; deploy job skips until repo vars set. (Correction 2026-07-19: the planning-time claim that GH Pages was publicly serving governance docs was wrong — Pages was never enabled; RISK-0002 closed as invalid.) |
| 2026-07-19 | Launch content: structure + 1 exemplar | Site launches with full structure and one genericised Blogger Gremlin definition clearly badged as a format EXAMPLE — the public-candidate bar (3+ runs, portable, sign-off) is stated honestly; no Gremlin has cleared it yet. |

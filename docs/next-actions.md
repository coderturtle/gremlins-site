# Next Actions: Gremlins.io

## Immediate (owner — human-only, blocks the site going live)

- [x] Fill `infra/aws-static-site/terraform/terraform.tfvars` — done 2026-07-19 with verified values (zone `Z63GZYRBNWZND`, bucket `gremlins-site-static-600059206606` per account convention)
- [x] Decommission legacy 2020 Hugo stack (owner-approved, no backup) — distribution, DNS records, public bucket, old cert all deleted 2026-07-19
- [x] `terraform plan` → RED classification reviewed → owner approval recorded in `deploy-manifest.yaml` → applied 2026-07-19 (16 created; distribution `E1GCRI32SUXLDU`)
- [x] Repo Actions variables set via `gh variable set` (2026-07-19)
- [x] First content deploy — **https://gremlins.io is live** (placeholder; www + 404 verified)
- [x] Commit + push the Phase 1 rebuild — landed 2026-07-19 via PR #1, plus PR #2 (deploy `_astro` guard); Actions deploy green end-to-end

(Removed: "disable GitHub Pages" — verified 2026-07-19 Pages was never enabled; RISK-0002 closed as invalid.)

## Next build phases (plan: `~/.claude/plans/splendid-noodling-thompson.md`)

- [ ] Opus checkpoint A — ratify the Gremlin frontmatter schema against `gremlin-model.md`
- [ ] Owner signal (2026-07-19): **VeilGremlin is intended as the first public Gremlin** — revisit the Phase 4 exemplar choice (Blogger Gremlin as format example vs VeilGremlin as the first real entry) at checkpoint A; check its public-candidate bar status (3+ runs, portable, sign-off) before listing it as `published`
- [ ] Phase 2 — content collection + catalog/detail pages + stub exemplar
- [ ] Opus checkpoint B — design tokens (brand palette) + positioning copy; owner picks brand images from `~/Downloads/gremlins_brand_images_png/`
- [ ] Phase 3 — design system + brand assets
- [ ] Phase 4 — launch copy + full genericised Blogger Gremlin exemplar
- [ ] Phase 5 — SEO/RSS/polish + governance closeout

## Later

- [ ] Define the extraction mechanism: how a `public-candidate` Gremlin becomes `published` (deferred in gremlin-model.md)
- [ ] Revisit the "products" path (install/package slots in the schema) when a real candidate exists

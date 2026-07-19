# Session Log: Gremlins.io

## 2026-07-05 - Initial scaffold

Project scaffolded as **factory-output**. Purpose: Public site for sharing proven, portable Gremlin patterns once they clear the public-candidate bar (see gremlin-model.md); onboarded with existing site content, no real Gremlins published yet

### Decisions Made

- Classification: factory-output
- Owner: hekton
- Vault mutation: not allowed by default
- Promotion target: none

### Next Actions

- Define brief and first phase plan
- Add first implementation
- Record initial decisions

## 2026-07-05 - Onboarding session: push, vault sync, sync-script fix

Pushed the initial onboarding commit to `coderturtle/gremlins-site` (public, human-confirmed).
Ran `scripts/sync-mirror-to-vault.sh` to sync the vault control-plane card.

### Decisions Made

- First push of the onboarded content confirmed by owner.
- Fixed a bug in `scripts/sync-mirror-to-vault.sh` (also present in the canonical
  `~/hekton/templates/{project,lab}/scripts/sync-mirror-to-vault.sh`): the `git add`
  call included `decisions.md`, which the script's own boundary rule deliberately
  never copies to the vault. Since `git add` fails atomically when any pathspec
  doesn't match, the add silently staged nothing, the following `commit` silently
  no-op'd, and the script still printed a false "Committed" success message. Fixed
  by adding only files that actually exist and skipping/reporting the commit when
  nothing is staged. Re-ran the sync manually to actually commit the vault update
  for this project (vault commit `5243de4`).

### Next Actions

- Define brief and first phase plan
- Add first implementation
- Record initial decisions

## 2026-07-19 - Buildout plan + rebuild Phase 1 (Astro scaffold, AWS infra)

Reviewed brand assets (`~/Downloads/gremlins-logo.png` vs the brand identity board),
interviewed the owner on positioning, produced a 5-phase buildout plan
(`~/.claude/plans/splendid-noodling-thompson.md`), and executed Phase 1.

### Decisions Made (full rationale in decisions.md)

- Positioning: "loops now, products later" — Gremlins published as portable workflow
  definitions; schema keeps optional product/install slots.
- Scrap and rebuild the old "Vault Split Live" site (removed `index.html`, 5 `docs/*.html`, `.nojekyll`).
- Stack: Astro + content collections (typed Zod frontmatter per Gremlin).
- Hosting: AWS (private S3 + CloudFront OAC + ACM + Route53), mirroring
  agentic-tekton's `aws-static-site` pattern — owner redirected away from GitHub Pages;
  future backend demos possible. Terraform generated + validated, NOT applied (human-apply gate).
- Launch content: structure + one genericised Blogger Gremlin badged as a format EXAMPLE.

### Changed Files

- New: `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`,
  `src/layouts/Base.astro`, `src/pages/index.astro`, `src/pages/404.astro`,
  `infra/README.md`, `infra/aws-static-site/terraform/*` (main, variables, outputs,
  versions, github-oidc, tfvars.example), `infra/aws-static-site/deploy-manifest.yaml`,
  `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`
- Modified: `README.md` (rewritten), `.gitignore` (+.astro, terraform ignores),
  `docs/decisions.md`, `docs/risks.md`, `docs/next-actions.md`, `.hekton/risk-register.yaml`
- Removed: `index.html`, `docs/{overview,episodes,architecture,roadmap,contributing}.html`, `.nojekyll`

### Risks

- RISK-0002 (new): raised as "old GH Pages deploy publicly serves internal governance
  docs" — **closed same day as invalid**: owner reported and agent verified (gh api →
  404, live URL → 404) that Pages was never enabled. The planning-time claim was wrong.
- RISK-0003 (new): site not live until human-only infra steps run (by design).

### Follow-up (same session)

- Filled `terraform.tfvars` with verified values: hosted zone `Z63GZYRBNWZND`
  (list-hosted-zones), bucket `gremlins-site-static-600059206606` following the
  agentic-tekton convention `<project>-static-<account-id>` (account confirmed via
  sts get-caller-identity). Also set the zone id in `deploy-manifest.yaml`.
- Owner flagged that https://gremlins.io already serves a site. Investigated (RISK-0004):
  it is a legacy Hugo 0.75.1 site last modified 2020-10-05 (chef-gremlin, cloud-gremlin,
  fitness-gremlin, ninetyone…), served by CloudFront `E1RXAKXE7CLEC4`
  (dbhq2e282tmo1.cloudfront.net, aliases gremlins.io + www) from a **public** S3
  website-endpoint bucket `gremlins.io` in us-east-1 (all public-access blocks false —
  pre-dates the no-public-buckets guardrail). ACM cert 32fcf8f6… (us-east-1) in use;
  Route53 A/AAAA aliases for apex + www point at it. This blocks our terraform apply
  (CloudFront CNAMEAlreadyExists + existing DNS records). Decommission plan proposed;
  no changes made — investigation only, decommission is destructive and owner-gated.

## 2026-07-19 - Decommission legacy stack, apply new infra, SITE LIVE

Owner approved decommission **without backup** (legacy site code lives in GitHub) and,
via in-session gate question, approved applying the RED-classified plan.

### Actions

- Decommission (destructive, owner-approved): disabled then deleted CloudFront
  `E1RXAKXE7CLEC4`; deleted 6 legacy Route53 records (A/AAAA apex+www, 2 ACM
  validation CNAMEs); emptied and deleted public bucket `gremlins.io`; deleted old
  ACM cert `32fcf8f6…`.
- Applied `infra/aws-static-site` terraform (16 create, 0 change, 0 destroy).
  plan-summary.sh classification RED — same false-positive pattern as the
  agentic-tekton precedent (ownership_controls + cloudfront_function not in allowlist;
  OIDC deploy role denylisted-by-category). Owner approval + rationale recorded in
  `deploy-manifest.yaml`. Key outputs: distribution `E1GCRI32SUXLDU`, bucket
  `gremlins-site-static-600059206606`, deploy role `gremlins-site-deploy`, new cert `35ec74a3…`.
- First content deploy: `npm run build` → s3 sync (HTML no-cache) → CloudFront
  invalidation. Set the four repo Actions variables via `gh variable set`.

### Validation

- https://gremlins.io → 200 serving the new placeholder; https://www.gremlins.io → 200;
  unknown route → 404 via 404.html. RISK-0003 and RISK-0004 closed.

### Next Actions

- Owner: confirm commit + push of the rebuild (public repo; push will also exercise the
  Actions deploy end-to-end).
- Then: Opus checkpoint A (schema ratification) → Phase 2.

### Validation

- `npm run build` green (2 pages); `terraform fmt -check` + `terraform validate` pass
  (init -backend=false); workflow/manifest YAML lints clean. No terraform apply run,
  no commit/push made — owner steps.

### Next Actions

- Owner: tfvars → plan → approve → apply; set repo variables; disable GitHub Pages; confirm push.
- Then: Opus checkpoint A (schema ratification) → Phase 2.

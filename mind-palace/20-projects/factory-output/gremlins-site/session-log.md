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

## 2026-07-19 - Phase 1 landed: PRs #1/#2 merged, Actions deploy green

Owner approved commit + both merges in-session. The git-guardrail hook (correctly)
blocked direct commits to main, so work went through agent branches per
`.rules/git-contract.md`.

- PR #1 (`agent/claude/rebuild-phase-1`, squash-merged): the full Phase 1 rebuild.
- First end-to-end Actions deploy failed at the fingerprinted-assets step —
  `dist/_astro` doesn't exist for the placeholder site (no bundled CSS/JS yet).
  OIDC auth, HTML sync, and build all succeeded.
- PR #2 (`agent/claude/fix-deploy-astro-guard`, squash-merged): guards the `_astro`
  sync to skip cleanly when absent. Re-run green (run 29696606845). Site 200.
- Note for later: Actions warns Node 20 is deprecated on runners; our workflows use
  Node 22 for npm — warning comes from the actions' own runtimes, no action needed.

Phase 1 is complete. Next: Opus checkpoint A (schema ratification) → Phase 2.

## 2026-07-19 - Brand review + asset promotion (master mark, VeilGremlin)

Located the formal brand review: `labs/brand-signal-lab` capsule `projects/gremlins.io`
(brand-critique workflow, logo-refresh checklist, design tokens ink/bone/brass —
NOT the identity board, which belonged to the 11-image batch that failed review
2026-07-05 for collar+tag/no-eye-patch/soft-shading, one board also fabricating
CNCF/K8s partner logos, rejected outright).

- Critiqued `~/Downloads/gremlins-logo.png` (the original flat candidate): failed on
  double mischief tell (ear notch + unsanctioned lightning bolt), off-palette pink/grey,
  over-drawn muzzle, swap-test weakness — but survived on no-collar, silhouette, expression.
- Produced two generation prompts in the capsule's format (master-mark revision;
  VeilGremlin family member: veil-over-card prop, hallmark arc-over-dot, proposed
  violet #6B5B8A). Flagged capsule inconsistency: Entry 1 prompt wants notch AND
  eye-patch; logo-refresh checklist demands exactly one — prompts written notch-only.
- Owner generated candidates; review PASSED both (first to clear the checklist).
  VeilGremlin regenerated once to put a visible card under the veil (closed the
  "groomer's towel" swap-test gap).
- Owner (as human gate) approved promotion: hi-res canon in `assets/`, 640px web
  copies + 64px interim head-crop favicon in `public/assets/`, placeholder page now
  shows the master mark (page bg matched to the PNG's baked #F7F3E9), sr-only h1
  retained. Proper solid-silhouette favicon + og-image deferred to Phase 3.
- Owner decision recorded: VeilGremlin intended as the first public Gremlin —
  exemplar choice revisited at checkpoint A (see next-actions).

### Validation

- Build green; assets present in `dist/assets/`; favicon crop verified legible at 64px.

## 2026-07-19 - Checkpoint A + Phase 2: content model + generated pages

Checkpoint A (schema ratification) resolved inline: enums match `gremlin-model.md`,
contracts free-text, `human_gates` min-1 enforced in Zod, type C requires `composes`.
Added `coming` status (announcement, workflow fields optional) so VeilGremlin appears
honestly as the intended first public Gremlin; Blogger stays the format EXAMPLE.

### Changed Files

- New: `src/content.config.ts` (typed collection schema), `src/content/gremlins/`
  (`blogger.md` example with full 7-agent roster + copyable definition source,
  `veilgremlin.md` coming entry, `_TEMPLATE.md` excluded from collection),
  `src/pages/gremlins/index.astro` (catalog cards + badges + bar copy),
  `src/pages/gremlins/[slug].astro` (roster/handoffs/gates/completion + body),
  `src/pages/model.astro`, `src/pages/about.astro`
- Modified: `src/layouts/Base.astro` (header nav with mark, footer, badge styles,
  interim ink/bone/brass styling), `src/pages/index.astro` (hero + catalog link)

### Validation

- `astro check` 0 errors; build green (6 routes). Deliberate-break test passed:
  removing `human_gates` from blogger.md fails the build with the enforced message;
  reverted and green.

## 2026-07-19 - Checkpoint B + Phases 3-5: design system, copy, SEO/polish

Checkpoint B resolved inline: token palette (ink/paper/bone/brass/violet) with
**machine-verified WCAG contrast** — ink/paper 15.5:1, ink/bone 13.9:1, ink-on-brass
6.6:1, paper-on-violet 5.43:1 (closes the pending violet check), muted/paper 5.1:1,
all AA; brass-as-text 2.35:1 FAILS → brass locked to decorative use. Light mode only
(deferred dark); ui-monospace tech type; zero webfonts.

- Phase 3: `src/styles/tokens.css` + `global.css` (no hex outside tokens — grep-verified),
  Base layout with canonical/og/twitter meta + aria-current nav, spec-compliant
  solid-ink silhouette `favicon.svg` (hand-authored geometric derivation, visually
  verified via Quick Look render), 1200x630 og-image on brand paper (290KB),
  apple-touch icon.
- Phase 4: home gains featured catalog entries (Blogger EXAMPLE, VeilGremlin COMING);
  og descriptions carry the status prefix ("Format example — ", "Coming — ").
- Phase 5: @astrojs/sitemap + robots.txt + RSS feed of the collection; linkinator on
  dist — only "broken" link is the og-image absolute URL that ships in the same PR
  (resolves on deploy; re-verified after). RISK-0005 recorded (example/coming
  mistaken for published; badge+banner mitigation). next-actions reset to post-launch
  backlog.

### Validation

- `npm run build` green (2 pages); `terraform fmt -check` + `terraform validate` pass
  (init -backend=false); workflow/manifest YAML lints clean. No terraform apply run,
  no commit/push made — owner steps.

### Next Actions

- Owner: tfvars → plan → approve → apply; set repo variables; disable GitHub Pages; confirm push.
- Then: Opus checkpoint A (schema ratification) → Phase 2.

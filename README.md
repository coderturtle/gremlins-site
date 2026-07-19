# gremlins.io

Public catalog of **proven, portable Gremlin workflow definitions** — named, bounded
agent workflows ("standalone loops") you can copy into your own agent setup. A Gremlin
appears in the catalog only after clearing the public-candidate bar: 3+ real runs,
portable, human sign-off.

Positioning: **loops now, products later** — definitions today; the schema keeps
optional slots for a packaged/install path.

## Stack

- [Astro](https://astro.build) with content collections — each Gremlin is one
  markdown + typed-frontmatter file under `src/content/gremlins/`
- Static output, hosted on AWS: private S3 + CloudFront (OAC) + ACM + Route53
  (`infra/aws-static-site/`, human-apply gate — see `infra/README.md`)
- Content deploys via GitHub Actions OIDC (`.github/workflows/deploy.yml`)

## Develop

```bash
npm install
npm run dev       # local dev server
npm run check     # astro check
npm run build     # static build to dist/
```

## Repo layout

- `src/` — site pages, layouts, and (from Phase 2) the Gremlin content collection
- `infra/` — Terraform for the AWS static-site stack; agent plans, human applies
- `docs/*.md`, `.hekton/`, `mind-palace/`, `runs/`, `scripts/` — internal Hekton
  governance and project docs; **not** site content, never deployed

## Deploy

Content deploys run automatically on push to `main` once the infra is applied and the
repo variables are set (`AWS_ROLE_ARN`, `AWS_REGION`, `S3_BUCKET`,
`CLOUDFRONT_DISTRIBUTION_ID`). Infrastructure changes never deploy from CI — they go
through `terraform plan` and the human-apply gate documented in `infra/README.md`.

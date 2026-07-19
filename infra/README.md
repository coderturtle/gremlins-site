# infra/ — gremlins.io

Cloud infrastructure for hosting `gremlins.io`, produced under the
**Agentic Infra Lab** operating model: *the agent plans, the human applies.*

## Pattern

`aws-static-site` — a private S3 bucket behind CloudFront with Origin Access Control,
a DNS-validated ACM certificate (us-east-1), and Route53 alias records. Same pattern as
`agentic-tekton/infra/aws-static-site` (originally from `blog-factory-lab`; no public
buckets, ever). Chosen deliberately over GitHub Pages so gremlins.io shares the
theagentictekton.com infrastructure family and can grow backend demos later.

```text
Route53 (A/alias)  →  CloudFront (TLS, OAC, compress)  →  private S3 (versioned)
ACM (us-east-1, DNS-validated)  ─┘
```

## The human-apply gate

This terraform was **generated and reviewed, not deployed.** Per the Infrastructure Gremlin
contract, an agent may run read-only `terraform plan` but never `terraform apply`. The
blast-radius classification and approval are recorded in `aws-static-site/deploy-manifest.yaml`.

## How to launch (human steps)

```bash
cd infra/aws-static-site/terraform
cp terraform.tfvars.example terraform.tfvars   # set a unique bucket_name + hosted_zone_id
terraform init

# Plan, then summarise + classify with the Infrastructure Gremlin:
terraform plan -out tfplan
~/Development/hekton/labs/agentic-infra-lab/scripts/plan-summary.sh --chdir .

# Review the GREEN/AMBER/RED classification + Well-Architected advisory.
# Record the approval in ../deploy-manifest.yaml, then:
terraform apply tfplan        # ← the only human-only step

# First deploy of the built site (after `npm run build` at repo root):
aws s3 sync ../../../dist "s3://$(terraform output -raw bucket_name)" --delete
aws cloudfront create-invalidation \
  --distribution-id "$(terraform output -raw cloudfront_distribution_id)" --paths '/*'
```

After apply, wire up automated content deploys (`.github/workflows/deploy.yml`) by setting
these GitHub repo **variables** from the terraform outputs: `AWS_ROLE_ARN`
(`deploy_role_arn`), `AWS_REGION`, `S3_BUCKET` (`bucket_name`),
`CLOUDFRONT_DISTRIBUTION_ID`. Until they are set, the deploy job skips cleanly.
(GitHub Pages was never enabled on this repo — verified 2026-07-19 — so there is no old
deploy to switch off; keep it that way, since Pages would serve the whole repo root.)

## Prerequisites (not assumed present)

- Terraform >= 1.7, AWS CLI configured with credentials that can manage S3/CloudFront/ACM/Route53.
- The `gremlins.io` Route53 hosted zone must exist (zone id goes in `terraform.tfvars`
  and `deploy-manifest.yaml`).
- The GitHub OIDC provider must already exist in the AWS account (it is referenced, not
  created — same account as the agentic-tekton deploys satisfies this).

## Notes

- `terraform.tfvars`, `*.tfstate*`, and `.terraform/` are gitignored — never commit state or real values.
- `PriceClass_100` keeps CDN cost to NA + EU edges. Raise it if global latency matters.

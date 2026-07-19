# Risks: Gremlins.io

## Risk Register

Machine-readable risk state lives in `.hekton/risk-register.yaml`. Keep this
Markdown file as the human-readable explanation of material risks and mitigations.

| ID | Date | Risk | Impact | Likelihood | Mitigation | Status |
|---|---|---|---|---|---|---|
| RISK-0001 | 2026-07-05 | Initial governance baseline needs first human/agent review | Medium | Medium | Run governance preflight and end-session review during the first material session | Open |
| RISK-0002 | 2026-07-19 | ~~Internal governance docs publicly fetchable via GitHub Pages~~ **Invalid** — verified 2026-07-19 that Pages was never enabled on the repo (`gh api .../pages` → 404); the risk was raised on a mistaken planning-time claim. AWS hosting still only ever syncs `dist/`, so the exposure can't arise later either | — | — | None needed; keep Pages disabled | Closed (invalid) |
| RISK-0003 | 2026-07-19 | Site not live until human-only steps run (terraform apply, repo variables) | Low | Certain (by design) | Resolved same day: owner approved the RED-classified plan in-session; agent applied at explicit human direction (recorded in `deploy-manifest.yaml`), first content deploy synced, repo Actions variables set. Site live at https://gremlins.io | Closed |
| RISK-0004 | 2026-07-19 | A legacy 2020 Hugo site is live at gremlins.io (CloudFront `E1RXAKXE7CLEC4` → **public** S3 website bucket `gremlins.io`, us-east-1). Blocks our apply: CloudFront rejects duplicate aliases (CNAMEAlreadyExists) and the Route53 A/AAAA records already exist. The public bucket also violates the factory's no-public-buckets guardrail | High (blocks launch) | Certain | Resolved same day: owner approved decommission **without backup** (code lives in GitHub). Distribution E1RXAKXE7CLEC4 disabled+deleted, 6 legacy DNS records deleted, public bucket emptied+deleted, old cert deleted. New stack applied cleanly after | Closed |
| RISK-0005 | 2026-07-19 | Visitors mistake the EXAMPLE (Blogger) or COMING (VeilGremlin) entries for published, bar-cleared patterns | Medium | Medium | Status badges on card + detail page + og description; explicit notice banners on detail pages; catalog states the bar; `published` badge reserved by schema | Mitigated (open) |

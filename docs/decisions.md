# Decisions: Gremlins.io

## ADR Log

| Date | Decision | Rationale |
|---|---|---|
| 2026-07-05 | Initial scaffold as factory-output | Public site for sharing proven, portable Gremlin patterns once they clear the public-candidate bar (see gremlin-model.md); onboarded with existing site content, no real Gremlins published yet |
| 2026-07-05 | Pushed onboarding commit to public `coderturtle/gremlins-site` | Owner confirmed first push; content was previously unpushed local WIP |
| 2026-07-05 | Fixed `scripts/sync-mirror-to-vault.sh` add/commit bug | `git add` included `decisions.md`, which is deliberately never mirrored to the vault; the atomic-add failure silently blocked staging and the script still reported false success. Same fix applied to the canonical templates. |

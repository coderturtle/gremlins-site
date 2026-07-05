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

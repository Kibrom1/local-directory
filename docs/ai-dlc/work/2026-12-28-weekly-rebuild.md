# Weekly rebuild

Date: 2026-12-28 | Size: standard | Status: construction (waiting for review)

## Intent
Age labels and freshness rules are applied at build time, so rebuild the live site weekly even when nothing changes.

## Scope / out of scope
One scheduled workflow and its setup steps. No site code or data. The deploy hook and secret are created by the owner.

## Units of work
- [x] `.github/workflows/rebuild.yml` and the runbook section. Revert: delete both.

## Verification
The step's script was run locally: no secret warns and succeeds, an accepted hook succeeds, a rejected hook fails.
Not checked: a run on GitHub and a real Vercel hook.

## Follow-ups
Owner creates the hook and sets `VERCEL_DEPLOY_HOOK`.

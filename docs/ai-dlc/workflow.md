# AI-DLC workflow

The AI proposes, a person decides. Work moves through three phases, and each phase ends at a gate.
This is a version written for this repository, not a copy of a published rule set.

## Size the work first
| Size | Examples | What to do |
|---|---|---|
| Small | typo, one fee correction, one failing test | Make the change and run the checks. No record. |
| Standard | a new check, a template change, a UX batch | One work record in `work/`, all three phases. |
| Risky | gate thresholds, publishing rules, URLs, data removal, the scraper | As standard, and the owner approves the plan before any code. |

## 1. Inception: what and why
- Read the brief, the PRD section involved and the code that will change.
- Copy `templates/work-record.md` to `work/YYYY-MM-DD-short-name.md`. Fill in intent, scope, out of scope, questions and units of work.
- A unit of work is a slice that can be tested and reverted on its own.
- Ask the questions whose answers change the plan. Do not guess an owner decision.
- **Gate:** a person agrees the intent and units (required for risky work).

## 2. Construction: build one unit at a time
- Design in a few lines in the record, then code.
- Add or change a test in `tests/` with every behaviour change.
- Run the checks below after each unit.
- **Gate:** all checks pass and a person reviews the diff (pull request).

## 3. Operation: ship and keep it true
- Deploy, then follow `docs/developer/runbook.md` (weekly check, corrections, redirects, `npm run paths:snapshot`).
- Record what was not verified and any follow-up in the work record.
- **Gate:** the owner accepts the release.

## Checks
```
npm test
npm run build
npm run check:site
npm run check:a11y
npm run check:contrast
npm run check:weight
```
`npm run guides:check` lists what still blocks draft guides. `npm run launch:check` lists owner actions. Both exit 1 while something is open.

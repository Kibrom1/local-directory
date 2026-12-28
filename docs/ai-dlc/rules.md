# Rules for every phase

These restate `docs/BRIEF.md` for agents. If they disagree, the brief wins.

## Data
- Never invent a fee, license, area or count. Unknown stays `null` and shows as "Not published".
- Every fact has a source and a date. Change `last_verified_date` only for facts actually re-checked.
- Never set `tos_decision`, `verification_method: human_compared`, `verified_by` or a guide's `status: published`. A person does that.
- Never collapse a range or a set of plans into one number.

## Product
- No payments, paid placement, lead routing, accounts or backend.
- Do not lower a quality gate or add filler pages to reach a page count.
- List order comes from completeness, then name. Nothing else.

## Code
- Budgets: CSS under 15 KB, own JavaScript under 10 KB, WCAG 2.2 AA.
- A published URL that changes needs a redirect in `config/redirects.json`.
- No new dependency without saying why in the work record.

## Acting
- Work on a branch. Commit, push, merge and deploy only when asked.
- Do not delete data or files you did not create without approval.
- Report failed or skipped checks as they are.

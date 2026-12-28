# Seven more rounds: correctness

Date: 2026-12-27 | Size: standard | Status: done when merged

## Intent
Fix bugs found by reading the fee display, scraper, queue and form code.

## Scope / out of scope
No company, fee or source data changed. No gate, threshold or URL changed.

## Questions and decisions
| Question | Answer | Who | Date |
|---|---|---|---|
| Merge without human review? | Yes, once checks pass | developer | 2026-12-27 |

## Units of work (one commit each)
- [x] Open-ended plans stay open in the summary span.
- [x] A stale person-checked badge counts from the person's check.
- [x] Scraper re-checks the final address of a cached redirected page.
- [x] Fee change flags cover range ends and plans.
- [x] Queue surfaces requests with unreadable dates.
- [x] Correction form accepts only web links as evidence.
- [x] Accessibility check repeats the phone layout in a wide font.

## Verification
All checks passed after every round.

## Follow-ups
Freshness labels are worked out at build time, so they only update when the site is redeployed. Nothing schedules that.

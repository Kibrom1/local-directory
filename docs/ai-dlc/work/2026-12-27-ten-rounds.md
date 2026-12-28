# Ten improvement rounds

Date: 2026-12-27 | Size: standard | Status: construction (waiting for review)

## Intent
Ten small fixes to build reliability, search results, phone use and the launch check.

## Scope / out of scope
No company, fee or source data changed. No gate, threshold or URL changed.

## Units of work (one commit each)
- [x] Build preflight explains a stray parent `tsconfig.json`.
- [x] `launch:check` uses the default domain, so `SITE_URL` is not reported unset.
- [x] `check:site` requires matching social tags and warns on titles over 60 characters.
- [x] Site map uses page titles instead of URL fragments.
- [x] Phone menu closes after a link is followed.
- [x] Sitemap `lastmod` from the dates facts were checked.
- [x] Dataset structured data on the fee comparison.
- [x] Company titles and descriptions no longer promise fees that are not recorded.
- [x] Node version stated, `.nvmrc` used by CI, superseded runs cancelled.
- [x] `launch:check` no longer reports a switched-off terms gate as blocking.

## Verification
All checks passed after every round, on a copy outside the Desktop folder.

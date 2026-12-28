# Adopt AI-DLC and first improvement pass

Date: 2026-12-27 | Size: standard | Status: construction (waiting for review)

## Intent
Give agents a written way of working, and improve code health, UX, search visibility and data checks.

## Scope / out of scope
No company, fee or source data changed. No gate, threshold or URL changed. No guide published.

## Units of work
- [x] AI-DLC docs, `AGENTS.md`, `CLAUDE.md`.
- [x] Removed the duplicate H1 from six draft guides (the title is the H1).
- [x] `launch:check` and `guides:check` now share one readiness function, so blockers agree.
- [x] `check:a11y` finds Chrome on macOS and skips compare mode where the button is hidden.
- [x] CI also runs the site, contrast, weight and accessibility checks.
- [x] Home city tiles no longer scroll the page sideways at 320px.
- [x] `<title>` adds the site name only when it fits in 60 characters; Open Graph tags added.

## Verification
`npm test` (178 pass), build, `check:site`, `check:a11y` (real Chrome, 320 and 1280px), `check:contrast`, `check:weight`.
Run on a copy outside the Desktop folder (see follow-ups). CI has not run these changes. Forced-colors and screen readers not tested.

## Follow-ups
- A `tsconfig.json` in the folder above the repository tree (on the developer's Desktop) breaks `npm run build`.
- The CSS budget has almost no room left.
- Weekly data review pull requests are waiting to be merged.

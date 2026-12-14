# Public redesign QA — 14 December 2026

Branch: `migration/public-redesign`, based on `origin/main` at `91a963f`.

## Coverage

All 11 public routes: home, services, products, about, process, case studies, contact, careers, privacy policy, terms and conditions, cookie policy. Tested locally with headless Chromium at widths 1440, 1080, 768, 390 and 320 pixels; checked the desktop navigation breakpoint at 1081/1100/1200 pixels and a short landscape viewport at 844 × 390.

- Checked rendering, one H1 per route, image loading, horizontal overflow, scroll-reveal visibility, and runtime errors across the public pages. Reviewed desktop/mobile screenshots.
- Tested desktop navigation/back, mobile menu navigation/Escape, keyboard skip navigation, FAQ expansion, legal contents anchors, and unknown/disabled-admin routes.
- Tested careers search, empty results, reset, and application options without sending an application.
- Tested contact requirement/product query defaults, quick-choice buttons, required/email validation, email-draft confirmation and field retention. Direct-delivery pending, accepted and failure states used intercepted/mock responses; no email was sent.
- Confirmed IMS demo requests navigate to the contact form rather than a local demo portal; admin, jobs backend and chat remain excluded.
- Tested dashboard views, chart range, pause/resume and pause on manual interaction. Tested reduced-motion behavior on the Process page and the public layout.
- Tested all 11 production-build routes and canonical metadata both with and without JavaScript.

## Fixes from QA

- Constrained the expanded mobile menu to the available viewport height, with scrolling, so Contact remains reachable in landscape.
- Reduced mobile header spacing to eliminate 320px horizontal overflow.
- Added a keyboard skip link and a focusable main landmark.
- Fixed mobile dashboard grid rows and allowed its control bar to wrap, preventing overlapping/clipped controls.
- Added dashboard pause/resume and stopped automatic rotation after manual selections.
- Made the Process stage rotation respect reduced-motion preferences.

## Validation

`npm run lint`, `npm run build`, `npm run test:seo`, `node scripts/contact-test.mjs`, and `git diff --check` passed. The build prerenders 11 public pages plus 404. Contact API, production routes/SEO, prerender scripts and Vercel settings remain preserved from the base.

Local screenshots and detailed browser results are retained in `.codex-tools/qa/` (ignored by Git); QA driver scripts are outside the repository in `D:\Amiro Tech\Website-QA`.

Limitations: Chromium emulated viewports rather than physical phones or Safari/Firefox. Delivery behavior was mocked; the production-domain-only contact API policy is unchanged, so live email submission from a Vercel preview is intentionally not enabled. No production release or merge is part of this change.

# Public redesign migration

Branch: `migration/public-redesign`
Base: `origin/main` at `91a963f32b8d4098a91e06de28c874afb68a8514`.

The public design is migrated in an isolated worktree. The original checkout and its local edits are unchanged. Backup: `D:\Amiro Tech\Backups\website-before-migration-20261214-220712` (binary Git patch, modified files archive, redesign archive, original HEAD and status).

## Scope

- Redesigned public pages, shared components, graphics, motion, images and self-hosted fonts.
- Preserved production route table, SEO metadata/schema, prerendering, sitemap/robots, Vite configuration and Vercel configuration from the base.
- Kept `/case-studies`, adapted its existing content to the shared design, and restored navigation links.
- Kept static careers openings and existing email application options.
- Preserved the contact API and mailto/direct-delivery behavior. Added query preselection for custom-software and similar-project links.
- Admin, jobs backend, chat, and the IMS demo portal/modal are excluded. Demo CTAs use the existing contact enquiry flow. No new storage or AI configuration is needed.
- Voice-model binaries, design previews, local data, and imported environment files are excluded.

## Validation

Passed `npm run lint`, `npm run build`, `npm run test:seo`, and `node scripts/contact-test.mjs` (mocked email delivery; no email sent).

Additional checks verified all generated public route links, fragment targets and linked assets; absence of disabled feature imports/endpoints; and unchanged production API/routing/SEO/build configuration files.

The build produces 11 public pages plus a 404 page. Local Chromium browser interaction and responsive QA passed; see `public-redesign-qa.md`. A Vercel preview review remains before a production release. Direct contact delivery keeps the existing production-domain allowlist and requires the existing Resend environment settings; preview-domain submissions are not enabled by this migration.

The initial migration was prepared without committing or deploying. The subsequent QA stage authorizes committing and pushing only `migration/public-redesign` for a Vercel preview; production promotion and merging into `main` remain out of scope.

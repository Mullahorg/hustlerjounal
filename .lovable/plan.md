# Super-admin role management and category coverage

## User-facing changes
- Add a super-admin-only user and role screen with searchable-by-page account listings, current roles, safe role updates, and clear permission labels.
- Prepare one new article in each of the 12 existing categories. Publish general practical guidance only; keep stories, announcements, legal, product, investor, and API claims as drafts for review.

## Technical details
- Recheck super-admin authority on every server request; route all role writes through an atomic, narrowly granted database function that preserves the last super-admin.
- Read account emails only after server-side authorization; paginate user listings and never expose admin credentials to the browser.
- Add role-policy regression tests, verify article rows and categories, run the existing test suite, inspect diagnostics, and validate the admin UI when an authorized session is available.

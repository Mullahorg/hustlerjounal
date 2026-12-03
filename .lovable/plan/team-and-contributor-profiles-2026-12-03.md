# Team and contributor profiles

## User-facing changes
- Add a public `/team` page showing current individual contributors as portfolio-style cards with their role, biography, and a clear profile link.
- Reuse the existing author profile pages as each contributor's public profile, presenting their biography and published work together.
- Replace the duplicated newsroom list on About with a link to the Team page, and add Team to the footer navigation.

## Technical details
- Reuse the existing public author-list and author-detail functions; do not add tables, permissions, or private account data.
- Give the new page app-specific title, description, Open Graph, and Twitter metadata.
- Verify the route and profile links in the preview, run relevant regression tests, and check build diagnostics.

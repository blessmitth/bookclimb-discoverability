# BookClimb website plan

## Build
- Create a polished, mobile-first BookClimb site with a complete discovery-focused home page and dedicated About, How It Works, Results, FAQ, Contact, Privacy, and Terms pages.
- Use the supplied BookClimb logo, a matching small site icon, a white editorial layout with navy, restrained purple, and gold accents, and a custom book/list discovery visual.
- Explain Listopia clearly and keep claims measured: no guaranteed ranking, vote totals, or timelines.
- Show a transparent results gallery with clearly marked evidence placeholders. Treat the supplied Goodreads URLs as potential research examples only, never as completed placements.
- Add an accessible book-review form with client/server validation and a success state. Store requests privately in Lovable Cloud; do not promise email delivery because no sending domain is configured.
- Add route-specific search/social metadata and privacy/terms copy that accurately describes the site's form storage, enabled visitor analytics, and hosting cookie.

## Technical approach
- Keep TanStack Start and the existing design system; define visual tokens in `src/styles.css` and use the provided shadcn controls.
- Use Zod validation in a client-safe schema and a `createServerFn` handler that inserts through the server-only Cloud client. Enable RLS and grant database access only to the server role; provide no anonymous read/write policy.
- Add route files and metadata for every page, plus focused validation tests and an architecture note in `AGENTS.md`.

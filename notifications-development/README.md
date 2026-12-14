# CAMPUS Notifications development starter

The current CAMPUS notification screen derives connection requests/responses and recruitment application status updates directly from existing data. This starter reproduces its basic read-only interface using fictional data, with the shared CAMPUS design shell and local mock destination pages. No production authentication, database, or live notifications are included.

From the campus-innovation repo root:
```bash
cd notifications-development
npm ci
npm run dev -- --port 3004
```
Open http://localhost:3004/notifications . Use Node.js compatible with Next.js 16 (20.9+). No .env or credentials required. Fake example dates are fixed; implement tests with a controllable clock.

- app/notifications: runnable starter and styles.
- features/notifications: proposed event contract and both current/future fictional examples.
- reference/production-page.tsx.txt: existing implementation for reference only. Do not run it or connect it to production.
- ../docs/START-NOTIFICATIONS.md: requirements and acceptance criteria.

Work only in notifications-development and related docs. No private user data, Supabase production access, external API keys or unsolicited notifications. Run npm run build and submit a PR with integration notes and tests.

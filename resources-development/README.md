# CAMPUS Resources development workspace

This is an isolated local copy of the existing academic Resources UI. It retains the current CSS, starfield, basic search/type filters, resource cards, pagination and submit/withdraw flow, with synthetic data instead of production authentication and Supabase.

## Start
From the innovation repository root:
```bash
cd resources-development
npm ci
npm run dev -- --port 3002
```
Open http://localhost:3002/academics/resources . No environment variables, credentials or database needed. Use Node.js 20.9+ compatible with the included Next.js version. The example.com links are placeholders, not real learning materials. Changes in the demo are in-memory and reset on reload.

## Files
- app/academics/resources/page.tsx: runnable mock adaptation of current page.
- app/academics/resources/resources.module.css: existing resource styling.
- app/components/starfield*: shared decorative background.
- features/resources/fixtures.ts: fictional example records and current data types.
- reference/production-page.tsx.txt: original production implementation for integration review, not executable here.
- reference/current-resource-schema.sql.txt: existing schema excerpt for reference only, not a migration to run.
- ../docs/START-RESOURCES.md: assignment and acceptance criteria.

## Working rules
Make changes on your own feature branch. Keep changes within resources-development and related documentation. Do not access production services, add secrets, install unnecessary dependencies, or merge to main without review. Run npm run build and document tests before opening a pull request.

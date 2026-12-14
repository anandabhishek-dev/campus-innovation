# CAMPUS Assignments development starter

Assignments is currently a proposed module, not an implemented production feature. This isolated Next.js starter provides the CAMPUS design shell, proposed data types, fictional example assignments and a simple read-only list. The assigned developer owns the functional implementation.

From the campus-innovation repository root:
```bash
cd assignments-development
npm ci
npm run dev -- --port 3003
```
Open http://localhost:3003/academics/assignments. Use a Node.js version compatible with Next.js 16 (20.9+). No .env, database, real user records or API keys needed. The sample deadlines are fixed fictional dates; use configurable clocks or fresh fixtures for tests.

See ../docs/START-ASSIGNMENTS.md for requirements.
- app/academics/assignments: starter page and styling.
- features/assignments: proposed types and fixture data.
- reference: existing planner schema/style snapshots, not migrations to execute.

Work only in assignments-development and relevant docs. Run npm run build and submit a PR with tests, screenshots and integration notes.

# CAMPUS development sandbox

This is a runnable, sanitised starter for the Innovation Team's Announcements assignment. It uses the same core Next.js, React and TypeScript versions as the available CAMPUS source, with CSS Modules and selected reusable styling/starfield assets from the real frontend. It is not an application clone and includes no production authentication or database connection.

## Start locally

Use a recent Node.js LTS version (22 or 24) and npm.

```bash
cd development
npm ci
npm run dev
```

Open the localhost address printed by Next.js; normally http://localhost:3000/, then navigate to Announcements. If port 3000 is taken, use the port printed in the terminal.

## Assignment

Read [Announcements brief](../docs/announcements-assignment.md), [integration contract](../docs/announcements-integration.md) and [acceptance tests](../docs/announcements-test-plan.md) before writing code. The current screen simply renders raw fictional fixture records, including deliberately hidden-in-production cases such as drafts and expired items. It is **not a completed student feed**.

| Location | Purpose |
| --- | --- |
| `app/announcements/` | Starter route; develop your student-facing view here |
| `features/announcements/` | Data contract and repeatable mock cases; put new portable feature logic/components here |
| `app/components/` | Demo shell and selected original CAMPUS visual code |
| `app/globals.css` | Sandbox theme variables |

Make a feature branch, write tests, and submit a PR. Do not change the production website.

## Checks

```bash
npm run build
npm run typecheck
```

The baseline builds without .env files or Supabase credentials. Only dependency installation requires network access. Do not attach any live services or accounts.

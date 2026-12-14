# Assignment — Academic Assignments Module

**Goal:** Create a deadline and assignment management workspace for CAMPUS (NIT Delhi). Live reference: https://campus-platform-gamma.vercel.app . Existing Assignments navigation currently serves a placeholder; build on the isolated starter rather than editing production.

## Core requirements
- Personal assignment create/edit/delete with subject, title, description, deadline (IST), priority, status and safe reference links. Mark pending/in progress/completed; support subtasks and progress.
- Shared branch/semester/subject assignments: prototype appropriate role-based creation and modification. Students may track their own completion independently; ordinary users cannot modify the original shared assignment.
- Dashboard: upcoming, overdue and completed; deadline countdown, search, filters, sorting and list/calendar view. Correctly treat completed tasks as not overdue.
- Planner: mock a deliberate "Add to planner" flow with chosen task date, start/end and conflict handling. Don't assume a deadline is a scheduled study time; no real writes.
- Notifications: mock reminders and notification preferences; no network delivery yet.
- Attachments: mock safe previews/downloads for permitted files or HTTPS links, reject unsafe URLs, don't add copyrighted material without permission.
- Future AI: design integration for breaking assignments into tasks, completion planning and question explanations, but no live model or private data.
- UI/UX: CAMPUS dark theme and lavender accent, keyboard accessibility, mobile layout, empty/loading/error states and uncluttered flow.

## Integration and data
The assignment type is a proposal, not a production schema. Use mock state or local storage with a clear reset function; no auth, private student data, production services or secrets. Never rely on client controls alone for real authorization. Separate shared assignment content from each student's progress. Propose server-verified ownership, authorized publishers, branch/semester visibility, validation and database policies when documenting future integration. Use the planner schema snapshot only as reference; current planner tasks use title, task_date, starts, ends, completed and user ownership. A scheduled assignment should be linked to its planner entry to prevent duplicates. Planner updates must be confirmed and scoped to the current user. Do not execute SQL or push to campus-platform.

## Deliverables and acceptance
- Demonstrate add/edit/delete personal assignment, completion and subtasks.
- Demonstrate filtering, sorting, calendar/list, overdue and empty/error states.
- Demonstrate shared item read-only behavior for ordinary users, per-student progress and mock planner/reminder flow.
- Test invalid inputs, date boundaries, conflicting times and mobile usability.
- Pass npm run build; provide screenshots, test notes and proposed database/API integration specification.
- Branch e.g. feature/assignments-module; PR to campus-innovation main for review. Do not merge yourself.

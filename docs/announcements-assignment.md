# Assignment — CAMPUS Announcements Module

**Assigned to:** Research & Innovation Department, with UI/UX and QA collaboration.

## Objective

Develop a complete, locally runnable announcements module that helps CAMPUS users find relevant notices quickly. The module should feel consistent with CAMPUS while introducing meaningful improvements based on your research.

The production dashboard currently supports a simple site-wide announcement message. This assignment explores a richer standalone feed. It must not modify the live message or other production features.

## Work expected

### 1. Research and design

- Explore the current student-facing CAMPUS portal.
- Review patterns for academic notices, event feeds and deadlines.
- Propose user flows, information hierarchy, wireframes and accessibility improvements.
- Explain what makes your solution practical for the institute.
- Coordinate with the UI/UX team, but retain creative freedom within the existing design language.

### 2. Build the student experience

- Responsive announcements list and individual announcement details.
- Search by title/body and filter by category.
- Audience targeting by branch, year and semester.
- Pinned and important announcements with clear visual priority.
- New/unread status and mark-as-read behaviour.
- Correct handling of future publication, drafts, archived and expired notices.
- Empty, loading and recoverable error states.

### 3. Build a simulated publisher workflow

- Design a development-only interface that creates, edits, publishes and archives fictional notices.
- Validate title, body, category, audience, priority and dates.
- Enable pinning and expiry; preview before publishing.
- Use demo viewer/publisher selection for local simulation only. Students should not be able to use the simulated publisher controls.
- Explain how real server-side permissions and validation would be enforced in production, without implementing access bypasses or connecting to live data.

### 4. Integration plan and verification

- Reuse the TypeScript data contract in `development/features/announcements/types.ts`.
- Implement mock data operations in a separate adapter. Keep UI independent from data persistence.
- Discuss how the proposed schema, per-user read receipts, authorisation, targeting and timestamp rules could fit Supabase. Provide a schema proposal; do not apply migrations.
- Test on desktop, mobile and with keyboard-only navigation. Include the test scenarios in [the test plan](announcements-test-plan.md).
- Maintain the existing CAMPUS appearance and responsive behaviour. Leave unrelated features untouched.

## Deliverables

1. A research report and feature proposal in the existing repository folders.
2. A completed student-facing module and simulated publisher flow in `development/`.
3. A short document explaining component structure, state/data flow and production integration needs.
4. Tests and setup instructions, with screenshots of fictional data or a short demo recording.
5. A pull request linking the original assignment issue for founder review.

Work on your own branch. Use AI tools if beneficial, but verify and understand every contribution. Do not upload confidential context or use real test accounts in this sandbox. No production deployment is part of this assignment.

## Completion

The assignment is complete when the documented acceptance cases pass, all functionality is demonstrable using mock data, and the maintainers can review the PR without needing external credentials. The team will set deadlines, distribution of responsibilities and review schedule.

# Announcements — draft integration contract v1

This contract gives the team enough context to develop a portable feature. It is a proposed interface for review, not a representation of a live database schema.

## Structure

| Concern | Recommended location |
| --- | --- |
| Student route | `development/app/announcements/page.tsx` |
| Module components, validation and pure logic | `development/features/announcements/` |
| Fixture data and mock data adapter | Same feature directory; keep production dependencies out |
| Styles | Separate CSS Modules |
| Simulated publisher route | `development/app/announcements/manage/` (proposed) |
| Design notes and schema proposal | `proposals/` |
| Tests | Within the feature directory or a documented test folder |

Keep feature components independent of the demo wrapper. Use the same Next.js, React and TypeScript versions in the starter. Avoid additional dependencies unless they offer a clear benefit.

## Data

The starter defines `Announcement`, `Audience`, `DemoViewer` and `ReadReceipt` types.

| Field | Meaning |
| --- | --- |
| `id` | Unique identifier |
| `title`, `body` | Plain text, render as text, never arbitrary HTML |
| `category` | Academic, Event, Deadline, Opportunity, General |
| `priority`, `pinned` | Separate priority/status signals |
| `audience` | Branch/year/semester targeting; null for an unrestricted dimension |
| `status` | draft, published, archived |
| `createdAt`, `publishedAt`, `expiresAt` | UTC ISO 8601 timestamps, nullable publication/expiry |
| Read receipt | One viewer and announcement pair with a read timestamp |

Use canonical branch codes like CSE and ECE for the samples. The final approved branch list should come from the existing production profile definitions during integration. Do not infer academic identity from personal information in the sandbox.

## Visibility rules

At the selected test time, student-visible notices are **published**, with a publication timestamp at or before now, expiry either null or strictly after now, and matching audience on each restricted dimension.

- Within one dimension, any listed value may match; across dimensions all must match.
- Null means unrestricted; an empty non-null array is invalid.
- Missing or invalid timestamps and invalid audience values must not accidentally broaden access.
- Filter eligible announcements before sorting and before applying search/category filters. Order pinned first, then priority, then latest publication time. Use a deterministic ID tie-break for equal times.
- Unread state is per viewer, not global and not part of the announcement record.
- Archive removes notices from student view. Drafts and unavailable notices must not be exposed in a student detail view.

The demo fixture page is intentionally raw so you can inspect all testing cases. Replace it with a proper filtered feed as part of the assignment. Use the fixed `demoNow` clock to reproduce the provided scenarios.

## Mock operations

A useful initial adapter exposes operations for listing visible notices, fetching one eligible notice, storing a demo read receipt, creating/updating a draft, publishing and archiving. It may use React state or fictional browser-local data for the demo. Provide a reset to the sample state if you persist anything.

The publisher role is fictional, selected locally only to demonstrate flows. It must never be copied into production as an authorisation mechanism. In the actual application, both access checks and writes must be enforced on the server and database using authenticated identity and explicit permissions. The maintainers will review that boundary and integrate the real data adapter.

## Limits and input validation

Suggested initial limits: title 1–140 characters after trimming, body 1–3,000 characters, valid category/priority, at least one valid selection for any restricted dimension, valid UTC times, and expiry later than publication if both exist. No attachments or arbitrary HTML in the first version. Treat date/time presentation and timezone choice consistently in the UI.

No production secrets, credentials, connection strings, private migrations or personal data are supplied. Propose rather than execute SQL/schema changes. The owners decide whether and how to integrate the richer feed with existing site-wide announcements and notifications.

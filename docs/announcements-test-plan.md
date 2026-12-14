# Announcements acceptance test plan

Use the mock records in `development/features/announcements/fixtures.ts` and its fixed time `2026-12-14T10:00:00Z`. The raw preview is not expected to pass these tests; they describe the deliverable the team must implement.

| ID | Scenario | Expected result |
| --- | --- | --- |
| A01 | Student CSE/year 1/semester 1 opens feed | mock-01 and mock-02 only, in that order |
| A02 | Student ECE/year 2/semester 3 opens feed | mock-01 and mock-03 only |
| A03 | Search for "programming" as CSE student | mock-02 only |
| A04 | Search for "electronics" as CSE student | Empty results, no restricted notice leaked |
| A05 | Filter Academic as CSE student | mock-02 only |
| A06 | Open mock-05 (draft), mock-04 (expired), mock-06 (future), mock-07 (archived) as student | Unavailable |
| A07 | Check receipt for first CSE viewer | mock-01 read; mock-02 unread |
| A08 | Mark mock-02 read, change viewer | Other viewer's read state unchanged |
| A09 | Time equals expiry | Expired notice excluded |
| A10 | Publisher adds draft; switch student | Draft remains hidden |
| A11 | Publisher publishes valid notice targeted at CSE 1/1 | Visible only to matching audience during valid time |
| A12 | Publisher edits title, pins or archives notice | Preview/feed updates appropriately; archived notice no longer eligible |
| A13 | Student attempts simulated publisher workflow | Controls unavailable; mock adapter rejects operation for student role |
| A14 | Empty title, malformed timestamps, reversed expiry, empty restricted list | Validation feedback; no mutation |
| A15 | No results / simulated error / loading | Clear feedback and actionable recovery |
| A16 | Test at 375px and desktop widths, keyboard-only | No clipped controls; all features reachable and focus visible |
| A17 | Enter text containing HTML-like characters | Text remains text, no injected markup |
| A18 | Build without production credentials | `npm run build` and type checking succeed |

## Report

Record actual result, pass/fail, environment, evidence and any unresolved issue. Add focused unit tests for audience targeting, timing, sorting, read state and input validation. Do not include identifiable student information in screenshots.

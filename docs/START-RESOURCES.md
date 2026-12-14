# Assignment — Academic Resources

**Goal:** Improve CAMPUS's existing resource library so NIT Delhi students can find useful materials quickly and contribute responsibly.

Live site: https://campus-platform-gamma.vercel.app/academics/resources
Local sandbox: see resources-development/README.md.

## Required work
1. Audit existing UX on desktop and mobile; identify real issues and propose changes.
2. Improve navigation and classification: branch, semester, subject/course, topic and resource category. Current production categories are Notes, PYQ, Practice, Reference and Video; propose additional categories separately rather than breaking the existing database contract.
3. Make search useful for titles, descriptions, subjects and course codes; add filters, clear/reset, sorting, sensible pagination and empty/loading/error states.
4. Improve cards, safe resource links and previews (only where permitted and supported), bookmark/recently viewed experience, and responsive layout.
5. Retain submission, sharing permission, pending-review status, and withdrawal; prototype duplicate and broken-link reporting. Never expose another user's private submissions.
6. Propose future AI-assisted recommendations and resource discovery, without integrating a live model yet.

## Data and integration
Use synthetic examples only. Keep existing production fields and statuses compatible; document any proposed new fields separately (branch, semester, course ID, topic, bookmark owner, report status). Do not assume sample course codes or topics are authoritative. Official curriculum data will come from the data acquisition team. Any bookmark/report demo must be clearly marked local/mock. No live database, personal data, API keys or privileged functions. Respect sharing rights; do not upload copyrighted material without permission. Use HTTPS URLs without embedded credentials and safe external links. Any real approval or ownership checks must happen on the server and in database policies; do not replace them with client-side checks. Do not execute the reference SQL.

## Definition of done
- Responsive desktop/mobile; keyboard-accessible controls, reduced-motion support.
- Search/filter/sort combinations work; no-results and invalid-URL states tested.
- Submission is pending, can be withdrawn, and never appears in published results before review.
- No real user data, network credentials, production changes, or broken links presented as verified resources.
- npm run build passes; supply screenshots or short demo, test report, and integration notes describing schema/API changes and which behavior is still mocked.

## Submission
Create a feature branch, e.g. feature/resources-optimization, commit only relevant files, push it and open a PR against campus-innovation main. Do not merge yourself. The maintainer will review and integrate approved changes separately into campus-platform.

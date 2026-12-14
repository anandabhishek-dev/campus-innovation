# Current CAMPUS capabilities

**Baseline: 14 December 2026.** Based on the available application source and project updates. This is a feature inventory, not a claim that each workflow has been independently tested in the live deployment. Service availability, approved data and campaign status may change.

## Student-facing experience

| Feature | Page | What to explore |
| --- | --- | --- |
| Account and dashboard | [Home](https://campus-platform-gamma.vercel.app/) | Institutional Google sign-in and campus navigation |
| Profile onboarding | [Onboarding](https://campus-platform-gamma.vercel.app/onboarding) | Branch, year, semester, profile details and discoverability preference |
| Student discovery | [Discover](https://campus-platform-gamma.vercel.app/discover) | Find discoverable students |
| Connections | [Connections](https://campus-platform-gamma.vercel.app/connections) | Connection workflow |
| Notifications | [Notifications](https://campus-platform-gamma.vercel.app/notifications) | Connection and form status updates |
| Opportunities | [Opportunities](https://campus-platform-gamma.vercel.app/opportunities) | Explore opportunities and relevant submissions |
| Campus hub | [Explore](https://campus-platform-gamma.vercel.app/hub) | Categorised campus areas; some modules are placeholders |
| SAARTHI Forms | [Forms](https://campus-platform-gamma.vercel.app/forms) | Available campaigns, multi-section applications and draft/review flow |

## Academic experience

| Feature | Page | What to explore |
| --- | --- | --- |
| Academic space | [Academics](https://campus-platform-gamma.vercel.app/academics) | Academic profile and tools |
| Planner | [Planner](https://campus-platform-gamma.vercel.app/academics/planner) | Personal weekly schedule, tasks and study routine |
| College timetables | [Timetables](https://campus-platform-gamma.vercel.app/academics/timetables) | Published schedules by branch/semester/section and import workflow; depends on data availability |
| Attendance | [Attendance](https://campus-platform-gamma.vercel.app/academics/attendance) | Private self-reported class attendance; not the official institute attendance system |
| Study workspace | [Workspace](https://campus-platform-gamma.vercel.app/academics/workspace) | Subjects, syllabus chapters, study progress and scheduling |
| Academic resources | [Resources](https://campus-platform-gamma.vercel.app/academics/resources) | Resource discovery and review-based submission |

## Operational support (context only)

The platform also has a separate restricted administrative workspace for authorised roles, including academic data and campaign operations. It is not part of the Innovation Team's testing assignment. This repository intentionally omits internal access details.

## Not yet established as live capabilities

AI assistants, PDF-based question answering, PYQ generation and portfolio creation are proposed future research directions. Do not describe them as available until release is confirmed.

## Things to verify

- Time needed to locate tomorrow's timetable on mobile.
- Whether the chosen branch/year/semester lead to useful academic information.
- How the planner, attendance and study workspace work together.
- Behaviour when no timetable, syllabus or resources are available.
- Clarity of loading, saving, back navigation and error states.
- Keyboard navigation, readable text, responsiveness, and discoverability controls.

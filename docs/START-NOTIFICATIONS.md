# Assignment — CAMPUS Notification Centre

**Goal:** Develop a unified notification system that keeps members informed without overload.

Live reference: https://campus-platform-gamma.vercel.app/notifications . The source snapshot currently reads connection requests/status and recruitment updates; no dedicated notification table is assumed. Start with notifications-development (mock data) and review the existing page.

## Required features
1. Notification centre: newest first, timestamps in IST, unread indicators/count, individual and mark-all-read, read/unread filters, categories, archive/dismiss, empty/error/loading states. Clear only your own notifications.
2. Categories: connection requests, SAARTHI application status, institute announcements, assignments and deadlines, planner reminders, academic resource review and system notices. Use provided future mock fixtures and add useful cases. The Announcements/Assignments/Resources teams build those modules; coordinate event contracts, not their actual implementation.
3. Bell/dropdown: mock homepage bell with unread badge and recent preview; clicking a notification opens its relevant destination. Include accessible keyboard navigation, responsive/mobile layout and consistent dark/lavender CAMPUS styling.
4. Preferences: category-level toggles, optional reminder lead times and quiet hours. Design opt-in browser push and email as future channels; simulate locally only. No notification permission prompts or real emails/push in the starter. Users can disable optional channels. Avoid notifying people who did not opt in.
5. Event architecture: proposed typed event envelope with ID, category, recipient, source reference, creation time, read time, action path and deduplication key. Mock new events and unread refresh; outline future real-time delivery, idempotency, scheduling and retry strategies. Keep in-app notifications usable without push.
6. Privacy and authorisation: production recipient resolution must use verified identity and server-side rules. Never broadcast private application updates, connections, academic schedules or profile information; verify recipient/visibility on all reads, writes and destinations. Do not send private content in browser/email previews. Validate internal routes with an allowlist; don't redirect to arbitrary URLs. No live service role or production credentials.

## Integration reference
Current connection data includes id, requester_id, recipient_id and status. Current recruitment page filters applicant_id and shows public-facing status/message plus campaign slug/title, not private notes. Any new notification/read/preferences tables are proposals only. Design recipient-owned RLS, controlled publisher actions and per-user read/archive status; do not assume the current derived notifications have durable read state. Document a migration and future event adapters as proposals, not executed SQL. Don't change other workspaces.

## Deliverables
- Functional mock centre with read state, badge, categories, filters, mark-all-read, dismiss and preferences (local only).
- Demonstrate a simulated event from each category, duplicate suppression, links, responsive behaviour and empty states.
- Tests: formerly read items stay read in the chosen mock storage, count matches visible unread and rules are explicit, duplicate events don't show twice, safe routes, cross-user isolation design and optional preference tests; no real notification transmissions.
- npm run build passes; screenshots and concise integration notes, proposed schema/API/event contract and identified mock limitations.
- Branch e.g. feature/notification-centre; PR to campus-innovation main. Maintainer reviews and integrates separately; don't merge or deploy yourself.

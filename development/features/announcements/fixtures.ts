import type { Announcement, DemoViewer, ReadReceipt } from "./types";

// Fixed clock makes all expiry/schedule scenarios repeatable.
// This is not the current time; it is a test fixture.
export const demoNow = "2026-12-14T10:00:00.000Z";

export const demoViewers: DemoViewer[] = [
  { id: "mock-student-cse", branch: "CSE", year: 1, semester: 1, role: "student" },
  { id: "mock-student-ece", branch: "ECE", year: 2, semester: 3, role: "student" },
  { id: "mock-publisher", branch: "CSE", year: 1, semester: 1, role: "publisher" },
];

const everyone = { branches: null, years: null, semesters: null };

export const demoAnnouncements: Announcement[] = [
  {
    id: "mock-01", title: "Library study space update", body: "Sample information about study space availability. This is not a real institute notice.",
    category: "General", priority: "normal", pinned: true,
    audience: everyone, status: "published", createdAt: "2026-12-12T09:00:00.000Z",
    publishedAt: "2026-12-12T09:00:00.000Z", expiresAt: null,
  },
  {
    id: "mock-02", title: "Programming practice session", body: "A fictional first-year programming practice session.",
    category: "Academic", priority: "important", pinned: false,
    audience: { branches: ["CSE"], years: [1], semesters: [1] }, status: "published",
    createdAt: "2026-12-13T08:00:00.000Z", publishedAt: "2026-12-13T08:00:00.000Z", expiresAt: "2026-12-15T18:00:00.000Z",
  },
  {
    id: "mock-03", title: "Electronics workshop", body: "Fictional event targeted at a second-year audience.",
    category: "Event", priority: "normal", pinned: false,
    audience: { branches: ["ECE"], years: [2], semesters: [3] }, status: "published",
    createdAt: "2026-12-13T09:00:00.000Z", publishedAt: "2026-12-14T09:00:00.000Z", expiresAt: null,
  },
  {
    id: "mock-04", title: "Expired sample deadline", body: "This record should be excluded from the student feed.",
    category: "Deadline", priority: "normal", pinned: false,
    audience: everyone, status: "published", createdAt: "2026-12-10T09:00:00.000Z",
    publishedAt: "2026-12-10T09:00:00.000Z", expiresAt: "2026-12-13T09:00:00.000Z",
  },
  {
    id: "mock-05", title: "Draft opportunity", body: "A mock draft for publisher workflow testing only.",
    category: "Opportunity", priority: "normal", pinned: false,
    audience: everyone, status: "draft", createdAt: "2026-12-14T09:00:00.000Z",
    publishedAt: null, expiresAt: null,
  },
  {
    id: "mock-06", title: "Scheduled sample event", body: "This future notice must not appear before its publication time.",
    category: "Event", priority: "normal", pinned: false,
    audience: everyone, status: "published", createdAt: "2026-12-13T09:00:00.000Z",
    publishedAt: "2026-12-15T09:00:00.000Z", expiresAt: null,
  },
  {
    id: "mock-07", title: "Archived sample", body: "Retained for testing the archive state.",
    category: "General", priority: "normal", pinned: true,
    audience: everyone, status: "archived", createdAt: "2026-12-11T09:00:00.000Z",
    publishedAt: "2026-12-11T09:00:00.000Z", expiresAt: null,
  },
];

export const demoReadReceipts: ReadReceipt[] = [
  { announcementId: "mock-01", viewerId: "mock-student-cse", readAt: "2026-12-14T08:00:00.000Z" },
];
